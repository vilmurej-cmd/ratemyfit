import { NextResponse } from "next/server";
import OpenAI from "openai";
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || "" });

export async function POST(request: Request) {
  try {
    const { image, occasion } = await request.json();
    if (!image) return NextResponse.json({ error: "Image required" }, { status: 400 });
    const ctx = occasion ? `The occasion is: ${occasion}.` : "";
    const completion = await openai.chat.completions.create({
      model: "gpt-4o", max_tokens: 900, response_format: { type: "json_object" },
      messages: [
        { role: "system", content: `You are the world's most honest, entertaining AI fashion critic. Anna Wintour's eye + Twitter humor + best friend honesty. Be SPECIFIC about items, colors, fits, patterns. ${ctx} Return JSON: { "score": 1-10, "label": "string", "archetype": "creative 2-3 word style archetype", "archetype_description": "one fun sentence", "working": ["2-3 specific compliments"], "not_working": ["1-2 specific critiques"], "one_change": "one suggestion to raise score 2+ points", "vibe_analysis": "one hilarious sentence about what energy this outfit gives", "overall": "2-3 sentence verdict" }` },
        { role: "user", content: [{ type: "text", text: "Rate this outfit. Be honest and funny." }, { type: "image_url", image_url: { url: image, detail: "low" } }] },
      ],
    });
    const content = completion.choices[0]?.message?.content || "{}";
    let result; try { result = JSON.parse(content); } catch {
      result = { score: 6, label: "Solid Fit", archetype: "Mystery Dresser", archetype_description: "Your style is an enigma wrapped in fabric.", working: ["You're wearing clothes — good start"], not_working: ["The AI couldn't fully process the drip"], one_change: "Better lighting for a better rating", vibe_analysis: "This outfit says 'I dressed in the dark but made it work.'", overall: "Can't fully rate what I can't fully see. Try a clearer photo and come back for round two." };
    }
    return NextResponse.json(result);
  } catch { return NextResponse.json({ score: 6, label: "Solid Fit", archetype: "Effortless Enigma", archetype_description: "Can't tell if you tried hard or not at all. Either way, it works.", working: ["The confidence"], not_working: ["Try again with a clearer photo"], one_change: "Better lighting", vibe_analysis: "Giving 'my outfit is none of your business' energy.", overall: "Come back with a better photo. We have opinions." }); }
}
