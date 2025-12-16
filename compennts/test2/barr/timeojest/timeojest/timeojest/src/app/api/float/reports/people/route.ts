import { BASE_URL } from "@/app/config";
import { manageError } from "@/function/manageError";
import { NextRequest } from "next/server";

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
    pastDate.setDate(today.getDate() - 30);

    startDate = pastDate.toISOString().split("T")[0]; //  YYYY-MM-DD
    endDate = today.toISOString().split("T")[0];
  }

  const URL = `${BASE_URL}/reports/people?start_date=${startDate}&end_date=${endDate}`;

  try {
    const requestOptions: RequestInit = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    };

    const response = await fetch(URL, requestOptions);

    if (!response.ok) {
      throw new Error(`Errore HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    manageError(error);
  }
}
