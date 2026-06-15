import { NextRequest, NextResponse } from "next/server";
import { store } from "@/lib/store";

/**
 * DELETE /api/ideas/:id
 * 删除指定复盘
 */
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const deleted = await store.delete(id);

    if (!deleted) {
      return NextResponse.json(
        { error: "复盘记录不存在" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/ideas error:", error);
    return NextResponse.json(
      { error: "删除复盘失败" },
      { status: 500 }
    );
  }
}
