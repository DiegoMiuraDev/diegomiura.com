import { useEffect, useId, useRef, useState } from "react";
import { useLocale } from "../i18n/LocaleContext";
import { t } from "../i18n/copy";
import { RESUME_FILENAME, RESUME_URL } from "../lib/resume";
import { scrollToId } from "../motion";
import { Character } from "./Character";
import { Icon } from "./Icon";
import styles from "./Guide.module.css";

const sections = ["about", "projects", "clients", "github", "journey", "contact"] as const;

type SectionId = (typeof sections)[number];

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  section?: SectionId;
  kind?: "resumeOffer" | "resumeLink";
  /** Rendered in the UI only; never sent to the model. */
  local?: boolean;
};

const AFFIRMATIVE = /^(sim|s|claro|quero|pode|bora|ok|okay|beleza|manda|yes|y|sure|yep|yeah|please|por favor)\b/i;
const NEGATIVE = /^(n[aã]o|agora n[aã]o|no|nope|not now)\b/i;

function isSection(value: unknown): value is SectionId {
  return typeof value === "string" && sections.includes(value as SectionId);
}

export function Guide() {
  const { locale, c } = useLocale();
  const titleId = useId();
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  let mood: "idle" | "listen" | "speak" = "idle";
  if (pending) mood = "speak";
  else if (open) mood = "listen";

  useEffect(() => {
    const log = logRef.current;
    if (!log) return;
    log.scrollTop = log.scrollHeight;
  }, [messages, pending, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function answerResumeOffer(text: string, accepted: boolean, history = messages) {
    const reply: ChatMessage[] = accepted
      ? [
          {
            id: crypto.randomUUID(),
            role: "assistant",
            text: t(c.guide.resumeHere, locale),
            kind: "resumeLink",
            local: true,
          },
        ]
      : [];
    setMessages([
      ...history,
      { id: crypto.randomUUID(), role: "user", text, local: true },
      ...reply,
    ]);
    setDraft("");
    setFailed(false);
  }

  async function send(text: string, history = messages) {
    const trimmed = text.trim();
    if (!trimmed || pending) return;

    if (history.at(-1)?.kind === "resumeOffer") {
      if (AFFIRMATIVE.test(trimmed)) return answerResumeOffer(trimmed, true, history);
      if (NEGATIVE.test(trimmed)) return answerResumeOffer(trimmed, false, history);
    }

    const next: ChatMessage[] = [
      ...history,
      { id: crypto.randomUUID(), role: "user", text: trimmed },
    ];
    setMessages(next);
    setDraft("");
    setFailed(false);
    setPending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          messages: next
            .filter((message) => !message.local)
            .slice(-6)
            .map((message) => ({ role: message.role, content: message.text })),
        }),
      });
      const data = (await response.json()) as {
        reply?: unknown;
        section?: unknown;
        resume?: unknown;
      };
      if (!response.ok || typeof data.reply !== "string" || !data.reply.trim()) {
        throw new Error("chat failed");
      }
      const reply = data.reply;
      setMessages((current) => {
        const answered: ChatMessage[] = [
          ...current,
          {
            id: crypto.randomUUID(),
            role: "assistant",
            text: reply,
            section: isSection(data.section) ? data.section : undefined,
          },
        ];
        const alreadyShared = current.some((message) => message.kind === "resumeLink");
        if (data.resume !== true || alreadyShared) return answered;
        return [
          ...answered,
          {
            id: crypto.randomUUID(),
            role: "assistant",
            text: t(c.guide.resumeOffer, locale),
            kind: "resumeOffer",
            local: true,
          },
        ];
      });
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className={styles.dock}>
      {open ? (
        <dialog className={styles.panel} open aria-labelledby={titleId}>
          <header className={styles.head}>
            <Character className={styles.headCharacter} mood={mood} />
            <div>
              <h2 id={titleId} className={styles.title}>
                {t(c.guide.title, locale)}
              </h2>
              <p className={styles.hint}>{t(c.guide.hint, locale)}</p>
            </div>
            <button
              type="button"
              className={styles.iconButton}
              aria-label={t(c.guide.close, locale)}
              onClick={() => setOpen(false)}
            >
              <Icon name="close" />
            </button>
          </header>

          <div className={styles.log} ref={logRef}>
            {messages.length === 0 ? (
              <ul className={styles.suggestions}>
                {c.guide.suggestions.map((suggestion) => (
                  <li key={suggestion.en}>
                    <button type="button" onClick={() => void send(t(suggestion, locale))}>
                      {t(suggestion, locale)}
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}

            {messages.map((message, index) => (
              <div
                key={message.id}
                className={message.role === "user" ? styles.user : styles.assistant}
              >
                <p>{message.text}</p>
                {message.kind === "resumeLink" ? (
                  <a className={styles.download} href={RESUME_URL} download={RESUME_FILENAME}>
                    <Icon name="download" />
                    {t(c.guide.resumeDownload, locale)}
                  </a>
                ) : null}
                {message.kind === "resumeOffer" && index === messages.length - 1 ? (
                  <div className={styles.choices}>
                    <button
                      type="button"
                      onClick={() => answerResumeOffer(t(c.guide.resumeYes, locale), true)}
                    >
                      {t(c.guide.resumeYes, locale)}
                    </button>
                    <button
                      type="button"
                      onClick={() => answerResumeOffer(t(c.guide.resumeNo, locale), false)}
                    >
                      {t(c.guide.resumeNo, locale)}
                    </button>
                  </div>
                ) : null}
                {message.section ? (
                  <button
                    type="button"
                    className={styles.jump}
                    onClick={() => scrollToId(message.section ?? "about")}
                  >
                    {t(c.guide.showSection, locale)}
                    <Icon name="arrowUpRight" />
                  </button>
                ) : null}
              </div>
            ))}

            {pending ? (
              <p className={styles.pending} aria-live="polite">
                {t(c.guide.pending, locale)}
              </p>
            ) : null}
          </div>

          {failed ? (
            <p className={styles.error}>
              {t(c.guide.error, locale)}{" "}
              <button
                type="button"
                onClick={() => {
                  const last = [...messages].reverse().find((message) => message.role === "user");
                  if (!last) return;
                  void send(last.text, messages.slice(0, messages.lastIndexOf(last)));
                }}
              >
                {t(c.guide.retry, locale)}
              </button>
            </p>
          ) : null}

          <form
            className={styles.form}
            onSubmit={(event) => {
              event.preventDefault();
              void send(draft);
            }}
          >
            <textarea
              ref={inputRef}
              rows={1}
              value={draft}
              maxLength={400}
              placeholder={t(c.guide.placeholder, locale)}
              aria-label={t(c.guide.placeholder, locale)}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void send(draft);
                }
              }}
            />
            <button type="submit" className={styles.send} disabled={pending || !draft.trim()}>
              {t(c.guide.send, locale)}
            </button>
          </form>
        </dialog>
      ) : null}

      <button
        type="button"
        className={styles.launcher}
        aria-expanded={open}
        aria-label={t(c.guide.open, locale)}
        onClick={() => setOpen((value) => !value)}
      >
        <Character className={styles.launcherCharacter} mood={mood} />
        <span>{t(c.guide.open, locale)}</span>
      </button>
    </div>
  );
}
