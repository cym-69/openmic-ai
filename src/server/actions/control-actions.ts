"use server";

import { revalidatePath } from "next/cache";
import { advanceWorld, resetWorld } from "@/server/repositories/state-repository";

export async function advanceOneTickAction() {
  await advanceWorld({ steps: 1, source: "operator" });
  revalidatePath("/");
  revalidatePath("/live");
  revalidatePath("/control");
  revalidatePath("/dev");
  revalidatePath("/dev/agents");
  revalidatePath("/dev/topics");
}

export async function advanceThreeTicksAction() {
  await advanceWorld({ steps: 3, source: "operator" });
  revalidatePath("/");
  revalidatePath("/live");
  revalidatePath("/control");
  revalidatePath("/dev");
  revalidatePath("/dev/agents");
  revalidatePath("/dev/topics");
}

export async function resetWorldAction() {
  await resetWorld();
  revalidatePath("/");
  revalidatePath("/live");
  revalidatePath("/control");
  revalidatePath("/dev");
  revalidatePath("/dev/agents");
  revalidatePath("/dev/topics");
}
