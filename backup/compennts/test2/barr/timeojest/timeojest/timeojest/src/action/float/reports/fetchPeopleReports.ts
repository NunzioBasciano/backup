import { FRONTEND_URL } from "@/app/config";
import { manageError } from "@/function/manageError";
import axios from "axios";

export const fetchPeopleReports = async (
  startDate?: string,
  endDate?: string
) => {
  try {
    let url = `${FRONTEND_URL}/api/float/reports/people`;
    if (startDate && endDate) {
      url += `?start_date=${startDate}&end_date=${endDate}`;
    }

    const { data } = await axios.get(url);
    return data;
  } catch (error) {
    manageError(error);
  }
};
