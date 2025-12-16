import { manageError } from "@/function/manageError";
import axiosInstance from "@/lib/axiosInstance";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  try {
    const token = process.env.NEXT_PUBLIC_FLOAT_ACCESS_TOKEN;

    if (!token) {
      return NextResponse.json(
        { error: "Token API non disponibile" },
        { status: 500 }
      );
    }

    const { data } = await axiosInstance(token)({
      method: "GET",
      url: `/projects/${id}?expand=project_tasks,project_team,hourly_rate`,
    });

    return NextResponse.json(data);
  } catch (error) {
    manageError(error);
  }
}
