import { fetchAccount } from "@/action/float/accounts/fetchAccount";
import { AccountProps } from "@/interfaces/float/accounts/AccountProps";

export default async function AccountDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const paramsPage = await params;

  const account: AccountProps = await fetchAccount(paramsPage.id);

  return (
    <div>
      <div className="m-2">
        <div className="mt-4 text-sm">
          <p>
            <strong>Account ID:</strong> {account.account_id}
          </p>
          <p>
            <strong>Account name:</strong> {account.name}
          </p>
          <p>
            <strong>Account email:</strong> {account.email}
          </p>
          <p>
            <strong>Account timezone:</strong> {account.timezone}
          </p>
          <p>
            <strong>Account avatar:</strong> {account.avatar}
          </p>
          <p>
            <strong>Account Type:</strong> {account.account_type}
          </p>
          <p>
            <strong>Access Level:</strong> {account.access}
          </p>
          <p>
            <strong>Account department filter ID:</strong>{" "}
            {account.department_filter_id}
          </p>
          <p>
            <strong>Account view rights:</strong> {account.view_rights}
          </p>
          <p>
            <strong>Account edit rights:</strong> {account.edit_rights}
          </p>
          <p>
            <strong>Active:</strong> {account.active === 1 ? "Yes" : "No"}
          </p>
          <p>
            <strong>Account created:</strong> {account.created}
          </p>
          <p>
            <strong>Account modified:</strong> {account.modified}
          </p>
        </div>
      </div>
    </div>
  );
}
