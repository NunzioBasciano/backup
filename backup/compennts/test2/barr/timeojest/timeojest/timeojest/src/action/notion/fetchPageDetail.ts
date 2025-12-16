import { FRONTEND_URL } from "@/app/config";
import { manageError } from "@/function/manageError";
import axios from "axios";

export const fetchPageDetail = async (id: string) => {
  try {
    const { data } = await axios.get(`${FRONTEND_URL}/api/notion/page/${id}`);
    return data;
  } catch (error) {
    manageError(error);
  }
};
