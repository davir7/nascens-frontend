import type { TriageResponse } from "@/types/triage";

export const API_BASE_URL = (import.meta.env["VITE_API_BASE_URL"] as string | undefined)?.replace(/\/$/, "") || "http://localhost:8080";

export const MAX_USER_MESSAGES = 5;
export const MAX_TOTAL_CHARS = 1500;

export class ApiError extends Error {
  constructor(
    message: string,
    public kind: "network" | "http" | "invalid",
    public status?: number,
  ) {
    super(message);
  }
}

async function post<T>(path: string, body: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new ApiError("Não foi possível conectar ao serviço do Nascens.", "network");
  }
  if (!res.ok) {
    let detail = "";
    try {
      const data = await res.json();
      detail = data?.message || data?.error || "";
    } catch {
      /* corpo vazio */
    }
    throw new ApiError(detail || `O serviço respondeu com erro (${res.status}).`, "http", res.status);
  }
  try {
    return (await res.json()) as T;
  } catch {
    throw new ApiError("Resposta inválida do serviço.", "invalid");
  }
}


export function triage(
  message: string,
  city: string,
  state: string,
  universityCode?: string | null
) {
  return post<TriageResponse>("/api/triage", {
    message,
    city,
    state,
    ...(universityCode ? { universityCode } : {}),
  });
}

export function triageConversation(
  messages: string[],
  city: string,
  state: string,
  universityCode?: string | null
) {
  return post<TriageResponse>("/api/triage/conversation", {
    messages,
    city,
    state,
    ...(universityCode ? { universityCode } : {}),
  });
}
