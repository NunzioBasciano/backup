import { manageError } from "@/function/manageError";
import { NextResponse } from "next/server";
import axiosInstanceNotion from "@/lib/axiosInstanceNotion";

export async function GET() {
  try {
    const token = process.env.NOTION_API_KEY;

    if (!token) {
      return NextResponse.json(
        { error: "Token API non disponibile" },
        { status: 500 }
      );
    }
    const { data } = await axiosInstanceNotion(token)({
      method: "GET",
      url: `/blocks/${process.env.NOTION_PAGE_ID}/children`,
    });
    return NextResponse.json(data);
  } catch (error) {
    manageError(error);
  }
}
