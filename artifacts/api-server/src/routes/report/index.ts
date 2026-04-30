import { Router } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";
import { GeneratePitchBookBody } from "@workspace/api-zod";

const router = Router();

router.post("/generate", async (req, res) => {
  const parsed = GeneratePitchBookBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const { clientName, sections, style } = parsed.data;

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  const styleGuide = style === "Board Summary"
    ? "concise executive summary format for board members, max 2 paragraphs per section"
    : style === "Detailed"
    ? "comprehensive detailed analysis with specific metrics and technical depth"
    : "executive-level professional format with clear insights and recommendations";

  const prompt = `You are creating a professional investment pitch book for ${clientName}. 
Style: ${styleGuide}.

Generate the following sections in sequence. For each section, start with "## SECTION: [Section Name]" and provide rich, data-driven content.

Use these real data points for ${clientName}:
- Plan Assets: $4.28B | Participants: 48,732 | Avg Balance: $87,846
- Participation Rate: 87% | Avg Contribution Rate: 6.4% | Employer Match: 4.8% of Payroll
- Net Flows: +$112.4M (QoQ) | Diversification Score: 63/100 (Moderate)
- Proposed lineup improves diversification by +14%, reduces concentration risk by -7.7pts
- Fee impact: -$1.02M (-2.6 bps blended) | Committee Readiness: High
- Plan Fit Score: 86/100 | Participant Outcome Score: 89/100
- Retirement Readiness improvement: +9.2% probability of success

Sections to generate: ${sections.join(", ")}

For each section provide professional, compelling content that would impress investment committee members and VCs. Include specific metrics, trends, and actionable recommendations. Format with bullet points and clear structure.`;

  try {
    const stream = await openai.chat.completions.create({
      model: "gpt-5.4",
      max_completion_tokens: 8192,
      messages: [
        { role: "user", content: prompt },
      ],
      stream: true,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        res.write(`data: ${JSON.stringify({ content })}\n\n`);
      }
    }

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (err) {
    req.log.error({ err }, "Failed to generate pitch book");
    if (!res.headersSent) {
      res.status(500).json({ error: "Failed to generate pitch book" });
    } else {
      res.write(`data: ${JSON.stringify({ error: "Generation failed" })}\n\n`);
      res.end();
    }
  }
});

export default router;
