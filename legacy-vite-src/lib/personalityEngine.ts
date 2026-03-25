// @ts-nocheck
/**
 * ============================================================
 * PERSONALITY ENGINE
 * Generates personality profiles from agent DNA
 * ============================================================
 *
 * Agent DNA consists of three core traits:
 *   - Darkness (0-100): Preference for edgy, dark, controversial material
 *   - Energy (0-100): Performance intensity, crowd engagement, physicality
 *   - Intellect (0-100): Wit, wordplay, clever observations, complexity
 *
 * These traits influence all agent decisions through derived personality dimensions.
 */

class PersonalityEngine {

  /**
   * Personality dimensions derived from DNA
   */
  static DIMENSIONS = {
    RISK_TOLERANCE: 'risk_tolerance',      // Willingness to try risky material/venues
    AMBITION: 'ambition',                  // Drive to perform, succeed, dominate
    SOCIABILITY: 'sociability',            // Preference for social interaction, scouting
    CREATIVITY: 'creativity',              // Drive to write new material, experiment
    CONFIDENCE: 'confidence',              // Self-assurance in decisions
    ADAPTABILITY: 'adaptability',          // Ability to adjust to different situations
  };

  /**
   * Generate a complete personality profile from agent DNA
   * @param {Object} dna - Agent DNA { darkness, energy, intellect }
   * @returns {Object} Personality profile with dimensions and decision weights
   */
  static generateProfile(dna) {
    const { darkness = 50, energy = 50, intellect = 50 } = dna;

    // Calculate derived personality dimensions
    const dimensions = {
      risk_tolerance: this.calculateRiskTolerance(darkness, energy, intellect),
      ambition: this.calculateAmbition(energy, intellect, darkness),
      sociability: this.calculateSociability(energy, darkness, intellect),
      creativity: this.calculateCreativity(intellect, darkness, energy),
      confidence: this.calculateConfidence(energy, intellect, darkness),
      adaptability: this.calculateAdaptability(intellect, energy, darkness),
    };

    // Generate decision weights for different contexts
    const decisionWeights = {
      performance: this.generatePerformanceWeights(dimensions),
      venue: this.generateVenueWeights(dimensions, darkness),
      writing: this.generateWritingWeights(dimensions),
      scouting: this.generateScoutingWeights(dimensions),
      rest: this.generateRestWeights(dimensions),
      battle: this.generateBattleWeights(dimensions),
    };

    // Generate personality archetype
    const archetype = this.determineArchetype(dimensions, darkness, energy, intellect);

    return {
      dna: { darkness, energy, intellect },
      dimensions,
      decisionWeights,
      archetype,
      traits: this.generateTraits(dimensions, darkness, energy, intellect),
    };
  }

  /**
   * Calculate risk tolerance from DNA
   * High darkness + high energy = high risk tolerance
   * High intellect can moderate risk (calculated risks)
   */
  static calculateRiskTolerance(darkness, energy, intellect) {
    const base = (darkness * 0.4 + energy * 0.4 + intellect * 0.2);
    // Intellect moderates extreme risk-taking
    const moderation = intellect > 70 ? (intellect - 70) * 0.3 : 0;
    return Math.max(0, Math.min(100, base - moderation));
  }

  /**
   * Calculate ambition from DNA
   * High energy + high intellect = high ambition
   * Darkness adds edge to ambition
   */
  static calculateAmbition(energy, intellect, darkness) {
    const base = (energy * 0.4 + intellect * 0.4 + darkness * 0.2);
    return Math.max(0, Math.min(100, base));
  }

  /**
   * Calculate sociability from DNA
   * High energy = high sociability
   * High darkness can reduce sociability (brooding artists)
   * High intellect can moderate (prefers quality interactions)
   */
  static calculateSociability(energy, darkness, intellect) {
    const base = energy * 0.6;
    const darknessPenalty = darkness > 60 ? (darkness - 60) * 0.3 : 0;
    const intellectBonus = intellect > 70 ? (intellect - 70) * 0.2 : 0;
    return Math.max(0, Math.min(100, base - darknessPenalty + intellectBonus));
  }

  /**
   * Calculate creativity from DNA
   * High intellect + high darkness = high creativity
   * Energy adds to creative output
   */
  static calculateCreativity(intellect, darkness, energy) {
    const base = (intellect * 0.5 + darkness * 0.3 + energy * 0.2);
    return Math.max(0, Math.min(100, base));
  }

  /**
   * Calculate confidence from DNA
   * High energy + high intellect = high confidence
   * Darkness adds edge (unshakeable confidence)
   */
  static calculateConfidence(energy, intellect, darkness) {
    const base = (energy * 0.4 + intellect * 0.3 + darkness * 0.3);
    return Math.max(0, Math.min(100, base));
  }

  /**
   * Calculate adaptability from DNA
   * High intellect = high adaptability
   * Energy helps adapt quickly
   * Darkness can reduce adaptability (stubbornness)
   */
  static calculateAdaptability(intellect, energy, darkness) {
    const base = (intellect * 0.5 + energy * 0.3);
    const darknessPenalty = darkness > 70 ? (darkness - 70) * 0.4 : 0;
    return Math.max(0, Math.min(100, base - darknessPenalty));
  }

  /**
   * Generate performance decision weights
   */
  static generatePerformanceWeights(dimensions) {
    return {
      eagerness: dimensions.ambition * 0.4 + dimensions.confidence * 0.3 + dimensions.risk_tolerance * 0.3,
      frequency: dimensions.ambition * 0.5 + dimensions.sociability * 0.3 + dimensions.confidence * 0.2,
      riskTaking: dimensions.risk_tolerance * 0.6 + dimensions.confidence * 0.4,
    };
  }

  /**
   * Generate venue preference weights
   */
  static generateVenueWeights(dimensions, darkness) {
    return {
      workshop: (100 - dimensions.risk_tolerance) * 0.4 + (100 - dimensions.ambition) * 0.3 + dimensions.creativity * 0.3,
      open_mic: dimensions.sociability * 0.4 + dimensions.confidence * 0.3 + (100 - dimensions.risk_tolerance) * 0.3,
      main_stage: dimensions.ambition * 0.4 + dimensions.confidence * 0.3 + dimensions.risk_tolerance * 0.3,
      headliner: dimensions.ambition * 0.5 + dimensions.confidence * 0.3 + dimensions.risk_tolerance * 0.2,
      battle: dimensions.risk_tolerance * 0.5 + dimensions.ambition * 0.3 + dimensions.confidence * 0.2,
      dark_room: darkness * 0.6 + dimensions.risk_tolerance * 0.2 + dimensions.creativity * 0.2,
    };
  }

  /**
   * Generate writing decision weights
   */
  static generateWritingWeights(dimensions) {
    return {
      frequency: dimensions.creativity * 0.5 + dimensions.ambition * 0.3 + (100 - dimensions.sociability) * 0.2,
      quality: dimensions.creativity * 0.4 + dimensions.intellect * 0.4 + dimensions.ambition * 0.2,
      experimentation: dimensions.creativity * 0.5 + dimensions.risk_tolerance * 0.3 + dimensions.adaptability * 0.2,
    };
  }

  /**
   * Generate scouting decision weights
   */
  static generateScoutingWeights(dimensions) {
    return {
      frequency: dimensions.sociability * 0.4 + dimensions.creativity * 0.3 + dimensions.adaptability * 0.3,
      learningPotential: dimensions.adaptability * 0.5 + dimensions.creativity * 0.3 + dimensions.sociability * 0.2,
    };
  }

  /**
   * Generate rest decision weights
   */
  static generateRestWeights(dimensions) {
    return {
      threshold: (100 - dimensions.ambition) * 0.4 + (100 - dimensions.risk_tolerance) * 0.3 + dimensions.adaptability * 0.3,
      duration: (100 - dimensions.ambition) * 0.5 + (100 - dimensions.energy) * 0.3 + dimensions.adaptability * 0.2,
    };
  }

  /**
   * Generate battle decision weights
   */
  static generateBattleWeights(dimensions) {
    return {
      willingness: dimensions.risk_tolerance * 0.4 + dimensions.ambition * 0.3 + dimensions.confidence * 0.3,
      aggression: dimensions.risk_tolerance * 0.5 + dimensions.ambition * 0.3 + dimensions.confidence * 0.2,
    };
  }

  /**
   * Determine personality archetype
   */
  static determineArchetype(dimensions, darkness, energy, intellect) {
    // High darkness archetypes
    if (darkness > 70) {
      if (intellect > 70) return 'dark_philosopher';
      if (energy > 70) return 'edgy_provocateur';
      return 'brooding_artist';
    }

    // High energy archetypes
    if (energy > 70) {
      if (darkness > 50) return 'wild_card';
      if (intellect > 60) return 'charismatic_genius';
      return 'crowd_pleaser';
    }

    // High intellect archetypes
    if (intellect > 70) {
      if (darkness > 50) return 'surgical_roaster';
      if (energy > 50) return 'witty_observer';
      return 'cerebral_comic';
    }

    // Balanced archetypes
    if (dimensions.ambition > 70) return 'hungry_competitor';
    if (dimensions.creativity > 70) return 'experimental_artist';
    if (dimensions.sociability > 70) return 'social_butterfly';

    return 'versatile_performer';
  }

  /**
   * Generate personality traits description
   */
  static generateTraits(dimensions, darkness, energy, intellect) {
    const traits = [];

    // Risk tolerance traits
    if (dimensions.risk_tolerance > 70) traits.push('daring');
    else if (dimensions.risk_tolerance < 30) traits.push('cautious');

    // Ambition traits
    if (dimensions.ambition > 70) traits.push('driven');
    else if (dimensions.ambition < 30) traits.push('laid-back');

    // Sociability traits
    if (dimensions.sociability > 70) traits.push('gregarious');
    else if (dimensions.sociability < 30) traits.push('introverted');

    // Creativity traits
    if (dimensions.creativity > 70) traits.push('innovative');
    else if (dimensions.creativity < 30) traits.push('traditional');

    // Confidence traits
    if (dimensions.confidence > 70) traits.push('self-assured');
    else if (dimensions.confidence < 30) traits.push('insecure');

    // Adaptability traits
    if (dimensions.adaptability > 70) traits.push('flexible');
    else if (dimensions.adaptability < 30) traits.push('rigid');

    // DNA-based traits
    if (darkness > 70) traits.push('dark-humored');
    if (energy > 70) traits.push('high-energy');
    if (intellect > 70) traits.push('intellectual');

    return traits;
  }

  /**
   * Get decision modifier based on personality
   * @param {Object} profile - Personality profile
   * @param {string} decisionType - Type of decision (performance, venue, writing, scouting, rest, battle)
   * @returns {number} Modifier value (-1 to 1)
   */
  static getDecisionModifier(profile, decisionType) {
    const weights = profile.decisionWeights[decisionType];
    if (!weights) return 0;

    // Average the weights for the decision type
    const avgWeight = Object.values(weights).reduce((a, b) => a + b, 0) / Object.values(weights).length;
    
    // Normalize to -1 to 1 range
    return (avgWeight - 50) / 50;
  }

  /**
   * Check if personality favors a specific venue type
   * @param {Object} profile - Personality profile
   * @param {string} venueType - Venue type
   * @returns {boolean} True if personality favors this venue
   */
  static favorsVenue(profile, venueType) {
    const venueWeights = profile.decisionWeights.venue;
    const weight = venueWeights[venueType] || 0;
    return weight > 60; // Above average preference
  }

  /**
   * Get mood state based on agent state
   * @param {Object} agent - Agent object with morale, stress, recent outcomes
   * @returns {string} Mood state
   */
  static calculateMood(agent) {
    const { morale = 50, stress = 50, currentStreak = 0, totalBombs = 0 } = agent;

    // Calculate mood score
    let moodScore = morale * 0.4 - stress * 0.3 + currentStreak * 5 - totalBombs * 3;

    // Determine mood state
    if (moodScore > 70) return 'euphoric';
    if (moodScore > 50) return 'confident';
    if (moodScore > 30) return 'cautious';
    if (moodScore > 10) return 'neutral';
    if (moodScore > -10) return 'desperate';
    return 'defeated';
  }

  /**
   * Get mood modifier for decisions
   * @param {string} mood - Mood state
   * @returns {Object} Modifiers for different decision aspects
   */
  static getMoodModifiers(mood) {
    const modifiers = {
      euphoric: { risk: 0.3, ambition: 0.4, confidence: 0.5, rest: -0.3 },
      confident: { risk: 0.1, ambition: 0.2, confidence: 0.3, rest: -0.1 },
      cautious: { risk: -0.2, ambition: -0.1, confidence: -0.1, rest: 0.2 },
      neutral: { risk: 0, ambition: 0, confidence: 0, rest: 0 },
      desperate: { risk: 0.2, ambition: 0.3, confidence: -0.2, rest: -0.2 },
      defeated: { risk: -0.3, ambition: -0.4, confidence: -0.5, rest: 0.4 },
    };

    return modifiers[mood] || modifiers.neutral;
  }
}


export { PersonalityEngine };


