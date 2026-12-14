
import { env } from "cloudflare:workers";

export async function GET(request: Request) {
  try {
    const cookie = request.headers.get("Cookie") ?? "";

    const token = cookie
      .split(";")
      .map((item) => item.trim())
      .find((item) => item.startsWith("session="))
      ?.slice("session=".length);

    if (!token) {
      return Response.json(
        { user: null },
        {
          status: 200,
          headers: { "Cache-Control": "no-store" },
        }
      );
    }
if (token.length !== 64 || !/^[a-f0-9]{64}$/i.test(token)) {
  return Response.json(
    { user: null },
    {
      status: 200,
      headers: { "Cache-Control": "no-store" },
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

    const result = await env.DB.prepare(
      `SELECT users.id, users.name, users.phone
       FROM sessions
       JOIN users ON users.id = sessions.user_id
       WHERE sessions.token_hash = ?
       AND sessions.expires_at > datetime('now')`
    )
      .bind(tokenHash)
      .first<{
        id: number;
        name: string;
        phone: string;
      }>();

    if (!result) {
      await env.DB.prepare(
        "DELETE FROM sessions WHERE token_hash = ? AND expires_at <= datetime('now')"
      )
        .bind(tokenHash)
        .run();
    }

    return Response.json(
      { user: result ?? null },
      {
        status: 200,
        headers: { "Cache-Control": "no-store" },
      }
    );
  } catch (error) {
    console.error("Auth Check Error:", error);

    return Response.json(
      { error: "خطا در بررسی وضعیت ورود." },
      {
        status: 500,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }
}
