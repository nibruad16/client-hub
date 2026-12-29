import "server-only"; // this file must never reach the browser

// The one place that talks to our API. Pages and actions use these functions.

export type ClientStatus = "LEAD" | "ACTIVE" | "DONE";

export type Client = {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  status: ClientStatus;
  createdAt: string;
};

export type FieldErrors = Record<string, string[] | undefined>;

export type CreateClientResult =
  | { ok: true; client: Client }
  | { ok: false; message: string; fieldErrors: FieldErrors };

function apiUrl(path: string) {
  const base = process.env.API_URL;
  if (!base && process.env.VERCEL) {
    throw new Error("API_URL is missing. Add it in the Vercel settings.");
  }
  return `${base ?? "http://localhost:3001"}${path}`;
}

// The first request after a quiet time is slow: the API and the database wake up.
const TIMEOUT_MS = 30_000;

export async function getClients(): Promise<Client[]> {
  const response = await fetch(apiUrl("/clients"), {
    cache: "no-store", // always the newest list
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`GET /clients answered ${response.status}`);
  }
  return response.json();
}

export async function createClient(input: object): Promise<CreateClientResult> {
  const response = await fetch(apiUrl("/clients"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (response.status === 400) {
    const { message, fieldErrors } = await response.json();
    return { ok: false, message, fieldErrors: fieldErrors ?? {} };
  }
  if (!response.ok) {
    throw new Error(`POST /clients answered ${response.status}`);
  }
  return { ok: true, client: await response.json() };
}
