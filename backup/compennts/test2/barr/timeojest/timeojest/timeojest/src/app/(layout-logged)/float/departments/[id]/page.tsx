import { fetchDepartment } from "@/action/float/departments/fetchDepartment";
import { DepartmentProps } from "@/interfaces/float/departments/DepartmentProps";

export default async function DepartmentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const paramsPage = await params;

  const department: DepartmentProps = await fetchDepartment(paramsPage.id);

  return (
    <div>
      <div className="m-2">
        {department.department_id}
        <div className="mt-4 text-sm">
          <p>
            <strong>Department id:</strong> {department.department_id}
          </p>
          <p>
            <strong>Department name:</strong> {department.name}
          </p>
          <p>
            <strong>Department parent id:</strong> {department.parent_id}
          </p>
        </div>
      </div>
    </div>
  );
}
