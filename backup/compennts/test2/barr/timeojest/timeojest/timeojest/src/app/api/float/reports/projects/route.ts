import { BASE_URL } from "@/app/config";
import { manageError } from "@/function/manageError";
import { NextRequest } from "next/server";
import axiosInstance from "@/lib/axiosInstance";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  let startDate = searchParams.get("start_date");
  let endDate = searchParams.get("end_date");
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
  // if parameters are not passed. Reports of last 30 days
  if (!startDate || !endDate) {
    const today = new Date();
    const pastDate = new Date();
    pastDate.setDate(today.getDate() - 365);

    startDate = pastDate.toISOString().split("T")[0]; //  YYYY-MM-DD
    endDate = today.toISOString().split("T")[0];
  }

  const URL = `${BASE_URL}/reports/projects?start_date=${startDate}&end_date=${endDate}`;

  try {
    const response = await axiosInstance(token).get(URL);
    return new Response(JSON.stringify(response), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    manageError(error);
  }
}
