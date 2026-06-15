"use client";

import {
  MessageCircle,
  TrendingUp,
  TrendingDown,
  ArrowUp,
  ArrowDown,
  Trash2,
} from "lucide-react";
import type { TradingIdea } from "@/lib/mockData";

interface IdeaCardProps {
  idea: TradingIdea;
  onDelete: (id: string) => void;
}

export default function IdeaCard({ idea, onDelete }: IdeaCardProps) {
  const isLong = idea.direction === "long";

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-tv-border bg-tv-surface shadow-sm transition-all duration-300 hover:border-tv-blue/40 hover:shadow-lg hover:shadow-tv-blue/5 hover:-translate-y-0.5">
      {/* ---------- Chart Image Area ---------- */}
      <div className="relative h-52 w-full overflow-hidden bg-tv-bg">
        {/* Placeholder chart image */}
        <img
          src={idea.chartImage}
          alt={idea.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
          onError={(e) => {
            const target = e.currentTarget;
            target.style.display = "none";
            const parent = target.parentElement;
            if (parent) {
              parent.classList.add("flex", "items-center", "justify-center");
              parent.innerHTML = `<div class="text-4xl opacity-20">${idea.assetIcon}</div>`;
            }
          }}
        />

        {/* ---------- Overlay Badge: Asset + Direction ---------- */}
        <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-lg bg-black/70 backdrop-blur-md px-2.5 py-1.5 border border-white/10">
          {/* Asset Icon */}
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white">
            {idea.assetIcon}
          </div>

          {/* Asset Name + Direction */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold text-white leading-none">
              {idea.asset}
            </span>
            <span
              className={`flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                isLong
                  ? "bg-tv-green/20 text-tv-green"
                  : "bg-tv-red/20 text-tv-red"
              }`}
            >
              {isLong ? (
                <>
                  <ArrowUp className="h-2.5 w-2.5" />
                  做多
                </>
              ) : (
                <>
                  <ArrowDown className="h-2.5 w-2.5" />
                  做空
                </>
              )}
            </span>
          </div>
        </div>

        {/* Direction indicator ribbon on top-right */}
        <div
          className={`absolute top-0 right-3 flex items-center gap-1 rounded-b-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
            isLong ? "bg-tv-green text-black" : "bg-tv-red text-white"
          }`}
        >
          {isLong ? (
            <TrendingUp className="h-3 w-3" />
          ) : (
            <TrendingDown className="h-3 w-3" />
          )}
          {isLong ? "Long" : "Short"}
        </div>
      </div>

      {/* ---------- Content Area ---------- */}
      <div className="flex flex-1 flex-col gap-2.5 p-4">
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {idea.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-tv-border px-2 py-0.5 text-[11px] text-tv-muted hover:border-tv-blue/40 hover:text-tv-blue transition-colors cursor-pointer"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold leading-snug text-white transition-colors duration-200 group-hover:text-tv-blue">
          {idea.title}
        </h3>

        {/* Summary */}
        <p className="text-sm leading-relaxed text-tv-muted line-clamp-2 flex-1">
          {idea.summary}
        </p>

        {/* ---------- Footer: Author + Stats + Delete ---------- */}
        <div className="flex items-center justify-between pt-2 border-t border-tv-border/60 mt-1">
          {/* Author */}
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-tv-blue/20 text-[11px] font-bold text-tv-blue ring-1 ring-tv-blue/20">
              {idea.authorAvatar}
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-medium text-tv-text leading-none">
                {idea.author}
              </span>
              <span className="text-[11px] text-tv-muted leading-tight">
                {idea.timeAgo}
              </span>
            </div>
          </div>

          {/* Stats + Delete */}
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-1 text-xs text-tv-muted hover:text-white transition-colors">
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{idea.comments}</span>
            </button>
            <button className="flex items-center gap-1 text-xs text-tv-muted hover:text-tv-green transition-colors">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>{idea.likes}</span>
            </button>

            {/* Delete — subtle, red on hover */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(idea.id);
              }}
              className="flex items-center justify-center rounded p-1 text-tv-muted/40 hover:text-tv-red hover:bg-tv-red/10 transition-colors"
              title="删除这篇复盘"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
