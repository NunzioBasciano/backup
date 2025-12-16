import { fetchClient } from "@/action/float/clients/fetchClient";
import { ClientProps } from "@/interfaces/float/clients/ClientProps";

export default async function ClientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const paramsPage = await params;

  const client: ClientProps = await fetchClient(paramsPage.id);

  return (
    <div className="m-2 text-sm">
      <p>
        <strong>Client id:</strong> {client.client_id}
      </p>
      <p>
        <strong>Name:</strong> {client.name}
      </p>
    </div>
  );
}
