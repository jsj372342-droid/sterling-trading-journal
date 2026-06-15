"use client";

import { useState, useRef, type FormEvent } from "react";
import {
  X,
  ImagePlus,
  Link,
  ArrowUp,
  ArrowDown,
  Sparkles,
} from "lucide-react";
import type { TradingIdea } from "@/lib/mockData";

interface PublishModalProps {
  open: boolean;
  onClose: () => void;
  onPublish: (idea: TradingIdea) => void;
}

export default function PublishModal({ open, onClose, onPublish }: PublishModalProps) {
  const [title, setTitle] = useState("");
  const [ticker, setTicker] = useState("");
  const [direction, setDirection] = useState<"long" | "short">("long");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [urlInputMode, setUrlInputMode] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const base64 = ev.target?.result as string;
      setImagePreview(base64);
      setImageUrl(base64); // store base64 as the image URL
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !ticker.trim() || !content.trim()) return;

    const finalImage =
      imagePreview || imageUrl.trim() ||
      `https://placehold.co/800x400/1a1c23/${direction === "long" ? "22c55e" : "ef4444"}?text=${encodeURIComponent(ticker.trim().toUpperCase())}+${direction === "long" ? "Long" : "Short"}`;

    const assetIcons: Record<string, string> = {
      BTC: "₿",
      ETH: "⟠",
      SOL: "◎",
      NVDA: "📈",
      TSLA: "🚗",
      AAPL: "🍎",
      BNB: "💛",
      XAU: "🥇",
    };
    const tickerUpper = ticker.trim().toUpperCase();
    const baseAsset = tickerUpper.split("/")[0];
    const assetIcon = assetIcons[baseAsset] || baseAsset.charAt(0);

    const newIdea: TradingIdea = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: title.trim(),
      summary: content.trim(),
      asset: ticker.trim().toUpperCase(),
      assetIcon,
      direction,
      chartImage: finalImage,
      author: "Sterling",
      authorAvatar: "S",
      timeAgo: "刚刚",
      comments: 0,
      likes: 0,
      tags: [baseAsset, direction === "long" ? "做多" : "做空", "原创"],
    };

    onPublish(newIdea);

    // Reset form
    setTitle("");
    setTicker("");
    setDirection("long");
    setContent("");
    setImageUrl("");
    setImagePreview(null);
    setUrlInputMode(false);

    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={handleBackdropClick}
    >
      <div className="w-full max-w-lg rounded-2xl border border-tv-border bg-tv-bg shadow-2xl shadow-black/50 animate-in fade-in zoom-in">
        {/* ---------- Header ---------- */}
        <div className="flex items-center justify-between border-b border-tv-border px-6 py-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-tv-blue" />
            <h2 className="text-base font-bold text-white">发布交易复盘</h2>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-white/5 text-tv-muted hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* ---------- Form ---------- */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 px-6 py-5">
          {/* Title */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-tv-muted">
              复盘标题 <span className="text-tv-red">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="例如：BTC 突破 68000，确认牛市第二浪"
              className="w-full rounded-lg border border-tv-border bg-tv-surface px-3 py-2.5 text-sm text-white placeholder:text-tv-muted/50 focus:border-tv-blue/50 focus:outline-none focus:ring-1 focus:ring-tv-blue/30 transition-colors"
              required
            />
          </div>

          {/* Ticker + Direction row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-tv-muted">
                交易标的 <span className="text-tv-red">*</span>
              </label>
              <input
                type="text"
                value={ticker}
                onChange={(e) => setTicker(e.target.value)}
                placeholder="BTC/USDT 或 NVDA"
                className="w-full rounded-lg border border-tv-border bg-tv-surface px-3 py-2.5 text-sm text-white placeholder:text-tv-muted/50 focus:border-tv-blue/50 focus:outline-none focus:ring-1 focus:ring-tv-blue/30 transition-colors"
                required
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-tv-muted">
                操作方向
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setDirection("long")}
                  className={`flex-1 flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-sm font-medium transition-all ${
                    direction === "long"
                      ? "border-tv-green/50 bg-tv-green/10 text-tv-green shadow-sm shadow-tv-green/10"
                      : "border-tv-border bg-tv-surface text-tv-muted hover:border-tv-green/30"
                  }`}
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                  做多
                </button>
                <button
                  type="button"
                  onClick={() => setDirection("short")}
                  className={`flex-1 flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-sm font-medium transition-all ${
                    direction === "short"
                      ? "border-tv-red/50 bg-tv-red/10 text-tv-red shadow-sm shadow-tv-red/10"
                      : "border-tv-border bg-tv-surface text-tv-muted hover:border-tv-red/30"
                  }`}
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                  做空
                </button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-tv-muted">
              核心投资逻辑 <span className="text-tv-red">*</span>
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="描述你的交易逻辑、仓位管理、止损止盈策略…"
              rows={4}
              className="w-full resize-none rounded-lg border border-tv-border bg-tv-surface px-3 py-2.5 text-sm text-white placeholder:text-tv-muted/50 focus:border-tv-blue/50 focus:outline-none focus:ring-1 focus:ring-tv-blue/30 transition-colors"
              required
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-tv-muted">
              复盘截图
            </label>

            {/* Toggle: Upload vs URL */}
            <div className="mb-3 flex items-center gap-1 rounded-lg bg-tv-surface border border-tv-border p-1 w-fit">
              <button
                type="button"
                onClick={() => setUrlInputMode(false)}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                  !urlInputMode
                    ? "bg-tv-blue text-white"
                    : "text-tv-muted hover:text-white"
                }`}
              >
                <ImagePlus className="h-3 w-3" />
                本地上传
              </button>
              <button
                type="button"
                onClick={() => setUrlInputMode(true)}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                  urlInputMode
                    ? "bg-tv-blue text-white"
                    : "text-tv-muted hover:text-white"
                }`}
              >
                <Link className="h-3 w-3" />
                图片链接
              </button>
            </div>

            {!urlInputMode ? (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="group flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-tv-border bg-tv-surface p-6 transition-colors hover:border-tv-blue/40"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="max-h-40 w-full rounded-md object-cover"
                  />
                ) : (
                  <>
                    <ImagePlus className="h-6 w-6 text-tv-muted group-hover:text-tv-blue transition-colors" />
                    <span className="text-xs text-tv-muted">
                      点击上传 K 线截图或复盘图片
                    </span>
                  </>
                )}
              </div>
            ) : (
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://example.com/chart.png"
                className="w-full rounded-lg border border-tv-border bg-tv-surface px-3 py-2.5 text-sm text-white placeholder:text-tv-muted/50 focus:border-tv-blue/50 focus:outline-none focus:ring-1 focus:ring-tv-blue/30 transition-colors"
              />
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!title.trim() || !ticker.trim() || !content.trim()}
            className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-tv-blue py-3 text-sm font-semibold text-white hover:bg-tv-blue/90 active:scale-[0.98] transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-tv-blue/20"
          >
            <Sparkles className="h-4 w-4" />
            确认发布
          </button>
        </form>
      </div>
    </div>
  );
}
