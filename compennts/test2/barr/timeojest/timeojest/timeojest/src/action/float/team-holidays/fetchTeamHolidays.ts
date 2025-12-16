import { FRONTEND_URL } from "@/app/config";
import { manageError } from "@/function/manageError";
import axios from "axios";

export const fetchTeamHolidays = async () => {
  try {
    const { data } = await axios.get(`${FRONTEND_URL}/api/float/team-holidays`);
    return data;
  } catch (error) {
    manageError(error);
  }
};
