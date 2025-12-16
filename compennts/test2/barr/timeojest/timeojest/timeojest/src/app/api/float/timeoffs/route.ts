import { NextResponse } from "next/server";
import axiosInstance from "@/lib/axiosInstance";
import { BASE_URL } from "@/app/config";
import { manageError } from "@/function/manageError";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const startDate = url.searchParams.get("start_date");
  const endDate = url.searchParams.get("end_date");
  const token = process.env.NEXT_PUBLIC_FLOAT_ACCESS_TOKEN;

  if (!token) {
    return NextResponse.json(
      { error: "Token API non disponibile" },
      { status: 500 }
    );
  }
  try {
    const params = new URLSearchParams();
    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    const URL = `${BASE_URL}/timeoffs?${params.toString()}`;

    const { data } = await axiosInstance(token)({
      method: "GET",
      url: URL,
    });

    return NextResponse.json(data);
  } catch (error) {
    manageError(error);
  }
}
