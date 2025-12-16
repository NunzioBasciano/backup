import Link from "next/link";
import React from "react";

function FloatPage() {
  return (
    <div className="flex flex-col m-2">
      <Link href={"/float/accounts"}>Account</Link>
      <Link href={"/float/departments"}>Departments</Link>
      <Link href={"/float/people"}>People</Link>
      <Link href={"/float/roles"}>Roles</Link>
      <Link href={"/float/statuses"}>Statuses</Link>
      <Link href={"/float/time-offs"}>Time Offs</Link>
      <Link href={"/float/time-off-types"}>Time Off Type</Link>
      <Link href={"/float/public-holidays"}>Public Holidays</Link>
      <Link href={"/float/team-holidays"}>Team Holidays</Link>
      <Link href={"/float/clients"}>Clients</Link>
      <Link href={"/float/projects"}>Projects</Link>
      <Link href={"/float/phases"}>Phases</Link>
      <Link href={"/float/project-tasks"}>Project Tasks</Link>
      <Link href={"/float/milestones"}>Milestones</Link>
      <Link href={"/float/tasks"}>Tasks</Link>
      <Link href={"/float/logged-times"}>Logged Times</Link>
      <Link href={"/float/people"}>Reports people</Link>
      <Link href={"/float/projects"}>Reports projects</Link>
      <Link href={"/float/logged"}>Attività</Link>
    </div>
  );
}

export default FloatPage;
