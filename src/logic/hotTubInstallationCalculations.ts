export interface HotTubInstallationInput {
    tubType: 'inflatable' | 'plug-and-play' | 'standard-acrylic' | 'luxury';
    tubSize: '2-3' | '4-5' | '6-8';
    location: 'patio' | 'deck' | 'backyard';
    electricalWork: 'none' | '110v' | '220v';
    basePrep: 'existing' | 'concrete' | 'reinforced-deck';
    accessDifficulty: 'easy' | 'moderate' | 'difficult';
    extras: {
        cover: boolean;
        steps: boolean;
        delivery: boolean;
    };
}

export interface HotTubInstallationResult {
    totalLow: number;
    totalHigh: number;
    tubCostLow: number;
    tubCostHigh: number;
    electricalCostLow: number;
    electricalCostHigh: number;
    basePrepCostLow: number;
    basePrepCostHigh: number;
    extrasCostLow: number;
    extrasCostHigh: number;
    accessModifier: number;
    sizeNote: string;
    electricalNote: string;
}

export function calculateHotTubInstallationCost(input: HotTubInstallationInput): HotTubInstallationResult {
    // Hot tub unit costs by type
    const tubCosts: Record<string, { low: number; high: number }> = {
        'inflatable': { low: 500, high: 1500 },
        'plug-and-play': { low: 2000, high: 4000 },
        'standard-acrylic': { low: 4000, high: 8000 },
        'luxury': { low: 8000, high: 18000 }
    };

    // Size modifiers
    const sizeModifiers: Record<string, number> = {
        '2-3': 0.85,
        '4-5': 1.0,
        '6-8': 1.25
    };

    // Electrical costs
    const electricalCosts: Record<string, { low: number; high: number }> = {
        'none': { low: 0, high: 0 },
        '110v': { low: 200, high: 500 },
        '220v': { low: 800, high: 2000 }
    };

    // Base preparation costs
    const basePrepCosts: Record<string, { low: number; high: number }> = {
        'existing': { low: 0, high: 0 },
        'concrete': { low: 800, high: 2500 },
        'reinforced-deck': { low: 1000, high: 3500 }
    };

    // Access difficulty modifiers
    const accessModifiers: Record<string, number> = {
        'easy': 1.0,
        'moderate': 1.10,
        'difficult': 1.25
    };

    // Calculate base tub cost with size modifier
    const baseTub = tubCosts[input.tubType];
    const sizeModifier = sizeModifiers[input.tubSize];
    const tubCostLow = Math.round(baseTub.low * sizeModifier);
    const tubCostHigh = Math.round(baseTub.high * sizeModifier);

    // Electrical costs
    const electrical = electricalCosts[input.electricalWork];
    const electricalCostLow = electrical.low;
    const electricalCostHigh = electrical.high;

    // Base preparation costs
    const basePrep = basePrepCosts[input.basePrep];
    const basePrepCostLow = basePrep.low;
    const basePrepCostHigh = basePrep.high;

    // Calculate extras
    let extrasLow = 0;
    let extrasHigh = 0;

    if (input.extras.cover) {
        extrasLow += 150;
        extrasHigh += 400;
    }
    if (input.extras.steps) {
        extrasLow += 100;
        extrasHigh += 300;
    }
    if (input.extras.delivery) {
        extrasLow += 500;
        extrasHigh += 1500;
    }

    // Get access modifier
    const accessModifier = accessModifiers[input.accessDifficulty];

    // Calculate subtotals before access modifier
    const subtotalLow = tubCostLow + electricalCostLow + basePrepCostLow + extrasLow;
    const subtotalHigh = tubCostHigh + electricalCostHigh + basePrepCostHigh + extrasHigh;

    // Apply access modifier to labor-related costs (everything except tub and extras)
    const laborLow = electricalCostLow + basePrepCostLow;
    const laborHigh = electricalCostHigh + basePrepCostHigh;
    const laborAdjustedLow = Math.round(laborLow * accessModifier);
    const laborAdjustedHigh = Math.round(laborHigh * accessModifier);

    // Final totals
    const totalLow = tubCostLow + laborAdjustedLow + extrasLow;
    const totalHigh = tubCostHigh + laborAdjustedHigh + extrasHigh;

    // Generate notes
    const sizeLabels: Record<string, string> = {
        '2-3': '2-3 person',
        '4-5': '4-5 person',
        '6-8': '6-8 person'
    };

    const electricalNotes: Record<string, string> = {
        'none': 'No electrical work required',
        '110v': 'Standard 110V outlet installation',
        '220v': 'Dedicated 220V circuit with breaker panel upgrade'
    };

    return {
        totalLow,
        totalHigh,
        tubCostLow,
        tubCostHigh,
        electricalCostLow: Math.round(electricalCostLow * accessModifier),
        electricalCostHigh: Math.round(electricalCostHigh * accessModifier),
        basePrepCostLow: Math.round(basePrepCostLow * accessModifier),
        basePrepCostHigh: Math.round(basePrepCostHigh * accessModifier),
        extrasCostLow: extrasLow,
        extrasCostHigh: extrasHigh,
        accessModifier,
        sizeNote: `${sizeLabels[input.tubSize]} hot tub`,
        electricalNote: electricalNotes[input.electricalWork]
    };
}
