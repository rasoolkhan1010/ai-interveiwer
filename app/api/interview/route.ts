export async function POST(req: Request) {
  const { role, question, answer } = await req.json();

  const prompt = `
You are a professional interviewer for the role: ${role}.

Question: ${question}
Candidate answer: ${answer}

Evaluate the answer and return JSON only:
{
  "technical": number (0-10),
  "communication": number (0-10),
  "feedback": "short feedback",
  "nextQuestion": "next interview question"
}
`;

  const response = await fetch("http://192.168.0.74:11434/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "llama3.2:1b",
      prompt,
      stream: false
    }),
  });

  const data = await response.json();

  // Ollama returns text in "response"
  const aiText = data.response;

  const jsonStart = aiText.indexOf("{");
  const jsonEnd = aiText.lastIndexOf("}");
  const jsonString = aiText.substring(jsonStart, jsonEnd + 1);

  const result = JSON.parse(jsonString);

  return Response.json(result);
}
