import { ClientProps } from "@/interfaces/float/clients/ClientProps";
import { ProjectProps } from "@/interfaces/float/projects/ProjectProps";

export const getClient = (clients: ClientProps[], obj: ProjectProps) => {
  const client = clients.find((el) => el.client_id === obj.client_id);
  const clientName = client?.name;
  return clientName;
};
