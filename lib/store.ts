/**
 * ============================================================
 *  Server-side data store — 跨设备数据同步核心
 * ============================================================
 *
 *  策略：
 *  ┌──────────────────────────────────────────────────┐
 *  │  检测环境变量 UPSTASH_REDIS_REST_URL             │
 *  │    ├─ 存在 → 使用 Upstash Redis (Vercel 生产环境) │
 *  │    └─ 不存在 → 使用内存存储  (本地开发环境)       │
 *  └──────────────────────────────────────────────────┘
 *
 *  接入方式 (任选其一):
 *  1. Vercel Marketplace → 搜索 "Upstash Redis" → 创建免费层
 *  2. 或直接去 upstash.com 创建 Redis 实例
 *  创建后复制 REST URL 和 REST Token 到 Vercel 环境变量即可。
 *
 *  Vercel 所需环境变量:
 *    UPSTASH_REDIS_REST_URL   = https://xxx.upstash.io
 *    UPSTASH_REDIS_REST_TOKEN = your-token
 *
 *  本地 .env.local 中可以留空，自动使用内存存储。
 */

import { Redis } from "@upstash/redis";
import type { TradingIdea } from "./mockData";

// --------------- 接口定义 ---------------

export interface IIdeaStore {
  getAll(): Promise<TradingIdea[]>;
  add(idea: TradingIdea): Promise<TradingIdea>;
  delete(id: string): Promise<boolean>;
}

// --------------- Redis Key ---------------

const REDIS_KEY = "sterling:ideas";

// --------------- Upstash Redis 实现 ---------------

function createRedisStore(): IIdeaStore | null {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) return null; // 环境变量缺失，降级

  const redis = new Redis({ url, token });

  return {
    async getAll() {
      const data = await redis.get<TradingIdea[]>(REDIS_KEY);
      return data ?? [];
    },

    async add(idea) {
      const all = await this.getAll();
      all.unshift(idea);
      await redis.set(REDIS_KEY, JSON.stringify(all));
      return idea;
    },

    async delete(id) {
      const all = await this.getAll();
      const filtered = all.filter((i) => i.id !== id);
      if (filtered.length === all.length) return false;
      await redis.set(REDIS_KEY, JSON.stringify(filtered));
      return true;
    },
  };
}

// --------------- 内存降级实现 ---------------

function createMemoryStore(): IIdeaStore {
  let ideas: TradingIdea[] = [];

  return {
    async getAll() {
      return [...ideas];
    },

    async add(idea) {
      ideas = [idea, ...ideas];
      return idea;
    },

    async delete(id) {
      const before = ideas.length;
      ideas = ideas.filter((i) => i.id !== id);
      return ideas.length < before;
    },
  };
}

// --------------- 自动选择实例 ---------------

const redisStore = createRedisStore();
const memoryStore = createMemoryStore();

export const store: IIdeaStore = redisStore ?? memoryStore;

// 暴露当前使用的存储类型，方便调试
export const storeType: "redis" | "memory" = redisStore ? "redis" : "memory";

// 启动时打印存储类型（仅服务端日志可见）
if (typeof window === "undefined") {
  console.log(
    `[store] 数据存储模式: ${storeType === "redis" ? "🚀 Upstash Redis (生产)" : "💾 内存存储 (本地开发)"}`
  );
}
