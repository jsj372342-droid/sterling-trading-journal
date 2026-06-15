"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import Header from "@/components/Header";
import IdeaCard from "@/components/IdeaCard";
import PublishModal from "@/components/PublishModal";
import type { TradingIdea } from "@/lib/mockData";
import { generateRandomIdea } from "@/lib/mockData";
import { Flame, Clock, TrendingUp, BarChart3, Loader2, SearchX } from "lucide-react";

const FILTER_TABS = [
  { label: "热门", icon: Flame, active: true },
  { label: "最新", icon: Clock, active: false },
  { label: "飙升", icon: TrendingUp, active: false },
  { label: "全部", icon: BarChart3, active: false },
] as const;

export default function Home() {
  const [ideas, setIdeas] = useState<TradingIdea[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [allLoaded, setAllLoaded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [initialLoading, setInitialLoading] = useState(true);

  // ---------- Fetch initial data from API ----------
  useEffect(() => {
    const fetchIdeas = async () => {
      try {
        const res = await fetch("/api/ideas");
        if (res.ok) {
          const data = await res.json();
          setIdeas(data);
        }
      } catch (err) {
        console.error("Failed to fetch ideas:", err);
      } finally {
        setInitialLoading(false);
      }
    };
    fetchIdeas();
  }, []);

  // ---------- Derived: filtered ideas ----------
  const filteredIdeas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return ideas;
    return ideas.filter((idea) => {
      return (
        idea.title.toLowerCase().includes(q) ||
        idea.asset.toLowerCase().includes(q) ||
        idea.summary.toLowerCase().includes(q)
      );
    });
  }, [ideas, searchQuery]);

  // ---------- Handlers ----------
  const handlePublish = useCallback(async (idea: TradingIdea) => {
    try {
      const res = await fetch("/api/ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(idea),
      });
      if (res.ok) {
        const saved = await res.json();
        setIdeas((prev) => [saved, ...prev]);
      }
    } catch (err) {
      console.error("Failed to publish idea:", err);
    }
  }, []);

  const handleDelete = useCallback(async (id: string) => {
    // Optimistic: remove immediately from UI
    setIdeas((prev) => prev.filter((idea) => idea.id !== id));
    try {
      await fetch(`/api/ideas/${id}`, { method: "DELETE" });
    } catch (err) {
      console.error("Failed to delete idea:", err);
    }
  }, []);

  const handleLoadMore = useCallback(async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    const newIdeas = [generateRandomIdea(), generateRandomIdea()];

    // Persist generated ideas to server store
    for (const idea of newIdeas) {
      try {
        const res = await fetch("/api/ideas", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(idea),
        });
        if (res.ok) {
          const saved = await res.json();
          setIdeas((prev) => [...prev, saved]);
        }
      } catch (err) {
        console.error("Failed to save generated idea:", err);
      }
    }

    setLoading(false);
    if (ideas.length + newIdeas.length >= 10) {
      setAllLoaded(true);
    }
  }, [ideas.length]);

  // ---------- Render helpers ----------
  const isSearching = searchQuery.trim().length > 0;
  const showLoadMore = ideas.length > 0;
  const showEmptyState = ideas.length === 0;
  const showNoResults =
    isSearching && filteredIdeas.length === 0 && ideas.length > 0;

  return (
    <div className="min-h-screen bg-tv-bg">
      <Header
        onPublish={() => setModalOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="mx-auto max-w-[1400px] px-4 py-6">
        {/* ---------- Page Title & Filter Tabs ---------- */}
        <div className="mb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white">
                交易复盘
              </h1>
              <p className="mt-1 text-sm text-tv-muted">
                {isSearching
                  ? `搜索「${searchQuery.trim()}」— ${filteredIdeas.length} 条结果`
                  : ideas.length > 0
                    ? `共 ${ideas.length} 篇深度投资分析与交易反思`
                    : "点击右上角「发布复盘」写下你的第一篇交易日志"}
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1 rounded-lg bg-tv-surface border border-tv-border p-1">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.label}
                  className={`flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-sm font-medium transition-all ${
                    tab.active
                      ? "bg-tv-blue text-white shadow-sm"
                      : "text-tv-muted hover:text-white hover:bg-white/5"
                  }`}
                >
                  <tab.icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ---------- Initial Loading ---------- */}
        {initialLoading && (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="h-8 w-8 animate-spin text-tv-blue" />
          </div>
        )}

        {/* ---------- Card Grid: 2 columns on md+ ---------- */}
        {!initialLoading && filteredIdeas.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredIdeas.map((idea) => (
              <IdeaCard key={idea.id} idea={idea} onDelete={handleDelete} />
            ))}
          </div>
        )}

        {/* No search results */}
        {showNoResults && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-tv-surface border border-tv-border mb-5">
              <SearchX className="h-8 w-8 text-tv-muted" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">
              暂无相关复盘文章
            </h3>
            <p className="text-sm text-tv-muted max-w-sm">
              没有找到与「
              <span className="text-white font-medium">
                {searchQuery.trim()}
              </span>
              」相关的内容，试试其他关键词吧
            </p>
            <button
              onClick={() => setSearchQuery("")}
              className="mt-4 text-sm text-tv-blue hover:text-tv-blue/80 transition-colors"
            >
              清除搜索条件
            </button>
          </div>
        )}

        {/* Empty state (no ideas at all) */}
        {!initialLoading && showEmptyState && !isSearching && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-tv-surface border border-tv-border mb-5">
              <TrendingUp className="h-8 w-8 text-tv-muted" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">
              还没有复盘记录
            </h3>
            <p className="text-sm text-tv-muted max-w-sm">
              每一次交易都是学习的机会。发布你的第一篇复盘，记录交易逻辑，回顾成长轨迹。
            </p>
            <button
              onClick={() => setModalOpen(true)}
              className="mt-6 flex items-center gap-2 rounded-xl bg-tv-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-tv-blue/90 active:scale-[0.98] transition-all shadow-lg shadow-tv-blue/20"
            >
              写下第一篇复盘
            </button>
          </div>
        )}

        {/* ---------- Load More ---------- */}
        {!initialLoading && showLoadMore && !isSearching && (
          <div className="mt-10 flex flex-col items-center gap-3">
            {!allLoaded ? (
              <button
                onClick={handleLoadMore}
                disabled={loading}
                className="flex items-center gap-2 rounded-lg border border-tv-border bg-tv-surface px-8 py-2.5 text-sm font-medium text-white hover:border-tv-blue/40 hover:bg-tv-surface/80 transition-all active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-tv-blue" />
                    加载中...
                  </>
                ) : (
                  "加载更多复盘"
                )}
              </button>
            ) : (
              <p className="text-xs text-tv-muted">— 已加载全部内容 —</p>
            )}
          </div>
        )}

        {/* ---------- Footer ---------- */}
        <footer className="mt-16 border-t border-tv-border py-8 text-center text-xs text-tv-muted">
          <p>
            © 2024 Sterling 投资复盘 · 所有内容仅供参考，不构成投资建议
          </p>
          <p className="mt-1">投资有风险，入市需谨慎。</p>
        </footer>
      </main>

      {/* ---------- Publish Modal ---------- */}
      <PublishModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onPublish={handlePublish}
      />
    </div>
  );
}
