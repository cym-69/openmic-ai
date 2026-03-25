import { NextRequest, NextResponse } from "next/server";
import { advanceWorld, getPersistenceStatus } from "@/server/repositories/state-repository";
import type { RunSource } from "@/types/domain";

export const runtime = "nodejs";
export const maxDuration = 60;
export const dynamic = "force-dynamic";

const allowedSources: RunSource[] = ["operator", "scheduled", "seed"];

function unauthorizedResponse() {
  return NextResponse.json(
    {
      ok: false,
      error: "Unauthorized"
    },
    { status: 401 }
  );
}

function parseSteps(request: NextRequest, bodySteps: unknown) {
  const fromQuery = request.nextUrl.searchParams.get("steps");
  const rawValue =
    typeof bodySteps === "number"
      ? bodySteps
      : typeof bodySteps === "string"
        ? Number(bodySteps)
        : fromQuery
          ? Number(fromQuery)
          : 1;

  if (!Number.isFinite(rawValue)) {
    return 1;
  }

  return Math.min(24, Math.max(1, Math.trunc(rawValue)));
}

function parseSource(request: NextRequest, bodySource: unknown): RunSource {
  const fromQuery = request.nextUrl.searchParams.get("source");
  const candidate =
    typeof bodySource === "string"
      ? bodySource
      : typeof fromQuery === "string"
        ? fromQuery
        : "scheduled";

  return allowedSources.includes(candidate as RunSource) ? (candidate as RunSource) : "scheduled";
}

function isAuthorized(request: NextRequest) {
  const expectedSecret = process.env.CRON_SECRET;

  if (!expectedSecret) {
    return false;
  }

  const authorization = request.headers.get("authorization");
  const bearerToken = authorization?.startsWith("Bearer ") ? authorization.slice("Bearer ".length) : null;
  const headerToken = request.headers.get("x-openmic-cron-secret");
  const queryToken = request.nextUrl.searchParams.get("secret");

  return [bearerToken, headerToken, queryToken].some((token) => token === expectedSecret);
}

async function handleAdvance(request: NextRequest, body: { steps?: unknown; source?: unknown } = {}) {
  if (!isAuthorized(request)) {
    return unauthorizedResponse();
  }

  const steps = parseSteps(request, body.steps);
  const source = parseSource(request, body.source);
  const { snapshot, result } = await advanceWorld({ steps, source });
  const latestPerformance = snapshot.performances[0];

  return NextResponse.json({
    ok: true,
    scheduled: source === "scheduled",
    persistence: getPersistenceStatus(),
    world: {
      tick: snapshot.world.tick,
      currentPerformerId: snapshot.world.currentPerformerId,
      updatedAt: snapshot.world.updatedAt
    },
    result: result
      ? {
          runId: result.runId,
          performanceId: result.performanceId,
          performerId: latestPerformance?.agentId ?? null,
          finalScore: latestPerformance?.finalScore ?? null,
          outcome: latestPerformance?.outcome ?? null
        }
      : null
  });
}

export async function GET(request: NextRequest) {
  return handleAdvance(request);
}

export async function POST(request: NextRequest) {
  let body: { steps?: unknown; source?: unknown } = {};

  try {
    body = (await request.json()) as typeof body;
  } catch {
    body = {};
  }

  return handleAdvance(request, body);
}
