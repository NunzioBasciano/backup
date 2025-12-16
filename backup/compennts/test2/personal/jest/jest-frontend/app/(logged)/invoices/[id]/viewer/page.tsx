"use client";

import { PageHeader, ViewerInvoices } from "@/components";
import { CREDIT_NOTE_TYPE, LABELS } from "@/constants";
import { UseFetchInvoice, UseFetchUser, UseGetUserSession } from "@/hooks";

export default function ViewerInvoice({ params }: { params: { id: string } }) {
  const { data: invoice, isFetching } = UseFetchInvoice(params.id);

  const session = UseGetUserSession();
  const { data: user } = UseFetchUser(session.data?.user.user_data.id);

  return session.data && invoice && !isFetching ? (
    <PageHeader
      title={invoice.dom_invoice_type_id === CREDIT_NOTE_TYPE ? LABELS.nota_di_credito + ` n.${invoice.numero}` : LABELS.fattura + ` n.${invoice.numero}`}
      userData={user}
      inPage
    >
      <div className="min-h-screen-no-header px-5 py-10 2xl:p-10 max-w-[1440px]">
        <ViewerInvoices session={session.data} invoice={invoice} />
      </div>
    </PageHeader>
  ) : null;
}
