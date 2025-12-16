import { fetchRole } from "@/action/float/roles/fetchRole";
import { RoleProps } from "@/interfaces/float/roles/RolesProps";

export default async function RoleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const paramsPage = await params;

  const role: RoleProps = await fetchRole(paramsPage.id);

  return (
    <div className="flex flex-col m-3">
      <p>
        <strong>name:</strong> {role.name}
      </p>
      <p>
        <strong>Default hourly rate:</strong> {role.default_hourly_rate}
      </p>
      <p>
        <strong>Created:</strong> {role.created}
      </p>
      <p>
        <strong>Created by:</strong> {role.created_by}
      </p>
      <p>
        <strong>Modified:</strong> {role.modified}
      </p>
      <p>
        <strong>Modified by:</strong> {role.modified_by}
      </p>
    </div>
  );
}
