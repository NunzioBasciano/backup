"use client";

import { UpdateCreditNoteForm } from "@/components";
import { UseFetchInvoice, UseGetUserSession } from "@/hooks";

export default function newCreditNote({ params }: { params: { id: string } }) {
  const session = UseGetUserSession();
  const { data: invoice, isFetching } = UseFetchInvoice(params.id);

  return (
    <div className="px-5 py-10 2xl:p-10 max-w-[1440px]">
      {invoice && !isFetching ? (
        <UpdateCreditNoteForm session={session.data} invoice={invoice} />
      ) : null}
    </div>
  );
}
