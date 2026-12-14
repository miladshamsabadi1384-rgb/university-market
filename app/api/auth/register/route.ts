
import { env } from "cloudflare:workers";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("Origin");

    if (origin && origin !== new URL(request.url).origin) {
      return Response.json(
        { error: "درخواست نامعتبر است." },
        {
          status: 403,
          headers: { "Cache-Control": "no-store" },
        }
      );
    }

    const contentType = request.headers.get("Content-Type") ?? "";

    if (!contentType.toLowerCase().startsWith("application/json")) {
      return Response.json(
        { error: "نوع اطلاعات ارسالی معتبر نیست." },
        {
          status: 415,
          headers: { "Cache-Control": "no-store" },
        }
      );
    }

    let body: unknown;

    try {
      const reader = request.body?.getReader();

      if (!reader) {
        return Response.json(
          { error: "اطلاعات ارسالی معتبر نیست." },
          { status: 400, headers: { "Cache-Control": "no-store" } }
        );
      }

      const chunks: Uint8Array[] = [];
      let totalSize = 0;

      while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        totalSize += value.byteLength;

        if (totalSize > 4096) {
          await reader.cancel();

          return Response.json(
            { error: "حجم اطلاعات ارسالی بیش از حد مجاز است." },
            { status: 413, headers: { "Cache-Control": "no-store" } }
          );
        }

        chunks.push(value);
      }

      const bytes = new Uint8Array(totalSize);
      let offset = 0;

      for (const chunk of chunks) {
        bytes.set(chunk, offset);
        offset += chunk.byteLength;
      }

      body = JSON.parse(new TextDecoder().decode(bytes));
    } catch {
      return Response.json(
        { error: "اطلاعات ارسالی معتبر نیست." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return Response.json(
        { error: "اطلاعات ارسالی معتبر نیست." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const data = body as Record<string, unknown>;

    const name = typeof data.name === "string" ? data.name.trim() : "";
    const phone = typeof data.phone === "string" ? data.phone.trim() : "";
    const password =
      typeof data.password === "string" ? data.password : "";

    if (!name || !phone || !password) {
      return Response.json(
        { error: "لطفاً تمام فیلدها را تکمیل کنید." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    if (name.length < 2 || name.length > 60) {
      return Response.json(
        { error: "نام باید بین ۲ تا ۶۰ کاراکتر باشد." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    if (!/^09\d{9}$/.test(phone)) {
      return Response.json(
        { error: "شماره موبایل معتبر نیست." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const passwordBytes = new TextEncoder().encode(password).length;

    if (password.length < 8 || passwordBytes > 72) {
      return Response.json(
        { error: "رمز عبور باید حداقل ۸ کاراکتر و حداکثر ۷۲ بایت باشد." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await env.DB.prepare(
      `INSERT INTO users (name, phone, password_hash)
       VALUES (?, ?, ?)`
    )
      .bind(name, phone, passwordHash)
      .run();

    return Response.json(
      { message: "ثبت‌نام با موفقیت انجام شد." },
      {
        status: 201,
        headers: { "Cache-Control": "no-store" },
      }
    );
  } catch (error) {
    console.error("Register Error:", error);

    if (
      error instanceof Error &&
      error.message.toLowerCase().includes("unique")
    ) {
      return Response.json(
        { error: "این شماره موبایل قبلاً ثبت شده است." },
        { status: 409, headers: { "Cache-Control": "no-store" } }
      );
    }

    return Response.json(
      { error: "خطا در ثبت‌نام. لطفاً دوباره تلاش کنید." },
      {
        status: 500,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }
}
