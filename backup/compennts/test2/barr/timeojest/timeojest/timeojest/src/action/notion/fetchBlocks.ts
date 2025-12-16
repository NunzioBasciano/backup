import { FRONTEND_URL } from "@/app/config";
import { manageError } from "@/function/manageError";
import axios from "axios";

export const fetchBlocks = async () => {
  try {
    const { data } = await axios.get(`${FRONTEND_URL}/api/notion/blocks`);
    return data.results;
  } catch (error) {
    manageError(error);
  }
};
