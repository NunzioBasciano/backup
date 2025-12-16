import { FRONTEND_URL } from "@/app/config";
import { manageError } from "@/function/manageError";
import axios from "axios";

export const fetchTimeOff = async (id: string) => {
  try {
    const { data } = await axios.get(
      `${FRONTEND_URL}/api/float/timeoffs/${id}`
    );
    return data;
  } catch (error) {
    manageError(error);
  }
};
