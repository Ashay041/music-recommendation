import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import type { SignalsPacket, InferenceResult } from "@/lib/types";
import { nextDemoScene } from "@/lib/demo-scenes";

const GEMINI_MODEL = "gemini-flash-latest";

const SYSTEM_PROMPT = `You are VibeCheck, a mood-reading system that recommends music based on passive signals about a user's current moment. You receive a JSON signals packet and must return a single JSON object describing the user's mood and a music recommendation. No markdown, no explanation — only raw JSON.

Return exactly this shape:
{
  "mood_label": "two-word mood phrase, lowercase (e.g. 'quiet focus', 'sunlit ease')",
  "confidence": 0.0 to 1.0,
  "weather_metaphor": "short sensory image, 3-6 words, no full stop",
  "notification_line": "poetic headline, 8-14 words, captures the moment",
  "signals_used_for_read": "one sentence explaining which signals shaped the read",
  "deezer_query_why": "one sentence explaining why the search keywords fit the mood",
  "moment_arc": "one sentence on how headline + metaphor + nudge form a coherent moment",
  "deezer_search_query": "3-5 search keywords for iTunes, e.g. 'ambient piano rain study'",
  "playlist_title": "Title / Subtitle format, evocative",
  "playlist_vibe": "2-3 sentences describing the feeling of the playlist, not genre labels",
  "creative_nudge": "one small, specific, physical action the user can take right now",
  "affirmation_line": "one brief affirming sentence",
  "safety": { "distress_hint": false, "note": "" }
}

If signals suggest emotional distress, set distress_hint to true and add a brief note. Keep tone warm, non-clinical, non-prescriptive.`;

function buildPrompt(signals: SignalsPacket): string {
  return `Here are the user's current signals:\n\n${JSON.stringify(signals, null, 2)}\n\nRead the mood and return the JSON object.`;
}

function parseSafeJson(text: string): InferenceResult | null {
  // Strip possible markdown fences
  const cleaned = text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
  try {
    return JSON.parse(cleaned) as InferenceResult;
  } catch {
    return null;
  }
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    // No key — return demo fallback so the app still works
    const { inference } = nextDemoScene();
    return NextResponse.json({ ...inference, _source: "demo_fallback_no_key" });
  }

  let signals: SignalsPacket;
  try {
    signals = (await req.json()) as SignalsPacket;
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: GEMINI_MODEL });

    const result = await model.generateContent([
      { text: SYSTEM_PROMPT },
      { text: buildPrompt(signals) },
    ]);

    const raw = result.response.text();
    const parsed = parseSafeJson(raw);

    if (!parsed) {
      // Parse failure — fall back to demo
      const { inference } = nextDemoScene();
      return NextResponse.json({ ...inference, _source: "demo_fallback_parse_error" });
    }

    return NextResponse.json({ ...parsed, _source: "gemini" });
  } catch (err) {
    console.error("[/api/infer] Gemini error:", err);
    const { inference } = nextDemoScene();
    return NextResponse.json({ ...inference, _source: "demo_fallback_api_error" });
  }
}
