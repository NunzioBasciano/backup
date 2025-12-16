import { FRONTEND_URL } from "@/app/config";
import { manageError } from "@/function/manageError";
import axios from "axios";

export const fetchPage = async () => {
  try {
    const { data } = await axios.get(`${FRONTEND_URL}/api/notion`);
    return data;
  } catch (error) {
    manageError(error);
  }
};
