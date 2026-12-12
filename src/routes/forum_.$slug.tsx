import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, MessageCircle, Send, Eye } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { supabase } from "@/lib/supabase";
import type { ForumTopic } from "./forum";

type ForumReply = {
  id: string;
  body: string;
  author_name: string;
  author_avatar_url: string | null;
  created_at: string;
};

export const Route = createFileRoute("/forum_/$slug")({
  loader: async ({ params }) => {
    const { data: topic } = await supabase
      .from("forum_topics")
      .select("*,forum_categories(slug,name,description)")
      .eq("slug", params.slug)
      .eq("status", "published")
      .maybeSingle();
    if (!topic) return { topic: null, replies: [] as ForumReply[] };
    const { data: replies } = await supabase
      .from("forum_replies")
      .select("id,body,author_name,author_avatar_url,created_at")
      .eq("topic_id", topic.id)
      .eq("status", "published")
      .order("created_at", { ascending: true });
    return { topic: topic as ForumTopic, replies: (replies ?? []) as ForumReply[] };
  },
  head: ({ loaderData }) => {
    const title = loaderData?.topic?.title || "Forum konusu bulunamadı";
    const description =
      loaderData?.topic?.body?.slice(0, 155) || "StajyerBul forumunda staj ve kariyer soruları.";
    return {
      meta: [
        { title: `${title} | StajyerBul Forum` },
        { name: "description", content: description },
        { name: "robots", content: loaderData?.topic ? "index, follow" : "noindex" },
      ],
      links: loaderData?.topic
        ? [{ rel: "canonical", href: `https://stajyerbul.com.tr/forum/${loaderData.topic.slug}` }]
        : [],
      scripts: loaderData?.topic
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "DiscussionForumPosting",
                headline: loaderData.topic.title,
                text: loaderData.topic.body,
                datePublished: loaderData.topic.created_at,
                author: { "@type": "Person", name: loaderData.topic.author_name },
                url: `https://stajyerbul.com.tr/forum/${loaderData.topic.slug}`,
              }),
            },
          ]
        : [],
    };
  },
  component: ForumTopicPage,
});

function ForumTopicPage() {
  const { topic, replies: initialReplies } = Route.useLoaderData();
  const [replies, setReplies] = useState(initialReplies);
  const [body, setBody] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  if (!topic)
    return (
      <>
        <Navbar />
        <main className="container-x flex-1 py-20 text-center">
          <h1 className="text-2xl font-bold">Konu bulunamadı</h1>
          <Link to="/forum" className="mt-4 inline-block text-primary">
            Foruma dön
          </Link>
        </main>
        <Footer />
      </>
    );

  const addReply = async (event: React.FormEvent) => {
    event.preventDefault();
    if (body.trim().length < 2) return setMessage("Cevabın en az 2 karakter olmalı.");
    setSaving(true);
    setMessage("");
    try {
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) {
        window.location.href = "/giris?redirect=/forum/" + topic.slug;
        return;
      }
      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name,avatar_url")
        .eq("id", auth.user.id)
        .maybeSingle();
      const { data, error } = await supabase
        .from("forum_replies")
        .insert({
          topic_id: topic.id,
          body: body.trim(),
          author_id: auth.user.id,
          author_name: profile?.full_name || auth.user.email?.split("@")[0] || "StajyerBul üyesi",
          author_avatar_url: profile?.avatar_url || null,
          status: "pending",
        })
        .select("id,body,author_name,author_avatar_url,created_at")
        .single();
      if (error) throw error;
      if (data) setReplies((items) => [...items, data as ForumReply]);
      setBody("");
      setMessage("Cevabın moderasyon kuyruğuna alındı.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Cevap gönderilemedi.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="container-x flex-1 py-10">
        <Link
          to="/forum"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="size-4" /> Foruma dön
        </Link>
        <article className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-sm md:p-10">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            {topic.forum_categories?.name || "Forum"}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">{topic.title}</h1>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span>{topic.author_name}</span>
            <span>{new Date(topic.created_at).toLocaleDateString("tr-TR")}</span>
            <span className="inline-flex items-center gap-1">
              <Eye className="size-4" />
              {topic.view_count || 0}
            </span>
          </div>
          <div className="prose prose-slate mt-8 max-w-none whitespace-pre-wrap text-[17px] leading-8 dark:prose-invert">
            {topic.body}
          </div>
        </article>
        <section className="mt-8">
          <h2 className="text-xl font-bold">Cevaplar ({replies.length})</h2>
          <div className="mt-4 space-y-3">
            {replies.map((reply) => (
              <div key={reply.id} className="rounded-2xl border border-border bg-card p-5">
                <div className="flex items-center justify-between text-sm">
                  <strong>{reply.author_name}</strong>
                  <span className="text-xs text-muted-foreground">
                    {new Date(reply.created_at).toLocaleDateString("tr-TR")}
                  </span>
                </div>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
                  {reply.body}
                </p>
              </div>
            ))}
          </div>
          <form onSubmit={addReply} className="mt-6 rounded-2xl border border-border bg-card p-5">
            <h3 className="font-bold">Cevap yaz</h3>
            {message && <p className="mt-2 text-sm text-muted-foreground">{message}</p>}
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              maxLength={5000}
              rows={4}
              placeholder="Deneyimini veya önerini paylaş..."
              className="mt-3 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm"
            />
            <button
              disabled={saving}
              className="mt-3 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground"
            >
              <Send className="size-4" />
              {saving ? "Gönderiliyor..." : "Cevabı gönder"}
            </button>
          </form>
        </section>
      </main>
      <Footer />
    </div>
  );
}
