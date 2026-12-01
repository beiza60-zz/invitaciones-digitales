export async function unlockAdminSession(
  password: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const res = await fetch("/api/admin/session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
  if (res.ok) {
    return { ok: true };
  }
  const body = (await res.json().catch(() => null)) as {
    error?: string;
  } | null;
  return {
    ok: false,
    error: body?.error ?? "Contraseña de administración incorrecta.",
  };
}
