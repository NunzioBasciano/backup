import { NextResponse } from "next/server";
import axiosInstance from "@/lib/axiosInstance";
import { manageError } from "@/function/manageError";

export async function GET(req: Request) {
  try {
    const token = process.env.NEXT_PUBLIC_FLOAT_ACCESS_TOKEN;
    if (!token) {
      return NextResponse.json(
        { error: "Token API non disponibile" },
        { status: 500 }
      );
    }

    const url = new URL(req.url);
    const people_id = url.searchParams.get("people_id");
    const start_date = url.searchParams.get("start_date");
    const end_date = url.searchParams.get("end_date");

    let allLoggedTimes: any[] = [];
    let page = 1;
    let totalPages = 1;

    do {
      const params = new URLSearchParams({
        "per-page": "300", // Massimo per pagina
        page: page.toString(),
      });

      if (people_id) params.append("people_id", people_id);
      if (start_date) params.append("start_date", start_date);
      if (end_date) params.append("end_date", end_date);

      const endpoint = `/logged-time?${params.toString()}`;

      const response = await axiosInstance(token)({
        method: "GET",
        url: endpoint,
      });

      const data = response.data;
      allLoggedTimes = [...allLoggedTimes, ...data];

      totalPages = Number(response.headers["x-pagination-page-count"]);
      page++; // Passa alla pagina successiva
    } while (page <= totalPages);

    return NextResponse.json(allLoggedTimes);
  } catch (error) {
    manageError(error);
  }
}
