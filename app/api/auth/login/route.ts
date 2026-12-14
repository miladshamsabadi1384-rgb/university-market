
import { env } from "cloudflare:workers";
import bcrypt from "bcryptjs";

const WINDOW_SECONDS = 15 * 60;
const PHONE_LIMIT = 5;
const IP_LIMIT = 20;

async function hashValue(value: string) {
  const result = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value)
  );

  return Array.from(new Uint8Array(result))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function getBlockedSeconds(keyHash: string) {
  const row = await env.DB.prepare(
    `SELECT blocked_until
     FROM login_rate_limits
     WHERE key_hash = ? AND blocked_until > ?`
  )
    .bind(keyHash, Math.floor(Date.now() / 1000))
    .first<{ blocked_until: number }>();

  if (!row) return 0;

  return Math.max(
    1,
    row.blocked_until - Math.floor(Date.now() / 1000)
  );
}

async function recordFailure(
  keyHash: string,
  limit: number
) {
  const now = Math.floor(Date.now() / 1000);

  await env.DB.prepare(
    `INSERT INTO login_rate_limits
      (key_hash, attempts, window_started_at, blocked_until)
     VALUES (?, 1, ?, NULL)
     ON CONFLICT(key_hash) DO UPDATE SET
       attempts = CASE
         WHEN excluded.window_started_at - login_rate_limits.window_started_at >= ?
         THEN 1
         ELSE login_rate_limits.attempts + 1
       END,
       window_started_at = CASE
         WHEN excluded.window_started_at - login_rate_limits.window_started_at >= ?
         THEN excluded.window_started_at
         ELSE login_rate_limits.window_started_at
       END,
       blocked_until = CASE
         WHEN (
           CASE
             WHEN excluded.window_started_at - login_rate_limits.window_started_at >= ?
             THEN 1
             ELSE login_rate_limits.attempts + 1
           END
         ) >= ?
         THEN excluded.window_started_at + ?
         ELSE NULL
       END`
  )
    .bind(
      keyHash,
      now,
      WINDOW_SECONDS,
      WINDOW_SECONDS,
      WINDOW_SECONDS,
      limit,
      WINDOW_SECONDS
    )
    .run();
}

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


    const data = body as Record<string, unknown>;

    const phone =
      typeof data.phone === "string" ? data.phone.trim() : "";

    const password =
      typeof data.password === "string" ? data.password : "";

    if (!phone || !password) {
      return Response.json(
        { error: "شماره موبایل و رمز عبور را وارد کنید." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    if (!/^09\d{9}$/.test(phone)) {
      return Response.json(
        { error: "شماره موبایل یا رمز عبور اشتباه است." },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      );
    }

    const phoneKey = await hashValue(`phone:${phone}`);

    const clientIp = request.headers.get("CF-Connecting-IP")?.trim();
    const ipKey = clientIp
      ? await hashValue(`ip:${clientIp}`)
      : null;

    const phoneBlocked = await getBlockedSeconds(phoneKey);
    const ipBlocked = ipKey
      ? await getBlockedSeconds(ipKey)
      : 0;

    const blockedSeconds = Math.max(phoneBlocked, ipBlocked);

    if (blockedSeconds > 0) {
      return Response.json(
        {
          error: "تعداد تلاش‌های ورود بیش از حد مجاز است. لطفاً بعداً دوباره تلاش کنید.",
          retryAfter: blockedSeconds,
        },
        {
          status: 429,
          headers: {
            "Cache-Control": "no-store",
            "Retry-After": String(blockedSeconds),
          },
        }
      );
    }

    const passwordBytes = new TextEncoder().encode(password).length;

    if (password.length < 8 || passwordBytes > 72) {
      await recordFailure(phoneKey, PHONE_LIMIT);

      if (ipKey) {
        await recordFailure(ipKey, IP_LIMIT);
      }

      return Response.json(
        { error: "شماره موبایل یا رمز عبور اشتباه است." },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      );
    }

    const user = await env.DB.prepare(
      "SELECT id, name, phone, password_hash FROM users WHERE phone = ?"
    )
      .bind(phone)
      .first<{
        id: number;
        name: string;
        phone: string;
        password_hash: string;
      }>();

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      await recordFailure(phoneKey, PHONE_LIMIT);

      if (ipKey) {
        await recordFailure(ipKey, IP_LIMIT);
      }

      return Response.json(
        { error: "شماره موبایل یا رمز عبور اشتباه است." },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      );
    }

    await env.DB.prepare(
      "DELETE FROM login_rate_limits WHERE key_hash = ?"
    )
      .bind(phoneKey)
      .run();

    const tokenBytes = new Uint8Array(32);
    crypto.getRandomValues(tokenBytes);

    const token = Array.from(tokenBytes)
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");

    const tokenHash = await hashValue(token);

    await env.DB.prepare(
      "DELETE FROM sessions WHERE user_id = ? AND expires_at <= datetime('now')"
    )
      .bind(user.id)
      .run();

    await env.DB.prepare(
      `INSERT INTO sessions (user_id, token_hash, expires_at)
       VALUES (?, ?, datetime('now', '+7 days'))`
    )
      .bind(user.id, tokenHash)
      .run();

    return Response.json(
      {
        message: "ورود با موفقیت انجام شد.",
        user: {
          id: user.id,
          name: user.name,
          phone: user.phone,
        },
      },
      {
        status: 200,
        headers: {
          "Set-Cookie": `session=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800`,
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Login Error:", error);

    return Response.json(
      { error: "خطا در ورود. لطفاً دوباره تلاش کنید." },
      {
        status: 500,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }
}
