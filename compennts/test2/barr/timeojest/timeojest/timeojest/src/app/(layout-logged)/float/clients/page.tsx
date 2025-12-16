import { fetchClients } from "@/action/float/clients/fetchClients";
import { ClientProps } from "@/interfaces/float/clients/ClientProps";
import Link from "next/link";

export default async function ClientsPage() {
  const clients: ClientProps[] = await fetchClients();

  return (
    <div className="m-2">
      {clients &&
        clients.map((client) => (
          <Link href={`clients/${client.client_id}`} key={client.client_id}>
            <div className="">
              <div className="mt-4 text-sm">
                <p>
                  <strong>Client id:</strong> {client.client_id}
                </p>
                <p>
                  <strong>Name:</strong> {client.name}
                </p>
              </div>
            </div>
          </Link>
        ))}
    </div>
  );
}
