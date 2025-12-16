import { FRONTEND_URL } from "@/app/config";
import { manageError } from "@/function/manageError";
import axios from "axios";

export const fetchDatabaseItems = async (id: string) => {
  try {
    const { data } = await axios.post(
      `${FRONTEND_URL}/api/notion/database/query/${id}`
    );
    return data;
  } catch (error) {
    manageError(error);
  }
};
