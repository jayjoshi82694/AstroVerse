import { AnimatePresence, motion } from "framer-motion";
import { Bot, ChevronRight, LoaderCircle, LogIn, MessageSquareText, RotateCcw, Send, Sparkles, Trash2, UserRound, X } from "lucide-react";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import "katex/dist/katex.min.css";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";
import { projectId, publicAnonKey } from "../../utils/supabase/info";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const welcome: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content: "Hello, explorer. I’m **AstroVerse AI**. Ask me about the world or chapter you’re viewing, or any mystery in the universe.",
};

function currentPageContext() {
  const heading = document.querySelector(".book-copy h1, .detail-hero h1, .utility-hero h1, .academy-hero h1, main h1")?.textContent?.trim() || document.title;
  const relevant = Array.from(document.querySelectorAll(".book-copy p, .visual-caption, .detail-hero-copy p, .overview-section p, .utility-hero p, .academy-hero p"))
    .map((element) => element.textContent?.trim())
    .filter(Boolean)
    .join("\n")
    .slice(0, 3600);
  return `Route: ${window.location.pathname}${window.location.search}\nCurrent page/topic: ${heading}\nVisible AstroVerse reference:\n${relevant || "No detailed page content is currently visible."}`;
}

function suggestionsForPage() {
  const path = window.location.pathname;
  const heading = document.querySelector(".book-copy h1, .detail-hero h1")?.textContent?.trim();
  if (path.startsWith("/planet/") && heading) {
    return [`Why is ${heading} scientifically important?`, `Could humans visit ${heading}?`, `Compare ${heading} with Earth`];
  }
  if (path === "/space-book" && heading) {
    return [`Explain ${heading} in simple language`, `Give me an exam-ready summary`, `What is the latest research on this topic?`];
  }
  if (path.includes("academy")) return ["Teach me stellar evolution step by step", "Quiz me on the Solar System", "Explain gravity with an example"];
  return ["How do black holes bend time?", "Why are there eight planets?", "Explain the Big Bang step by step"];
}

export default function AstroVerseAI() {
  const { user, session } = useAuth();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([welcome]);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [error, setError] = useState("");
  const [remaining, setRemaining] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const suggestions = useMemo(() => suggestionsForPage(), [open]);

  useEffect(() => {
    setMessages([welcome]);
    setConversationId(null);
    setError("");
  }, [user?.id]);

  useEffect(() => {
    if (!open || !user || conversationId) return;
    setHistoryLoading(true);
    supabase
      .from("ai_chat_sessions")
      .select("id")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false })
      .limit(1)
      .maybeSingle()
      .then(async ({ data, error: sessionError }) => {
        if (sessionError) throw sessionError;
        if (!data) return;
        setConversationId(data.id);
        const { data: stored, error: messageError } = await supabase
          .from("ai_chat_messages")
          .select("id,role,content")
          .eq("conversation_id", data.id)
          .order("created_at");
        if (messageError) throw messageError;
        if (stored?.length) setMessages([welcome, ...(stored as ChatMessage[])]);
      })
      .catch(() => setError("Cloud history is unavailable until the AstroVerse AI migration is applied."))
      .finally(() => setHistoryLoading(false));
  }, [open, user, conversationId]);

  useEffect(() => {
    if (!open) return;
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading, open]);

  const ensureConversation = async (firstQuestion: string) => {
    if (!user) return null;
    if (conversationId) return conversationId;
    const { data, error: createError } = await supabase
      .from("ai_chat_sessions")
      .insert({
        user_id: user.id,
        title: firstQuestion.slice(0, 90),
        page_context: currentPageContext().slice(0, 1000),
      })
      .select("id")
      .single();
    if (createError) throw createError;
    setConversationId(data.id);
    return data.id as string;
  };

  const persistMessage = async (id: string | null, message: ChatMessage) => {
    if (!user || !id) return;
    const { error: insertError } = await supabase.from("ai_chat_messages").insert({
      conversation_id: id,
      user_id: user.id,
      role: message.role,
      content: message.content,
    });
    if (insertError) throw insertError;
    await supabase.from("ai_chat_sessions").update({ updated_at: new Date().toISOString() }).eq("id", id);
  };

  const ask = async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || loading) return;
    setError("");
    setInput("");
    const userMessage: ChatMessage = { id: crypto.randomUUID(), role: "user", content: trimmed };
    const conversation = [...messages.filter((message) => message.id !== "welcome"), userMessage].slice(-12);
    setMessages((current) => [...current, userMessage]);
    setLoading(true);

    try {
      let activeConversation: string | null = null;
      try {
        activeConversation = await ensureConversation(trimmed);
        await persistMessage(activeConversation, userMessage);
      } catch {
        setError("Your question will continue, but cloud history could not be saved.");
      }

      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/server/make-server-e09e5f70/chat`, {        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${session?.access_token || publicAnonKey}`,
        },
        body: JSON.stringify({
          messages: conversation.map(({ role, content }) => ({ role, content })),
          context: currentPageContext(),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "AstroVerse AI could not answer.");
      const assistantMessage: ChatMessage = { id: crypto.randomUUID(), role: "assistant", content: result.answer };
      setMessages((current) => [...current, assistantMessage]);
      setRemaining(typeof result.remaining === "number" ? result.remaining : null);
      try {
        await persistMessage(activeConversation, assistantMessage);
      } catch {
        setError("The answer arrived, but cloud history could not be saved.");
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The cosmic link was interrupted.");
    } finally {
      setLoading(false);
    }
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    void ask(input);
  };

  const clearChat = async () => {
    if (user && conversationId) {
      const { error: deleteError } = await supabase.from("ai_chat_sessions").delete().eq("id", conversationId);
      if (deleteError) return setError("Cloud history could not be cleared.");
    }
    setMessages([welcome]);
    setConversationId(null);
    setError("");
    setRemaining(null);
  };

  return (
    <>
      <motion.button className="astro-ai-fab" onClick={() => setOpen(true)} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} aria-label="Open AstroVerse AI">
        <span><Sparkles /></span><div><strong>AstroVerse AI</strong><small><i /> ONLINE</small></div><ChevronRight />
      </motion.button>
      <AnimatePresence>
        {open && (
          <>
            <motion.button className="astro-ai-backdrop" onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-label="Close AstroVerse AI" />
            <motion.aside className="astro-ai-panel" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 28, stiffness: 260 }} aria-label="AstroVerse AI chat">
              <header className="astro-ai-header">
                <div className="astro-ai-avatar"><Bot /><i /></div>
                <div><small>INTELLIGENT SPACE GUIDE</small><h2>AstroVerse AI</h2><span><i /> Connected to the universe</span></div>
                <button onClick={() => void clearChat()} title="Clear chat"><Trash2 /></button>
                <button onClick={() => setOpen(false)} title="Close chat"><X /></button>
              </header>
              <div className="astro-ai-context"><MessageSquareText /><span>CONTEXT</span><strong>{document.querySelector(".book-copy h1, .detail-hero h1, main h1")?.textContent?.trim() || "AstroVerse"}</strong></div>
              <div className="astro-ai-messages" ref={scrollRef}>
                {historyLoading && <div className="astro-ai-history-loading"><LoaderCircle className="spin" /> Restoring your cosmic conversation…</div>}
                {messages.map((message) => (
                  <motion.div className={`astro-ai-message ${message.role}`} key={message.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                    <span>{message.role === "assistant" ? <Bot /> : <UserRound />}</span>
                    <div>
                      <small>{message.role === "assistant" ? "ASTROVERSE AI" : "YOU"}</small>
                      {message.role === "assistant" ? (
                        <ReactMarkdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeKatex]}>{message.content}</ReactMarkdown>
                      ) : <p>{message.content}</p>}
                    </div>
                  </motion.div>
                ))}
                {loading && <motion.div className="astro-ai-message assistant" initial={{ opacity: 0 }} animate={{ opacity: 1 }}><span><Bot /></span><div><small>ASTROVERSE AI IS THINKING</small><div className="typing-orbit"><i /><i /><i /></div></div></motion.div>}
              </div>
              {messages.length === 1 && !loading && (
                <div className="astro-ai-suggestions">
                  <span>SUGGESTED TRANSMISSIONS</span>
                  {suggestions.map((suggestion) => <button key={suggestion} onClick={() => void ask(suggestion)}>{suggestion}<ChevronRight /></button>)}
                </div>
              )}
              {error && <button className="astro-ai-error" onClick={() => setError("")}>{error}<X /></button>}
              <form className="astro-ai-composer" onSubmit={submit}>
                <textarea value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); void ask(input); } }} placeholder="Ask about the universe…" maxLength={4000} rows={1} />
                <button disabled={!input.trim() || loading} aria-label="Send question">{loading ? <LoaderCircle className="spin" /> : <Send />}</button>
              </form>
              <footer className="astro-ai-footer">
                <span>AI can make mistakes. Verify important scientific claims.</span>
                {user ? <small>{remaining !== null ? `${remaining} transmissions remaining this minute` : "History synced securely"}</small> : <a href="/login" onClick={() => setOpen(false)}><LogIn /> Sign in to save history</a>}
              </footer>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
