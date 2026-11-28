import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, q1, q2, q3, q4, q5, consent } = body;

    // 1. Server-side ვალიდაცია
    if (!q1 || !q2?.trim() || !q3?.trim() || !q4?.trim() || !q5) {
      return NextResponse.json(
        { success: false, error: "გთხოვთ შეავსოთ ყველა სავალდებულო კითხვა." },
        { status: 400 }
      );
    }

    if (consent !== true) {
      return NextResponse.json(
        { success: false, error: "აუცილებელია მონაცემთა დამუშავებაზე თანხმობის მონიშვნა." },
        { status: 400 }
      );
    }

    const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
    const scriptSecret = process.env.GOOGLE_SCRIPT_SECRET;

    if (!scriptUrl || !scriptSecret) {
      return NextResponse.json(
        { success: false, error: "სერვერის კონფიგურაცია არასრულია (ENV)." },
        { status: 500 }
      );
    }

    // 2. გაგზავნა Google Apps Script-ზე secret-თან ერთად
    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: scriptSecret,
        email: email?.trim() || "",
        q1,
        q2: q2.trim(),
        q3: q3.trim(),
        q4: q4.trim(),
        q5,
        consent: true,
      }),
    });

    const result = await response.json();

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || "Apps Script შეცდომა" },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true, message: "მადლობა! თქვენი პასუხი შენახულია." });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "სერვერის შეცდომა";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
