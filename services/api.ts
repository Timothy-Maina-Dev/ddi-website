/** Browser-side calls to our own backend. Components never call fetch directly. */
export type ContactResult = { ok: boolean; error?: string; fields?: Record<string, string> };

export async function submitContact(data: Record<string, string>): Promise<ContactResult> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return (await res.json()) as ContactResult;
  } catch {
    return { ok: false, error: "We could not reach the server. Check your connection and try again." };
  }
}
