import { USER_META_KEY } from "@/constants";
import { UserCompanyProps, UserMetaProps } from "@/types";
import { Session } from "next-auth";

export const getUserCompanyMeta = (
  userCompanies?: UserCompanyProps[],
  userMeta?: UserMetaProps[]
) => {
  const metaUserCurrentCompany = userMeta?.find(
    (meta) => meta.meta_key === USER_META_KEY.COMPANY
  );
  if (metaUserCurrentCompany) {
    const currentCompany = userCompanies?.find(
      (userCompany) =>
        userCompany.id === parseInt(metaUserCurrentCompany.meta_value)
    );
    if (!currentCompany) return undefined;
    return currentCompany;
  }
  return undefined;
};

export const getUserCompanyById = (
  userCompaniesId?: number,
  userCompanies?: UserCompanyProps[]
) => {
  const company = userCompanies?.find((comp) => comp.id === userCompaniesId);
  return company;
};

export const getUserYearMeta = (userMeta?: UserMetaProps[]) => {
  const metaUserCurrentYear = userMeta?.find(
    (meta) => meta.meta_key === USER_META_KEY.YEAR
  );
  return metaUserCurrentYear;
};

export const getUserTextMeta = (userMeta?: UserMetaProps[]) => {
  const metaUserCurrentText = userMeta?.find(
    (meta) => meta.meta_key === USER_META_KEY.TEXT
  );
  return metaUserCurrentText;
};

export const getCurrentCompany = (session: Session) => {
  return session.user.user_data.user_meta.find(
    (item) => item.meta_key === USER_META_KEY.COMPANY
  )?.meta_value;
};
