import { fetchDepartments } from "@/action/float/departments/fetchDepartments";
import { DepartmentProps } from "@/interfaces/float/departments/DepartmentProps";
import Link from "next/link";

export default async function DepartmentsPage() {
  const departments: DepartmentProps[] = await fetchDepartments();

  return (
    <div className="">
      {departments &&
        departments.map((department) => (
          <Link
            href={`departments/${department.department_id}`}
            key={department.department_id}
          >
            <div className="flex flex-col m-3">
              <strong>department id:</strong> {department.department_id}
              <strong>parentid</strong> {department.parent_id}
              <strong>name</strong> {department.name}
            </div>
          </Link>
        ))}
    </div>
  );
}
