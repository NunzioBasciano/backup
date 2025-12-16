import { manageError } from "@/function/manageError";
import { NextRequest, NextResponse } from "next/server";
import axiosInstanceNotion from "@/lib/axiosInstanceNotion";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  try {
    const token = process.env.NOTION_API_KEY;
    if (!token) {
      return NextResponse.json(
        { error: "Token API non disponibile" },
        { status: 500 }
      );
    }
    const { data } = await axiosInstanceNotion(token)({
      method: "POST",
      url: `/databases/${id}/query`,
    });
    return NextResponse.json(data);
  } catch (error) {
    manageError(error);
  }
}
