import { NextRequest, NextResponse } from "next/server";
import { generatePrompt } from "@/lib/prompt-engine";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const image = formData.get("image") as File;
    const apiKey = formData.get("apiKey") as string;

    if (!image || !apiKey) {
      return NextResponse.json(
        { error: "Image and API Key are required" },
        { status: 400 }
      );
    }

    // 1. Convert File to Base64 for Gemini API (Mocking analysis phase)
    const arrayBuffer = await image.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64Image = buffer.toString("base64");

    // 2. Generate Prompt using prompt-engine
    const prompt = generatePrompt();
    console.log("Generated Prompt:", prompt);

    // 3. Call Gemini 3.1 Flash to "see" and "describe" the fusion (Multimodal Analysis)
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash:generateContent?key=${apiKey}`;
    
    let analysisResult = "";
    try {
      const geminiResponse = await fetch(geminiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{
            parts: [
              { text: `Based on this person's appearance and the prompt "${prompt}", describe the exact composition for an Imagen 4.0 image generation.` },
              { inlineData: { mimeType: image.type, data: base64Image } }
            ]
          }]
        })
      });
      const geminiData = await geminiResponse.json();
      analysisResult = geminiData.candidates?.[0]?.content?.parts?.[0]?.text || prompt;
    } catch (e) {
      console.warn("Gemini analysis failed, using raw prompt", e);
      analysisResult = prompt;
    }

    // 4. Call Imagen 4.0 Fast for real Image Generation
    const imagenUrl = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-fast-generate-001:predict?key=${apiKey}`;
    
    try {
      const imagenResponse = await fetch(imagenUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          instances: [
            {
              prompt: analysisResult,
              // Note: Imagen 4.0 on AI Studio might use different reference image syntax
              // For now we use the highly descriptive prompt from Gemini 3.1
            }
          ],
          parameters: {
            sampleCount: 1,
            aspectRatio: "1:1",
            outputMimeType: "image/jpeg"
          }
        })
      });

      const imagenData = await imagenResponse.json();
      
      // If Imagen returns a base64 image
      if (imagenData.predictions?.[0]?.bytesBase64Encoded) {
        const resultBase64 = `data:image/jpeg;base64,${imagenData.predictions[0].bytesBase64Encoded}`;
        return NextResponse.json({
          success: true,
          imageUrl: resultBase64,
          promptUsed: analysisResult
        });
      }
      
      throw new Error("Imagen generation failed to return image data");

    } catch (error: any) {
      console.error("Real Generation Error:", error);
      // Return the actual error to the frontend so the user knows why it failed
      return NextResponse.json({
        success: false,
        error: `AI Generation Failed: ${error.message}`
      }, { status: 500 });
    }

  } catch (error: any) {
    console.error("Generate API Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
