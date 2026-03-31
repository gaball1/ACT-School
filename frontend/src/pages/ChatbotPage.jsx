/* eslint-disable no-unused-vars */
import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { FiSend, FiStar, FiRefreshCw } from "react-icons/fi";

import { useAuth } from "../contexts/AuthContext";
import Navbar from "../components/Layout/Navbar";
import Breadcrumbs from "../components/UI/Breadcrumbs";
import { PageSkeleton } from "../components/UI/Skeleton";
import { activityService } from "../services/activities";
import { aiService } from "../services/ai";

const buildWelcome = (role) => {
  if (role === "teacher") {
    return {
      role: "assistant",
      content:
        "Hi teacher! Describe what kind of activity you want (topic, target class, timing). I will suggest ready-to-create activity ideas.",
    };
  }
  if (role === "admin") {
    return {
      role: "assistant",
      content:
        "Hello! Tell me what you want to improve in activities, and I can suggest activity ideas or help students choose.",
    };
  }
  return {
    role: "assistant",
    content:
      "Hi! Tell me what you like and your class. I’ll recommend approved activities that fit you and help you join them.",
  };
};

export default function ChatbotPage() {
  const { role, user } = useAuth();
  const queryClient = useQueryClient();

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [assistantPayload, setAssistantPayload] = useState(null);
  const [error, setError] = useState("");

  const chatEndRef = useRef(null);

  const visibleRole = role === "admin" ? "teacher" : role;
  const canRecommend = role === "student";
  const canCreate = role === "teacher" || role === "admin";

  useEffect(() => {
    // This reset is intentional: it initializes the chat with a welcome message
    // when the assistant mode changes.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMessages([buildWelcome(visibleRole)]);
  }, [visibleRole]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMutation = useMutation({
    mutationFn: async () => {
      const content = input.trim();
      const nextMessages = [...messages, { role: "user", content }];
      const payload = await aiService.chat({ messages: nextMessages });
      return { payload, content };
    },
    onMutate: () => {
      setError("");
      setLoading(true);
    },
    onSuccess: ({ payload, content }) => {
      setAssistantPayload(payload);
      setMessages((prev) => [
        ...prev,
        { role: "user", content },
        { role: "assistant", content: payload?.replyText || "" },
      ]);
      setInput("");
    },
    onError: (err) => {
      const message = err?.error
        ? `${err?.message || "AI request failed"}: ${err.error}`
        : err?.message || "Failed to get AI response.";
      setError(message);
      toast.error(message);
    },
    onSettled: () => setLoading(false),
  });

  const joinMutation = useMutation({
    mutationFn: async (activityId) => activityService.join(activityId),
    onSuccess: () => {
      toast.success("Joined activity!");
      queryClient.invalidateQueries({ queryKey: ["activities"] });
    },
    onError: (err) => {
      toast.error(err?.message || "Failed to join activity");
    },
  });

  const createMutation = useMutation({
    mutationFn: async (template) => {
      const payload = {
        title: template.title,
        description: template.description,
        date: template.date,
        location: template.location,
        maxParticipants: template.maxParticipants ?? undefined,
        points: template.points,
      };
      return activityService.create(payload);
    },
    onSuccess: () => {
      toast.success("Activity created (pending approval if needed).");
      queryClient.invalidateQueries({ queryKey: ["activities"] });
    },
    onError: (err) => {
      toast.error(err?.message || "Failed to create activity");
    },
  });

  const quickActions = useMemo(() => {
    if (role === "teacher" || role === "admin") {
      return [
        "Suggest 3 engaging activity ideas for my students this month.",
        "I want an activity focused on teamwork and leadership. Target class: " +
          (user?.class || "___") +
          ".",
      ];
    }
    return [
      "Recommend approved activities that fit my class and interests.",
      "Suggest activities I can join next week. My class is " +
        (user?.class || "___") +
        ".",
    ];
  }, [role, user?.class]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    if (!input.trim()) return;
    sendMutation.mutate();
  };

  if (!role) return <PageSkeleton />;

  const recommendedActivities = assistantPayload?.recommendedActivities || [];
  const activityTemplates = assistantPayload?.activityTemplates || [];
  const questionsToClarify = assistantPayload?.questionsToClarify || [];

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <div className="mx-auto max-w-5xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <Breadcrumbs />

        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">AI Assistant</h1>
            <p className="mt-1 text-sm text-slate-600">
              {canRecommend
                ? "Get activity recommendations and join in one click."
                : "Get activity ideas and create them fast."}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/80 bg-white px-4 py-2 shadow-sm">
            <FiStar className="h-4 w-4 text-primary-600" />
            <span className="text-sm font-semibold text-slate-700">
              Mode: {role === "admin" ? "Teacher-like" : role}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm">
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-5 py-4">
                <p className="text-sm font-semibold text-slate-700">
                  Conversation
                </p>
                {loading ? (
                  <div className="inline-flex items-center gap-2 text-sm text-slate-600">
                    <FiRefreshCw className="h-4 w-4 animate-spin" />
                    Thinking…
                  </div>
                ) : null}
              </div>

              <div className="max-h-[520px] overflow-auto px-5 py-4">
                {messages.map((m, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mb-4 flex ${
                      m.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm ${
                        m.role === "user"
                          ? "bg-primary-600 text-white"
                          : "bg-slate-100 text-slate-800"
                      }`}
                    >
                      {m.content}
                    </div>
                  </motion.div>
                ))}
                <div ref={chatEndRef} />
              </div>

              <div className="border-t border-slate-100 px-5 py-4">
                {error ? (
                  <div className="mb-3 rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-sm text-rose-800">
                    {error}
                  </div>
                ) : null}

                <form onSubmit={handleSubmit} className="flex gap-2">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={
                      canRecommend
                        ? "Type what you like / your class…"
                        : "Describe an activity topic / class…"
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                    disabled={loading}
                  />
                  <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="inline-flex items-center justify-center rounded-xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-700 disabled:opacity-60"
                  >
                    <FiSend className="h-4 w-4" />
                    Send
                  </button>
                </form>

                <div className="mt-3 flex flex-wrap gap-2">
                  {quickActions.map((a, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setInput(a);
                      }}
                      disabled={loading}
                      className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
                    >
                      {a.length > 40 ? a.slice(0, 40) + "…" : a}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-5 py-4">
                <p className="text-sm font-semibold text-slate-700">
                  Suggestions
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Based on the last AI response.
                </p>
              </div>

              <div className="px-5 py-4">
                {canRecommend ? (
                  <>
                    {recommendedActivities.length ? (
                      <div className="space-y-3">
                        {recommendedActivities.map((a) => (
                          <div
                            key={a._id}
                            className="rounded-xl border border-slate-200 bg-slate-50 p-3"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <p className="text-sm font-bold text-slate-900">
                                  {a.title}
                                </p>
                                <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                                  {a.reason}
                                </p>
                              </div>
                              {a.matchScore != null ? (
                                <span className="shrink-0 rounded-full bg-primary-100 px-2 py-0.5 text-[10px] font-bold text-primary-700">
                                  {Math.round(a.matchScore)}%
                                </span>
                              ) : null}
                            </div>
                            <div className="mt-2 flex items-center gap-2 text-xs text-slate-600">
                              <span>
                                {a.location || "No location"}
                              </span>
                              <span aria-hidden>•</span>
                              <span>
                                {a.date
                                  ? new Date(a.date).toLocaleDateString(
                                      "en-US",
                                      { month: "short", day: "numeric" }
                                    )
                                  : ""}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => joinMutation.mutate(a._id)}
                              disabled={joinMutation.isPending}
                              className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-primary-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-primary-700 disabled:opacity-60"
                            >
                              Join activity
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-slate-600">
                        Ask for recommendations to see activity ideas here.
                      </p>
                    )}
                  </>
                ) : null}

                {canCreate ? (
                  <>
                    {questionsToClarify.length ? (
                      <div className="mb-3 rounded-xl border border-amber-200 bg-amber-50 p-3">
                        <p className="text-xs font-bold text-amber-900">
                          Quick questions:
                        </p>
                        <ul className="mt-2 list-disc pl-5 text-xs text-amber-900">
                          {questionsToClarify.map((q, i) => (
                            <li key={i}>{q}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    {activityTemplates.length ? (
                      <div className="space-y-3">
                        {activityTemplates.map((t, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl border border-slate-200 bg-slate-50 p-3"
                          >
                            <p className="text-sm font-bold text-slate-900">
                              {t.title}
                            </p>
                            <p className="mt-1 text-xs text-slate-600 line-clamp-3">
                              {t.description}
                            </p>
                            <div className="mt-2 text-xs text-slate-600">
                              <div>
                                <span className="font-semibold">Date:</span>{" "}
                                {t.date
                                  ? new Date(t.date).toLocaleString("en-US", {
                                      month: "short",
                                      day: "numeric",
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })
                                  : ""}
                              </div>
                              <div className="mt-1">
                                <span className="font-semibold">Location:</span>{" "}
                                {t.location || "N/A"}
                              </div>
                              <div className="mt-1">
                                <span className="font-semibold">
                                  Participants:
                                </span>{" "}
                                {t.maxParticipants ?? "Unlimited"}
                              </div>
                              <div className="mt-1">
                                <span className="font-semibold">Points:</span>{" "}
                                {t.points}
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => createMutation.mutate(t)}
                              disabled={createMutation.isPending}
                              className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
                            >
                              Create activity
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-slate-600">
                        Describe what you want. The AI will propose activity templates here.
                      </p>
                    )}
                  </>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

