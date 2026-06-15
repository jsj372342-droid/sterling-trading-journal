import { NextResponse } from "next/server";
import { store, storeType } from "@/lib/store";

/**
 * GET /api/health
 * 健康检查 — 查看数据存储状态
 */
export async function GET() {
  try {
    const ideas = await store.getAll();
    return NextResponse.json({
      status: "ok",
      store: storeType,
      totalIdeas: ideas.length,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      { status: "error", store: storeType, message: "数据存储异常" },
      { status: 500 }
    );
  }
}
