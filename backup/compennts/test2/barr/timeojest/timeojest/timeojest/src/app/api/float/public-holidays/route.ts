import { NextResponse } from "next/server";
import axiosInstance from "@/lib/axiosInstance";
import { manageError } from "@/function/manageError";

export async function GET() {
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
      url: "/public-holidays",
    });

    return NextResponse.json(data);
  } catch (error) {
    manageError(error);
  }
}
