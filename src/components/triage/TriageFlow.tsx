import { useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  Loader2,
  RotateCcw,
  Send,
  ShieldCheck,
  WifiOff,
  AlertCircle,
  Home,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ApiError,
  MAX_TOTAL_CHARS,
  MAX_USER_MESSAGES,
  triage,
  triageConversation,
} from "@/lib/api";
import { UF_LIST } from "@/lib/needs";
import type { TriageResponse } from "@/types/triage";
import { TriageResults } from "./TriageResults";
type Turn = { from: "user" | "nascens"; text: string };
export function TriageFlow() {
  const [city, setCity] = useState("");
  const [uf, setUf] = useState("");
  const [studentStatus, setStudentStatus] = useState<
    "not_informed" | "yes" | "no"
  >("not_informed");
  const [selectedUniversity, setSelectedUniversity] = useState<
    "" | "UFC" | "other"
  >("");
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [result, setResult] = useState<TriageResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [validation, setValidation] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const started = messages.length > 0;
  const usedChars = messages.join("").length;
  const remaining = MAX_TOTAL_CHARS - usedChars - draft.length;
  const awaitingClarification =
    !!result && result.clarificationNeeded && !result.urgency.detected;
  const limitReached = messages.length >= MAX_USER_MESSAGES;
  const finished =
    !!result && (!result.clarificationNeeded || result.urgency.detected);
  function reset() {
    setDraft("");
    setMessages([]);
    setTurns([]);
    setResult(null);
    setError(null);
    setValidation(null);
    setStudentStatus("not_informed");
    setSelectedUniversity("");
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    setValidation(null);
    const text = draft.trim();
    if (!started && city.trim().length < 2)
      return setValidation("Informe sua cidade.");
    if (!started && !uf) return setValidation("Selecione o estado (UF).");
    if (text.length < 5)
      return setValidation("Conte um pouco mais sobre sua situação.");
    if (remaining < 0)
      return setValidation(
        `O relato completo pode ter no máximo ${MAX_TOTAL_CHARS} caracteres.`,
      );
    if (limitReached)
      return setValidation("Limite de mensagens atingido. Reinicie a triagem.");
    const nextMessages = [...messages, text];
    setLoading(true);
    setError(null);
    try {
      const universityCode =
        studentStatus === "yes" && selectedUniversity === "UFC" ? "UFC" : null;
      const res =
        nextMessages.length === 1
          ? await triage(text, city.trim(), uf, universityCode)
          : await triageConversation(
              nextMessages,
              city.trim(),
              uf,
              universityCode,
            );
      setMessages(nextMessages);
      const newTurns: Turn[] = [...turns, { from: "user", text }];
      if (
        res.clarificationNeeded &&
        !res.urgency.detected &&
        res.clarifyingQuestion
      ) {
        newTurns.push({ from: "nascens", text: res.clarifyingQuestion });
      }
      setTurns(newTurns);
      setResult(res);
      setDraft("");
      requestAnimationFrame(() =>
        resultsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        }),
      );
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err
          : new ApiError("Erro inesperado.", "invalid"),
      );
    } finally {
      setLoading(false);
    }
  }
  const showForm = !finished && !(awaitingClarification && limitReached);
  return (
    <div className="mx-auto max-w-3xl px-6 py-14 md:py-20">
      <p className="eyebrow">Encontrar apoio</p>
      <h1 className="mt-4 text-4xl font-medium text-primary md:text-5xl">
        Conte-nos o que está acontecendo.
      </h1>
      <p className="mt-4 leading-relaxed text-muted-foreground">
        Vamos identificar possíveis áreas de apoio e mostrar serviços
        cadastrados na sua região. Você é atendida por um sistema de
        inteligência artificial, não por um profissional de saúde.
      </p>
      <p className="mt-4 flex items-start gap-2 rounded-xl bg-cream px-4 py-3 text-sm text-muted-foreground">
        <ShieldCheck
          aria-hidden
          className="mt-0.5 size-4 shrink-0 text-accent"
        />
        Este é um protótipo acadêmico: utilize apenas relatos fictícios. Não
        informe nome, CPF ou outros dados pessoais. As mensagens são enviadas ao
        backend e podem ser processadas por um provedor de IA.
      </p>
      {turns.length > 0 && (
        <ol
          aria-label="Conversa"
          aria-live="polite"
          className="mt-10 space-y-4"
        >
          {turns.map((t, i) => (
            <li
              key={i}
              className={
                t.from === "user"
                  ? "ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-5 py-3 text-primary-foreground"
                  : "max-w-[85%] rounded-2xl rounded-bl-sm border border-border bg-card px-5 py-3 shadow-soft"
              }
            >
              <span className="sr-only">
                {t.from === "user" ? "Você:" : "Nascens:"}
              </span>
              {t.from === "nascens" && (
                <span
                  aria-hidden
                  className="mb-1 block text-xs font-semibold uppercase tracking-widest text-accent"
                >
                  Nascens
                </span>
              )}
              <p className="whitespace-pre-line leading-relaxed">{t.text}</p>
            </li>
          ))}
        </ol>
      )}
      {showForm && (
        <form
          onSubmit={submit}
          noValidate
          className="mt-8 space-y-5 rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8"
        >
          {!started && (
            <div className="grid gap-4 sm:grid-cols-[1fr_8rem]">
              <label className="block text-sm font-semibold">
                Cidade
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  autoComplete="address-level2"
                  maxLength={80}
                  className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2.5 font-normal outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Ex.: Crateús"
                />
              </label>
              <label className="block text-sm font-semibold">
                Estado (UF)
                <select
                  value={uf}
                  onChange={(e) => setUf(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2.5 font-normal outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">—</option>
                  {UF_LIST.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          )}
          {!started && (
            <div className="space-y-4 rounded-xl border border-border bg-background/50 p-5">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-foreground">
                  Você é estudante universitária?
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Opcional. Essa informação nos ajuda a encontrar orientações de
                  apoio da sua instituição.
                </p>
              </div>
              <div className="flex flex-wrap gap-5">
                {[
                  { value: "yes", label: "Sim" },
                  { value: "no", label: "Não" },
                  { value: "not_informed", label: "Prefiro não informar" },
                ].map((option) => (
                  <label
                    key={option.value}
                    className="flex cursor-pointer items-center gap-2 text-sm"
                  >
                    <input
                      type="radio"
                      name="university-student"
                      value={option.value}
                      checked={studentStatus === option.value}
                      onChange={() => {
                        setStudentStatus(
                          option.value as "yes" | "no" | "not_informed",
                        );
                        setSelectedUniversity("");
                      }}
                      className="size-4 accent-primary"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
              {studentStatus === "yes" && (
                <div className="space-y-2">
                  <label
                    htmlFor="university-select"
                    className="block text-sm font-semibold"
                  >
                    Qual é sua instituição?
                  </label>
                  <select
                    id="university-select"
                    value={selectedUniversity}
                    onChange={(e) =>
                      setSelectedUniversity(
                        e.target.value as "" | "UFC" | "other",
                      )
                    }
                    className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Selecione sua instituição</option>
                    <option value="UFC">
                      Universidade Federal do Ceará (UFC)
                    </option>
                    <option value="other">
                      Outra instituição de ensino superior
                    </option>
                  </select>
                  {selectedUniversity === "other" && (
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Nosso catálogo universitário está em expansão. Você
                      continuará recebendo orientações dos serviços sociais
                      disponíveis.
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
          <label className="block text-sm font-semibold">
            {awaitingClarification ? "Sua resposta" : "Seu relato"}
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={awaitingClarification ? 3 : 6}
              aria-describedby="contador"
              className="mt-1.5 w-full resize-y rounded-lg border border-input bg-background px-3 py-2.5 font-normal leading-relaxed outline-none focus:ring-2 focus:ring-ring"
              placeholder={
                awaitingClarification
                  ? "Responda com suas palavras..."
                  : "Ex.: Estou grávida, perdi meu emprego e não tenho apoio da família..."
              }
            />
          </label>
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
            <span
              id="contador"
              className={remaining < 0 ? "font-semibold text-destructive" : ""}
            >
              {remaining} de {MAX_TOTAL_CHARS} caracteres restantes · mensagem{" "}
              {Math.min(messages.length + 1, MAX_USER_MESSAGES)} de{" "}
              {MAX_USER_MESSAGES}
            </span>
          </div>
          {validation && (
            <p
              role="alert"
              className="flex items-center gap-2 text-sm text-destructive"
            >
              <AlertCircle aria-hidden className="size-4" />
              {validation}
            </p>
          )}
          <div className="flex flex-wrap gap-3">
            <Button type="submit" variant="hero" size="xl" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 aria-hidden className="animate-spin" /> Analisando
                  com cuidado...
                </>
              ) : (
                <>
                  <Send aria-hidden />{" "}
                  {awaitingClarification ? "Responder" : "Enviar relato"}
                </>
              )}
            </Button>
            {started && (
              <Button type="button" variant="quiet" size="xl" onClick={reset}>
                <RotateCcw aria-hidden /> Reiniciar
              </Button>
            )}
          </div>
        </form>
      )}
      {awaitingClarification && limitReached && (
        <p className="mt-6 rounded-xl bg-cream px-5 py-4 text-sm text-muted-foreground">
          Atingimos o limite de mensagens desta conversa. Veja abaixo o que já
          foi identificado ou reinicie a triagem.
        </p>
      )}
      {error && (
        <div
          role="alert"
          className="mt-6 flex gap-3 rounded-2xl border border-destructive/40 bg-urgent-bg p-5"
        >
          {error.kind === "network" ? (
            <WifiOff aria-hidden className="size-5 shrink-0 text-destructive" />
          ) : (
            <AlertCircle
              aria-hidden
              className="size-5 shrink-0 text-destructive"
            />
          )}
          <div className="space-y-2 text-sm">
            <p className="font-semibold text-foreground">
              {error.status === 503
                ? "Verificação de urgência indisponível"
                : error.kind === "network"
                  ? "Conexão indisponível"
                  : "Não conseguimos concluir a análise"}
            </p>
            <p className="text-muted-foreground">{error.message}</p>
            <p className="font-medium text-foreground">
              A triagem não foi concluída. Isso não significa ausência de risco.
            </p>
            <p className="text-muted-foreground">
              Se houver perigo imediato à saúde, ligue 192 (SAMU). Em caso de
              violência ou ameaça em andamento, ligue 190 (Polícia). Para
              orientação sobre violência contra a mulher, ligue 180. O CVV 188
              oferece apoio emocional e não substitui o atendimento de
              emergência.
            </p>
          </div>
        </div>
      )}

      <div ref={resultsRef} className="scroll-mt-24">
        {result && (finished || (awaitingClarification && limitReached)) && (
          <div className="mt-12 animate-rise">
            <TriageResults result={result} />
            <div className="mt-12 flex flex-wrap gap-3 border-t border-border pt-8">
              <Button variant="quiet" size="xl" onClick={reset}>
                <RotateCcw aria-hidden /> Nova triagem
              </Button>
              <Button
                asChild
                variant="ghost"
                size="xl"
                className="rounded-full"
              >
                <Link to="/">
                  <Home aria-hidden /> Página inicial
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
