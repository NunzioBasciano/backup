"use client";

import { UpdateInvoicesForm } from "@/components";
import { UseFetchInvoice, UseGetUserSession } from "@/hooks";
import { useRouter } from "next/navigation";
import { useEffectOnce } from "usehooks-ts";

export default function EditInvoice({ params }: { params: { id: string } }) {
  const router = useRouter();
  const session = UseGetUserSession();
  const { data: invoice, isFetching } = UseFetchInvoice(params.id);

  useEffectOnce(() => {
    const handleEvent = () => {
      router.push("/invoices/new");
    };

    window.addEventListener("item:add", handleEvent);

    return () => {
      window.removeEventListener("item:add", handleEvent);
    };
  });

  return (
    <div className="px-5 py-10 2xl:p-10 max-w-[1440px]">
      {invoice && !isFetching ? (
        <UpdateInvoicesForm session={session.data} invoice={invoice} />
      ) : null}
    </div>
  );
}
