"use client";

import { useEffect, useState } from "react";
import { MessageSquare, Send, Loader2, CheckCircle, AlertCircle, UserRound } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface CommentItem {
  id: string;
  name: string;
  role?: string;
  message: string;
  created_at: string;
}

export default function GuestbookCard({ idPrefix = "home" }: { idPrefix?: string }) {
  const { lang } = useLanguage();
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/comments", { signal: controller.signal, cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json?.success && Array.isArray(json.data)) {
          setComments(json.data);
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message }),
      });
      const json = await res.json();
      if (json.success && json.data) {
        setComments((prev) => [json.data, ...prev]);
        setName("");
        setMessage("");
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMsg(json.error || "Gagal mengirim komentar.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Gagal mengirim komentar. Coba lagi sebentar.");
    }
  };

  return (
    <div className="flex flex-col gap-6 h-full">
      {/* Card 1: Tulis Komentar Form */}
      <section
        aria-labelledby={`${idPrefix}-guestbook-heading`}
        className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-4"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3
              id={`${idPrefix}-guestbook-heading`}
              className="text-lg sm:text-xl font-bold text-[var(--ink-primary)]"
            >
              {lang === "id" ? "Tulis Komentar" : "Leave a Comment"}
            </h3>
            <p className="text-sm text-[var(--ink-muted)] mt-1">
              {lang === "id"
                ? "Tinggalkan catatan singkat, masukan tampilan, atau sapaan di sini."
                : "Leave a quick note, UI feedback, or greeting here."}
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-[var(--accent-soft)] text-[var(--periwinkle)] shrink-0">
            <MessageSquare size={18} aria-hidden="true" />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={`${idPrefix}-guest-name`}
              className="text-xs sm:text-sm font-semibold text-[var(--ink-primary)]"
            >
              {lang === "id" ? "Nama" : "Name"}{" "}
              <span className="text-[var(--signal-error)]" aria-hidden="true">*</span>
            </label>
            <input
              id={`${idPrefix}-guest-name`}
              name="guestName"
              type="text"
              autoComplete="name"
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={lang === "id" ? "Nama Anda" : "Your Name"}
              className="field-input w-full bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-xl px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] focus:border-[var(--accent)] transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={`${idPrefix}-guest-message`}
              className="text-xs sm:text-sm font-semibold text-[var(--ink-primary)]"
            >
              {lang === "id" ? "Komentar" : "Comment"}{" "}
              <span className="text-[var(--signal-error)]" aria-hidden="true">*</span>
            </label>
            <textarea
              id={`${idPrefix}-guest-message`}
              name="guestMessage"
              required
              rows={3}
              maxLength={500}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={lang === "id" ? "Tulis kesan atau masukan Anda..." : "Write your thoughts here..."}
              className="field-input w-full bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-xl px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] focus:border-[var(--accent)] transition-colors resize-y"
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white text-sm font-semibold shadow-sm hover:brightness-110 transition disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
          >
            {status === "loading" ? (
              <>
                <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                <span>{lang === "id" ? "Mengirim..." : "Sending..."}</span>
              </>
            ) : (
              <>
                <span>{lang === "id" ? "Kirim Komentar" : "Post Comment"}</span>
                <Send size={15} aria-hidden="true" />
              </>
            )}
          </button>

          <div aria-live="polite" aria-atomic="true">
            {status === "success" && (
              <div className="flex items-center gap-2.5 p-3 bg-[var(--signal-success-soft)] border border-[var(--signal-success)]/25 text-[var(--signal-success)] rounded-xl text-xs sm:text-sm font-medium">
                <CheckCircle size={16} className="shrink-0" aria-hidden="true" />
                <span>{lang === "id" ? "Komentar berhasil ditambahkan." : "Comment added."}</span>
              </div>
            )}
            {status === "error" && (
              <div
                role="alert"
                className="flex items-center gap-2.5 p-3 bg-[var(--signal-error-soft)] border border-[var(--signal-error)]/25 text-[var(--signal-error)] rounded-xl text-xs sm:text-sm font-medium"
              >
                <AlertCircle size={16} className="shrink-0" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>
        </form>
      </section>

      {/* Card 2: Daftar Komentar (stretches all the way down evenly with Find Me) */}
      <section
        aria-labelledby={`${idPrefix}-comments-list-heading`}
        className="flex-1 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-4 min-h-[320px] lg:min-h-0"
      >
        <div className="flex items-center gap-3 pb-3 border-b border-[var(--border-hairline)] shrink-0">
          <div className="p-2 rounded-xl bg-[var(--accent-soft)] text-[var(--periwinkle)] shrink-0">
            <MessageSquare size={17} aria-hidden="true" />
          </div>
          <h3
            id={`${idPrefix}-comments-list-heading`}
            className="text-lg font-bold text-[var(--ink-primary)]"
          >
            {lang === "id" ? "Komentar" : "Comments"}
          </h3>
        </div>

        {comments.length === 0 ? (
          <p className="text-xs sm:text-sm text-[var(--ink-muted)] py-2">
            {lang === "id"
              ? "Belum ada komentar. Jadilah yang pertama menulis pesan di buku tamu ini."
              : "No comments yet. Be the first to leave a message."}
          </p>
        ) : (
          <div className="relative flex-1 min-h-[240px] lg:min-h-0">
            <ul className="divide-y divide-[var(--border-hairline)] overflow-y-auto pr-1 h-full max-h-[520px] lg:max-h-none lg:absolute lg:inset-0">
              {comments.map((item) => (
                <li key={item.id} className="py-3.5 first:pt-1 flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="h-9 w-9 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-muted)] flex items-center justify-center shrink-0 mt-0.5"
                  >
                    <UserRound size={17} />
                  </span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[var(--ink-primary)]">
                        {item.name}
                      </span>
                      <time
                        dateTime={item.created_at}
                        className="text-[11px] text-[var(--ink-muted)]"
                      >
                        {new Date(item.created_at).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </time>
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                      {item.message}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
