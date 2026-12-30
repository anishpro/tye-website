const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PLATFORMS = new Set(["iOS", "Android", "Both"]);

/**
 * Early-access waitlist endpoint.
 *
 * Set WAITLIST_WEBHOOK_URL (e.g. a Loops / Resend / ConvertKit / Zapier / Firestore
 * function endpoint) to forward each signup as JSON. Without it, signups are only
 * logged on the server, so configure it before launch.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const { email, platform, source } = (body ?? {}) as Record<string, unknown>;
  const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
  if (!EMAIL_PATTERN.test(cleanEmail) || cleanEmail.length > 254) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  const cleanPlatform = typeof platform === "string" && PLATFORMS.has(platform) ? platform : "Both";
  const cleanSource = typeof source === "string" ? source.slice(0, 40) : "unknown";

  const signup = {
    email: cleanEmail,
    platform: cleanPlatform,
    source: cleanSource,
    createdAt: new Date().toISOString(),
  };

  const webhook = process.env.WAITLIST_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signup),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    } catch (error) {
      console.error("[waitlist] Failed to forward signup", error);
      return Response.json({ error: "We couldn't save your spot just now. Please try again." }, { status: 502 });
    }
  } else {
    console.info("[waitlist] New signup (set WAITLIST_WEBHOOK_URL to persist):", signup);
  }

  return Response.json({ ok: true });
}
