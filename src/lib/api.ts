import type { TriageResponse } from "@/types/triage";

export const API_BASE_URL =
  (import.meta.env["VITE_API_BASE_URL"] as string | undefined)?.replace(
    /\/$/,
    "",
  ) || "http://localhost:8080";

export const MAX_USER_MESSAGES = 5;
export const MAX_TOTAL_CHARS = 1500;

export class ApiError extends Error {
  constructor(
    message: string,
    public kind: "network" | "http" | "invalid",
    public status?: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// Rejeita respostas incompletas: sem o campo urgency não é seguro
// apresentar o resultado como se a avaliação tivesse sido concluÃ­da.
function isTriageResponse(value: unknown): value is TriageResponse {
  if (!isRecord(value) || !isRecord(value["urgency"])) return false;

  const urgency = value["urgency"];
  return (
    Array.isArray(value["needs"]) &&
    Array.isArray(value["services"]) &&
    Array.isArray(value["evidence"]) &&
    Array.isArray(value["needsWithServices"]) &&
    Array.isArray(value["needsWithoutServices"]) &&
    typeof value["clarificationNeeded"] === "boolean" &&
    typeof value["clarifyingQuestion"] === "string" &&
    typeof urgency["detected"] === "boolean" &&
    Array.isArray(urgency["types"]) &&
    Array.isArray(urgency["actions"]) &&
    urgency["types"].every((type: unknown) => typeof type === "string") &&
    urgency["actions"].every((action: unknown) => typeof action === "string") &&
    (!urgency["detected"] || urgency["types"].length > 0) &&
    (urgency["detected"] || urgency["types"].length === 0)
  );
}

async function post(path: string, body: unknown): Promise<TriageResponse> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE_URL}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });
  } catch {
    throw new ApiError(
      "Não foi possi­vel conectar ao Nascens. A avaliação não foi conclui­da.",
      "network",
    );
  }

  if (!res.ok) {
    if (res.status === 503 || res.status === 502 || res.status === 504) {
      throw new ApiError(
        "Não conseguimos verificar possi­veis situaçoes de urgência agora. " +
          "Tente novamente; se houver risco imediato, procure ajuda humana.",
        "http",
        res.status,
      );
    }
    if (res.status === 429) {
      throw new ApiError(
        "O serviço está temporariamente sobrecarregado. Tente novamente em instantes.",
        "http",
        res.status,
      );
    }
    if (res.status >= 500) {
      throw new ApiError(
        "O serviço está temporariamente indisponi­vel. A triagem não foi conclui­da.",
        "http",
        res.status,
      );
    }
    if (res.status === 400 || res.status === 422) {
      throw new ApiError(
        "Não foi possi­vel processar a solicitação. Revise os campos e tente novamente.",
        "http",
        res.status,
      );
    }
    throw new ApiError(
      "Não foi possi­vel concluir a solicitação. Tente novamente.",
      "http",
      res.status,
    );
  }

  let payload: unknown;
  try {
    payload = await res.json();
  } catch {
    throw new ApiError("O serviço retornou uma resposta invalida.", "invalid");
  }

  if (!isTriageResponse(payload)) {
    throw new ApiError(
      "A resposta está incompleta. Não foi possi­vel confirmar a avaliação de urgencia.",
      "invalid",
    );
  }
  return payload;
}

export function triage(
  message: string,
  city: string,
  state: string,
  universityCode?: string | null,
) {
  return post("/api/triage", {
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
  universityCode?: string | null,
) {
  return post("/api/triage/conversation", {
    messages,
    city,
    state,
    ...(universityCode ? { universityCode } : {}),
  });
}
