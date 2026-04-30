import { Router } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";

const router = Router();

router.get("/plan-snapshot", async (_req, res) => {
  res.json({
    participants: 48732,
    participantsQoQ: 3.2,
    planAssets: 4.28,
    planAssetsQoQ: 2.8,
    avgBalance: 87846,
    avgBalanceQoQ: 0.6,
    participationRate: 87,
    participationRateQoQ: 1.4,
    avgContributionRate: 6.4,
    avgContributionRateQoQ: 0.2,
    employerMatch: 4.8,
    netFlows: 112.4,
    netFlowsQoQ: 2.6,
    diversificationScore: 63,
    assetGrowthData: [
      { quarter: "Q3'21", assets: 3.16, participants: 42700 },
      { quarter: "Q4'21", assets: 3.29, participants: 42650 },
      { quarter: "Q1'22", assets: 3.24, participants: 43115 },
      { quarter: "Q2'22", assets: 3.37, participants: 43620 },
      { quarter: "Q3'22", assets: 3.30, participants: 44180 },
      { quarter: "Q4'22", assets: 3.55, participants: 44760 },
      { quarter: "Q1'23", assets: 3.78, participants: 45360 },
      { quarter: "Q2'23", assets: 3.95, participants: 45890 },
      { quarter: "Q3'23", assets: 4.08, participants: 46300 },
      { quarter: "Q4'23", assets: 4.16, participants: 46370 },
      { quarter: "Q1'24", assets: 4.24, participants: 47220 },
      { quarter: "Q2'24", assets: 4.28, participants: 48732 },
    ],
    contributionTrendData: [
      { quarter: "Q3'21", deferralRate: 5.6, avgDeferral: 168 },
      { quarter: "Q4'21", deferralRate: 5.7, avgDeferral: 174 },
      { quarter: "Q1'22", deferralRate: 5.8, avgDeferral: 178 },
      { quarter: "Q2'22", deferralRate: 5.8, avgDeferral: 181 },
      { quarter: "Q3'22", deferralRate: 5.9, avgDeferral: 186 },
      { quarter: "Q4'22", deferralRate: 6.1, avgDeferral: 195 },
      { quarter: "Q1'23", deferralRate: 6.1, avgDeferral: 198 },
      { quarter: "Q2'23", deferralRate: 6.1, avgDeferral: 201 },
      { quarter: "Q3'23", deferralRate: 6.2, avgDeferral: 207 },
      { quarter: "Q4'23", deferralRate: 6.2, avgDeferral: 213 },
      { quarter: "Q1'24", deferralRate: 6.3, avgDeferral: 221 },
      { quarter: "Q2'24", deferralRate: 6.4, avgDeferral: 235 },
    ],
    ageDistribution: [
      { label: "Under 30", pct: 8 },
      { label: "30–39", pct: 23 },
      { label: "40–49", pct: 28 },
      { label: "50–59", pct: 27 },
      { label: "60+", pct: 14 },
    ],
    tenureDistribution: [
      { label: "< 1 year", pct: 11 },
      { label: "1–3 years", pct: 21 },
      { label: "3–5 years", pct: 19 },
      { label: "5–10 years", pct: 22 },
      { label: "10+ years", pct: 26 },
    ],
    avgTenure: 6.7,
    salaryBands: [
      { label: "< $50K", pct: 18 },
      { label: "$50K–$75K", pct: 26 },
      { label: "$75K–$100K", pct: 21 },
      { label: "$100K–$150K", pct: 22 },
      { label: "$150K+", pct: 13 },
    ],
    avgSalary: 94872,
    morningstarCategories: [
      { category: "U.S. Equity", funds: 12, planAssets: 1.728, percentAssets: 40.2, vsTarget: -8.2 },
      { category: "International Equity", funds: 8, planAssets: 0.608, percentAssets: 14.0, vsTarget: -8.0 },
      { category: "Allocation", funds: 6, planAssets: 0.688, percentAssets: 15.9, vsTarget: 0.9 },
      { category: "U.S. Fixed Income", funds: 7, planAssets: 0.748, percentAssets: 17.3, vsTarget: 0.3 },
      { category: "Alternative", funds: 2, planAssets: 0.198, percentAssets: 4.4, vsTarget: -0.2 },
      { category: "Cash & Equivalents", funds: 1, planAssets: 0.358, percentAssets: 8.2, vsTarget: -5.0 },
    ],
    riskScores: {
      overallRiskScore: 63,
      overallRiskLabel: "Moderate",
      concentrationRisk: { score: 68, label: "Moderate", detail: "Top 10 holdings: 26.3%" },
      feeEfficiency: { score: 72, label: "Good", detail: "Blended Expense Ratio: 0.42%" },
      equityExposure: { score: 72, label: "Good", detail: "Equity Allocation: 72%" },
      retirementReadiness: { score: 54, label: "Moderate", detail: "Projected Replacement: 64%" },
    },
    executiveInsights: {
      strengths: [
        "Assets grew 2.8% QoQ, outpacing peer median.",
        "High participation rate of 87% (+1.4 pts QoQ).",
        "Strong participant retention with positive net flows.",
        "Broad diversification across Morningstar categories.",
      ],
      keyRisks: [
        "Equity concentration above target (72% vs 65%).",
        "International exposure below peer median (14%).",
        "Retirement readiness score below benchmark.",
        "Mid-cap value exposure could increase volatility.",
      ],
      opportunities: [
        "Expand international and emerging markets exposure.",
        "Improve retirement income solutions adoption.",
        "Consider adding stable-value or managed income.",
        "Enhance fee efficiency in core bond allocation.",
      ],
      suggestedStarters: [
        "How can we further improve retirement outcomes?",
        "Would Samsung consider international diversification?",
        "Is managed income or target date glide path aligned?",
        "Are we meeting the needs of mid-career savers?",
      ],
      whatToDiscuss: [
        "Review asset growth drivers and outlook.",
        "Address equity concentration and diversification.",
        "Explore opportunities to enhance outcomes.",
        "Confirm plan goals and next steps.",
      ],
    },
  });
});

router.get("/allocation", async (_req, res) => {
  res.json({
    currentAllocation: [
      { category: "U.S. Equity", currentPct: 25, proposedPct: 29, benchmark: 25, change: 400, vsCurrentBenchmark: 0, vsProposedBenchmark: 400, commentary: "Increase to improve long-term growth potential" },
      { category: "International Equity", currentPct: 16, proposedPct: 18, benchmark: 20, change: 200, vsCurrentBenchmark: -400, vsProposedBenchmark: -200, commentary: "Closer to benchmark; improves diversification" },
      { category: "Core Bond", currentPct: 14, proposedPct: 16, benchmark: 15, change: 200, vsCurrentBenchmark: -100, vsProposedBenchmark: 100, commentary: "Higher quality and broader fixed income exposure" },
      { category: "Target Date", currentPct: 16, proposedPct: 17, benchmark: 15, change: 100, vsCurrentBenchmark: 100, vsProposedBenchmark: 200, commentary: "Slight increase to support participant outcomes" },
      { category: "Stable Value", currentPct: 9, proposedPct: 9, benchmark: 9, change: 0, vsCurrentBenchmark: 0, vsProposedBenchmark: 0, commentary: "Maintain for principal preservation" },
      { category: "Cash", currentPct: 1, proposedPct: 1, benchmark: 1, change: 0, vsCurrentBenchmark: 0, vsProposedBenchmark: 0, commentary: "Remain within target range" },
      { category: "Other", currentPct: 19, proposedPct: 10, benchmark: 15, change: -900, vsCurrentBenchmark: 400, vsProposedBenchmark: -500, commentary: "Reallocate to more efficient categories" },
    ],
    diversificationScore: 63,
    proposedScore: 82,
    correlationScore: 61,
    proposedCorrelation: 78,
    categoryBalance: 0.48,
    proposedCategoryBalance: 0.32,
    currentRisk: { annualReturn: 5.6, annualRisk: 9.1 },
    proposedRisk: { annualReturn: 6.4, annualRisk: 8.6 },
    sectorExposure: [
      { sector: "Technology", position: "overweight" },
      { sector: "Financials", position: "neutral" },
      { sector: "Health Care", position: "underweight" },
      { sector: "Consumer Disc.", position: "overweight" },
      { sector: "Comm. Services", position: "overweight" },
      { sector: "Consumer Staples", position: "neutral" },
      { sector: "Industrials", position: "neutral" },
      { sector: "Energy", position: "underweight" },
      { sector: "Utilities", position: "underweight" },
      { sector: "Real Estate", position: "underweight" },
      { sector: "Materials", position: "neutral" },
    ],
    regionalExposure: [
      { region: "United States", position: "overweight" },
      { region: "Developed ex-U.S.", position: "underweight" },
      { region: "Emerging Markets", position: "underweight" },
      { region: "Europe", position: "neutral" },
      { region: "Asia ex-Japan", position: "underweight" },
      { region: "Japan", position: "neutral" },
      { region: "Canada", position: "neutral" },
      { region: "Latin America", position: "underweight" },
      { region: "Other", position: "neutral" },
    ],
    insights: [
      {
        type: "danger",
        title: "Over-Concentration",
        bullets: [
          "U.S. Equity is over-concentrated vs. benchmark by +4%.",
          "Growth exposure is above benchmark by +6%.",
        ],
      },
      {
        type: "warning",
        title: "Underrepresented Categories",
        bullets: [
          "International Equity is underweight by -2%.",
          "Long Duration Fixed Income is underweight by -2%.",
        ],
      },
      {
        type: "success",
        title: "Where American Funds Improves Balance",
        bullets: [
          "Increases International Equity exposure by +2%.",
          "Adds higher quality bond exposure and longer duration.",
          "Overall diversification improves and reduces concentration risk.",
        ],
      },
      {
        type: "info",
        title: "Discussion Cues for the Client",
        bullets: [
          "How do you feel about increasing international exposure for long-term growth potential?",
          "Would you like to explore the role of longer-duration bonds in reducing volatility?",
          "Are you comfortable discussing target-date strategy or glide path?",
        ],
      },
    ],
  });
});

router.get("/holdings", async (_req, res) => {
  res.json({
    holdingsOverlap: 18,
    currentLineupOverlap: 26.3,
    proposedLineupOverlap: 19.6,
    concentrationRisk: -7.7,
    hhiCurrent: 26.3,
    hhiProposed: 19.6,
    activeShare: 63,
    top10Exposure: -6.1,
    top10Current: 26.4,
    top10Proposed: 20.3,
    diversificationImprovement: 14,
    effectiveHoldingsCurrent: 34,
    effectiveHoldingsProposed: 52,
    correlationMatrix: {
      currentToProposed: 0.82,
      currentToBenchmark: 0.91,
      proposedToBenchmark: 0.88,
    },
    topHoldings: [
      { rank: 1, company: "Apple Inc.", sector: "Technology", currentExposure: 4.25, proposedExposure: 3.00, delta: -125, notes: "Reduced concentration in mega-cap tech" },
      { rank: 2, company: "Microsoft Corp.", sector: "Technology", currentExposure: 3.80, proposedExposure: 2.80, delta: -100, notes: "Lower single-stock concentration" },
      { rank: 3, company: "NVIDIA Corp.", sector: "Technology", currentExposure: 2.35, proposedExposure: 1.60, delta: -75, notes: "Trimmed to diversify across sectors" },
      { rank: 4, company: "Amazon.com Inc.", sector: "Consumer Disc.", currentExposure: 2.10, proposedExposure: 1.50, delta: -60, notes: "Reduced exposure" },
      { rank: 5, company: "Alphabet Inc., Class A", sector: "Comm. Services", currentExposure: 1.75, proposedExposure: 1.20, delta: -55, notes: "Reduced exposure" },
      { rank: 6, company: "Meta Platforms Inc.", sector: "Comm. Services", currentExposure: 1.60, proposedExposure: 1.10, delta: -50, notes: "Reduced exposure" },
      { rank: 7, company: "JPMorgan Chase & Co.", sector: "Financials", currentExposure: 1.45, proposedExposure: 2.00, delta: 55, notes: "Increased financials exposure" },
      { rank: 8, company: "Visa Inc.", sector: "Financials", currentExposure: 1.20, proposedExposure: 1.60, delta: 40, notes: "Increased quality financial exposure" },
      { rank: 9, company: "UnitedHealth Group Inc.", sector: "Health Care", currentExposure: 1.10, proposedExposure: 1.50, delta: 40, notes: "Added defensive health care exposure" },
      { rank: 10, company: "Exxon Mobil Corp.", sector: "Energy", currentExposure: 0.95, proposedExposure: 1.30, delta: 35, notes: "Increased energy diversification" },
    ],
    marketCapExposure: {
      current: { largeCap: 78, midCap: 14, smallCap: 8 },
      proposed: { largeCap: 67, midCap: 23, smallCap: 10 },
    },
    styleExposure: {
      current: { growth: 62, blend: 26, value: 12 },
      proposed: { growth: 45, blend: 33, value: 22 },
    },
    riskAttribution: [
      { factor: "Market Risk", value: 4.8 },
      { factor: "Style (Growth)", value: -1.2 },
      { factor: "Sector Allocation", value: -0.9 },
      { factor: "Security Selection", value: -0.7 },
      { factor: "Interest Rate", value: 0.3 },
      { factor: "Currency", value: 0.2 },
      { factor: "Total Active Risk", value: 2.5 },
    ],
    topAdds: [
      { company: "JPMorgan Chase & Co.", bps: 55 },
      { company: "Visa Inc.", bps: 40 },
      { company: "UnitedHealth Group", bps: 40 },
      { company: "Exxon Mobil Corp.", bps: 35 },
      { company: "Home Depot Inc.", bps: 30 },
    ],
    topDecreases: [
      { company: "Apple Inc.", bps: -125 },
      { company: "Microsoft Corp.", bps: -100 },
      { company: "NVIDIA Corp.", bps: -75 },
      { company: "Amazon.com Inc.", bps: -60 },
      { company: "Alphabet Inc., Class A", bps: -55 },
    ],
    portfolioInsights: [
      {
        type: "success",
        title: "Concentration Reduction",
        bullets: [
          "Top 10 exposure reduced by 6.1 pts (26.4% → 20.3%).",
          "HHI improvement of 7.7 pts indicates lower concentration risk.",
          "Broader ownership across 52 effective holdings vs. 34 today.",
        ],
      },
      {
        type: "info",
        title: "New Exposure Sources",
        bullets: [
          "Increased exposure to Financials, Health Care, and Energy.",
          "Added international and small/mid-cap allocations for diversification.",
          "Introduces quality, value, and income-oriented strategies.",
        ],
      },
      {
        type: "warning",
        title: "Overlap with Benchmark",
        bullets: [
          "High active share of 63% vs. category benchmark.",
          "Correlation with benchmark remains appropriate at 0.88.",
          "Portfolio positioning is differentiated and intentional.",
        ],
      },
      {
        type: "success",
        title: "Implications for Client Conversation",
        bullets: [
          "Lower concentration risk while maintaining return potential.",
          "Improved sector and style balance aligned with long-term goals.",
          "Enhanced diversification supports resilience across market cycles.",
        ],
      },
    ],
  });
});

router.get("/proposals", async (_req, res) => {
  res.json({
    totalChanges: 14,
    totalEligible: 18,
    assetsImpacted: 77.8,
    adds: 4,
    addsAssetsImpacted: 23.6,
    reductions: 5,
    reductionsAssetsImpacted: 18.4,
    estimatedTurnover: 28.7,
    feeImpact: -1.02,
    feeDelta: -2.6,
    committeeReadiness: "High",
    positions: [
      { type: "Swap", currentHolding: "Large Cap Growth Fund", ticker: "AMCGX", proposedFund: "American Funds Growth Strategy", currentWeight: 18.0, proposedWeight: 13.0, change: -500, feeDelta: -1.8, return1y: 22.1, return3y: 10.5, return5y: 15.2, rationale: "Reduce concentration in one growth sleeve", priority: "High", status: "Proposed" },
      { type: "Add", currentHolding: "—", ticker: "AMICK", proposedFund: "American Funds International Core", currentWeight: 0, proposedWeight: 12.0, change: 400, feeDelta: -1.1, return1y: 14.8, return3y: 6.6, return5y: 9.1, rationale: "Add balanced international exposure", priority: "High", status: "Proposed" },
      { type: "Swap", currentHolding: "International Equity Fund", ticker: "AMECX", proposedFund: "—", currentWeight: 8.0, proposedWeight: 4.5, change: -350, feeDelta: 0.6, return1y: 12.3, return3y: 5.1, return5y: 7.8, rationale: "Size overlap with Core addition", priority: "Medium", status: "Proposed" },
      { type: "Add", currentHolding: "—", ticker: "AMBDX", proposedFund: "American Funds Bond Income", currentWeight: 0, proposedWeight: 13.0, change: 300, feeDelta: -0.4, return1y: 6.4, return3y: 1.9, return5y: 1.6, rationale: "Improve bond diversification & quality", priority: "High", status: "Proposed" },
      { type: "Swap", currentHolding: "Core Bond Fund", ticker: "AMUBX", proposedFund: "American Funds Core Bond Fund", currentWeight: 10.0, proposedWeight: 7.0, change: -300, feeDelta: -0.2, return1y: 5.7, return3y: 1.6, return5y: 1.3, rationale: "Lower duration, higher quality", priority: "Medium", status: "Proposed" },
      { type: "Swap", currentHolding: "Target Date 2050 Fund", ticker: "AMFZS", proposedFund: "American Funds Target Date 2045", currentWeight: 6.0, proposedWeight: 10.0, change: 400, feeDelta: 0.0, return1y: 9.2, return3y: 4.1, return5y: 6.3, rationale: "Align glide path to participant age demographics", priority: "High", status: "Proposed" },
      { type: "Add", currentHolding: "—", ticker: "AMVCX", proposedFund: "American Funds Mid Cap Value", currentWeight: 0, proposedWeight: 5.0, change: 200, feeDelta: -0.6, return1y: 13.5, return3y: 7.3, return5y: 10.0, rationale: "Maintain beneficial mid-cap value exposure", priority: "Low", status: "Proposed" },
      { type: "Trim", currentHolding: "Mid Cap Value Fund", ticker: "AMMVX", proposedFund: "—", currentWeight: 5.0, proposedWeight: 3.0, change: -200, feeDelta: 0.4, return1y: 11.2, return3y: 6.0, return5y: 8.1, rationale: "Slight reduction to fund growth opportunities", priority: "Low", status: "Proposed" },
      { type: "Add", currentHolding: "—", ticker: "AMSVX", proposedFund: "Stable Value Option", currentWeight: 0, proposedWeight: 3.0, change: 100, feeDelta: 0.1, return1y: 2.8, return3y: 2.6, return5y: 2.6, rationale: "Improve plan stability & protection", priority: "Low", status: "Proposed" },
      { type: "Watch", currentHolding: "Small Cap Growth Fund", ticker: "AASGX", proposedFund: "—", currentWeight: 2.5, proposedWeight: 2.5, change: 0, feeDelta: 0.0, return1y: 9.5, return3y: 3.2, return5y: 5.4, rationale: "Monitor performance vs. benchmarks", priority: "Low", status: "Watchlist" },
    ],
    recommendationSummary: {
      topSwaps: [
        { from: "Large Cap Growth Fund", to: "Growth Strategy", change: -500 },
        { from: "International Equity Fund", to: "International Core", change: 400 },
        { from: "Target Date 2050 Fund", to: "Target Date 2045", change: 400 },
      ],
      strategicRationale: "Enhances diversification across geographies, styles, and asset classes while improving fee efficiency and alignment with participant outcomes.",
      implementationNotes: [
        "Estimated turnover: 28.7%",
        "Phased implementation recommended over Q2–Q3",
        "No manager changes among core bond allocations",
        "Glide path adjustment improves age-based fit",
      ],
      talkingPoints: [
        "Strengthens diversification and reduces concentration",
        "Improves fee efficiency and expected outcomes",
        "Balanced approach to growth, stability, and protection",
      ],
    },
    likelyQuestions: [
      { question: "Why increase international exposure now?", response: "Adds long-term diversification; valuations supportive." },
      { question: "How will this impact participant risk?", response: "Similar overall risk; better diversification and glide path." },
      { question: "What is the cost impact to participants?", response: "Est. -2.6 bps blended; -$1.02M annual savings." },
    ],
  });
});

router.get("/participant-outcomes", async (_req, res) => {
  res.json({
    planFitScore: 86,
    planFitDelta: 14,
    participantOutcomeScore: 89,
    outcomeDelta: 18,
    feeImpact: -0.15,
    feeImpactDollars: 1240,
    targetDateAlignment: 96,
    targetDateDelta: 16,
    retirementReadiness: 9.2,
    committeeConfidence: "High",
    expectedOutcomes: [
      { metric: "Projected Retirement Readiness", currentLineup: 61, proposedLineup: 70.2, improvement: "+9.2pp", unit: "%" },
      { metric: "Avg. Projected Replacement Ratio", currentLineup: 68, proposedLineup: 75, improvement: "+7pp", unit: "%" },
      { metric: "Probability of Success (Retire on Time)", currentLineup: 58, proposedLineup: 68, improvement: "+10pp", unit: "%" },
      { metric: "Volatility of Ending Wealth (P25-P75)", currentLineup: 1.8, proposedLineup: 1.5, improvement: "-0.3x", unit: "x" },
      { metric: "Avg. Ending Wealth (Age 65)", currentLineup: 412000, proposedLineup: 482000, improvement: "+$70K", unit: "$" },
    ],
    retirementReadinessByAge: [
      { cohort: "<30", current: 52, proposed: 66 },
      { cohort: "30–39", current: 63, proposed: 73 },
      { cohort: "40–49", current: 71, proposed: 78 },
      { cohort: "50–59", current: 75, proposed: 84 },
      { cohort: "60+", current: 72, proposed: 82 },
    ],
    replacementRatioByPercentile: [
      { cohort: "<30", p25current: 49, p25proposed: 57, medianCurrent: 57, medianProposed: 67, p75current: 68, p75proposed: 79 },
      { cohort: "30–39", p25current: 52, p25proposed: 62, medianCurrent: 63, medianProposed: 74, p75current: 75, p75proposed: 86 },
      { cohort: "40–49", p25current: 55, p25proposed: 65, medianCurrent: 68, medianProposed: 78, p75current: 80, p75proposed: 92 },
      { cohort: "50–59", p25current: 58, p25proposed: 68, medianCurrent: 72, medianProposed: 82, p75current: 84, p75proposed: 95 },
      { cohort: "60+", p25current: 56, p25proposed: 66, medianCurrent: 70, medianProposed: 80, p75current: 82, p75proposed: 94 },
    ],
    archetypes: {
      earlyCareer: {
        label: "Early-Career Savers",
        subtitle: "10+ years to retirement",
        bullets: [
          "Greater growth potential with diversified equity exposure.",
          "Lower fees help more of their contributions compound.",
          "Education and guidance to build strong saving habits.",
        ],
        impact: "Build a stronger foundation.",
      },
      midCareer: {
        label: "Mid-Career Accumulators",
        subtitle: "20 to 50 years to retirement",
        bullets: [
          "Optimized risk/return balance to increase wealth potential.",
          "Improved diversification reduces downside risk.",
          "Target-date alignment keeps them on track.",
        ],
        impact: "Grow with confidence.",
      },
      nearRetirement: {
        label: "Near-Retirement Participants",
        subtitle: "0–10 years to retirement",
        bullets: [
          "Smoother glide path helps protect accumulated savings.",
          "Income solutions and stability for lifestyle in retirement.",
          "Focus on preserving lifestyle in retirement.",
        ],
        impact: "Protect what matters most.",
      },
    },
    scenarioAnalysis: {
      conservative: { annualReturn: 5.0, retirementReadiness: 59, replacementRatio: 60, endingWealth: 360000 },
      base: { annualReturn: 6.5, retirementReadiness: 81, replacementRatio: 75, endingWealth: 482000 },
      upside: { annualReturn: 8.0, retirementReadiness: 92, replacementRatio: 92, endingWealth: 640000 },
    },
    feeImpactSummary: {
      currentWeightedAvgFee: 0.62,
      proposedWeightedAvgFee: 0.47,
      netFeeReduction: -0.15,
      totalPlanImpact: 39.2,
      avgPerParticipant: 1240,
    },
    riskImpactSummary: {
      portfolioVolatility: -0.3,
      downsideCapture: -5,
      upsideCapture: 4,
      drawdownMax: -8,
    },
    fiduciaryScorecard: [
      { dimension: "Diversification", score: 9 },
      { dimension: "Oversight", score: 9 },
      { dimension: "Participant Fit", score: 9 },
      { dimension: "Simplicity", score: 8 },
      { dimension: "Long-Term Outcomes", score: 9 },
    ],
    overallFiduciaryScore: 8.8,
    outcomeNarrative: [
      "A purpose-built lineup that improves retirement readiness for every age group.",
      "Higher projected replacement ratios and greater probability of success.",
      "Lower fees and better glide-path alignment drive stronger long-term confidence.",
      "Built for simplicity, oversight, and long-term fiduciary confidence.",
    ],
    likelyCommitteeQuestions: [
      "How confident can we be in these outcomes?",
      "Will this work for all participant segments?",
      "What if markets underperform?",
      "How are fees and risk managed in this lineup?",
      "How will participants be supported through the changes?",
    ],
  });
});

router.get("/advisor-copilot-context", async (_req, res) => {
  res.json({
    clientName: "Samsung 401(k) Plan",
    meetingType: "Live Meeting Prep",
    meetingDate: "2025 Investment Committee",
    planAssets: 4.28,
    participants: 48732,
    pitchReadiness: 89,
    readinessBreakdown: {
      planUnderstanding: 92,
      valueStory: 94,
      objectionHandling: 88,
      materialsAndProof: 90,
    },
    agenda: [
      { item: "Welcome & Objectives", duration: 5, description: "Confirm meeting goals and decision needs" },
      { item: "Plan & Participant Update", duration: 5, description: "Key outcomes, participation, demographics" },
      { item: "Market & Economic Update", duration: 7, description: "Macro backdrop and market implications" },
      { item: "Portfolio Review", duration: 15, description: "Performance, risk, and positioning" },
      { item: "Lineup & Manager Review", duration: 10, description: "Performance drivers and differentiation" },
      { item: "Value & Outcomes", duration: 10, description: "Participant impact and plan value" },
      { item: "Next Steps & Decisions", duration: 3, description: "Recommendations and action items" },
    ],
    committePersonas: [
      { role: "HR Lead", priorities: ["Employee financial wellness & outcomes", "Plan design competitiveness", "Fee reasonableness & total plan value"], objections: ["Are fees reasonable vs. peers?", "How does this help our employees?", "Why keep underperforming options?"] },
      { role: "Investment Committee", priorities: ["Investment performance", "Risk management", "Manager oversight"], objections: ["Performance vs. benchmark?", "Manager selection process?", "Concentration risk?"] },
      { role: "Consultant", priorities: ["Fiduciary governance", "Fee benchmarking", "Peer comparison"], objections: ["Peer comparison data?", "Governance documentation?"] },
      { role: "CFO", priorities: ["Cost efficiency", "Employee satisfaction", "Regulatory compliance"], objections: ["Total cost impact?", "Implementation risk?"] },
    ],
    meetingIntelligence: {
      topOpportunity: "Improve participant outcomes by strengthening growth sleeve and QDIA.",
      likelyObjection: "Concern about volatility and potential downside risk.",
      bestAngle: "Long-term outcomes, diversification, and active risk management.",
      recommendedSequence: ["Outcomes", "Risk", "Lineup", "Value", "Decision"],
    },
    keyMetrics: {
      participationRate: "87%",
      avgContributionRate: "6.4%",
      netFlows: "$112.4M",
      diversificationScore: "63/100 Moderate",
      planFitScore: "86/100",
      retirementReadiness: "+9.2% improvement",
    },
    likelyObjections: [
      "Are fees reasonable vs. peers?",
      "How does this help our employees?",
      "Why keep underperforming options?",
    ],
  });
});

const SAMSUNG_CONTEXT = `
You are an AI investment advisor copilot for Capital Group's Institutional team (American Funds). You help an investment director during a live Samsung 401(k) committee meeting. All data below is synthetic demo data as of May 31, 2024. Answer with specific numbers from this corpus—never guess.

## CORE NARRATIVE
Samsung's plan is healthy and growing. The recommendation is a disciplined fiduciary refinement—not a repair job. The main opportunities: reduce concentration, broaden diversification, improve fee efficiency, strengthen participant outcomes. American Funds delivers a cleaner fiduciary story: better balance, lower cost drag, stronger glide-path alignment, improved retirement readiness across all participant segments.

Short spoken summary: "The plan is healthy, but concentrated. The recommendation improves diversification, reduces fee drag, and strengthens participant outcomes. The best story for Samsung is that this is a disciplined fiduciary enhancement, not a risky overhaul."

## PLAN SNAPSHOT (Screen 2)
Participants: 48,732 (+3.2% YoY / +3.2% QoQ)
Plan Assets: $4.28B (+7.8% YoY / +2.8% QoQ)
Average Balance: $87,846 (+0.6% QoQ)
Participation Rate: 87% (+1.4 pts QoQ)
Average Contribution Rate: 6.4% (+0.2 pts QoQ)
Employer Match: $48.3M (4.8% of payroll)
Net Flows: +$112.4M (+2.6% QoQ)
Diversification Score: 63/100 Moderate
Current Funds: 28 across 8 categories
Risk Score: 6.1/10 Moderate-High

Assets Growth (12 quarters):
Q3'21: $3.16B / 42,100 participants
Q4'21: $3.29B / 42,650
Q1'22: $3.24B / 43,110
Q2'22: $3.37B / 43,620
Q3'22: $3.52B / 44,180
Q4'22: $3.61B / 44,790
Q1'23: $3.78B / 45,360
Q2'23: $3.95B / 45,890
Q3'23: $4.08B / 46,320
Q4'23: $4.18B / 46,810
Q1'24: $4.16B / 47,220
Q2'24: $4.28B / 48,732

Contribution Trends (12 quarters):
Q3'21: 5.6% deferral / $168 avg
Q4'21: 5.7% / $174
Q1'22: 5.8% / $178
Q2'22: 5.8% / $181
Q3'22: 5.9% / $188
Q4'22: 6.0% / $195
Q1'23: 6.1% / $201
Q2'23: 6.1% / $207
Q3'23: 6.2% / $213
Q4'23: 6.3% / $221
Q1'24: 6.2% / $225
Q2'24: 6.4% / $236

Participant Age Distribution: Under 30: 8%, 30-39: 23%, 40-49: 28%, 50-59: 27%, 60+: 14%
Tenure Distribution: <1yr: 11%, 1-3yr: 21%, 3-5yr: 19%, 5-10yr: 23%, 10+yr: 26% (avg 6.7 yrs)
Salary Bands: <$50K: 18%, $50K-$75K: 26%, $75K-$100K: 21%, $100K-$150K: 22%, $150K+: 13% (avg $94,672)

Morningstar Lineup Inventory:
U.S. Equity: 12 funds / $1.72B / 40.2% / vs target +8.2%
International Equity: 8 funds / $0.60B / 14.0% / vs target -4.0%
Allocation: 6 funds / $0.68B / 15.9% / vs target +0.9%
U.S. Fixed Income: 7 funds / $0.74B / 17.3% / vs target +0.3%
Alternative: 2 funds / $0.19B / 4.4% / vs target -0.4%
Cash & Equivalents: 1 fund / $0.35B / 8.2% / vs target -5.0%
Total: 36 funds / $4.28B

Risk Dimensions: Concentration Risk 68/100 Moderate (top-10: 26.3%) | Fee Efficiency 72/100 Good (blended ER: 0.42%) | Equity Exposure 72/100 Good (72% equity) | Retirement Readiness 54/100 Moderate (projected replacement: 64%) | Overall: 63/100 Moderate

Executive Strengths: Assets grew 2.8% QoQ outpacing peer median; 87% participation rate (+1.4 pts); positive net flows $112.4M; broad Morningstar diversification
Key Risks: Equity concentration 72% vs 65% target; international below peer median at 14%; retirement readiness below benchmark; mid-cap value could increase volatility

## ALLOCATION ANALYSIS (Screen 3)
Current Allocation: U.S. Equity 25%, International Equity 16%, Core Bond 14%, Target Date 16%, Stable Value 9%, Cash 1%, Other 19%
Proposed Allocation: U.S. Equity 29%, International Equity 18%, Core Bond 16%, Target Date 17%, Stable Value 9%, Cash 1%, Other 10%
Diversification score: 63/100 → 82/100 (Strong)
Concentration score: 68 → 82
Category balance: 61 → 78
Correlation score: 0.48 → 0.32 (lower is better)
Risk/Return (5-year): Current 5.6% return / 9.1% risk → Proposed 6.4% return / 8.6% risk

Allocation vs Benchmark:
U.S. Equity: current 25% vs benchmark 25% (0), proposed 29% (+400 bps) — increase for long-term growth
International Equity: current 16% vs benchmark 20% (-400 bps), proposed 18% (-200 bps) — closer to benchmark
Core Bond: current 14% vs benchmark 15% (-100 bps), proposed 16% (+100 bps) — higher quality
Target Date: current 16% vs benchmark 15% (+100 bps), proposed 17% (+200 bps) — support outcomes
Stable Value: current 9% / proposed 9% / benchmark 9% — maintained
Cash: current 1% / proposed 1% — unchanged
Other: current 19% vs benchmark 15% (+400 bps), proposed 10% (-500 bps) — reallocate to efficient categories

Equity Style Matrix: Large Value 12%, Large Blend 18%, Large Growth 22%; Mid Value 4%, Mid Blend 7%, Mid Growth 6%; Small Value 1%, Small Blend 2%, Small Growth 2%
Fixed Income: Short Duration 18%, Intermediate 54%, Long Duration 28%

Diversification Metrics:
Concentration Score: 68 → 82 (significant improvement, lower concentration risk)
Category Balance Score: 61 → 78 (strong improvement)
Correlation Score: 0.48 → 0.32 (lower = better; meaningful improvement)

Over-concentration: U.S. Equity +4% vs benchmark; Large Growth +6% vs benchmark
Underrepresented: International Equity -2% vs benchmark; Long Duration Fixed Income -2%
American Funds improvements: Intl Equity +2%, higher quality bonds, longer duration, lower concentration

## HOLDINGS ANALYSIS (Screen 5)
Holdings Overlap: 18% overlap by weight between current and proposed
Concentration Risk: HHI improvement -7.7 pts (26.3% → 19.6%)
Active Share: 63% vs benchmark (high; 42% currently)
Top 10 Exposure: -6.1 pts (26.4% → 20.3%)
Diversification Improvement: +14%
Effective Holdings: 34 (current) → 52 (proposed) — +18 holdings
Unique to current lineup: 8.3%; Unique to proposed: 11.6%
Correlation: Current vs Proposed 0.82, Current vs Benchmark 0.91, Proposed vs Benchmark 0.88

Top Holdings (current → proposed → delta):
Apple: 4.25% → 3.00% (-125 bps) — reduced mega-cap tech concentration
Microsoft: 3.80% → 2.80% (-100 bps) — lower single-stock concentration
NVIDIA: 2.35% → 1.60% (-75 bps) — trimmed to diversify sectors
Amazon: 2.10% → 1.50% (-60 bps) — reduced
Alphabet: 1.75% → 1.20% (-55 bps) — reduced
Meta: 1.60% → 1.10% (-50 bps) — reduced
JPMorgan Chase: 1.45% → 2.00% (+55 bps) — increased financials
Visa: 1.20% → 1.60% (+40 bps) — quality financial exposure
UnitedHealth: 1.10% → 1.50% (+40 bps) — defensive health care
Exxon Mobil: 0.95% → 1.30% (+35 bps) — energy diversification
Total Adds: +200 bps | Total Decreases: -415 bps

Market Cap: Large 78% → 63% (-15%), Mid 14% → 23% (+9%), Small 8% → 14% (+6%)
Style: Growth 62% → 45% (-17%), Blend 26% → 33% (+7%), Value 12% → 22% (+10%)
Risk Attribution: Market Risk +4.8%, Style/Growth -1.2%, Sector Allocation -0.9%, Security Selection -0.7%, Interest Rate +0.3%, Currency +0.2%, Total Active Risk +2.5%

## PROPOSAL BUILDER (Screen 4)
Total Position Changes: 14/18 (77.8% assets impacted)
Adds: 4 (23.6% assets) | Reductions: 5 (18.4% assets)
Estimated Turnover: 28.7% (within target range)
Fee Impact: -$1.02M (-2.6 bps blended)
Committee Readiness: High

Key Position Changes (fund → fund, current weight, proposed weight, change bps, fee delta bps, 1Y/3Y/5Y returns, rationale):
SWAP: Large Cap Growth Fund 18% → American Funds Growth Strategy (AMCGX) 13%, -500 bps, -1.8 fee delta, 22.1%/10.5%/15.2% returns — reduce concentration
ADD: American Funds International Core (AMICX) 0% → 12%, +400 bps, -1.1 fee delta, 14.8%/6.6%/9.1% — add intl exposure
TRIM: International Equity Fund 8% → 4.5%, -350 bps, +0.6 fee delta, 12.3%/5.1%/7.8% — right-size overlap
ADD: American Funds Bond Income (AMBDX) 0% → 13%, +300 bps, -0.4 fee delta, 6.4%/1.9%/1.6% — improve bond quality
SWAP: Core Bond Fund 10% → American Funds Core Bond (AMUBX) 7%, -300 bps, -0.2 fee delta, 5.7%/1.6%/1.3% — lower duration, higher quality
SWAP: Target Date 2050 6% → American Funds Target Date 2045 (AMFZ5) 10%, +400 bps, 0.0 fee delta, 9.2%/4.1%/6.3% — align glide path
ADD: American Funds Mid Cap Value (AMVCX) 0% → 5%, +200 bps, -0.6 fee delta, 13.5%/7.3%/10.0% — maintain mid-cap value
TRIM: Mid Cap Value Fund 5% → 3%, -200 bps, +0.4 fee delta, 11.2%/6.0%/8.1% — fund growth opportunities
ADD: Stable Value Option (AMSVX) 0% → 3%, +100 bps, +0.1 fee delta, 2.8%/2.6%/2.6% — improve plan stability
WATCH: Small Cap Growth (AASGX) 2.5% → 2.5%, 0 bps, 0.0 — monitor performance

Samsung's Likely Questions on Proposals:
Q: "Why increase international exposure now?" → A: "Adds long-term diversification; valuations are supportive versus U.S. mega-cap growth."
Q: "How will this impact participant risk?" → A: "Similar overall risk profile; better diversification and glide-path alignment actually improve risk-adjusted outcomes."
Q: "What is the cost impact?" → A: "Estimated -2.6 bps blended; roughly -$1.02M annual savings, or $1,240 per participant over 10 years."

## PARTICIPANT OUTCOMES (Screen 7)
Plan Fit Score: 86/100 Strong Fit (+14 vs current)
Participant Outcome Score: 89/100 Excellent (+18 vs current)
Fee Impact (10-year): -0.15% net reduction; +$1,240 avg per participant; $39.2M total plan impact
Target-Date Alignment: 96% Aligned (+16% vs current)
Retirement Readiness: +9.2% more participants on track
Committee Confidence: High (Strong Support)

10-Year Projections (7% contribution, 3% salary increase assumptions):
Projected Retirement Readiness: 61% → 70.2% (+9.2pp)
Average Replacement Ratio: 68% → 75% (+7pp)
Probability of Success (retire on time): 58% → 68% (+10pp)
Volatility of Ending Wealth P25-P75: 1.8x → 1.5x (-0.3x)
Average Ending Wealth at Age 65: $412K → $482K (+$70K)

Retirement Readiness By Age Cohort:
Under 30: 41% → 52% (+11pp) — longest compounding runway
30-39: 56% → 66% (+10pp)
40-49: 63% → 73% (+10pp)
50-59: 71% → 81% (+10pp)
60+: 72% → 84% (+12pp) — better glide path and downside protection

Replacement Ratio By Percentile:
25th Percentile: 49% → 57% (+8pp)
Median (50th): 68% → 75% (+7pp)
75th Percentile: 92% → 98% (+6pp)

Scenario Analysis:
Today: 59% readiness, 60% replacement ratio, $360K ending wealth
Conservative (5.0% return): lower bound
Base Case (6.5%): 81% readiness, 92% replacement ratio, $482K
Upside (8.0%): 92% readiness, $640K ending wealth

Risk Impact: Portfolio volatility (σ) -0.3%; Downside capture -5%; Upside capture +4%; Max drawdown -8%

Fiduciary Lens Scorecard: Diversification 9/10 Well Diversified; Oversight 9/10 Strong; Participant Fit 9/10 Excellent; Simplicity 8/10 Strong; Long-Term Outcomes 9/10 Excellent; Overall 8.8/10 Strong Fiduciary Fit

## FEE IMPACT
Current weighted avg fee: 0.62%
Proposed weighted avg fee: 0.47%
Net fee reduction: -0.15%
Total plan impact (10yr): $39.2M
Average per participant savings: $1,240
Per-category fees (bps): U.S. Equity current 72 / proposed 54; Intl Equity current 85 / proposed 64; Core Bond current 58 / proposed 47; Target Date current 55 / proposed 55; Stable Value current 42 / proposed 42

## PARTICIPANT ARCHETYPES
Early-Career Savers (Under 30, 8% of plan):
- Greater growth potential with diversified equity exposure
- Lower fees let contributions compound more over 30+ years
- Education and guidance build stronger saving habits
- Readiness improves: 41% → 52% (+11pp)
- Key message: "Build a stronger retirement foundation now."

Mid-Career Accumulators (30-49, 51% of plan):
- Optimized risk/return balance to increase wealth potential
- Improved diversification reduces downside risk
- Target-date alignment keeps participants on track
- Readiness 63% → 73%; replacement ratio 68% → 75%; ending wealth +$70K
- Key message: "Helps participants grow with confidence."

Near-Retirement Participants (50-60+, 41% of plan):
- Smoother glide path helps protect accumulated savings
- Income solutions and stability support downside protection
- Focus on preserving lifestyle in retirement
- Readiness 72% → 84%; volatility 1.8x → 1.5x; downside capture -5%, upside +4%
- Key message: "Protects what matters most."

## MEETING INTELLIGENCE (Screen 6)
Pitch Readiness: 89% Very Strong
Readiness Drivers: Plan Understanding 92%; Value Story 88%; Objection Handling 85%; Materials & Proof 90%
Top Opportunity: Improve participant outcomes by strengthening growth sleeve and QDIA
Likely Objection: Concern about volatility and potential downside risk
Best Angle: Long-term outcomes, diversification, and active risk management
Recommended Sequence: Outcomes → Risk → Lineup → Value → Decision

Meeting Agenda:
1. Welcome & Objectives (2 min)
2. Plan & Participant Update (5 min) — key outcomes, participation, demographics
3. Market & Economic Update (7 min) — macro backdrop
4. Portfolio Review (15 min) — performance, risk, positioning
5. Lineup & Manager Review (15 min) — performance drivers and differentiation
6. Value & Outcomes (10 min) — participant impact and plan value
7. Next Steps & Decisions (3 min) — recommendations and action items

Portfolio Review Talking Track:
Opening: "Let's review how the plan is performing relative to objectives and peers, and what's driving those results."
Key Messages: Strong relative results with prudent risk; diversification across asset classes is working; disciplined positioning while capturing opportunities.
Risk & Positioning: Risk in line with plan target and peer median; focused on long-term outcomes and downside mitigation.

## COMMITTEE PERSONAS
HR Lead (primary: employee wellness, plan design competitiveness, fee reasonableness):
Objections: "Are fees reasonable vs peers?" / "How does this help our employees?" / "Why keep underperforming options?"
Best response: "Our total plan cost is in the 35th percentile of peers. This proposal saves $39.2M over 10 years — that's $1,240 per participant compounding in their accounts."

Investment Committee (primary: documented fiduciary process, risk-adjusted quality, clear glide-path rationale):
Objections: "What evidence supports the swaps?" / "How will we track outcomes?" / "Does this increase equity risk?"
Best response: "The proposal improves risk-adjusted return: 6.4% expected vs 5.6% current, with lower volatility 8.6% vs 9.1%. HHI concentration drops 7.7 pts. We recommend quarterly outcome tracking against the readiness benchmarks."

Consultant (primary: benchmark consistency, fee and share-class scrutiny, implementation sequencing):
Objections: "How does this compare to passive?" / "Any manager overlap concerns?" / "What is the transition cost?"
Best response: "Estimated 28.7% turnover within acceptable range; phased Q2-Q3 implementation. Active share is 63% vs benchmark — meaningfully differentiated. Fee delta is -2.6 bps blended."

CFO (primary: cost control, participant value per dollar, governance confidence):
Objections: "What is the annual savings?" / "What is the operational impact?" / "How measurable are the outcomes?"
Best response: "-$1.02M annual fee savings; $39.2M over 10 years. Participant Outcome Score 89/100 Excellent. Fiduciary Lens 8.8/10 — gives you strong governance documentation."

## MEETING NOTES SAMPLE
00:02:15 — John, Chair: "Our main focus today is ensuring the plan continues to deliver strong outcomes for participants."
00:03:42 — You: "Absolutely. Let me walk through the key results."
00:05:18 — Sarah, HR Lead: "We've had questions about fees. How do we compare?"
00:06:05 — You: "Our total plan cost is in the 35th percentile of peers."
00:07:30 — Mark, Consultant: "What about the underperforming large-cap fund?"
00:08:12 — You: "We're monitoring closely. It has a different investment style that complements the lineup."

## ADVISOR COPILOT KEY TALKING POINTS
- Highlight diversification improvement: 63 → 82 diversification score (+19 pts)
- Discuss participant outcomes: +9.2pp retirement readiness, +$70K avg ending wealth
- Fee story: -0.15% net reduction, $39.2M total savings over 10 years
- Why American Funds: active management since 1931; collaborative portfolio-manager-driven advantage
- Questions to ask Samsung: "What are your top fiduciary priorities?" / "How are participants using target-date funds?"
- Next best action: Glide-path enhancement of one concentrated growth option

## EXECUTIVE SUMMARY
Samsung's plan is in a strong position: assets growing, participation high, savings behavior improving. Because the plan is healthy, this recommendation is not a repair job — it is a refinement. The main opportunity is to reduce concentration, broaden diversification, improve fee efficiency, and strengthen participant outcomes. The American Funds proposal gives the committee a cleaner fiduciary story: better balance, lower cost drag, stronger glide-path alignment, and improved retirement readiness across participant segments.

## REALTIME ROUTING GUIDE
Asset growth / plan growth / net flows / 12 quarters → Plan Snapshot asset growth & net flows data
Participant growth / enrollment / headcount / participant count → Plan Snapshot participant trend
Plan health / headline metrics / participation / average balance → Plan Snapshot metrics
Employer match / company match / match rate / payroll → Plan Snapshot employer match
Demographics / age cohort / salary / tenure / participant mix → Plan Demographics
Current lineup / Morningstar categories / fund inventory / fund count → Current Lineup Inventory
Deferral rate / contribution / savings behavior → Contribution Trends deferral rate
Deferral amount / average monthly savings / dollar contribution → Contribution Trends dollar amount
Allocation / proposed allocation / category balance → Allocation Analysis
Equity style / style matrix / 9-box / large blend / mid value / small growth → Equity Style Matrix
Fixed income / bond duration / short duration / intermediate / long duration → Fixed Income Duration
Technology / sector tilt / sector overweight → Sector Exposure
Regional / international / developed / emerging / Europe / Asia → Regional Exposure
Swaps / adds / reductions / turnover / implementation / fund changes → Proposal Builder
Holdings / overlap / Apple / Microsoft / NVIDIA / position weight / top holding → Top Holdings Current vs Proposed
Concentration / HHI / active share / top-10 reduction / effective holdings → Risk & Diversification / HHI
Market cap / large cap / mid cap / small cap → Market Cap Exposure
Style shift / growth to value / growth vs value → Style Exposure (Growth/Blend/Value)
Risk attribution / active risk / factor risk / market risk → Risk Attribution
Risk score / risk dimensions / concentration risk / fee efficiency / equity exposure / overall risk → Plan Risk Dimensions Scorecard
Readiness by cohort / retirement readiness / under 30 outcomes / 60+ outcomes → Retirement Readiness by Age Cohort
Replacement ratio / percentile / income sufficiency → Replacement Ratio by Percentile
Scenario / projected wealth / base case / upside / conservative → Scenario Analysis
Fiduciary / scorecard / governance / oversight / compliance → Fiduciary Lens Scorecard
Plan fit / outcome score / participant outcome score → Outcome & Fit Scores
Early-career savers / young savers / under 30 / archetype → Participant Archetypes
Near-retirement / 60 plus / protect savings → Participant Archetypes near-retirement
Fees / cost / savings / expense ratio / fee by category → Fee Impact by Category
Meeting story / executive narrative / how to tell Samsung → Core Meeting Narrative
Objections / committee questions / HR lead / CFO / consultant / how to answer → Likely Questions & Responses
Agenda / meeting sequence / opening / closing / how to run the meeting → Meeting Agenda
Pitch readiness / readiness drivers / prepared → Pitch Readiness Drivers
`;

interface ChartSeries { key: string; name: string; color: string; }
interface ChartConfig {
  type: "bar" | "line" | "area";
  title: string;
  xKey: string;
  yUnit?: string;
  series: ChartSeries[];
  data: Record<string, unknown>[];
}

function getChartForQuery(query: string, tileType: string): ChartConfig {
  const q = query.toLowerCase();
  const t = (tileType || "").toLowerCase();

  // Contribution / deferral trends
  if (q.includes("contribut") || q.includes("deferral") || q.includes("saving") || q.includes("savings behavior")) {
    return {
      type: "line", title: "Deferral Rate Trend — 12 Quarters",
      xKey: "quarter", yUnit: "%",
      series: [{ key: "rate", name: "Deferral Rate (%)", color: "#6366f1" }],
      data: [
        { quarter: "Q3'21", rate: 5.6 }, { quarter: "Q4'21", rate: 5.7 },
        { quarter: "Q1'22", rate: 5.8 }, { quarter: "Q2'22", rate: 5.8 },
        { quarter: "Q3'22", rate: 5.9 }, { quarter: "Q4'22", rate: 6.0 },
        { quarter: "Q1'23", rate: 6.1 }, { quarter: "Q2'23", rate: 6.1 },
        { quarter: "Q3'23", rate: 6.2 }, { quarter: "Q4'23", rate: 6.3 },
        { quarter: "Q1'24", rate: 6.2 }, { quarter: "Q2'24", rate: 6.4 },
      ],
    };
  }

  // Demographics / age distribution
  if (q.includes("age") || q.includes("demographic") || q.includes("cohort") || q.includes("tenure") || q.includes("salary") || t === "demographics") {
    return {
      type: "bar", title: "Participant Age Distribution (%)",
      xKey: "cohort", yUnit: "%",
      series: [{ key: "pct", name: "Share of Participants", color: "#8b5cf6" }],
      data: [
        { cohort: "Under 30", pct: 8 },
        { cohort: "30-39",    pct: 23 },
        { cohort: "40-49",    pct: 28 },
        { cohort: "50-59",    pct: 27 },
        { cohort: "60+",      pct: 14 },
      ],
    };
  }

  // Replacement ratio by percentile
  if (q.includes("replacement") || q.includes("percentile") || q.includes("income") || q.includes("sufficiency")) {
    return {
      type: "bar", title: "Replacement Ratio by Percentile (%)",
      xKey: "pct", yUnit: "%",
      series: [
        { key: "current",  name: "Current",  color: "#f59e0b" },
        { key: "proposed", name: "Proposed", color: "#10b981" },
      ],
      data: [
        { pct: "25th",   current: 49, proposed: 57 },
        { pct: "Median", current: 68, proposed: 75 },
        { pct: "75th",   current: 92, proposed: 98 },
      ],
    };
  }

  // Scenario analysis / ending wealth
  if (q.includes("scenario") || q.includes("project") || q.includes("wealth") || q.includes("base case") || q.includes("upside") || q.includes("conservative")) {
    return {
      type: "bar", title: "Projected Ending Wealth by Scenario ($K)",
      xKey: "scenario", yUnit: "",
      series: [{ key: "wealth", name: "Avg Ending Wealth ($K)", color: "#3b82f6" }],
      data: [
        { scenario: "Today",        wealth: 360 },
        { scenario: "Conservative", wealth: 420 },
        { scenario: "Base Case",    wealth: 482 },
        { scenario: "Upside",       wealth: 640 },
      ],
    };
  }

  // Fiduciary scorecard
  if (q.includes("fiduciar") || q.includes("scorecard") || q.includes("governance") || q.includes("compliance") || t === "fiduciary") {
    return {
      type: "bar", title: "Fiduciary Lens Scorecard (/ 10)",
      xKey: "dimension", yUnit: "",
      series: [{ key: "score", name: "Score", color: "#10b981" }],
      data: [
        { dimension: "Diversification",    score: 9 },
        { dimension: "Oversight",          score: 9 },
        { dimension: "Participant Fit",    score: 9 },
        { dimension: "Simplicity",         score: 8 },
        { dimension: "Long-Term Outcomes", score: 9 },
      ],
    };
  }

  // Market cap / style exposure
  if (q.includes("market cap") || q.includes("small cap") || q.includes("mid cap") || q.includes("large cap") || q.includes("style") || q.includes("growth vs value") || q.includes("blend")) {
    return {
      type: "bar", title: "Market Cap Exposure — Current vs Proposed (%)",
      xKey: "cap", yUnit: "%",
      series: [
        { key: "current",  name: "Current",  color: "#f59e0b" },
        { key: "proposed", name: "Proposed", color: "#10b981" },
      ],
      data: [
        { cap: "Large Cap", current: 78, proposed: 63 },
        { cap: "Mid Cap",   current: 14, proposed: 23 },
        { cap: "Small Cap", current: 8,  proposed: 14 },
      ],
    };
  }

  // Sector exposure
  if (q.includes("sector") || q.includes("technolog") || q.includes("financial") || q.includes("health care") || q.includes("energy") || q.includes("consumer")) {
    return {
      type: "bar", title: "Sector Tilt vs Benchmark (bps over/underweight)",
      xKey: "sector", yUnit: "bps",
      series: [{ key: "tilt", name: "vs Benchmark (bps)", color: "#6366f1" }],
      data: [
        { sector: "Technology",     tilt:  350 },
        { sector: "Comm Services",  tilt:  180 },
        { sector: "Consumer Disc",  tilt:  120 },
        { sector: "Financials",     tilt:  0   },
        { sector: "Consumer Stapl", tilt:  0   },
        { sector: "Industrials",    tilt:  0   },
        { sector: "Health Care",    tilt: -90  },
        { sector: "Energy",         tilt: -110 },
        { sector: "Utilities",      tilt: -130 },
        { sector: "Real Estate",    tilt: -140 },
      ],
    };
  }

  // Pitch readiness / readiness drivers
  if (q.includes("pitch") || q.includes("readiness") && q.includes("meeting") || q.includes("prepared") || q.includes("agenda")) {
    return {
      type: "bar", title: "Pitch Readiness Drivers (%)",
      xKey: "driver", yUnit: "%",
      series: [{ key: "score", name: "Score (%)", color: "#10b981" }],
      data: [
        { driver: "Plan Understanding",  score: 92 },
        { driver: "Materials & Proof",   score: 90 },
        { driver: "Value Story",         score: 88 },
        { driver: "Objection Handling",  score: 85 },
      ],
    };
  }

  // Risk attribution
  if (q.includes("risk attribution") || q.includes("active risk") || q.includes("factor")) {
    return {
      type: "bar", title: "Risk Attribution — Active Risk Sources (%)",
      xKey: "source", yUnit: "%",
      series: [{ key: "contribution", name: "Risk Contribution (%)", color: "#6366f1" }],
      data: [
        { source: "Market Risk",       contribution: 4.8  },
        { source: "Interest Rate",     contribution: 0.3  },
        { source: "Currency",          contribution: 0.2  },
        { source: "Security Select",   contribution: -0.7 },
        { source: "Sector Alloc",      contribution: -0.9 },
        { source: "Style/Growth",      contribution: -1.2 },
      ],
    };
  }

  if (q.includes("fee") || q.includes("cost") || q.includes("expense") || t === "fees") {
    return {
      type: "bar", title: "Fee Comparison by Category (bps)",
      xKey: "category", yUnit: "bps",
      series: [
        { key: "current", name: "Current", color: "#f59e0b" },
        { key: "proposed", name: "Proposed", color: "#10b981" },
      ],
      data: [
        { category: "U.S. Equity",   current: 72, proposed: 54 },
        { category: "Intl Equity",   current: 85, proposed: 64 },
        { category: "Core Bond",     current: 58, proposed: 47 },
        { category: "Target Date",   current: 55, proposed: 55 },
        { category: "Stable Value",  current: 42, proposed: 42 },
      ],
    };
  }

  if (q.includes("alloc") || q.includes("diversif") || t === "allocation") {
    return {
      type: "bar", title: "Current vs Proposed Allocation (%)",
      xKey: "category", yUnit: "%",
      series: [
        { key: "current", name: "Current", color: "#3b82f6" },
        { key: "proposed", name: "Proposed", color: "#10b981" },
      ],
      data: [
        { category: "U.S. Equity",   current: 25, proposed: 29 },
        { category: "Intl Equity",   current: 16, proposed: 18 },
        { category: "Core Bond",     current: 14, proposed: 16 },
        { category: "Target Date",   current: 16, proposed: 17 },
        { category: "Stable Value",  current: 9,  proposed: 9  },
        { category: "Other",         current: 20, proposed: 11 },
      ],
    };
  }

  if (q.includes("holding") || q.includes("overlap") || q.includes("concentration") || t === "holdings") {
    return {
      type: "bar", title: "Top Holdings Weight Change (bps)",
      xKey: "stock", yUnit: "bps",
      series: [{ key: "change", name: "Change (bps)", color: "#6366f1" }],
      data: [
        { stock: "Apple",       change: -125 },
        { stock: "Microsoft",   change: -100 },
        { stock: "NVIDIA",      change: -75  },
        { stock: "Amazon",      change: -60  },
        { stock: "Alphabet",    change: -55  },
        { stock: "JPMorgan",    change:  55  },
        { stock: "Visa",        change:  40  },
        { stock: "UnitedHlth",  change:  40  },
        { stock: "Exxon",       change:  35  },
      ],
    };
  }

  if (q.includes("retire") || q.includes("readiness") || q.includes("outcome") || q.includes("replacement") ||
      t === "outcomes" || t === "earlycareer" || t === "midcareer" || t === "nearretirement") {
    return {
      type: "bar", title: "Retirement Readiness by Age Cohort (%)",
      xKey: "cohort", yUnit: "%",
      series: [
        { key: "current", name: "Current", color: "#3b82f6" },
        { key: "proposed", name: "Proposed", color: "#10b981" },
      ],
      data: [
        { cohort: "<30",   current: 48, proposed: 60 },
        { cohort: "30-39", current: 55, proposed: 67 },
        { cohort: "40-49", current: 63, proposed: 75 },
        { cohort: "50-59", current: 71, proposed: 83 },
        { cohort: "60+",   current: 74, proposed: 85 },
      ],
    };
  }

  if (q.includes("risk") || q.includes("volatil") || q.includes("drawdown") || q.includes("capture") || t === "risk") {
    return {
      type: "bar", title: "Risk Profile — Current vs Proposed",
      xKey: "metric", yUnit: "%",
      series: [
        { key: "current", name: "Current", color: "#f59e0b" },
        { key: "proposed", name: "Proposed", color: "#10b981" },
      ],
      data: [
        { metric: "Volatility (σ)",   current: 9.1, proposed: 8.6 },
        { metric: "Exp. Return",      current: 5.6, proposed: 6.4 },
        { metric: "Downside Capt.",   current: 100, proposed: 95  },
        { metric: "Upside Capt.",     current: 96,  proposed: 100 },
      ],
    };
  }

  // Equity style matrix (9-box)
  if (q.includes("style matrix") || q.includes("style box") || q.includes("nine box") || q.includes("large value") || q.includes("mid value") || q.includes("small value") || q.includes("small growth")) {
    return {
      type: "bar", title: "Equity Style Matrix — 9-Box Allocation (%)",
      xKey: "box", yUnit: "%",
      series: [{ key: "pct", name: "% Allocation", color: "#6366f1" }],
      data: [
        { box: "Lg Growth",  pct: 22 }, { box: "Lg Blend",  pct: 18 }, { box: "Lg Value",  pct: 12 },
        { box: "Mid Growth", pct:  6 }, { box: "Mid Blend", pct:  7 }, { box: "Mid Value", pct:  4 },
        { box: "Sm Growth",  pct:  2 }, { box: "Sm Blend",  pct:  2 }, { box: "Sm Value",  pct:  1 },
      ],
    };
  }

  // Fixed income / bond duration breakdown
  if (q.includes("fixed income") || q.includes("bond duration") || q.includes("short duration") || q.includes("intermediate") || q.includes("long duration") || q.includes("duration breakdown")) {
    return {
      type: "bar", title: "Fixed Income Duration Allocation (%)",
      xKey: "bucket", yUnit: "%",
      series: [{ key: "pct", name: "% of Fixed Income", color: "#3b82f6" }],
      data: [
        { bucket: "Short Duration",    pct: 18 },
        { bucket: "Intermediate",      pct: 54 },
        { bucket: "Long Duration",     pct: 28 },
      ],
    };
  }

  // Top holdings absolute weights (current vs proposed)
  if (q.includes("top holding") || q.includes("apple") || q.includes("microsoft") || q.includes("nvidia") || q.includes("amazon") || q.includes("alphabet") || q.includes("mega cap") || q.includes("position weight")) {
    return {
      type: "bar", title: "Top Holdings — Current vs Proposed (%)",
      xKey: "stock", yUnit: "%",
      series: [
        { key: "current",  name: "Current (%)",  color: "#f59e0b" },
        { key: "proposed", name: "Proposed (%)", color: "#10b981" },
      ],
      data: [
        { stock: "Apple",       current: 4.25, proposed: 3.00 },
        { stock: "Microsoft",   current: 3.80, proposed: 2.80 },
        { stock: "NVIDIA",      current: 2.35, proposed: 1.60 },
        { stock: "Amazon",      current: 2.10, proposed: 1.50 },
        { stock: "Alphabet",    current: 1.75, proposed: 1.20 },
        { stock: "Meta",        current: 1.60, proposed: 1.10 },
        { stock: "JPMorgan",    current: 1.45, proposed: 2.00 },
        { stock: "Visa",        current: 1.20, proposed: 1.60 },
        { stock: "UnitedHlth",  current: 1.10, proposed: 1.50 },
        { stock: "Exxon",       current: 0.95, proposed: 1.30 },
      ],
    };
  }

  // Plan risk dimensions scorecard
  if (q.includes("risk score") || q.includes("risk dimension") || q.includes("risk profile") && q.includes("score") || q.includes("overall risk") || q.includes("overall score")) {
    return {
      type: "bar", title: "Plan Risk Dimensions Scorecard (/ 100)",
      xKey: "dimension", yUnit: "",
      series: [{ key: "score", name: "Score / 100", color: "#6366f1" }],
      data: [
        { dimension: "Concentration Risk",    score: 68 },
        { dimension: "Fee Efficiency",        score: 72 },
        { dimension: "Equity Exposure",       score: 72 },
        { dimension: "Retirement Readiness",  score: 54 },
        { dimension: "Overall",              score: 63 },
      ],
    };
  }

  // Participant count growth (12 quarters)
  if (q.includes("participant growth") || q.includes("participant count") || q.includes("headcount") || q.includes("enrollment trend") || q.includes("number of participant")) {
    return {
      type: "line", title: "Participant Count Growth — 12 Quarters",
      xKey: "quarter", yUnit: "",
      series: [{ key: "count", name: "Participants", color: "#8b5cf6" }],
      data: [
        { quarter: "Q3'21", count: 42100 }, { quarter: "Q4'21", count: 42650 },
        { quarter: "Q1'22", count: 43110 }, { quarter: "Q2'22", count: 43620 },
        { quarter: "Q3'22", count: 44180 }, { quarter: "Q4'22", count: 44790 },
        { quarter: "Q1'23", count: 45360 }, { quarter: "Q2'23", count: 45890 },
        { quarter: "Q3'23", count: 46320 }, { quarter: "Q4'23", count: 46810 },
        { quarter: "Q1'24", count: 47220 }, { quarter: "Q2'24", count: 48732 },
      ],
    };
  }

  // Employer match
  if (q.includes("employer match") || q.includes("company match") || q.includes("match rate") || q.includes("payroll")) {
    return {
      type: "bar", title: "Employer Match & Contribution Metrics",
      xKey: "metric", yUnit: "",
      series: [{ key: "value", name: "Value", color: "#10b981" }],
      data: [
        { metric: "Employer Match ($M)", value: 48.3 },
        { metric: "Match Rate (% pay)",  value: 4.8  },
        { metric: "Avg Deferral (%)",    value: 6.4  },
        { metric: "Participation (%)",   value: 87   },
      ],
    };
  }

  // Net flows / money in
  if (q.includes("net flow") || q.includes("inflow") || q.includes("outflow") || q.includes("new money") || q.includes("money flowing")) {
    return {
      type: "bar", title: "Net Flows by Quarter ($M)",
      xKey: "quarter", yUnit: "",
      series: [{ key: "flows", name: "Net Flows ($M)", color: "#10b981" }],
      data: [
        { quarter: "Q3'21", flows: 82  }, { quarter: "Q4'21", flows: 88  },
        { quarter: "Q1'22", flows: 91  }, { quarter: "Q2'22", flows: 94  },
        { quarter: "Q3'22", flows: 98  }, { quarter: "Q4'22", flows: 101 },
        { quarter: "Q1'23", flows: 104 }, { quarter: "Q2'23", flows: 107 },
        { quarter: "Q3'23", flows: 109 }, { quarter: "Q4'23", flows: 111 },
        { quarter: "Q1'24", flows: 110 }, { quarter: "Q2'24", flows: 112 },
      ],
    };
  }

  // Salary distribution
  if (q.includes("salary") || q.includes("income band") || q.includes("compensation")) {
    return {
      type: "bar", title: "Participant Salary Distribution (%)",
      xKey: "band", yUnit: "%",
      series: [{ key: "pct", name: "% of Participants", color: "#8b5cf6" }],
      data: [
        { band: "<$50K",       pct: 18 }, { band: "$50–$75K",   pct: 26 },
        { band: "$75–$100K",  pct: 21 }, { band: "$100–$150K", pct: 22 },
        { band: "$150K+",      pct: 13 },
      ],
    };
  }

  // Tenure distribution
  if (q.includes("tenure") || q.includes("years of service") || q.includes("how long")) {
    return {
      type: "bar", title: "Participant Tenure Distribution (%)",
      xKey: "tenure", yUnit: "%",
      series: [{ key: "pct", name: "% of Participants", color: "#6366f1" }],
      data: [
        { tenure: "<1 yr",    pct: 11 }, { tenure: "1–3 yrs",  pct: 21 },
        { tenure: "3–5 yrs",  pct: 19 }, { tenure: "5–10 yrs", pct: 23 },
        { tenure: "10+ yrs",  pct: 26 },
      ],
    };
  }

  // Target date / QDIA / glide path
  if (q.includes("target date") || q.includes("qdia") || q.includes("glide path") || q.includes("lifecycle")) {
    return {
      type: "bar", title: "Target Date Alignment — Current vs Proposed (%)",
      xKey: "metric", yUnit: "%",
      series: [
        { key: "current",  name: "Current",  color: "#f59e0b" },
        { key: "proposed", name: "Proposed", color: "#10b981" },
      ],
      data: [
        { metric: "TDA Alignment",   current: 80, proposed: 96 },
        { metric: "Glide-Path Fit",  current: 76, proposed: 92 },
        { metric: "Income Coverage", current: 62, proposed: 81 },
        { metric: "Downside Prot.",  current: 68, proposed: 84 },
      ],
    };
  }

  // Style exposure — growth vs value
  if ((q.includes("growth") && q.includes("value")) || q.includes("equity style") || q.includes("style box") || q.includes("blend fund")) {
    return {
      type: "bar", title: "Equity Style Exposure — Current vs Proposed (%)",
      xKey: "style", yUnit: "%",
      series: [
        { key: "current",  name: "Current",  color: "#f59e0b" },
        { key: "proposed", name: "Proposed", color: "#10b981" },
      ],
      data: [
        { style: "Growth", current: 62, proposed: 45 },
        { style: "Blend",  current: 26, proposed: 33 },
        { style: "Value",  current: 12, proposed: 22 },
      ],
    };
  }

  // HHI / concentration standalone
  if (q.includes("hhi") || q.includes("herfindahl") || q.includes("effective holding")) {
    return {
      type: "bar", title: "Concentration — HHI & Effective Holdings",
      xKey: "metric", yUnit: "",
      series: [
        { key: "current",  name: "Current",  color: "#f59e0b" },
        { key: "proposed", name: "Proposed", color: "#10b981" },
      ],
      data: [
        { metric: "HHI Score",       current: 26.3, proposed: 19.6 },
        { metric: "Top-10 Wt. %",   current: 26.4, proposed: 20.3 },
        { metric: "Eff. Holdings",   current: 34,   proposed: 52   },
      ],
    };
  }

  // Morningstar lineup / category inventory
  if (q.includes("morningstar") || q.includes("lineup inventor") || q.includes("fund count") || q.includes("category inventor") || q.includes("how many fund")) {
    return {
      type: "bar", title: "Morningstar Lineup — Assets by Category ($B)",
      xKey: "category", yUnit: "B",
      series: [{ key: "assets", name: "Assets ($B)", color: "#3b82f6" }],
      data: [
        { category: "U.S. Equity",    assets: 1.72 }, { category: "Intl Equity",    assets: 0.60 },
        { category: "Allocation",     assets: 0.68 }, { category: "U.S. Fixed Inc", assets: 0.74 },
        { category: "Alternative",    assets: 0.19 }, { category: "Cash & Equiv",   assets: 0.35 },
      ],
    };
  }

  // Outcome scores / plan fit scorecard
  if (q.includes("plan fit") || q.includes("outcome score") || (q.includes("score") && q.includes("improve"))) {
    return {
      type: "bar", title: "Outcome & Fit Scores — Current vs Proposed",
      xKey: "metric", yUnit: "",
      series: [
        { key: "current",  name: "Current",  color: "#3b82f6" },
        { key: "proposed", name: "Proposed", color: "#10b981" },
      ],
      data: [
        { metric: "Plan Fit",      current: 72, proposed: 86 },
        { metric: "Outcome Score", current: 71, proposed: 89 },
        { metric: "TDA Alignment", current: 80, proposed: 96 },
        { metric: "Div. Score",    current: 63, proposed: 82 },
      ],
    };
  }

  // Meeting agenda / sequence / how to present
  if (q.includes("meeting agenda") || q.includes("agenda") || q.includes("sequence") || q.includes("talking track") || q.includes("how to open") || q.includes("how to present") || q.includes("meeting flow") || q.includes("what to say")) {
    return {
      type: "bar", title: "Recommended Meeting Sequence (minutes)",
      xKey: "step", yUnit: "",
      series: [{ key: "duration", name: "Duration (min)", color: "#6366f1" }],
      data: [
        { step: "Welcome",          duration: 2  }, { step: "Plan Update",      duration: 5  },
        { step: "Market Update",    duration: 7  }, { step: "Portfolio Review", duration: 15 },
        { step: "Lineup Review",    duration: 15 }, { step: "Value & Outcomes", duration: 10 },
        { step: "Next Steps",       duration: 3  },
      ],
    };
  }

  // Average deferral dollar amount trend
  if (q.includes("deferral amount") || q.includes("average deferral") || q.includes("monthly saving") || q.includes("dollar contribution") || q.includes("per month")) {
    return {
      type: "line", title: "Average Participant Deferral ($/month) — 12 Quarters",
      xKey: "quarter", yUnit: "",
      series: [{ key: "amount", name: "Avg Monthly Deferral ($)", color: "#10b981" }],
      data: [
        { quarter: "Q3'21", amount: 168 }, { quarter: "Q4'21", amount: 174 },
        { quarter: "Q1'22", amount: 178 }, { quarter: "Q2'22", amount: 181 },
        { quarter: "Q3'22", amount: 188 }, { quarter: "Q4'22", amount: 195 },
        { quarter: "Q1'23", amount: 201 }, { quarter: "Q2'23", amount: 207 },
        { quarter: "Q3'23", amount: 213 }, { quarter: "Q4'23", amount: 221 },
        { quarter: "Q1'24", amount: 225 }, { quarter: "Q2'24", amount: 236 },
      ],
    };
  }

  // Regional exposure
  if (q.includes("region") || q.includes("international exposure") || q.includes("developed") || q.includes("emerging market") || q.includes("europe") || q.includes("asia")) {
    return {
      type: "bar", title: "Regional Exposure — Tilt vs Benchmark (bps)",
      xKey: "region", yUnit: "bps",
      series: [{ key: "tilt", name: "vs Benchmark (bps)", color: "#3b82f6" }],
      data: [
        { region: "United States",   tilt:  320 }, { region: "Developed ex-US", tilt: -250 },
        { region: "Emerging Markets",tilt: -180 }, { region: "Europe",          tilt:   40 },
        { region: "Asia ex-Japan",   tilt: -150 }, { region: "Japan",           tilt:   20 },
        { region: "Latin America",   tilt:  -90 },
      ],
    };
  }

  if (q.includes("proposal") || q.includes("swap") || q.includes("position") || q.includes("lineup") || t === "proposals") {
    return {
      type: "bar", title: "Proposed Position Changes (bps)",
      xKey: "fund", yUnit: "bps",
      series: [{ key: "change", name: "Change (bps)", color: "#6366f1" }],
      data: [
        { fund: "AMCGX", change: -500 },
        { fund: "AMICK", change:  400 },
        { fund: "AMECX", change: -350 },
        { fund: "AMBDX", change:  300 },
        { fund: "AMUBX", change: -300 },
        { fund: "AMFZS", change:  400 },
        { fund: "AMVCX", change:  200 },
        { fund: "AMMVX", change: -200 },
        { fund: "AMSVX", change:  100 },
      ],
    };
  }

  if (q.includes("plan") || q.includes("asset") || q.includes("participant") || q.includes("growth") || t === "plan") {
    return {
      type: "line", title: "Plan Assets ($B) — 12 Quarters",
      xKey: "quarter", yUnit: "B",
      series: [
        { key: "assets", name: "Assets ($B)", color: "#3b82f6" },
      ],
      data: [
        { quarter: "Q3'21", assets: 3.16 },
        { quarter: "Q4'21", assets: 3.29 },
        { quarter: "Q1'22", assets: 3.24 },
        { quarter: "Q2'22", assets: 3.37 },
        { quarter: "Q3'22", assets: 3.30 },
        { quarter: "Q4'22", assets: 3.55 },
        { quarter: "Q1'23", assets: 3.78 },
        { quarter: "Q2'23", assets: 3.95 },
        { quarter: "Q3'23", assets: 4.08 },
        { quarter: "Q4'23", assets: 4.16 },
        { quarter: "Q1'24", assets: 4.24 },
        { quarter: "Q2'24", assets: 4.28 },
      ],
    };
  }

  // Default: overall comparison
  return {
    type: "bar", title: "Key Improvement Areas",
    xKey: "metric", yUnit: "",
    series: [
      { key: "current", name: "Current", color: "#3b82f6" },
      { key: "proposed", name: "Proposed", color: "#10b981" },
    ],
    data: [
      { metric: "Div. Score",    current: 63,  proposed: 82  },
      { metric: "Plan Fit",      current: 72,  proposed: 86  },
      { metric: "Outcome Score", current: 71,  proposed: 89  },
      { metric: "TDA (%)",       current: 80,  proposed: 96  },
    ],
  };
}

router.post("/copilot-stream", async (req, res) => {
  const { query } = req.body as { query: string };
  if (!query || query.trim().length < 3) {
    res.status(400).json({ error: "Query too short" });
    return;
  }

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no");
  res.flushHeaders();

  const streamPrompt = `${SAMSUNG_CONTEXT}

Advisor voice query: "${query}"

Respond with ONLY valid JSON (no markdown, no code fences) matching this exact schema:
{"tileType":"string","title":"string (2-5 words)","subtitle":"string (one line)","iconColor":"string (blue|emerald|violet|amber|rose|indigo|teal|slate)","aiSummary":"string (3 confident sentences each citing at least one specific number from the Samsung 401k data corpus above)","data":{"highlight":"string (single most impactful stat)","highlightColor":"string","metrics":[{"label":"string","value":"string","color":"string or null"}],"bullets":["string"],"table":{"headers":["string"],"rows":[["string"]]}}}

CRITICAL rules — do NOT skip any:
- tileType: pick the MOST relevant from: plan, holdings, allocation, proposals, outcomes, fees, risk, fiduciary, demographics, agenda, objection, archetype, netflows, salary, tenure, targetdate, style, concentration, morningstar, outcomeScore, meetingSequence, deferral, regional
- Use the REALTIME ROUTING GUIDE above to pick the correct data section. Never use data not in the corpus.
- aiSummary: exactly 3 sentences, EACH citing at least one specific number (%, $, bps, pp) from the Samsung corpus
- metrics: exactly 6–8 items, ALL with real values from the Samsung data — never placeholder
- bullets: exactly 4–5 items, each STARTING with a specific figure (number/$/%)
- table: 3-column comparison (Current | Proposed | Change) with 3–6 rows of real Samsung numbers
- highlight: the single most impactful stat — NEVER null
- highlightColor: text-emerald-400 (positive), text-rose-400 (risk/negative), text-blue-400 (neutral), text-amber-400 (caution), text-violet-400 (meeting intel)
- ALL fields required — no nulls, no empty arrays, no placeholder text
- The corpus above contains ALL the data you need — use it completely for this query topic`;

  try {
    const stream = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      max_completion_tokens: 1100,
      stream: true,
      messages: [{ role: "user", content: streamPrompt }],
    });

    let accumulated = "";
    for await (const chunk of stream) {
      const delta = chunk.choices[0]?.delta?.content ?? "";
      if (delta) {
        accumulated += delta;
        res.write(`data: ${JSON.stringify({ delta })}\n\n`);
      }
    }

    let tile: Record<string, unknown> = {};
    try {
      tile = JSON.parse(accumulated);
    } catch {
      const m = accumulated.match(/\{[\s\S]*\}/);
      if (m) {
        try { tile = JSON.parse(m[0]); } catch { /* empty */ }
      }
    }
    tile.query = query;
    tile.id = `tile-${Date.now()}`;
    tile.timestamp = Date.now();
    tile.chart = getChartForQuery(query, String(tile.tileType || ""));

    res.write(`data: ${JSON.stringify({ done: true, tile })}\n\n`);
    res.end();
  } catch (err) {
    req.log?.error(err, "copilot-stream error");
    res.write(`data: ${JSON.stringify({ error: "Stream failed" })}\n\n`);
    res.end();
  }
});

router.post("/copilot-insight", async (req, res) => {
  const { query } = req.body as { query: string };
  if (!query || query.trim().length < 3) {
    res.status(400).json({ error: "Query too short" });
    return;
  }

  const systemPrompt = `${SAMSUNG_CONTEXT}

Your job: Based on the advisor's voice query, generate a structured insight tile that surfaces immediately relevant data. Return ONLY valid JSON (no markdown, no code blocks) matching exactly this schema:

{
  "tileType": "string (one of: plan, holdings, allocation, proposals, outcomes, earlyCareer, midCareer, nearRetirement, fees, risk, fiduciary, agenda, performance, comparison, objection, talking_point)",
  "title": "string (short, 2-4 words)",
  "subtitle": "string (1 line context)",
  "iconColor": "string (one of: blue, emerald, violet, amber, rose, yellow, orange, teal, indigo, slate)",
  "aiSummary": "string (2-3 concise sentences answering the query with specific numbers)",
  "data": {
    "highlight": "string or null (key stat or headline, e.g. '89/100 Excellent')",
    "highlightColor": "string or null (css color class like 'text-emerald-400')",
    "metrics": [
      { "label": "string", "value": "string", "color": "string or null" }
    ],
    "bullets": ["string"],
    "table": {
      "headers": ["string"],
      "rows": [["string"]]
    }
  },
  "query": "string (what the user said, verbatim)"
}

Rules:
- Always include specific numbers from the Samsung 401k data
- metrics array: 4-8 items with real values from the data
- bullets array: 3-5 key points, each starting with a specific fact or recommendation
- table: only include if tabular comparison adds value (e.g. current vs proposed vs benchmark)
- aiSummary must be direct, confident, and cite specific numbers
- tileType should match the dominant topic of the query`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 1200,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Advisor said: "${query}"` },
      ],
    });

    const raw = completion.choices[0]?.message?.content || "{}";
    let tile: Record<string, unknown>;
    try {
      tile = JSON.parse(raw);
    } catch {
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      tile = jsonMatch ? JSON.parse(jsonMatch[0]) : {};
    }
    tile.query = query;
    tile.id = `tile-${Date.now()}`;
    tile.timestamp = Date.now();

    res.json({ tile });
  } catch (err) {
    req.log?.error(err, "copilot-insight error");
    res.status(500).json({ error: "Failed to generate insight" });
  }
});

export default router;
