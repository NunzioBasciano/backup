import { FRONTEND_URL } from "@/app/config";
import { manageError } from "@/function/manageError";
import axios from "axios";

export const fetchTimeOffs = async (startDate?: string, endDate?: string) => {
  try {
    const params = new URLSearchParams();

    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    const url = `${FRONTEND_URL}/api/float/timeoffs${
      params.toString() ? `?${params.toString()}` : ""
    }`;
    const { data } = await axios.get(url);

    return data;
  } catch (error) {
    manageError(error);
  }
};
