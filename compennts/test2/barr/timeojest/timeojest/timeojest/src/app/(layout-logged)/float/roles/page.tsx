import { fetchRoles } from "@/action/float/roles/fetchRoles";
import { RoleProps } from "@/interfaces/float/roles/RolesProps";
import Link from "next/link";

export default async function PeoplePage() {
  const roles: RoleProps[] = await fetchRoles();

  return (
    <div className="">
      {roles &&
        roles.map((role) => (
          <Link href={`roles/${role.id}`} key={role.id}>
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
          </Link>
        ))}
    </div>
  );
}
