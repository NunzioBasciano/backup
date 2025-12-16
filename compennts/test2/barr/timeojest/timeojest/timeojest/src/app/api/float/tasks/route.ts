import { BASE_URL } from "@/app/config";
import { manageError } from "@/function/manageError";
import { TaskProps } from "@/interfaces/float/tasks/TaskProps";
import axiosInstance from "@/lib/axiosInstance";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const startDate = url.searchParams.get("start_date");
  const endDate = url.searchParams.get("end_date");

  const token = process.env.NEXT_PUBLIC_FLOAT_ACCESS_TOKEN;

  if (!token) {
    return new Response(
      JSON.stringify({ error: "Token API non disponibile" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }

  try {
    const params = new URLSearchParams();
    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    params.append("per-page", "300");

    let allTasks: TaskProps[] = [];
    let currentPage = 1;
    let totalPages = 1;

    while (currentPage <= totalPages) {
      params.set("page", currentPage.toString());

      const URL = `${BASE_URL}/tasks?${params.toString()}`;
      const response = await axiosInstance(token).get(URL);

      allTasks = allTasks.concat(response.data);

      const totalPageCount = response.headers["x-pagination-page-count"];
      totalPages = totalPageCount ? parseInt(totalPageCount, 10) : totalPages;

      currentPage++;
    }

    return NextResponse.json(allTasks);
  } catch (error) {
    manageError(error);
  }
}
