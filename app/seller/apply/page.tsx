
import { env } from "cloudflare:workers";

export async function POST(request: Request) {
  try {
    // بررسی Origin
    const origin = request.headers.get("Origin");
    const requestOrigin = new URL(request.url).origin;

    if (!origin || origin !== requestOrigin) {
      return Response.json(
        { error: "درخواست غیرمجاز است." },
        { status: 403 }
      );
    }

    // بررسی نوع محتوا
    if (!request.headers.get("Content-Type")?.includes("application/json")) {
      return Response.json(
        { error: "نوع درخواست نامعتبر است." },
        { status: 415 }
      );
    }

    // دریافت و بررسی اطلاعات درخواست
    const contentLength = Number(
      request.headers.get("Content-Length") ?? 0
    );

    if (contentLength > 4096) {
      return Response.json(
        { error: "حجم درخواست بیش از حد مجاز است." },
        { status: 413 }
      );
    }

    const body = await request.json() as {
      storeName?: string;
    };

    const storeName = body.storeName?.trim();

    if (!storeName || storeName.length < 2 || storeName.length > 100) {
      return Response.json(
        { error: "نام فروشگاه باید بین ۲ تا ۱۰۰ کاراکتر باشد." },
        { status: 400 }
      );
    }

    // دریافت نشست کاربر
    const cookie = request.headers.get("Cookie") ?? "";

    const token = cookie
      .split(";")
      .map((item) => item.trim())
      .find((item) => item.startsWith("session="))
      ?.slice("session=".length);

    if (!token || token.length !== 64 || !/^[a-f0-9]{64}$/i.test(token)) {
      return Response.json(
        { error: "ابتدا وارد حساب کاربری خود شوید." },
        { status: 401 }
      );
    }

    // هش کردن توکن نشست
    const tokenHashBuffer = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(token)
    );

    const tokenHash = Array.from(new Uint8Array(tokenHashBuffer))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");

    // شناسایی کاربر از طریق نشست معتبر
    const user = await env.DB.prepare(
      `SELECT users.id
       FROM sessions
       JOIN users ON users.id = sessions.user_id
       WHERE sessions.token_hash = ?
       AND sessions.expires_at > datetime('now')`
    )
      .bind(tokenHash)
      .first<{ id: number }>();

    if (!user) {
      return Response.json(
        { error: "نشست شما معتبر نیست. دوباره وارد شوید." },
        { status: 401 }
      );
    }

    // ثبت درخواست با جلوگیری از ثبت چندباره
    const result = await env.DB.prepare(
      `INSERT INTO seller_applications (user_id, store_name)
       VALUES (?, ?)
       ON CONFLICT(user_id) DO NOTHING`
    )
      .bind(user.id, storeName)
      .run();

    if (!result.meta.changes) {
      return Response.json(
        { error: "شما قبلاً درخواست فروشندگی ثبت کرده‌اید." },
        { status: 409 }
      );
    }

    return Response.json(
      {
        success: true,
        message: "درخواست فروشندگی شما با موفقیت ثبت شد.",
        status: "pending",
      },
      {
        status: 201,
        headers: { "Cache-Control": "no-store" },
      }
    );
  } catch (error) {
    console.error("Seller Application Error:", error);

    return Response.json(
      { error: "خطا در ثبت درخواست فروشندگی." },
      { status: 500 }
    );
  }
}
