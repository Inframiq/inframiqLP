"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { trackEvent } from "@/lib/posthog";

interface FeedbackSurveyProps {
  /** What this feedback is attached to - e.g. the product name from the demo
   *  request, so responses in the inbox and in PostHog stay correlated with
   *  what the visitor was actually looking at. */
  context: string;
  /** Reuses the email already collected on the request form, so a reply is
   *  possible without asking for it a second time. */
  email?: string;
}

const questions = [
  { key: "attention", label: "What caught your attention?" },
  { key: "confusion", label: "What confused you, if anything?" },
  { key: "intent", label: "Would you sign up / request a demo? Why or why not?" },
  { key: "missing", label: "What's missing from what we offer?" },
] as const;

type AnswerKey = (typeof questions)[number]["key"];
type Answers = Record<AnswerKey, string>;

const emptyAnswers: Answers = { attention: "", confusion: "", intent: "", missing: "" };

export default function FeedbackSurvey({ context, email }: FeedbackSurveyProps) {
  const [answers, setAnswers] = useState<Answers>(emptyAnswers);
  const [status, setStatus] = useState<"pending" | "sending" | "done">("pending");
  const hasFiredShown = useRef(false);

  useEffect(() => {
    if (hasFiredShown.current) return;
    hasFiredShown.current = true;
    trackEvent("feedback_survey_shown", { context });
  }, [context]);

  const handleSkip = () => {
    trackEvent("feedback_survey_skipped", { context });
    setStatus("done");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    const answeredCount = questions.filter((q) => answers[q.key].trim()).length;
    try {
      await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ context, email, ...answers }),
      });
    } catch {
      // Best-effort - a failed feedback send shouldn't block the visitor or
      // look like the (already-successful) request itself failed.
    }
    trackEvent("feedback_survey_submitted", { context, answered_count: answeredCount });
    setStatus("done");
  };

  if (status === "done") {
    return (
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="mt-8 flex items-center gap-2 text-[14px] text-graphite"
      >
        <CheckCircle2 size={14} className="text-cobalt" />
        Thanks for the feedback.
      </motion.p>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.15 }}
      onSubmit={handleSubmit}
      className="mt-10 border-t border-rule pt-8 text-left"
    >
      <p className="mb-6 text-[15px] text-graphite">
        One quick favor, totally optional - helps us improve this page.
      </p>
      <div>
        {questions.map((q) => (
          <label key={q.key} className="field block">
            <span className="text-[13px] text-graphite">{q.label}</span>
            <textarea
              rows={1}
              value={answers[q.key]}
              onChange={(e) => setAnswers({ ...answers, [q.key]: e.target.value })}
              className="field-input resize-none"
            />
          </label>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-5">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-10 items-center rounded-full bg-ink px-5 text-[14px] font-medium text-white transition-colors duration-300 hover:bg-navy disabled:opacity-50"
        >
          {status === "sending" ? "Sending…" : "Send feedback"}
        </button>
        <button
          type="button"
          onClick={handleSkip}
          disabled={status === "sending"}
          className="text-[14px] text-mute transition-colors duration-150 hover:text-ink"
        >
          Skip
        </button>
      </div>
    </motion.form>
  );
}
