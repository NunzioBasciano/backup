import { NAV_LIST } from "@/constants";
import { getUserCompanyMeta } from "@/helpers";
import {
  NavLinkProps,
  TailwindProps,
  UserMetaProps,
  UsersProps,
} from "@/types";
import { Session } from "next-auth";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export interface NavListProps extends TailwindProps {
  session: Session;
  meta: UserMetaProps[];
  user: UsersProps;
}

export const NavList = ({ session, user, meta }: NavListProps) => {
  const userCompany = getUserCompanyMeta(user?.companies, meta);

  return (
    user &&
    meta &&
    NAV_LIST.map((list, key) =>
      list.onlyAdmin && userCompany && userCompany.level > 1 ? null : (
        <ul key={key} className="space-y-3 mb-8 last:mb-0">
          <span className="uppercase text-xs text-grey-dark font-medium">
            {list.title}
          </span>
          {list.links.map(
            ({ href, label, icon, onlySuperAdmin, onlyOperator }, key) =>
              (onlySuperAdmin && user?.user_type && user.user_type > 1) ||
              (onlyOperator && userCompany && userCompany.level > 2) ? null : (
                <NavLink
                  key={key}
                  href={href as string}
                  label={label}
                  icon={icon}
                />
              )
          )}
        </ul>
      )
    )
  );
};

export const NavLink = ({ label, icon, href }: NavLinkProps) => {
  const pathname = usePathname()?.split("/")[1];

  return (
    <li>
      <Link
        href={href}
        className={`flex items-center py-1.5 px-2.5 rounded hover:bg-grey-blue group ${
          href === "/" + pathname ? "bg-grey-blue" : ""
        }`}
      >
        {icon ? (
          <Image
            className="mr-2"
            src={icon}
            width={24}
            height={24}
            alt={label}
            priority
          />
        ) : null}
        <span className="text-sm capitalize">{label}</span>
      </Link>
    </li>
  );
};
