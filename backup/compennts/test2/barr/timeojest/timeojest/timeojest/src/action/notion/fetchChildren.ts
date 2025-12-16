import { FRONTEND_URL } from "@/app/config";
import { manageError } from "@/function/manageError";
import axios from "axios";

export const fetchChildren = async (id: string) => {
  try {
    const { data } = await axios.get(`${FRONTEND_URL}/api/notion/blocks/${id}`);
    return data.results;
  } catch (error) {
    manageError(error);
  }
};
