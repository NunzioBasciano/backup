import { FRONTEND_URL } from "@/app/config";
import axios from "axios";
import { manageError } from "@/function/manageError";

export const fetchProjects = async () => {
  try {
    const { data } = await axios.get(`${FRONTEND_URL}/api/float/projects`);
    return data;
  } catch (error) {
    manageError(error);
  }
};
