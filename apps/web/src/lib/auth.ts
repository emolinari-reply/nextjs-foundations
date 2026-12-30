import "server-only";

// No authentication provider is configured yet: deny access by default.
export async function getSession(): Promise<{ user: { name: string } } | null> {
  return null;
}
