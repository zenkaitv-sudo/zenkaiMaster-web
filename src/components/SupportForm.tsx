"use client";

import { useRef, useState } from "react";
import { z } from "zod";
import { AlertCircle, Check, Copy, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const supportRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name using at least 2 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Enter an email address so we can reply.")
    .regex(
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      "Enter an email address in the format name@example.com."
    ),
  app: z
    .string()
    .trim()
    .refine(
      (value) => value.length > 0,
      "Select which app or inquiry area your message covers."
    ),
  topic: z
    .string()
    .trim()
    .refine(
      (value) => value.length > 0,
      "Select the type of support request."
    ),
  device: z
    .string()
    .trim()
    .max(120, "Keep the device and Android version summary under 120 characters."),
  message: z
    .string()
    .trim()
    .min(
      15,
      "Write at least 15 characters describing what happened or what you need."
    )
    .max(2000, "Keep your message under 2,000 characters."),
});

type SupportFormValues = z.infer<typeof supportRequestSchema>;
type FieldKey = keyof SupportFormValues;

const INITIAL_VALUES: SupportFormValues = {
  name: "",
  email: "",
  app: "Vault Ghost (com.zenkaimaster.vaultghost)",
  topic: "Bug report or gameplay issue",
  device: "",
  message: "",
};

// accessible support form validated with zod on blur and submit with direct mailto handoff
export function SupportForm() {
  const [values, setValues] = useState<SupportFormValues>(INITIAL_VALUES);
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [submittedPacket, setSubmittedPacket] = useState<{
    subject: string;
    body: string;
    mailtoHref: string;
  } | null>(null);
  const [copiedState, setCopiedState] = useState<"idle" | "copied" | "failed">("idle");

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const appRef = useRef<HTMLSelectElement | null>(null);
  const topicRef = useRef<HTMLSelectElement | null>(null);
  const deviceRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  const validateSingleField = (field: FieldKey, nextValues: SupportFormValues) => {
    const parsed = supportRequestSchema.safeParse(nextValues);
    if (parsed.success) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
      return;
    }

    const fieldIssue = parsed.error.issues.find((issue) => issue.path[0] === field);
    setErrors((prev) => {
      const copy = { ...prev };
      if (fieldIssue) {
        copy[field] = fieldIssue.message;
      } else {
        delete copy[field];
      }
      return copy;
    });
  };

  const handleFieldChange = (field: FieldKey, value: string) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    if (touched[field] || errors[field]) {
      validateSingleField(field, nextValues);
    }
  };

  const handleFieldBlur = (field: FieldKey) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateSingleField(field, values);
  };

  const focusFirstError = (nextErrors: Partial<Record<FieldKey, string>>) => {
    const order: FieldKey[] = ["name", "email", "app", "topic", "device", "message"];
    const first = order.find((key) => Boolean(nextErrors[key]));
    if (!first) {
      return;
    }
    const targetMap: Record<
      FieldKey,
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null
    > = {
      name: nameRef.current,
      email: emailRef.current,
      app: appRef.current,
      topic: topicRef.current,
      device: deviceRef.current,
      message: messageRef.current,
    };
    targetMap[first]?.focus();
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCopiedState("idle");

    const parsed = supportRequestSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: Partial<Record<FieldKey, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as FieldKey | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      setTouched({
        name: true,
        email: true,
        app: true,
        topic: true,
        device: true,
        message: true,
      });
      setSubmittedPacket(null);
      const errorCount = Object.keys(nextErrors).length;
      setStatusMessage(
        `Check ${errorCount} highlighted ${errorCount === 1 ? "field" : "fields"} before sending.`
      );
      focusFirstError(nextErrors);
      return;
    }

    setErrors({});
    const clean = parsed.data;
    const subject = `[Zenkaimaster Support] ${clean.app}: ${clean.topic}`;
    const bodyLines = [
      `Sender: ${clean.name} <${clean.email}>`,
      `App / Area: ${clean.app}`,
      `Category: ${clean.topic}`,
      `Device / OS: ${clean.device || "Not specified"}`,
      "",
      clean.message,
    ];
    const body = bodyLines.join("\n");
    const mailtoHref = `mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setSubmittedPacket({ subject, body, mailtoHref });
    setStatusMessage(
      `Support packet prepared for ${siteConfig.supportEmail}. Open your mail client or copy the message below.`
    );
  };

  const handleCopyPacket = async () => {
    if (!submittedPacket) {
      return;
    }
    try {
      await navigator.clipboard.writeText(
        `To: ${siteConfig.supportEmail}\nSubject: ${submittedPacket.subject}\n\n${submittedPacket.body}`
      );
      setCopiedState("copied");
      setStatusMessage("Support summary copied to clipboard.");
    } catch {
      setCopiedState("failed");
      setStatusMessage(
        `Unable to copy automatically. Use the email button or write to ${siteConfig.supportEmail}.`
      );
    }
  };

  return (
    <div className="bg-[var(--surface)] p-6 sm:p-8">
      <form noValidate onSubmit={handleSubmit} aria-labelledby="support-form-heading">
        <h2
          id="support-form-heading"
          className="editorial-heading text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)]"
        >
          Send a support report
        </h2>
        <p className="mt-2 text-[15px] text-[var(--muted)]">
          Reports are validated locally in your browser and formatted for direct
          email to{" "}
          <code className="code-token text-[14px] text-[var(--ink)]">
            {siteConfig.supportEmail}
          </code>
          .
        </p>

        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="support-name" className="text-[15px] font-semibold text-[var(--ink)]">
              Your name <span className="text-[var(--accent-text)]" aria-hidden="true">*</span>
            </label>
            <input
              ref={nameRef}
              id="support-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={values.name}
              aria-invalid={errors.name ? "true" : "false"}
              aria-describedby={errors.name ? "support-name-error" : undefined}
              onChange={(e) => handleFieldChange("name", e.target.value)}
              onBlur={() => handleFieldBlur("name")}
              className={cn("studio-input", errors.name && "field-invalid")}
            />
            {errors.name && (
              <p
                id="support-name-error"
                className="flex items-start gap-1.5 text-[14px] font-medium text-[var(--error)]"
              >
                <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="support-email" className="text-[15px] font-semibold text-[var(--ink)]">
              Reply email <span className="text-[var(--accent-text)]" aria-hidden="true">*</span>
            </label>
            <span id="support-email-hint" className="text-[13px] text-[var(--muted)]">
              Format: name@example.com
            </span>
            <input
              ref={emailRef}
              id="support-email"
              name="email"
              type="email"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              required
              value={values.email}
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={
                errors.email ? "support-email-hint support-email-error" : "support-email-hint"
              }
              onChange={(e) => handleFieldChange("email", e.target.value)}
              onBlur={() => handleFieldBlur("email")}
              className={cn("studio-input", errors.email && "field-invalid")}
            />
            {errors.email && (
              <p
                id="support-email-error"
                className="flex items-start gap-1.5 text-[14px] font-medium text-[var(--error)]"
              >
                <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="support-app" className="text-[15px] font-semibold text-[var(--ink)]">
              Application or project <span className="text-[var(--accent-text)]" aria-hidden="true">*</span>
            </label>
            <select
              ref={appRef}
              id="support-app"
              name="app"
              required
              value={values.app}
              aria-invalid={errors.app ? "true" : "false"}
              aria-describedby={errors.app ? "support-app-error" : undefined}
              onChange={(e) => handleFieldChange("app", e.target.value)}
              onBlur={() => handleFieldBlur("app")}
              className={cn("studio-input", errors.app && "field-invalid")}
            >
              <option value="Vault Ghost (com.zenkaimaster.vaultghost)">
                Vault Ghost (com.zenkaimaster.vaultghost)
              </option>
              <option value="Stack or Stop (com.zenkaimaster.stackorstop)">
                Stack or Stop (com.zenkaimaster.stackorstop)
              </option>
              <option value="Manga / Zen Manga (com.zenkaimaster.manga)">
                Manga / Zen Manga (com.zenkaimaster.manga)
              </option>
              <option value="Uptodown Publisher Verification">
                Uptodown Publisher Verification
              </option>
            </select>
            {errors.app && (
              <p
                id="support-app-error"
                className="flex items-start gap-1.5 text-[14px] font-medium text-[var(--error)]"
              >
                <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{errors.app}</span>
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="support-topic" className="text-[15px] font-semibold text-[var(--ink)]">
              Inquiry type <span className="text-[var(--accent-text)]" aria-hidden="true">*</span>
            </label>
            <select
              ref={topicRef}
              id="support-topic"
              name="topic"
              required
              value={values.topic}
              aria-invalid={errors.topic ? "true" : "false"}
              aria-describedby={errors.topic ? "support-topic-error" : undefined}
              onChange={(e) => handleFieldChange("topic", e.target.value)}
              onBlur={() => handleFieldBlur("topic")}
              className={cn("studio-input", errors.topic && "field-invalid")}
            >
              <option value="Bug report or gameplay issue">Bug report or gameplay issue</option>
              <option value="Android APK install or update">Android APK install or update</option>
              <option value="Privacy or permission question">Privacy or permission question</option>
              <option value="Publisher or store verification">Publisher or store verification</option>
            </select>
            {errors.topic && (
              <p
                id="support-topic-error"
                className="flex items-start gap-1.5 text-[14px] font-medium text-[var(--error)]"
              >
                <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{errors.topic}</span>
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label htmlFor="support-device" className="text-[15px] font-semibold text-[var(--ink)]">
              Device model and Android version (optional)
            </label>
            <span id="support-device-hint" className="text-[13px] text-[var(--muted)]">
              Example: Pixel 7a, Android 15, Vault Ghost v1.0.0
            </span>
            <input
              ref={deviceRef}
              id="support-device"
              name="device"
              type="text"
              value={values.device}
              aria-invalid={errors.device ? "true" : "false"}
              aria-describedby={
                errors.device ? "support-device-hint support-device-error" : "support-device-hint"
              }
              onChange={(e) => handleFieldChange("device", e.target.value)}
              onBlur={() => handleFieldBlur("device")}
              className={cn("studio-input", errors.device && "field-invalid")}
            />
            {errors.device && (
              <p
                id="support-device-error"
                className="flex items-start gap-1.5 text-[14px] font-medium text-[var(--error)]"
              >
                <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{errors.device}</span>
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label htmlFor="support-message" className="text-[15px] font-semibold text-[var(--ink)]">
              Details <span className="text-[var(--accent-text)]" aria-hidden="true">*</span>
            </label>
            <span id="support-message-hint" className="text-[13px] text-[var(--muted)]">
              Include steps to reproduce, stage number, or verification question (minimum 15
              characters).
            </span>
            <textarea
              ref={messageRef}
              id="support-message"
              name="message"
              rows={5}
              required
              value={values.message}
              aria-invalid={errors.message ? "true" : "false"}
              aria-describedby={
                errors.message
                  ? "support-message-hint support-message-error"
                  : "support-message-hint"
              }
              onChange={(e) => handleFieldChange("message", e.target.value)}
              onBlur={() => handleFieldBlur("message")}
              className={cn("studio-input resize-y", errors.message && "field-invalid")}
            />
            {errors.message && (
              <p
                id="support-message-error"
                className="flex items-start gap-1.5 text-[14px] font-medium text-[var(--error)]"
              >
                <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{errors.message}</span>
              </p>
            )}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="press-target inline-flex min-h-12 items-center rounded-[2px] bg-[var(--accent)] px-6 py-3 text-[15px] font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
          >
            Prepare support email
          </button>
          <a
            href={`mailto:${siteConfig.supportEmail}`}
            className="editorial-link inline-flex min-h-11 items-center text-[15px] font-medium text-[var(--ink)]"
          >
            Write directly to {siteConfig.supportEmail}
          </a>
        </div>

        <div
          role="status"
          aria-live="polite"
          className={cn(
            "mt-6 min-h-6 text-[15px] font-medium",
            submittedPacket
              ? "text-[var(--success)]"
              : Object.keys(errors).length > 0
                ? "text-[var(--error)]"
                : "text-[var(--muted)]"
          )}
        >
          {statusMessage}
        </div>
      </form>

      {submittedPacket && (
        <div className="mt-6 bg-[var(--bg)] p-5">
          <h3 className="editorial-heading text-lg font-semibold text-[var(--ink)]">
            Ready to send
          </h3>
          <p className="mt-1 text-[14px] text-[var(--muted)]">
            Your validated message is ready. Launch your default email app or copy the
            formatted text.
          </p>
          <pre className="code-token mt-4 overflow-x-auto bg-[var(--surface)] p-4 text-[13px] leading-relaxed whitespace-pre-wrap text-[var(--ink)]">
            {`To: ${siteConfig.supportEmail}\nSubject: ${submittedPacket.subject}\n\n${submittedPacket.body}`}
          </pre>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href={submittedPacket.mailtoHref}
              className="press-target inline-flex min-h-11 items-center gap-2 rounded-[2px] bg-[var(--ink)] px-4 py-2 text-[14px] font-semibold text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
            >
              <Mail size={16} aria-hidden="true" />
              <span>Open in email app</span>
            </a>
            <button
              type="button"
              onClick={handleCopyPacket}
              className="press-target inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-[14px] font-semibold text-[var(--ink)] hover:bg-[var(--surface-strong)]"
            >
              {copiedState === "copied" ? (
                <Check size={16} aria-hidden="true" />
              ) : (
                <Copy size={16} aria-hidden="true" />
              )}
              <span>
                {copiedState === "copied" ? "Copied to clipboard" : "Copy report text"}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
