import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: Request) {
  try {
    const { userImage, garmentImage, occasion, stylePreference } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "GEMINI_API_KEY არ არის მითითებული Vercel-ზე" }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    const prompt = `შენ ხარ FitMatch AI — პროფესიონალი პერსონალური სტილისტი და მოდის ექსპერტი.
გააანალიზე მომხმარებლის ფოტო (პირველი სურათი) და შერჩეული ტანსაცმელი (მეორე სურათი).
სასურველი შემთხვევა/სტილი: ${occasion || "ყოველდღიური / Casual"}.
დამატებითი სურვილი: ${stylePreference || "არ არის მითითებული"}.

მოამზადე კონკრეტული და მეგობრული რეკომენდაცია ქართულ ენაზე შემდეგი 4 პუნქტით:
1. თავსებადობის შეფასება (ქულა 10-დან): რამდენად უხდება ეს სამოსი მომხმარებლის აღნაგობასა და კანის/თმის ტონალობას.
2. ფერებისა და სილუეტის ანალიზი: რა მუშაობს კარგად და რას უნდა მიაქციოს ყურადღება.
3. რით შევუხამოთ (Complete the Look): კონკრეტული რჩევა ფეხსაცმელზე, შარვალზე/ქვედაბოლოზე და აქსესუარებზე.
4. სტილისტის Pro-რჩევა: ერთი პრაქტიკული ხრიკი ამ ლუქის იდეალურად მოსარგებად.`;

    const userBase64 = userImage.split(",")[1];
    const userMime = userImage.split(";")[0].split(":")[1] || "image/jpeg";

    const garmentBase64 = garmentImage.split(",")[1];
    const garmentMime = garmentImage.split(";")[0].split(":")[1] || "image/jpeg";

    const contentParts = [
      prompt,
      { inlineData: { data: userBase64, mimeType: userMime } },
      { inlineData: { data: garmentBase64, mimeType: garmentMime } },
    ];

    // ცდის რამდენიმე მოდელს მიყოლებით, თუ რომელიმე 503-ით გადატვირთულია
    const modelsToTry = ["gemini-3.8-flash", "gemini-3.8-flash-lite", "gemini-3.5-flash"];
    let adviceText = "";
    let lastError: unknown = null;

    for (const modelName of modelsToTry) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent(contentParts);
        adviceText = result.response.text();
        if (adviceText) break;
      } catch (err) {
        lastError = err;
      }
    }

    if (!adviceText) {
      throw lastError || new Error("AI სერვერი დროებით გადატვირთულია, სცადეთ 10 წამში");
    }

    return NextResponse.json({ advice: adviceText });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "შეცდომა AI სტილისტის ანალიზისას";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
