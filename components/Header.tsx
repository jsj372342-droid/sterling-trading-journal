"use client";

import { Search, Command, Globe, User, Plus, TrendingUp, X } from "lucide-react";

interface HeaderProps {
  onPublish: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export default function Header({
  onPublish,
  searchQuery,
  onSearchChange,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-tv-border bg-tv-bg/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-4 px-4">
        {/* ---------- LEFT: Logo + Search ---------- */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <a href="/" className="flex items-center gap-2 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-tv-blue/20 ring-1 ring-tv-blue/30 group-hover:bg-tv-blue/30 transition-colors">
              <TrendingUp className="h-4 w-4 text-tv-blue" />
            </div>
            <span className="hidden lg:block text-base font-bold tracking-tight text-white">
              Sterling<span className="text-tv-blue">.</span>
            </span>
          </a>

          {/* Search Input */}
          <div className="hidden md:flex items-center gap-2 rounded-lg border border-tv-border bg-tv-surface px-3 py-1.5 text-sm transition-colors focus-within:border-tv-blue/50 focus-within:ring-1 focus-within:ring-tv-blue/30 min-w-[260px]">
            <Search className="h-4 w-4 text-tv-muted flex-shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="搜索标的、标题、关键词…"
              className="flex-1 bg-transparent text-white placeholder:text-tv-muted/50 outline-none border-none text-sm"
            />
            {searchQuery ? (
              <button
                onClick={() => onSearchChange("")}
                className="flex-shrink-0 rounded p-0.5 text-tv-muted hover:text-white transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <kbd className="hidden lg:inline-flex items-center gap-0.5 rounded border border-tv-border px-1.5 py-0.5 text-[10px] text-tv-muted bg-tv-bg flex-shrink-0">
                <Command className="h-2.5 w-2.5" />
                <span>K</span>
              </kbd>
            )}
          </div>
        </div>

        {/* Spacer — pushes right-side actions to the end */}
        <div className="flex-1" />

        {/* ---------- RIGHT: Actions ---------- */}
        <div className="flex items-center gap-2">
          {/* Language */}
          <button className="hidden md:flex items-center gap-1 rounded-md px-2 py-1.5 text-xs text-tv-muted hover:text-white hover:bg-white/5 transition-colors">
            <Globe className="h-3.5 w-3.5" />
            <span>CN</span>
          </button>

          {/* Avatar */}
          <button className="flex h-8 w-8 items-center justify-center rounded-full bg-tv-surface border border-tv-border hover:border-tv-blue/50 transition-colors">
            <User className="h-4 w-4 text-tv-muted" />
          </button>

          {/* Publish Button */}
          <button
            onClick={onPublish}
            className="flex items-center gap-1.5 rounded-lg bg-tv-blue px-3.5 py-1.5 text-sm font-medium text-white hover:bg-tv-blue/90 active:scale-[0.97] transition-all shadow-lg shadow-tv-blue/20"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">发布复盘</span>
          </button>
        </div>
      </div>
    </header>
  );
}
