import "server-only";

export interface EmergencyAnalysis {
  priority: string;
  category: string;
  department: string;
  eta: string;
  resources: string[];
  reasoning: string[];
  recommendedActions: string[];
}

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = "gemini-2.5-flash";
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

const EMPTY_ANALYSIS: EmergencyAnalysis = {
  priority: "",
  category: "",
  department: "",
  eta: "",
  resources: [],
  reasoning: [],
  recommendedActions: [],
};

function safeJsonParse(rawText: string): EmergencyAnalysis | null {
  const trimmed = rawText.trim();
  const candidate = trimmed
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "");

  try {
    const parsed = JSON.parse(candidate) as Partial<EmergencyAnalysis>;

    return {
      priority: typeof parsed.priority === "string" ? parsed.priority : "",
      category: typeof parsed.category === "string" ? parsed.category : "",
      department: typeof parsed.department === "string" ? parsed.department : "",
      eta: typeof parsed.eta === "string" ? parsed.eta : "",
      resources: Array.isArray(parsed.resources)
        ? parsed.resources.filter((item): item is string => typeof item === "string")
        : [],
      reasoning: Array.isArray(parsed.reasoning)
        ? parsed.reasoning.filter((item): item is string => typeof item === "string")
        : [],
      recommendedActions: Array.isArray(parsed.recommendedActions)
        ? parsed.recommendedActions.filter((item): item is string => typeof item === "string")
        : [],
    };
  } catch {
    return null;
  }
}

function extractModelText(payload: unknown): string {
  const data = payload as {
    candidates?: Array<{
      content?: {
        parts?: Array<{ text?: string }>;
      };
    }>;
    error?: { message?: string };
  };

  const text = data.candidates?.[0]?.content?.parts?.map((part) => part.text ?? "").join("") ?? "";
  return text.trim();
}

export async function analyzeEmergency(message: string): Promise<EmergencyAnalysis> {
  if (!GEMINI_API_KEY) {
    return EMPTY_ANALYSIS;
  }

  const prompt = [
    "Analyze this emergency message and return ONLY valid JSON.",
    "Do not wrap the JSON in markdown code fences.",
    "Do not include explanations, comments, or extra keys.",
    "Use this exact schema:",
    '{"priority":"","category":"","department":"","eta":"","resources":[],"reasoning":[],"recommendedActions":[]}',
    "",
    `Emergency message: ${message}`,
  ].join("\n");

  try {
    const response = await fetch(`${GEMINI_ENDPOINT}?key=${encodeURIComponent(GEMINI_API_KEY)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json",
          responseSchema: {
            type: "object",
            properties: {
              priority: { type: "string" },
              category: { type: "string" },
              department: { type: "string" },
              eta: { type: "string" },
              resources: {
                type: "array",
                items: { type: "string" },
              },
              reasoning: {
                type: "array",
                items: { type: "string" },
              },
              recommendedActions: {
                type: "array",
                items: { type: "string" },
              },
            },
            required: ["priority", "category", "department", "eta", "resources", "reasoning", "recommendedActions"],
          },
        },
      }),
    });

    if (!response.ok) {
      return EMPTY_ANALYSIS;
    }

    const payload = (await response.json()) as unknown;
    const modelText = extractModelText(payload);

    if (!modelText) {
      return EMPTY_ANALYSIS;
    }

    const parsed = safeJsonParse(modelText);
    return parsed ?? EMPTY_ANALYSIS;
  } catch {
    return EMPTY_ANALYSIS;
  }
}
