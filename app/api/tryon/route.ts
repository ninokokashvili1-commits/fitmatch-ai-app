import { NextResponse } from "next/server";
import { Client } from "@gradio/client";

function base64ToBlob(base64Data: string): Blob {
  const parts = base64Data.split(",");
  const mime = parts[0].match(/:(.*?);/)?.[1] || "image/jpeg";
  const byteString = atob(parts[1]);
  const ab = new ArrayBuffer(byteString.length);
  const ia = new Uint8Array(ab);
  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i);
  }
  return new Blob([ab], { type: mime });
}

export async function POST(req: Request) {
  try {
    const { userImage, garmentImage, description } = await req.json();
    const hfToken = process.env.HF_TOKEN;

    if (!hfToken) {
      return NextResponse.json({ error: "HF_TOKEN არ არის მითითებული Vercel-ზე" }, { status: 500 });
    }

    const userBlob = base64ToBlob(userImage);
    const garmentBlob = base64ToBlob(garmentImage);

    const client = await Client.connect("yisol/IDM-VTON", {
      hf_token: hfToken as `hf_${string}`,
    });

    const result = await client.predict("/tryon", {
      dict: { background: userBlob, layers: [], composite: null },
      garm_img: garmentBlob,
      garment_des: description || "stylish dress or upper body garment",
      is_checked: true,
      is_checked_crop: false,
      denoise_steps: 30,
      seed: 42,
    });

    const outputData = result.data as Array<{ url?: string }>;
    const resultUrl = outputData?.[0]?.url;

    if (!resultUrl) {
      throw new Error("მოდელმა სურათი ვერ დააბრუნა");
    }

    // სურათის გადმოწერა სერვერზე და Base64-ად გარდაქმნა, რომ ბრაუზერში უპრობლემოდ გამოჩნდეს
    const imgRes = await fetch(resultUrl, {
      headers: { Authorization: `Bearer ${hfToken}` },
    });
    const arrayBuffer = await imgRes.arrayBuffer();
    const base64Image = Buffer.from(arrayBuffer).toString("base64");
    const mimeType = imgRes.headers.get("content-type") || "image/png";

    return NextResponse.json({ resultUrl: `data:${mimeType};base64,${base64Image}` });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Virtual Try-On სერვერი დროებით გადატვირთულია";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
