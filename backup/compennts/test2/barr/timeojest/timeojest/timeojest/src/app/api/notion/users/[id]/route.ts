import { manageError } from "@/function/manageError";
import { NextRequest, NextResponse } from "next/server";

const notionToken = process.env.NOTION_API_KEY;

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  if (!notionToken) {
    return NextResponse.json(
      { error: "NOTION_API_KEY mancante" },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(`https://api.notion.com/v1/users/${id}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${notionToken}`,
        "Notion-Version": "2022-06-28",
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      return NextResponse.json(
        { error: errorData?.message || "Errore sconosciuto" },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    manageError(error);
  }
}
