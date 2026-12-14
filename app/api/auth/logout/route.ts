
import { env } from "cloudflare:workers";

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

    const cookie = request.headers.get("Cookie") ?? "";

    const token = cookie
      .split(";")
      .map((item) => item.trim())
      .find((item) => item.startsWith("session="))
      ?.slice("session=".length);

    if (token) {
        if (token.length !== 64 || !/^[a-f0-9]{64}$/i.test(token)) {
  return Response.json(
    { error: "نشست معتبر نیست." },
    {
      status: 400,
      headers: {
        "Set-Cookie":
          "session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0",
        "Cache-Control": "no-store",
      },
    }
  );
}
      const tokenHashBuffer = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(token)
      );

      const tokenHash = Array.from(new Uint8Array(tokenHashBuffer))
        .map((byte) => byte.toString(16).padStart(2, "0"))
        .join("");

      await env.DB.prepare(
        "DELETE FROM sessions WHERE token_hash = ?"
      )
        .bind(tokenHash)
        .run();
    }

    return Response.json(
      { message: "با موفقیت از حساب خارج شدید." },
      {
        status: 200,
        headers: {
          "Set-Cookie":
            "session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0",
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Logout Error:", error);

    return Response.json(
      { error: "خطا در خروج از حساب." },
      {
        status: 500,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }
}
