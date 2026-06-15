import { NextRequest, NextResponse } from "next/server";
import { store } from "@/lib/store";
import type { TradingIdea } from "@/lib/mockData";

/**
 * GET /api/ideas
 * 获取全部复盘列表
 */
export async function GET() {
  try {
    const ideas = await store.getAll();
    return NextResponse.json(ideas);
  } catch (error) {
    console.error("GET /api/ideas error:", error);
    return NextResponse.json(
      { error: "获取复盘列表失败" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/ideas
 * 发布一条新复盘
 */
export async function POST(request: NextRequest) {
  try {
    const body: TradingIdea = await request.json();

    // 基础校验
    if (!body.title?.trim() || !body.asset?.trim() || !body.summary?.trim()) {
      return NextResponse.json(
        { error: "标题、标的和投资逻辑不能为空" },
        { status: 400 }
      );
    }

    const saved = await store.add(body);
    return NextResponse.json(saved, { status: 201 });
  } catch (error) {
    console.error("POST /api/ideas error:", error);
    return NextResponse.json(
      { error: "发布复盘失败" },
      { status: 500 }
    );
  }
}
