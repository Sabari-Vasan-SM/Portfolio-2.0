import { useId, useRef, useState, useEffect, useLayoutEffect, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight02Icon,
  ArrowTurnBackwardIcon,
  ReplyIcon,
  Tick02Icon,
  Cancel01Icon,
  SparklesIcon,
  Copy01Icon,
  SentIcon,
} from "@hugeicons/core-free-icons";
import "./GhostComplete.css";

const phrases = [
  "Hi Mira,\n\nThursday at 2 works for me. I’ll send a calendar invite with the meeting link.",
  "Thanks for sending this over. I’ll review the changes and get back to you tomorrow.",
  "Let me know if you have any questions.",
  "Could you send me the latest version of the proposal?",
  "I’ve attached the updated designs for your review.",
];

const lineHeight = 20;

export interface GhostCompleteProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onAccept?: (text: string, complete: boolean) => void;
  suggestions?: string[];
  suggest?: (value: string, signal: AbortSignal) => string | Promise<string>;
  onError?: (error: unknown) => void;
  onSend?: (draft: string) => void | Promise<void>;
  recipient?: string;
  headerText?: string;
  hideHeader?: boolean;
  actionLabel?: string;
  delay?: number;
  wordByWord?: boolean;
  placeholder?: string;
  ariaLabel?: string;
  disabled?: boolean;
  background?: string;
  editorColor?: string;
  color?: string;
  accent?: string;
  width?: number | string;
  radius?: number;
  maxRows?: number;
  minRows?: number;
  duration?: number;
  className?: string;
}

export default function GhostComplete({
  value,
  defaultValue = "",
  onChange,
  onAccept,
  suggestions = phrases,
  suggest,
  onError,
  onSend,
  recipient = "",
  headerText,
  hideHeader = false,
  actionLabel = "Send",
  delay = 240,
  wordByWord = true,
  placeholder = "Write a reply…",
  ariaLabel = "Reply draft",
  disabled = false,
  background = "#19191b",
  editorColor = "#101012",
  color = "#fafafa",
  accent = "#c3aeff",
  width = 414,
  radius = 21,
  maxRows = 7,
  minRows = 4,
  duration = 190,
  className = "",
}: GhostCompleteProps) {
  const input = useRef<HTMLTextAreaElement>(null);
  const marker = useRef<HTMLSpanElement>(null);
  const ghost = useRef<HTMLDivElement>(null);
  const help = useId();
  const reduce = useReducedMotion();
  const [draft, setDraft] = useState(defaultValue);
  const text = value ?? draft;
  const [result, setResult] = useState<{ query: string; match: string } | null>(null);
  const [pending, setPending] = useState(false);
  const [dismissed, setDismissed] = useState<string | null>(null);
  const [end, setEnd] = useState(true);
  const [composing, setComposing] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [undo, setUndo] = useState<{ before: string; after: string; match: string } | null>(null);
  const [carry, setCarry] = useState<{ query: string; match: string } | null>(null);
  const [status, setStatus] = useState<"idle" | "pending" | "sent" | "copied" | "error">("idle");
  const jobId = useRef(0);
  const submitting = useRef(false);
  const sending = status === "pending";
  const ready = !!text.trim() && end && !composing && !disabled && enabled && !sending && dismissed !== text;
  const carried = carry?.query === text ? carry.match : "";
  const candidate =
    carried ||
    (suggest
      ? result?.query === text
        ? result.match
        : ""
      : suggestions.find((p) => p.length > text.length && p.toLowerCase().startsWith(text.toLowerCase())) || "");
  const suffix = ready && candidate.toLowerCase().startsWith(text.toLowerCase()) ? candidate.slice(text.length) : "";
  const busy = ready && pending && !carried;
  const canUndo = undo?.after === text;
  const speed = reduce ? 0 : duration / 1000;
  const providers = useRef({ suggest, onError });

  useEffect(() => {
    providers.current = { suggest, onError };
  }, [suggest, onError]);

  const remote = !!suggest;

  useEffect(() => {
    if (!ready || !remote || carried) {
      setPending(false);
      setResult(null);
      return;
    }
    const job = new AbortController();
    setPending(true);
    const timer = window.setTimeout(async () => {
      try {
        const match = await providers.current.suggest?.(text, job.signal);
        if (!job.signal.aborted) setResult({ query: text, match: match || "" });
      } catch (error) {
        if (!job.signal.aborted) {
          setResult(null);
          providers.current.onError?.(error);
        }
      } finally {
        if (!job.signal.aborted) setPending(false);
      }
    }, delay);
    return () => {
      window.clearTimeout(timer);
      job.abort();
    };
  }, [text, ready, remote, carried, delay]);

  useLayoutEffect(() => {
    const el = input.current;
    const caret = marker.current;
    const tail = ghost.current;
    if (!el || !caret || !tail) return;
    const align = () => {
      const top = caret.offsetTop;
      tail.style.top = `${top}px`;
      tail.style.textIndent = `${caret.offsetLeft}px`;
      const content = top + Math.max(lineHeight, tail.offsetHeight);
      const minH = Math.max(1, minRows) * lineHeight;
      const height = Math.min(Math.max(minRows, maxRows) * lineHeight, Math.max(minH, content));
      el.style.height = `${height}px`;
      el.style.paddingBottom = `${Math.max(0, tail.offsetHeight - lineHeight)}px`;
      if (suffix) el.scrollTop = Math.max(0, Math.min(top, content - height));
      tail.style.transform = `translateY(-${el.scrollTop}px)`;
    };
    align();
    const observer = new ResizeObserver(align);
    if (caret.parentElement) observer.observe(caret.parentElement);
    document.fonts?.addEventListener("loadingdone", align);
    return () => {
      observer.disconnect();
      document.fonts?.removeEventListener("loadingdone", align);
    };
  }, [text, suffix, maxRows, minRows]);

  useEffect(() => {
    const el = input.current;
    if (el) el.setSelectionRange(el.value.length, el.value.length);
    return () => {
      jobId.current += 1;
    };
  }, []);

  useEffect(() => {
    if (status !== "sent" && status !== "copied") return;
    const timer = window.setTimeout(() => setStatus("idle"), 1800);
    return () => window.clearTimeout(timer);
  }, [status]);

  const change = (next: string) => {
    setDismissed(null);
    setUndo(null);
    setCarry(null);
    setResult(null);
    setStatus("idle");
    setDraft(next);
    onChange?.(next);
  };

  const accept = (one = false) => {
    if (!suffix || disabled) return;
    const part = one ? suffix.match(/^\s*\S+/)?.[0] || suffix : suffix;
    const next = text + part;
    change(next);
    setUndo({ before: canUndo && undo ? undo.before : text, after: next, match: candidate });
    setCarry({ query: next, match: candidate });
    onAccept?.(next, part === suffix);
    input.current?.focus({ preventScroll: true });
  };

  const revert = () => {
    if (!canUndo || !undo) return;
    change(undo.before);
    setCarry({ query: undo.before, match: undo.match });
    input.current?.focus({ preventScroll: true });
  };

  const submit = async () => {
    if (!text.trim() || disabled || submitting.current) return;
    const current = ++jobId.current;
    submitting.current = true;
    setStatus("pending");
    try {
      if (onSend) await onSend(text);
      else await navigator.clipboard.writeText(text);
    } catch (error) {
      if (current === jobId.current) {
        setStatus("error");
        onError?.(error);
      }
      return;
    } finally {
      if (current === jobId.current) submitting.current = false;
    }
    if (current !== jobId.current) return;
    if (onSend && input.current?.value === text) change("");
    setStatus(onSend ? "sent" : "copied");
  };

  const checkEnd = (el: HTMLTextAreaElement) =>
    setEnd(el.selectionStart === el.value.length && el.selectionEnd === el.value.length);

  const feedback =
    status === "error"
      ? onSend
        ? "Send failed"
        : "Copy failed"
      : status === "sent"
        ? "Sent"
        : status === "copied"
          ? "Copied"
          : sending
            ? onSend
              ? "Sending…"
              : "Copying…"
            : busy
              ? "Writing…"
              : "";

  const action = sending ? feedback : status === "error" ? "Retry" : onSend ? actionLabel : "Copy";
  const keepFocus = { onMouseDown: (e: React.MouseEvent) => e.preventDefault() };

  const rootStyle = {
    width,
    borderRadius: radius,
    background,
    color,
    "--gc-ink": color,
    "--gc-accent": accent,
    "--gc-surface": editorColor,
    "--gc-row": `${lineHeight}px`,
  } as CSSProperties;

  return (
    <div
      className={`ghost-complete${className ? ` ${className}` : ""}`}
      data-disabled={disabled}
      style={rootStyle}
    >
      {!hideHeader && (
        <div className="ghost-complete__header">
          <HugeiconsIcon icon={ReplyIcon} size={16} strokeWidth={1.85} aria-hidden="true" />
          <span className="ghost-complete__recipient">
            {headerText ? (
              headerText
            ) : recipient ? (
              <>
                Reply to <strong className="ghost-complete__name">{recipient}</strong>
              </>
            ) : (
              "Reply"
            )}
          </span>
          <button
            type="button"
            className="ghost-complete__switch"
            disabled={disabled || sending}
            aria-pressed={enabled}
            aria-label="Smart compose"
            data-enabled={enabled}
            onClick={() => {
              setEnabled(!enabled);
              setDismissed(null);
            }}
          >
            <motion.span
              className="ghost-complete__icon"
              animate={busy && !reduce ? { scale: [1, 0.8, 1], rotate: [0, 20, 0] } : { scale: 1, rotate: 0 }}
              transition={{ duration: busy && !reduce ? 1 : speed, repeat: busy && !reduce ? Infinity : 0 }}
            >
              <HugeiconsIcon icon={SparklesIcon} size={15} strokeWidth={1.85} aria-hidden="true" />
            </motion.span>
            Assist
          </button>
        </div>
      )}
      <div className="ghost-complete__editor" style={{ borderRadius: Math.max(6, radius - 6) }}>
        <div className="ghost-complete__field">
          <div aria-hidden="true" className="ghost-complete__mirror">
            {text}
            <span ref={marker} className="ghost-complete__marker" />
          </div>
          <div ref={ghost} aria-hidden="true" className="ghost-complete__ghost">
            {suffix && (
              <motion.span
                key={candidate}
                initial={reduce ? false : { opacity: 0, filter: "blur(3px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: speed }}
              >
                {suffix}
              </motion.span>
            )}
          </div>
          <textarea
            ref={input}
            rows={minRows}
            className="ghost-complete__input"
            aria-label={ariaLabel}
            aria-autocomplete="inline"
            aria-describedby={help}
            aria-busy={busy}
            autoComplete="off"
            disabled={disabled}
            readOnly={sending}
            placeholder={placeholder}
            value={text}
            onChange={(e) => {
              change(e.target.value);
              checkEnd(e.currentTarget);
            }}
            onFocus={(e) => checkEnd(e.currentTarget)}
            onSelect={(e) => checkEnd(e.currentTarget)}
            onScroll={(e) => {
              if (ghost.current) ghost.current.style.transform = `translateY(-${e.currentTarget.scrollTop}px)`;
            }}
            onCompositionStart={() => setComposing(true)}
            onCompositionEnd={(e) => {
              setComposing(false);
              checkEnd(e.currentTarget);
            }}
            onKeyDown={(e) => {
              if (composing || e.nativeEvent.isComposing || sending) return;
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submit();
                return;
              }
              if (e.key === "z" && (e.metaKey || e.ctrlKey) && !e.shiftKey && canUndo) {
                e.preventDefault();
                revert();
                return;
              }
              if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
              if (e.key === "Escape" && (suffix || busy)) {
                e.preventDefault();
                e.stopPropagation();
                setDismissed(text);
                return;
              }
              const target = e.currentTarget;
              if (!suffix || target.selectionStart !== text.length || target.selectionEnd !== text.length) return;
              if (e.key === "Tab" || (wordByWord && e.key === "ArrowRight")) {
                e.preventDefault();
                accept(e.key === "ArrowRight");
              }
            }}
          />
        </div>
        <div className="ghost-complete__toolbar">
          <div className="ghost-complete__actions">
            {suffix ? (
              <button
                className="ghost-complete__action"
                type="button"
                {...keepFocus}
                onClick={() => setDismissed(text)}
                aria-label="Dismiss suggestion"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={14} strokeWidth={2} />
              </button>
            ) : feedback ? (
              <span className="ghost-complete__status">{!sending && feedback}</span>
            ) : canUndo ? (
              <button
                className="ghost-complete__action"
                type="button"
                disabled={disabled}
                {...keepFocus}
                onClick={revert}
              >
                <HugeiconsIcon icon={ArrowTurnBackwardIcon} size={15} strokeWidth={1.8} />
                Undo completion
              </button>
            ) : null}
          </div>
          <motion.button
            type="button"
            className="ghost-complete__submit"
            disabled={!text.trim() || disabled || sending}
            onClick={submit}
            whileTap={reduce ? undefined : { scale: 0.96 }}
            style={{ background: color, color: editorColor, borderRadius: Math.min(11, Math.max(5, radius - 10)) }}
          >
            {action}{" "}
            <HugeiconsIcon
              icon={status === "sent" || status === "copied" ? Tick02Icon : onSend ? SentIcon : Copy01Icon}
              size={15}
              strokeWidth={1.95}
              aria-hidden="true"
            />
          </motion.button>
        </div>
      </div>
      <span className="ghost-complete__sr" id={help} role="status">
        {feedback ||
          (suffix
            ? `Suggestion: ${suffix}. Tab to accept.${wordByWord ? " Right arrow to accept a word." : ""} Escape to dismiss.`
            : canUndo
              ? "Suggestion accepted."
              : "")}
      </span>
    </div>
  );
}
