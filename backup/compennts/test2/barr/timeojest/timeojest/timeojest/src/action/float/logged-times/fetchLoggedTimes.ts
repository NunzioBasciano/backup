import { FRONTEND_URL } from "@/app/config";
import { manageError } from "@/function/manageError";
import { LoggedTimeProps } from "@/interfaces/float/logged-times/LoggedTimeProps";
import axios from "axios";

export const fetchLoggedTimes = async (
  people_id?: string,
  start_date?: string,
  end_date?: string
) => {
  try {
    let allLoggedTimes: LoggedTimeProps[] = [];
    let page = 1;
    let totalPages = 1;
    const params: Record<string, string | number> = { "per-page": 300, page };

    if (start_date) params.start_date = start_date;
    if (end_date) params.end_date = end_date;
    if (people_id) params.people_id = people_id;
    do {
      const response = await axios.get(
        `${FRONTEND_URL}/api/float/logged-times`,
        { params }
      );
      const loggedTimes: LoggedTimeProps[] = response.data;
      allLoggedTimes = [...allLoggedTimes, ...loggedTimes];
      totalPages = Number(response.headers["x-pagination-page-count"]);
      page++;
      params.page = page;
    } while (page <= totalPages);

    return allLoggedTimes;
  } catch (error) {
    manageError(error);
  }
};
