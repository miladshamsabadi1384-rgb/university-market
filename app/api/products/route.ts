
import { env } from "cloudflare:workers";

export async function GET() {
  try {
    const { results } = await env.DB
      .prepare("SELECT * FROM products ORDER BY created_at DESC")
      .all();

    return Response.json(results, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("خطا در دریافت محصولات:", error);

    return Response.json(
      {
        error: "خطا در دریافت محصولات",
        details:
          error instanceof Error ? error.message : String(error),
      },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}
