export async function POST(req) {
  try {
    const { transcript } = await req.json();

    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, 600000); // 10 min

    const prompt = `
You are a strict performance evaluator.

Analyze the supervisor transcript critically.

Do NOT just summarize praise.

Look for:
- strengths
- weaknesses
- dependency risks
- leadership gaps
- systems building vs task execution
- independent thinking
- communication quality
- problem solving evidence

Important:
If supervisor mentions concerns, include them as weaknesses.
Do not ignore criticism.

Scoring:
0–3 = poor
4–6 = average
7–8 = strong
9–10 = exceptional

Return ONLY valid JSON:

{
  "score": 0,
  "strengths": [],
  "weaknesses": [],
  "questions": []
}

Transcript:
${transcript}
`;

    const response = await fetch("http://127.0.0.1:11434/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      signal: controller.signal,
      body: JSON.stringify({
        model: "phi3:mini",
        prompt,
        stream: false,
        format: "json",
        options: {
          num_predict: 300,
          temperature: 0.1
        }
      }),
    });

    clearTimeout(timeout);

    const data = await response.json();

    return Response.json({
      result: data.response
    });

  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Analysis failed" },
      { status: 500 }
    );
  }
}