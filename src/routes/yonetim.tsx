import type { JobListing, PlatformSettings, Profile } from "@/lib/models";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { adminRequest } from "@/lib/admin-client";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock3,
  MessageCircle,
  RefreshCw,
  Save,
  Settings,
  ShieldAlert,
  Trash2,
  TrendingUp,
  Users,
  UserCheck,
  X,
  XCircle,
} from "lucide-react";

export const Route = createFileRoute("/yonetim")({
  head: () => ({
    meta: [
      { title: "Yönetim Paneli — StajyerBul" },
      { name: "description", content: "StajyerBul yönetim kontrol merkezi" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: YonetimPage,
});

type Tab = "ozet" | "stajyerler" | "isletmeler" | "ilanlar" | "forum" | "ayarlar";
type ForumTopicAdmin = {
  id: string;
  title: string;
  body: string;
  author_name: string;
  status: string;
  created_at: string;
};
type SiteAnalyticsRow = { day: string; path: string; views: number; updated_at?: string };
type RejectTarget = { resource: "candidate" | "employer"; id: string; name: string };
const initialSettings: PlatformSettings = {
  candidate_approval_days: 10,
  max_active_listings: 5,
  applications_enabled: true,
};

function expired(profile: Profile) {
  return (
    profile.approval_status === "onaylandi" &&
    !!profile.approval_expires_at &&
    new Date(profile.approval_expires_at).getTime() <= Date.now()
  );
}

function StatusBadge({ profile }: { profile: Profile }) {
  const label = expired(profile)
    ? "Süresi doldu"
    : profile.approval_status === "onaylandi"
      ? "Onaylandı"
      : profile.approval_status === "reddedildi"
        ? "Reddedildi"
        : "Bekliyor";
  const style =
    label === "Onaylandı"
      ? "bg-emerald-500/10 text-emerald-700"
      : label === "Bekliyor"
        ? "bg-amber-500/10 text-amber-700"
        : "bg-destructive/10 text-destructive";
  return (
    <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${style}`}>
      {label}
    </span>
  );
}

function YonetimPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [tab, setTab] = useState<Tab>("ozet");
  const [employers, setEmployers] = useState<Profile[]>([]);
  const [candidates, setCandidates] = useState<Profile[]>([]);
  const [listings, setListings] = useState<JobListing[]>([]);
  const [forumTopics, setForumTopics] = useState<ForumTopicAdmin[]>([]);
  const [siteAnalytics, setSiteAnalytics] = useState<SiteAnalyticsRow[]>([]);
  const [analyticsSetupRequired, setAnalyticsSetupRequired] = useState(false);
  const [settings, setSettings] = useState<PlatformSettings>(initialSettings);
  const [databaseSetupRequired, setDatabaseSetupRequired] = useState(false);
  const [rejectTarget, setRejectTarget] = useState<RejectTarget | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; error?: boolean } | null>(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await adminRequest("admin-data");
      setEmployers(data.employers || []);
      setCandidates(data.candidates || []);
      setListings(data.listings || []);
      setForumTopics(data.forum_topics || []);
      setSiteAnalytics(data.site_analytics || []);
      setAnalyticsSetupRequired(data.site_analytics_setup_required === true);
      setSettings(data.settings || initialSettings);
      setDatabaseSetupRequired(data.database_setup_required === true);
    } catch (error) {
      setMessage({
        text: error instanceof Error ? error.message : "Veriler yüklenemedi.",
        error: true,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    adminRequest("admin-check")
      .then((data) => {
        if (data.authenticated) {
          setIsLoggedIn(true);
          void fetchData();
        }
      })
      .catch(() => undefined);
  }, []);

  const stats = useMemo(
    () => ({
      pendingCandidates: candidates.filter(
        (item) => !item.approval_status || item.approval_status === "beklemede",
      ).length,
      activeCandidates: candidates.filter(
        (item) => item.approval_status === "onaylandi" && !expired(item),
      ).length,
      pendingEmployers: employers.filter(
        (item) => !item.approval_status || item.approval_status === "beklemede",
      ).length,
      activeListings: listings.filter((item) => item.status !== "closed").length,
    }),
    [candidates, employers, listings],
  );

  const analytics = useMemo(() => {
    const allProfiles = [...candidates, ...employers];
    const complete = (profile: Profile) => {
      const fields =
        profile.role === "isveren"
          ? [profile.company_name, profile.sector, profile.location, profile.phone, profile.about]
          : [profile.full_name, profile.school, profile.department, profile.city, profile.skills];
      return Math.round(
        (fields.filter((value) => String(value || "").trim()).length / fields.length) * 100,
      );
    };
    const approvedEmployers = employers.filter(
      (item) => item.approval_status === "onaylandi",
    ).length;
    const rejectedProfiles = allProfiles.filter(
      (item) => item.approval_status === "reddedildi",
    ).length;
    const pendingTotal =
      stats.pendingCandidates +
      stats.pendingEmployers +
      forumTopics.filter((item) => item.status === "pending").length;
    const averageCompletion = allProfiles.length
      ? Math.round(
          allProfiles.reduce((sum, profile) => sum + complete(profile), 0) / allProfiles.length,
        )
      : 0;
    const recentProfiles = [...allProfiles]
      .sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime())
      .slice(0, 5);
    const recentListings = [...listings]
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 5);
    const today = new Date().toISOString().slice(0, 10);
    const todayViews = siteAnalytics
      .filter((row) => row.day === today)
      .reduce((sum, row) => sum + Number(row.views || 0), 0);
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 6);
    cutoff.setHours(0, 0, 0, 0);
    const last7Views = siteAnalytics
      .filter((row) => new Date(`${row.day}T00:00:00`).getTime() >= cutoff.getTime())
      .reduce((sum, row) => sum + Number(row.views || 0), 0);
    const totalViews = siteAnalytics.reduce((sum, row) => sum + Number(row.views || 0), 0);
    const pageMap = new Map<string, number>();
    for (const row of siteAnalytics) {
      pageMap.set(row.path, (pageMap.get(row.path) || 0) + Number(row.views || 0));
    }
    const topPages = [...pageMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
    return {
      approvedEmployers,
      rejectedProfiles,
      pendingTotal,
      averageCompletion,
      recentProfiles,
      recentListings,
      complete,
      todayViews,
      last7Views,
      totalViews,
      topPages,
    };
  }, [
    candidates,
    employers,
    forumTopics,
    listings,
    siteAnalytics,
    stats.pendingCandidates,
    stats.pendingEmployers,
  ]);

  const login = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      await adminRequest("admin-login", { username, password });
      setIsLoggedIn(true);
      await fetchData();
    } catch (error) {
      setMessage({
        text: error instanceof Error ? error.message : "Giriş yapılamadı.",
        error: true,
      });
    } finally {
      setBusy(false);
    }
  };

  const updateProfile = async (
    resource: "candidate" | "employer",
    id: string,
    status: "onaylandi" | "reddedildi",
    reason?: string,
  ) => {
    setBusy(true);
    setMessage(null);
    try {
      await adminRequest(
        "admin-data",
        { resource, id, status, reason, days: settings.candidate_approval_days },
        "PATCH",
      );
      setRejectTarget(null);
      setRejectReason("");
      setMessage({ text: status === "onaylandi" ? "Profil onaylandı." : "Profil reddedildi." });
      await fetchData();
    } catch (error) {
      setMessage({
        text: error instanceof Error ? error.message : "Profil güncellenemedi.",
        error: true,
      });
    } finally {
      setBusy(false);
    }
  };

  const updateListing = async (item: JobListing) => {
    setBusy(true);
    try {
      await adminRequest(
        "admin-data",
        {
          resource: "listing",
          id: item.id,
          status: item.status === "closed" ? "active" : "closed",
        },
        "PATCH",
      );
      await fetchData();
    } catch (error) {
      setMessage({
        text: error instanceof Error ? error.message : "İlan güncellenemedi.",
        error: true,
      });
    } finally {
      setBusy(false);
    }
  };

  const updateForumTopic = async (topic: ForumTopicAdmin, status: "published" | "rejected") => {
    setBusy(true);
    try {
      await adminRequest("admin-data", { resource: "forum_topic", id: topic.id, status }, "PATCH");
      setMessage({
        text: status === "published" ? "Forum konusu yayınlandı." : "Forum konusu reddedildi.",
      });
      await fetchData();
    } catch (error) {
      setMessage({
        text: error instanceof Error ? error.message : "Forum konusu güncellenemedi.",
        error: true,
      });
    } finally {
      setBusy(false);
    }
  };

  const deleteListing = async (id: string) => {
    if (!confirm("Bu ilanı kalıcı olarak silmek istediğinize emin misiniz?")) return;
    setBusy(true);
    try {
      await adminRequest("admin-data", { id }, "DELETE");
      await fetchData();
    } catch (error) {
      setMessage({
        text: error instanceof Error ? error.message : "İlan silinemedi.",
        error: true,
      });
    } finally {
      setBusy(false);
    }
  };

  const saveSettings = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      const data = await adminRequest("admin-data", { resource: "settings", ...settings }, "PATCH");
      setSettings(data.settings);
      setMessage({ text: "Platform ayarları kaydedildi." });
    } catch (error) {
      setMessage({
        text: error instanceof Error ? error.message : "Ayarlar kaydedilemedi.",
        error: true,
      });
    } finally {
      setBusy(false);
    }
  };

  if (!isLoggedIn)
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <Navbar />
        <main className="container-x flex flex-1 items-center justify-center py-20">
          <form
            onSubmit={login}
            className="w-full max-w-md space-y-5 rounded-2xl border border-border bg-card p-8 shadow-sm"
          >
            <div className="text-center">
              <ShieldAlert className="mx-auto mb-2 size-12 text-primary" />
              <h1 className="text-2xl font-bold">Yönetim Girişi</h1>
              <p className="mt-1 text-xs text-muted-foreground">
                Yalnızca yetkili yöneticiler erişebilir.
              </p>
            </div>
            {message && (
              <p className="rounded-xl bg-destructive/10 p-3 text-center text-xs text-destructive">
                {message.text}
              </p>
            )}
            <label className="block text-xs font-semibold">
              Kullanıcı adı
              <input
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                required
                className="mt-1 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 font-normal"
              />
            </label>
            <label className="block text-xs font-semibold">
              Şifre
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                className="mt-1 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 font-normal"
              />
            </label>
            <button
              disabled={busy}
              className="w-full rounded-xl bg-primary py-3 font-semibold text-primary-foreground disabled:opacity-60"
            >
              {busy ? "Giriş yapılıyor..." : "Yönetim Paneline Gir"}
            </button>
          </form>
        </main>
        <Footer />
      </div>
    );

  const tabs: { id: Tab; label: string; icon: typeof BarChart3 }[] = [
    { id: "ozet", label: "Özet", icon: BarChart3 },
    { id: "stajyerler", label: "Stajyerler", icon: Users },
    { id: "isletmeler", label: "İşletmeler", icon: Building2 },
    { id: "ilanlar", label: "İlanlar", icon: Briefcase },
    { id: "forum", label: "Forum", icon: MessageCircle },
    { id: "ayarlar", label: "Ayarlar", icon: Settings },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="container-x flex-1 py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <div>
            <h1 className="text-3xl font-extrabold">Yönetim Kontrol Paneli</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Üyeleri, ilanları ve platform kurallarını yönetin.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => void fetchData()}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-xs font-semibold"
            >
              <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
              Yenile
            </button>
            <button
              onClick={async () => {
                await adminRequest("admin-logout", {});
                setIsLoggedIn(false);
              }}
              className="rounded-xl border border-border px-4 py-2 text-xs font-semibold"
            >
              Çıkış
            </button>
          </div>
        </div>
        {message && (
          <div
            className={`mb-5 rounded-xl p-3 text-sm ${message.error ? "bg-destructive/10 text-destructive" : "bg-emerald-500/10 text-emerald-700"}`}
          >
            {message.text}
          </div>
        )}
        {databaseSetupRequired && (
          <div className="mb-5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-800">
            <strong>Veritabanı kurulumu eksik.</strong> Stajyer süreli onayı, red sebebi ve platform
            ayarları için <code>20260915000000_advanced_admin.sql</code> migration dosyasını
            Supabase SQL Editor’da çalıştırın.
          </div>
        )}
        <div className="mb-7 flex gap-2 overflow-x-auto pb-1">
          {tabs.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold ${tab === item.id ? "bg-primary text-primary-foreground" : "border border-border bg-card"}`}
            >
              <item.icon className="size-4" />
              {item.label}
            </button>
          ))}
        </div>
        {loading ? (
          <p className="py-20 text-center text-muted-foreground">Yönetim verileri yükleniyor...</p>
        ) : (
          <>
            {tab === "ozet" && (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    {
                      label: "Onay bekleyen stajyer",
                      value: stats.pendingCandidates,
                      target: "stajyerler" as Tab,
                      icon: Clock3,
                      tone: "text-amber-700",
                      hint: "İnceleme kuyruğu",
                    },
                    {
                      label: "Aktif stajyer",
                      value: stats.activeCandidates,
                      target: "stajyerler" as Tab,
                      icon: UserCheck,
                      tone: "text-emerald-700",
                      hint: "İşletmelere açık",
                    },
                    {
                      label: "Onaylı işletme",
                      value: analytics.approvedEmployers,
                      target: "isletmeler" as Tab,
                      icon: Building2,
                      tone: "text-primary",
                      hint: "İlan verebilir",
                    },
                    {
                      label: "Aktif ilan",
                      value: stats.activeListings,
                      target: "ilanlar" as Tab,
                      icon: Briefcase,
                      tone: "text-violet-700",
                      hint: `${listings.length} toplam ilan`,
                    },
                  ].map(({ label, value, target, icon: Icon, tone, hint }) => (
                    <button
                      key={label}
                      onClick={() => setTab(target)}
                      className="group rounded-2xl border border-border bg-card p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                    >
                      <div className="flex items-center justify-between">
                        <Icon className={`size-5 ${tone}`} />
                        <TrendingUp className="size-4 text-muted-foreground opacity-50" />
                      </div>
                      <strong className={`mt-4 block text-3xl ${tone}`}>{value}</strong>
                      <span className="mt-1 block text-sm font-semibold">{label}</span>
                      <span className="mt-1 block text-xs text-muted-foreground">{hint}</span>
                    </button>
                  ))}
                </div>

                <div className="grid gap-5 lg:grid-cols-[1.25fr_.75fr]">
                  <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h2 className="flex items-center gap-2 text-lg font-bold">
                          <Activity className="size-5 text-primary" /> Platform analizi
                        </h2>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Mevcut kayıtların kalite ve işlem özeti
                        </p>
                      </div>
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                        Canlı veri
                      </span>
                    </div>
                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      <Metric label="Toplam profil" value={candidates.length + employers.length} />
                      <Metric
                        label="Ortalama profil doluluğu"
                        value={`%${analytics.averageCompletion}`}
                      />
                      <Metric label="Reddedilen profil" value={analytics.rejectedProfiles} />
                    </div>
                    <div className="mt-6 space-y-4">
                      <ProgressRow
                        label="Stajyer onay oranı"
                        value={
                          candidates.length
                            ? Math.round((stats.activeCandidates / candidates.length) * 100)
                            : 0
                        }
                        color="bg-primary"
                      />
                      <ProgressRow
                        label="İşletme onay oranı"
                        value={
                          employers.length
                            ? Math.round((analytics.approvedEmployers / employers.length) * 100)
                            : 0
                        }
                        color="bg-emerald-500"
                      />
                      <ProgressRow
                        label="İlanların aktiflik oranı"
                        value={
                          listings.length
                            ? Math.round((stats.activeListings / listings.length) * 100)
                            : 0
                        }
                        color="bg-violet-500"
                      />
                    </div>
                  </section>
                  <section
                    className={`rounded-2xl border p-5 shadow-sm ${analytics.pendingTotal ? "border-amber-500/30 bg-amber-500/5" : "border-emerald-500/30 bg-emerald-500/5"}`}
                  >
                    <h2 className="flex items-center gap-2 text-lg font-bold">
                      <AlertTriangle
                        className={`size-5 ${analytics.pendingTotal ? "text-amber-600" : "text-emerald-600"}`}
                      />{" "}
                      İşlem kuyruğu
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Bugün ilgilenmen gereken kayıtlar
                    </p>
                    <strong className="mt-5 block text-4xl">{analytics.pendingTotal}</strong>
                    <div className="mt-4 space-y-2 text-sm">
                      <button
                        onClick={() => setTab("stajyerler")}
                        className="flex w-full justify-between rounded-lg bg-background/70 px-3 py-2 text-left hover:bg-background"
                      >
                        <span>Stajyer onayı</span>
                        <b>{stats.pendingCandidates}</b>
                      </button>
                      <button
                        onClick={() => setTab("isletmeler")}
                        className="flex w-full justify-between rounded-lg bg-background/70 px-3 py-2 text-left hover:bg-background"
                      >
                        <span>İşletme onayı</span>
                        <b>{stats.pendingEmployers}</b>
                      </button>
                      <button
                        onClick={() => setTab("forum")}
                        className="flex w-full justify-between rounded-lg bg-background/70 px-3 py-2 text-left hover:bg-background"
                      >
                        <span>Forum moderasyonu</span>
                        <b>{forumTopics.filter((item) => item.status === "pending").length}</b>
                      </button>
                    </div>
                  </section>
                </div>

                <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="flex items-center gap-2 text-lg font-bold">
                        <BarChart3 className="size-5 text-primary" /> Site görüntülemeleri
                      </h2>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Ziyaretçi IP’si veya kullanıcı bilgisi saklanmadan günlük toplamlar tutulur.
                      </p>
                    </div>
                    {analyticsSetupRequired && (
                      <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-700">
                        Migration gerekli
                      </span>
                    )}
                  </div>
                  {analyticsSetupRequired ? (
                    <p className="mt-4 rounded-xl bg-amber-500/10 p-4 text-sm text-amber-800">
                      Görüntüleme takibini açmak için Supabase SQL Editor’da
                      <code className="mx-1 font-semibold">20261213000000_site_analytics.sql</code>
                      dosyasını bir kez çalıştır.
                    </p>
                  ) : (
                    <>
                      <div className="mt-5 grid gap-3 sm:grid-cols-3">
                        <Metric label="Toplam kayıtlı görüntüleme" value={analytics.totalViews} />
                        <Metric label="Son 7 gün" value={analytics.last7Views} />
                        <Metric label="Bugün" value={analytics.todayViews} />
                      </div>
                      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1fr]">
                        <div>
                          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                            En çok ziyaret edilen sayfalar
                          </p>
                          <div className="space-y-2">
                            {analytics.topPages.length === 0 ? (
                              <p className="rounded-xl bg-muted/40 p-4 text-sm text-muted-foreground">
                                Henüz görüntüleme kaydı yok.
                              </p>
                            ) : (
                              analytics.topPages.map(([path, views]) => (
                                <div
                                  key={path}
                                  className="flex items-center justify-between gap-3 rounded-xl border border-border px-3 py-2.5 text-sm"
                                >
                                  <span className="truncate font-medium">{path}</span>
                                  <b className="shrink-0 text-primary">{views}</b>
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                        <div>
                          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                            Günlük trend
                          </p>
                          <div className="flex h-28 items-end gap-1 rounded-xl bg-muted/30 p-3">
                            {Array.from({ length: 7 }, (_, index) => {
                              const date = new Date();
                              date.setDate(date.getDate() - (6 - index));
                              const day = date.toISOString().slice(0, 10);
                              const views = siteAnalytics
                                .filter((row) => row.day === day)
                                .reduce((sum, row) => sum + Number(row.views || 0), 0);
                              const max = Math.max(
                                1,
                                ...Array.from({ length: 7 }, (_, offset) => {
                                  const d = new Date();
                                  d.setDate(d.getDate() - (6 - offset));
                                  const key = d.toISOString().slice(0, 10);
                                  return siteAnalytics
                                    .filter((row) => row.day === key)
                                    .reduce((sum, row) => sum + Number(row.views || 0), 0);
                                }),
                              );
                              return (
                                <div
                                  key={day}
                                  className="group flex h-full flex-1 flex-col items-center justify-end gap-1"
                                >
                                  <div
                                    title={`${day}: ${views} görüntüleme`}
                                    className="w-full rounded-t bg-primary/80 transition hover:bg-primary"
                                    style={{ height: `${Math.max(4, (views / max) * 100)}%` }}
                                  />
                                  <span className="text-[9px] text-muted-foreground">
                                    {day.slice(8)}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </section>

                <div className="grid gap-5 lg:grid-cols-2">
                  <RecentProfiles
                    profiles={analytics.recentProfiles}
                    completion={analytics.complete}
                    onOpen={() => setTab("stajyerler")}
                  />
                  <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-lg font-bold">Son ilanlar</h2>
                        <p className="text-xs text-muted-foreground">En yeni ilan hareketleri</p>
                      </div>
                      <button
                        onClick={() => setTab("ilanlar")}
                        className="text-xs font-semibold text-primary"
                      >
                        Tümünü gör
                      </button>
                    </div>
                    <div className="mt-4 space-y-3">
                      {analytics.recentListings.length === 0 ? (
                        <p className="rounded-xl bg-muted/40 p-4 text-sm text-muted-foreground">
                          Henüz ilan yok.
                        </p>
                      ) : (
                        analytics.recentListings.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between gap-3 rounded-xl border border-border p-3"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold">{item.title}</p>
                              <p className="truncate text-xs text-muted-foreground">
                                {item.company_name || "İşletme belirtilmemiş"}
                              </p>
                            </div>
                            <span
                              className={`shrink-0 rounded-full px-2 py-1 text-[11px] font-bold ${item.status === "closed" ? "bg-muted text-muted-foreground" : "bg-emerald-500/10 text-emerald-700"}`}
                            >
                              {item.status === "closed" ? "Kapalı" : "Aktif"}
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                  </section>
                </div>
              </div>
            )}
            {tab === "stajyerler" && (
              <ProfileSection
                title={`Stajyer profilleri (${candidates.length})`}
                description={`Onaylanan profiller ${settings.candidate_approval_days} gün boyunca işletmelere görünür.`}
                items={candidates}
                resource="candidate"
                days={settings.candidate_approval_days}
                busy={busy}
                onApprove={updateProfile}
                onReject={setRejectTarget}
              />
            )}
            {tab === "isletmeler" && (
              <ProfileSection
                title={`İşletme profilleri (${employers.length})`}
                description="İşletmeleri inceleyin; red sebebi kullanıcıya gösterilir ve aktif ilanları kapatılır."
                items={employers}
                resource="employer"
                busy={busy}
                onApprove={updateProfile}
                onReject={setRejectTarget}
              />
            )}
            {tab === "ilanlar" && (
              <section className="space-y-4">
                <h2 className="text-xl font-bold">Tüm staj ilanları ({listings.length})</h2>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {listings.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-border bg-card p-5 shadow-sm"
                    >
                      <div className="flex items-start justify-between">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${item.status === "closed" ? "bg-muted text-muted-foreground" : "bg-emerald-500/10 text-emerald-700"}`}
                        >
                          {item.status === "closed" ? "Kapalı" : "Aktif"}
                        </span>
                        <button
                          disabled={busy}
                          onClick={() => void deleteListing(item.id)}
                          title="Kalıcı olarak sil"
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      <h3 className="mt-3 font-bold">{item.title}</h3>
                      <p className="text-xs font-medium text-primary">{item.company_name}</p>
                      <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">
                        {item.description}
                      </p>
                      <button
                        disabled={busy}
                        onClick={() => void updateListing(item)}
                        className="mt-4 w-full rounded-xl border border-border py-2 text-xs font-semibold"
                      >
                        {item.status === "closed" ? "Yeniden yayınla" : "Yayından kaldır"}
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}
            {tab === "forum" && (
              <section className="space-y-4">
                <div>
                  <h2 className="text-xl font-bold">Forum moderasyonu ({forumTopics.length})</h2>
                  <p className="text-sm text-muted-foreground">
                    Yeni konuları kontrol edip Google’a açık yayınla veya reddet.
                  </p>
                </div>
                <div className="grid gap-4 lg:grid-cols-2">
                  {forumTopics.length === 0 ? (
                    <p className="rounded-2xl border border-dashed border-border p-8 text-sm text-muted-foreground">
                      Bekleyen forum konusu yok.
                    </p>
                  ) : (
                    forumTopics.map((topic) => (
                      <article
                        key={topic.id}
                        className="rounded-2xl border border-border bg-card p-5 shadow-sm"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="font-bold">{topic.title}</h3>
                            <p className="mt-1 text-xs text-muted-foreground">
                              {topic.author_name} ·{" "}
                              {new Date(topic.created_at).toLocaleString("tr-TR")}
                            </p>
                          </div>
                          <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-700">
                            {topic.status}
                          </span>
                        </div>
                        <p className="mt-3 line-clamp-4 whitespace-pre-wrap text-sm text-muted-foreground">
                          {topic.body}
                        </p>
                        <div className="mt-4 flex gap-2 border-t border-border pt-4">
                          <button
                            disabled={busy || topic.status === "published"}
                            onClick={() => void updateForumTopic(topic, "published")}
                            className="flex-1 rounded-xl bg-emerald-500/10 py-2 text-xs font-semibold text-emerald-700"
                          >
                            Yayınla
                          </button>
                          <button
                            disabled={busy || topic.status === "rejected"}
                            onClick={() => void updateForumTopic(topic, "rejected")}
                            className="rounded-xl bg-destructive/10 px-4 py-2 text-xs font-semibold text-destructive"
                          >
                            Reddet
                          </button>
                        </div>
                      </article>
                    ))
                  )}
                </div>
              </section>
            )}
            {tab === "ayarlar" && (
              <form
                onSubmit={saveSettings}
                className="max-w-2xl space-y-5 rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <div>
                  <h2 className="text-xl font-bold">Platform ayarları</h2>
                  <p className="text-sm text-muted-foreground">
                    Kurallar kaydedildiğinde site genelinde uygulanır.
                  </p>
                </div>
                <NumberField
                  label="Stajyer onay süresi (gün)"
                  min={1}
                  max={90}
                  value={settings.candidate_approval_days}
                  onChange={(value) => setSettings({ ...settings, candidate_approval_days: value })}
                />
                <NumberField
                  label="İşletme başına aktif ilan sınırı"
                  min={1}
                  max={50}
                  value={settings.max_active_listings}
                  onChange={(value) => setSettings({ ...settings, max_active_listings: value })}
                />
                <label className="flex items-center justify-between gap-4 rounded-xl border border-border p-4">
                  <span>
                    <strong className="block text-sm">İlan başvuruları</strong>
                    <span className="text-xs text-muted-foreground">
                      Kapalıyken yeni başvuru kabul edilmez.
                    </span>
                  </span>
                  <input
                    type="checkbox"
                    checked={settings.applications_enabled}
                    onChange={(event) =>
                      setSettings({ ...settings, applications_enabled: event.target.checked })
                    }
                    className="size-5 accent-primary"
                  />
                </label>
                <button
                  disabled={busy}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
                >
                  <Save className="size-4" />
                  Ayarları kaydet
                </button>
              </form>
            )}
          </>
        )}
      </main>
      <Footer />
      {rejectTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              void updateProfile(
                rejectTarget.resource,
                rejectTarget.id,
                "reddedildi",
                rejectReason,
              );
            }}
            className="w-full max-w-md rounded-2xl bg-card p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">{rejectTarget.name} reddedilsin mi?</h2>
              <button type="button" onClick={() => setRejectTarget(null)}>
                <X className="size-5" />
              </button>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">Sebep kullanıcıya gösterilecek.</p>
            <textarea
              value={rejectReason}
              onChange={(event) => setRejectReason(event.target.value)}
              required
              minLength={5}
              maxLength={500}
              rows={4}
              placeholder="Red sebebini açıkça yazın..."
              className="mt-4 w-full rounded-xl border border-input bg-background p-3 text-sm"
            />
            <button
              disabled={busy || rejectReason.trim().length < 5}
              className="mt-3 w-full rounded-xl bg-destructive py-3 text-sm font-semibold text-destructive-foreground disabled:opacity-50"
            >
              Reddi kaydet
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl bg-muted/40 p-3">
      <strong className="block text-xl font-extrabold text-foreground">{value}</strong>
      <span className="mt-1 block text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

function ProgressRow({ label, value, color }: { label: string; value: number; color: string }) {
  const safeValue = Math.max(0, Math.min(100, value));
  return (
    <div>
      <div className="mb-1.5 flex justify-between text-xs font-semibold">
        <span>{label}</span>
        <span className="text-muted-foreground">%{safeValue}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${safeValue}%` }} />
      </div>
    </div>
  );
}

function RecentProfiles({
  profiles,
  completion,
  onOpen,
}: {
  profiles: Profile[];
  completion: (profile: Profile) => number;
  onOpen: () => void;
}) {
  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold">Son kayıtlar</h2>
          <p className="text-xs text-muted-foreground">Yeni oluşturulan profiller</p>
        </div>
        <button onClick={onOpen} className="text-xs font-semibold text-primary">
          Profilleri aç
        </button>
      </div>
      <div className="mt-4 space-y-3">
        {profiles.length === 0 ? (
          <p className="rounded-xl bg-muted/40 p-4 text-sm text-muted-foreground">
            Henüz profil yok.
          </p>
        ) : (
          profiles.map((profile) => {
            const name = profile.role === "isveren" ? profile.company_name : profile.full_name;
            const percent = completion(profile);
            return (
              <div
                key={profile.id}
                className="flex items-center gap-3 rounded-xl border border-border p-3"
              >
                <div className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {(name || "?").charAt(0).toLocaleUpperCase("tr-TR")}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{name || "İsimsiz profil"}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {profile.role === "isveren" ? "İşletme" : profile.department || "Stajyer"}
                  </p>
                </div>
                <span className="shrink-0 text-xs font-bold text-muted-foreground">%{percent}</span>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}

function ProfileSection({
  title,
  description,
  items,
  resource,
  days,
  busy,
  onApprove,
  onReject,
}: {
  title: string;
  description: string;
  items: Profile[];
  resource: "candidate" | "employer";
  days?: number;
  busy: boolean;
  onApprove: (
    resource: "candidate" | "employer",
    id: string,
    status: "onaylandi" | "reddedildi",
  ) => Promise<void>;
  onReject: (target: RejectTarget) => void;
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const filteredItems = items
    .filter((profile) => {
      const name = resource === "employer" ? profile.company_name : profile.full_name;
      const haystack = [name, profile.email, profile.location, profile.city, profile.department]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase("tr-TR");
      const matchesQuery = haystack.includes(query.toLocaleLowerCase("tr-TR").trim());
      const matchesStatus =
        statusFilter === "all" || (profile.approval_status || "beklemede") === statusFilter;
      return matchesQuery && matchesStatus;
    })
    .sort((a, b) => {
      const order = { beklemede: 0, reddedildi: 1, onaylandi: 2 } as Record<string, number>;
      return (
        (order[a.approval_status || "beklemede"] ?? 3) -
        (order[b.approval_status || "beklemede"] ?? 3)
      );
    });

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">{title}</h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <span className="text-xs font-semibold text-muted-foreground">
          {filteredItems.length} / {items.length} gösteriliyor
        </span>
      </div>
      <div className="grid gap-3 rounded-2xl border border-border bg-muted/30 p-4 sm:grid-cols-[1fr_180px]">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={
            resource === "employer"
              ? "Şirket, e-posta veya şehir ara"
              : "Ad, bölüm, okul veya e-posta ara"
          }
          className="rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm"
        />
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm"
        >
          <option value="all">Tüm durumlar</option>
          <option value="beklemede">Onay bekliyor</option>
          <option value="onaylandi">Onaylandı</option>
          <option value="reddedildi">Reddedildi</option>
        </select>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {filteredItems.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border p-8 text-sm text-muted-foreground">
            Bu filtreye uyan profil yok.
          </p>
        ) : (
          filteredItems.map((profile) => {
            const name =
              resource === "employer"
                ? profile.company_name || "İsimsiz işletme"
                : profile.full_name || "İsimsiz stajyer";
            return (
              <div
                key={profile.id}
                className="rounded-2xl border border-border bg-card p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold">{name}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {resource === "employer"
                        ? `${profile.sector || "Sektör yok"} · ${profile.location || "Konum yok"}`
                        : `${profile.school || "Okul belirtilmemiş"} · ${profile.department || "Bölüm belirtilmemiş"}`}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {profile.email || "E-posta yok"} · {profile.phone || "Telefon yok"}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <StatusBadge profile={profile} />
                    {resource === "employer" && profile.approval_status === "onaylandi" && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                        <CheckCircle2 className="size-3.5" /> Doğrulanmış işletme
                      </span>
                    )}
                  </div>
                </div>
                {profile.approval_expires_at && (
                  <p className="mt-3 text-xs text-muted-foreground">
                    Onay bitişi: {new Date(profile.approval_expires_at).toLocaleString("tr-TR")}
                  </p>
                )}
                {resource === "candidate" && (
                  <p
                    className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                      profile.is_looking_for_internship
                        ? "bg-emerald-500/10 text-emerald-700"
                        : "bg-amber-500/10 text-amber-700"
                    }`}
                  >
                    {profile.is_looking_for_internship
                      ? "Stajyer Bul sayfasında görünür"
                      : "Görünür değil · profilden Aktif Staj Arıyorum açılmalı"}
                  </p>
                )}
                {profile.rejection_reason && (
                  <p className="mt-3 rounded-lg bg-destructive/10 p-2.5 text-xs text-destructive">
                    <strong>Red sebebi:</strong> {profile.rejection_reason}
                  </p>
                )}
                <div className="mt-4 flex gap-2 border-t border-border pt-4">
                  <button
                    disabled={busy}
                    onClick={() => void onApprove(resource, profile.id, "onaylandi")}
                    className="flex-1 rounded-xl bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-700"
                  >
                    <CheckCircle2 className="mr-1 inline size-4" />
                    {days ? `${days} gün onayla` : "Onayla"}
                  </button>
                  <button
                    disabled={busy}
                    onClick={() => onReject({ resource, id: profile.id, name })}
                    className="rounded-xl bg-destructive/10 px-3 py-2 text-xs font-semibold text-destructive"
                  >
                    <XCircle className="mr-1 inline size-4" />
                    Reddet
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}

function NumberField({
  label,
  min,
  max,
  value,
  onChange,
}: {
  label: string;
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <input
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-1 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 font-normal"
      />
    </label>
  );
}
