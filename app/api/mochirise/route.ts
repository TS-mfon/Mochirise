import { GoogleGenerativeAI } from "@google/generative-ai";
import { HfInference } from "@huggingface/inference";
import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const geminiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
const hfToken = process.env.HF_TOKEN;

const genAI = new GoogleGenerativeAI(geminiKey || "");
const hf = new HfInference(hfToken);

function fileToGenerativePart(fileName: string, mimeType: string) {
  try {
    const filePath = path.join(process.cwd(), "public", "mochi-refs", fileName);
    if (!fs.existsSync(filePath)) return null;
    const data = fs.readFileSync(filePath);
    return { inlineData: { data: data.toString("base64"), mimeType } };
  } catch (err) { return null; }
}

export async function POST(req: NextRequest) {
  if (!geminiKey) return NextResponse.json({ error: "Gemini Key missing" }, { status: 500 });

  try {
    const { image, prompt, mimeType } = await req.json();
    const ref1 = fileToGenerativePart("mochi1.png", "image/png");

    const systemPrompt = `You are a character artist for the GenLayer Mochiverse.

Image 1 is Mochi — study these SPECIFIC visual signatures:
- The HEAD is a large, dark navy/dark teal sphere with a glowing cyan LED pixel-grid display as the face
- Sharp magenta/purple geometric cat ears — hard edged, not soft
- A white + grey chibi armored suit with mechanical panel joints
- A magenta triangle/arrow logo on the chest
- Cyan glowing circular accents on joints and accessories
- Thick black outlines, flat 2D cel-shaded art style

Image 2 is the input character. Apply this transformation:

STEP 1 — KEEP THESE EXACTLY:
- Face shape, expression, skin tone, scar details
- Hair color and style
- Pose, body language, and attitude
- Signature props (cigars, weapons, clothing shape)
- The original 2D anime art style as the base

STEP 2 — APPLY MOCHI SIGNATURES (all of these, not just 2):
- Replace the character's eyes with Mochi's CYAN GLOWING PIXEL-GRID style eyes — this is the most important change. The eyes must glow cyan and have a visible LED/pixel-grid texture inside them
- Add sharp magenta geometric cat ears directly on top of their head — they should be bold and clearly visible, same size and sharpness as in Image 1
- Add a subtle dark navy teal tint/overlay to the skin or face area — like a slight holographic shift in the skin tone
- Add the magenta triangle logo visibly on their chest or collar
- Add 1-2 cyan circular glowing dot accents somewhere on their outfit or accessories

STEP 3 — STYLE RULES:
- The result must look like this character is an OFFICIAL MOCHI VARIANT — same universe, same art style, but clearly still the original person
- Dominant art style: flat 2D anime with Mochi's color palette bleeding in
- Background: dark (#0d0d1a) or match the original background in Mochi's color tones
- Thick clean black outlines throughout
- NO 3D rendering. NO photorealism. NO generic anime face swap.
- Do NOT remove the cigars, scars, or any defining character features

COLOR PALETTE TO INJECT:
- Cyan glow: #00e5ff (eyes, accents, dots)  
- Magenta: #cc44ff (ears, logo, highlights)
- Dark navy: #0d1a2a (subtle skin tint overlay)
- Keep original character colors everywhere else

The final image should make someone instantly think 'Mochi Universe' while still recognizing the original character.

Output ONLY the technical prompt for an image generator. No conversational text.`;

    let generatedPrompt = "";
    const modelsToTry = ["gemini-2.5-flash", "gemini-2.0-flash"];
    
    for (const modelName of modelsToTry) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName, generationConfig: { temperature: 0.2 } });
        const result = await model.generateContent([
          systemPrompt,
          ...(ref1 ? [ref1] : []),
          { inlineData: { data: image, mimeType: mimeType || "image/jpeg" } },
          `User Directives: ${prompt || "Mochirise."}`
        ]);
        generatedPrompt = result.response.text().trim();
        if (generatedPrompt) break; 
      } catch (err: any) {
        console.warn(`Model ${modelName} failed.`);
      }
    }

    if (!generatedPrompt) {
      generatedPrompt = `An official Mochi variant of the character from the photo. 2D anime style, identical face structure, skin tone, hair, and cigars preserved. Cyan glowing pixel-grid eyes, sharp magenta geometric cat ears, magenta triangle logo on chest, and cyan circular glowing accents. Dark navy teal skin tint overlay. Flat cel-shaded colors, thick clean black outlines. Dark #0d0d1a background.`;
    }

    const imageBlob = (await hf.textToImage({
      model: "black-forest-labs/FLUX.1-schnell",
      inputs: `Official Mochi Variant transformation: ${generatedPrompt}. NON-NEGOTIABLE: Maintain original character face, race, gender, and features from source image. 2D anime art style, thick black outlines.`,
    })) as any as Blob;

    const buffer = Buffer.from(await imageBlob.arrayBuffer());
    const base64Image = buffer.toString("base64");

    return NextResponse.json({ 
      image: `data:image/webp;base64,${base64Image}`
    });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
