import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { sport, athleticLevel, competitionSchedule, trainingAge, injuryHistory, equipment, timeCommitment, goals } = await req.json();

    if (!sport) {
      return NextResponse.json({ error: "Sport is required." }, { status: 400 });
    }

    const openai = new OpenAI({
      apiKey: process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = "You are an expert sports scientist and periodization specialist with deep knowledge of training methodology, periodization models (线性/non-linear/undulating), and sport-specific programming.";

    const userPrompt = `Create a comprehensive periodized sports training plan based on:

- **Sport**: ${sport}
- **Athletic Level**: ${athleticLevel || "Not specified"}
- **Competition Schedule**: ${competitionSchedule || "Not specified"}
- **Training Age (years)**: ${trainingAge || "Not specified"}
- **Injury History**: ${injuryHistory || "None reported"}
- **Available Equipment**: ${equipment || "Not specified"}
- **Time Commitment**: ${timeCommitment || "Not specified"}
- **Specific Goals**: ${goals || "Not specified"}

Please provide:

1. **Overall Periodization Model** — Recommend the most appropriate periodization model (linear, non-linear, block, conjugate, etc.) for ${sport} at the described level and goals.
2. **Macrocycle Overview** — Full season breakdown into phases (e.g., off-season → pre-season → competitive season → transition), with duration and primary adaptations for each.
3. **Mesocycle Breakdown** — 4-8 week blocks within each phase, with specific volume, intensity targets, and session focus.
4. **Weekly Training Distribution** — How training hours are allocated across strength, conditioning, skill work, and recovery each week.
5. **Intensity Progression** — Clear progression model showing how load/intensity changes across mesocycles (RPE or %1RM progression).
6. **Recovery Scheduling** — Weekly recovery days, active recovery protocols, and suggested deload weeks.
7. **Deload Weeks** — When and how to implement deload weeks (reduced volume/intensity), with sample deload protocols.
8. **Competition Peaking Strategy** — How to taper training before key competitions to ensure peak performance.
9. **Injury-Adjusted Modifications** — Special considerations given injury history: ${injuryHistory || "None"}.

Use tables for weekly layouts where helpful. Be specific with sets, reps, and load ranges.`;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    });

    const output = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ output });
  } catch (error: any) {
    console.error("API error:", error?.message || error);
    return NextResponse.json({ error: "Failed to generate plan. Please try again." }, { status: 500 });
  }
}
