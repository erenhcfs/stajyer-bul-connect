import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { MessageCircle, Plus, Search, Users, Clock, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { supabase } from "@/lib/supabase";

type ForumCategory = { slug: string; name: string; description: string };
export type ForumTopic = {
  id: string;
  slug: string;
  category_slug: string;
  title: string;
  body: string;
  author_id: string;
  author_name: string;
  author_avatar_url: string | null;
  view_count: number;
  created_at: string;
  forum_categories?: ForumCategory | null;
};

const fallbackCategories: ForumCategory[] = [
  { slug: "mesem", name: "MESEM", description: "Maaş, izin ve mesleki eğitim soruları" },
  {
    slug: "staj-surecleri",
    name: "Staj Süreçleri",
    description: "Başvuru, okul ve işletme deneyimleri",
  },
  { slug: "kariyer", name: "Kariyer ve CV", description: "CV, mülakat ve kariyer önerileri" },
  { slug: "isletmeler", name: "İşletmeler", description: "Stajyer arayan işletmeler için" },
];

export const Route = createFileRoute("/forum")({
  loader: async () => {
    const [categories, topics] = await Promise.all([
      supabase.from("forum_categories").select("slug,name,description").order("name"),
      supabase
        .from("forum_topics")
        .select("*,forum_categories(slug,name,description)")
        .eq("status", "published")
        .order("created_at", { ascending: false })
        .limit(50),
    ]);
    return {
      categories: (categories.data ?? fallbackCategories) as ForumCategory[],
      topics: (topics.data ?? []) as ForumTopic[],
    };
  },
  head: () => ({
    meta: [
      { title: "Staj Forumu | MESEM ve Kariyer Soruları | StajyerBul" },
      {
        name: "description",
        content:
          "MESEM, staj maaşı, staj yeri, CV ve kariyer sorularını öğrenciler ve işletmelerle konuşun.",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
    ],
    links: [{ rel: "canonical", href: "https://stajyerbul.com.tr/forum" }],
  }),
  component: ForumPage,
});

function ForumPage() {
  const { categories, topics: initialTopics } = Route.useLoaderData();
  const [topics, setTopics] = useState(initialTopics);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [showComposer, setShowComposer] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [topicCategory, setTopicCategory] = useState(categories[0]?.slug || "mesem");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const filteredTopics = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("tr-TR");
    return topics.filter((topic) => {
      const matchesCategory = category === "all" || topic.category_slug === category;
      const matchesQuery =
        !normalized ||
        `${topic.title} ${topic.body}`.toLocaleLowerCase("tr-TR").includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [category, query, topics]);

  const createTopic = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage("");
    if (title.trim().length < 10 || body.trim().length < 20) {
      setMessage("Başlık en az 10, açıklama en az 20 karakter olmalı.");
      return;
    }
    setSaving(true);
    try {
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) {
        window.location.href = "/giris?redirect=/forum";
        return;
      }
      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name,avatar_url")
        .eq("id", auth.user.id)
        .maybeSingle();
      const slug = `${title
        .trim()
        .toLocaleLowerCase("tr-TR")
        .replace(/[^a-z0-9ğüşöçıİĞÜŞÖÇ]+/gi, "-")
        .replace(/^-|-$/g, "")}-${Date.now().toString(36)}`;
      const { data, error } = await supabase
        .from("forum_topics")
        .insert({
          slug,
          category_slug: topicCategory,
          title: title.trim(),
          body: body.trim(),
          author_id: auth.user.id,
          author_name: profile?.full_name || auth.user.email?.split("@")[0] || "StajyerBul üyesi",
          author_avatar_url: profile?.avatar_url || null,
          status: "pending",
        })
        .select("*")
        .single();
      if (error) throw error;
      if (data) setTopics((items) => [data as ForumTopic, ...items]);
      setTitle("");
      setBody("");
      setShowComposer(false);
      setMessage("Konunuz moderasyon kuyruğuna alındı. Onaylandığında forumda yayınlanacak.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Konu oluşturulamadı.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="container-x flex-1 py-10">
        <section className="rounded-3xl bg-gradient-to-br from-primary/10 via-card to-card p-7 shadow-sm md:p-10">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
              <MessageCircle className="size-4" /> StajyerBul Topluluğu
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight md:text-5xl">
              Sor, paylaş, birlikte ilerle.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
              MESEM, staj maaşı, staj yeri, CV ve kariyer sorularını öğrencilerle ve işletmelerle
              konuş.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => setShowComposer(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"
              >
                <Plus className="size-4" /> Yeni konu aç
              </button>
              <span className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
                <Users className="size-4" /> Gerçek deneyimler, güvenli topluluk
              </span>
            </div>
          </div>
        </section>

        {message && (
          <p className="mt-5 rounded-xl border border-border bg-card p-4 text-sm">{message}</p>
        )}
        {showComposer && (
          <form
            onSubmit={createTopic}
            className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-sm"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">Yeni konu aç</h2>
              <button
                type="button"
                onClick={() => setShowComposer(false)}
                className="text-sm text-muted-foreground"
              >
                Kapat
              </button>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <input
                required
                minLength={10}
                maxLength={140}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Örn: 2027 MESEM maaşı ne kadar olur?"
                className="md:col-span-2 rounded-xl border border-input bg-background px-4 py-3 text-sm"
              />
              <select
                value={topicCategory}
                onChange={(e) => setTopicCategory(e.target.value)}
                className="rounded-xl border border-input bg-background px-4 py-3 text-sm"
              >
                {categories.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              required
              minLength={20}
              maxLength={10000}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Sorunu veya deneyimini ayrıntılı yaz..."
              rows={5}
              className="mt-4 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm"
            />
            <button
              disabled={saving}
              className="mt-4 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground disabled:opacity-60"
            >
              {saving ? "Gönderiliyor..." : "Konuyu gönder"}
            </button>
            <p className="mt-2 text-xs text-muted-foreground">
              İlk gönderiler spam ve kişisel veri kontrolü için moderasyon onayından geçer.
            </p>
          </form>
        )}

        <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
          <aside className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Kategoriler
            </h2>
            <button
              onClick={() => setCategory("all")}
              className={`w-full rounded-xl px-4 py-3 text-left text-sm font-semibold ${category === "all" ? "bg-primary text-primary-foreground" : "border border-border bg-card"}`}
            >
              Tüm konular
            </button>
            {categories.map((item) => (
              <button
                key={item.slug}
                onClick={() => setCategory(item.slug)}
                className={`w-full rounded-xl px-4 py-3 text-left text-sm font-semibold ${category === item.slug ? "bg-primary text-primary-foreground" : "border border-border bg-card"}`}
              >
                <span className="block">{item.name}</span>
                <span
                  className={`mt-1 block text-xs font-normal ${category === item.slug ? "text-primary-foreground/80" : "text-muted-foreground"}`}
                >
                  {item.description}
                </span>
              </button>
            ))}
          </aside>
          <section>
            <div className="mb-4 flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
              <Search className="size-4 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Forumda ara..."
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
            <div className="space-y-3">
              {filteredTopics.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border p-12 text-center">
                  <MessageCircle className="mx-auto size-10 text-muted-foreground" />
                  <h2 className="mt-3 font-bold">Henüz yayınlanmış konu yok</h2>
                  <p className="mt-1 text-sm text-muted-foreground">İlk soruyu sen açabilirsin.</p>
                </div>
              ) : (
                filteredTopics.map((topic) => (
                  <Link
                    key={topic.id}
                    to="/forum/$slug"
                    params={{ slug: topic.slug }}
                    className="group block rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-bold text-primary">
                          {categories.find((item) => item.slug === topic.category_slug)?.name ||
                            "Forum"}
                        </span>
                        <h3 className="mt-1 text-lg font-bold group-hover:text-primary">
                          {topic.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                          {topic.body}
                        </p>
                      </div>
                      <ArrowRight className="mt-1 hidden size-5 text-muted-foreground group-hover:text-primary sm:block" />
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span>{topic.author_name}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="size-3.5" />
                        {new Date(topic.created_at).toLocaleDateString("tr-TR")}
                      </span>
                      <span>{topic.view_count || 0} görüntülenme</span>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
