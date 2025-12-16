import { TagLabel } from "@/components";
import { LABELS } from "@/constants";
import { UseFetchClientDialog } from "@/hooks";
import Apartment from "@/public/svg/apartment.svg";
import ArrowRightAlt from "@/public/svg/arrow_right_alt.svg";
import Close from "@/public/svg/close.svg";
import Face_5 from "@/public/svg/face_5.svg";
import {
  ClientProps,
  InvoiceProps,
  TailwindProps,
  WithChildren,
} from "@/types";
import * as Dialog from "@radix-ui/react-dialog";
import { useState } from "react";
import { useUpdateEffect } from "usehooks-ts";

export interface DialogClientDetailsProps extends TailwindProps, WithChildren {
  client: ClientProps;
}

export const DialogClientDetails = ({
  className,
  children,
  client,
}: DialogClientDetailsProps) => {
  type LabelsProps = keyof typeof client.labels;
  let labels = Object.keys(client.labels).map((key) => {
    return client.labels[key as LabelsProps] &&
      client.labels[key as LabelsProps] > 0
      ? key.replace(/_/g, " ")
      : null;
  });

  const tags = labels.map((label, key) => {
    return {
      label: label,
      color:
        key === 0
          ? "bg-red"
          : key === 1
          ? "bg-violet"
          : key === 2
          ? "bg-green"
          : key === 3
          ? "bg-blue"
          : key === 4
          ? "bg-yellow"
          : "",
    };
  });

  return (
    <Dialog.Root>
      <Dialog.Trigger className="w-full text-start">{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="z-40 bg-black opacity-25 data-[state=open]:animate-overlayShow data-[state=closed]:animate-overlayHide fixed inset-0" />
        <Dialog.Content
          className="m-2.5 text-sm overflow-auto data-[state=open]:animate-sideShow data-[state=closed]:animate-sideHide fixed top-0 right-0 w-1/2 rounded bg-grey-light shadow-[hsl(206_22%_7%_/_35%)_0px_10px_38px_-10px,_hsl(206_22%_7%_/_20%)_0px_10px_20px_-15px] focus:outline-none"
          style={{ zIndex: "50", height: "calc(100% - 20px)" }}
        >
          <div className="sticky top-0 p-2.5 border-b-[1px] border-grey-blue bg-white z-10 flex justify-between items-center">
            <Dialog.Title className="text-xs font-medium first-letter:uppercase truncate">
              <div className="flex items-center truncate">
                <span className="text-grey-dark capitalize">
                  {LABELS.anagrafica}
                </span>
                <ArrowRightAlt className="fill-grey-dark w-4 h-4 min-w-[16px] min-h-[16px] mx-2" />
                <span className="truncate">{client.ragione_sociale}</span>
              </div>
            </Dialog.Title>
            <Dialog.Close asChild>
              <button aria-label="Close">
                <Close className="fill-grey-dark w-5 h-5 min-w-[20px] min-h-[20px]" />
              </button>
            </Dialog.Close>
          </div>

          <div className="p-5">
            <div className="border-[1px] border-grey-blue rounded bg-white font-medium mb-6">
              <div className="p-5 border-b-[1px] border-grey-blue flex items-center justify-between">
                <span className="text-lg">{client.ragione_sociale}</span>
                {client.dimesso === 1 ? (
                  <TagLabel className="bg-red text-white uppercase mr-2">
                    {LABELS.dimesso}
                  </TagLabel>
                ) : null}
              </div>
              <div className="p-2.5 flex items-center justify-between text-grey-dark">
                <div className="flex items-center">
                  <Face_5 className="fill-grey-dark w-4 h-4 min-w-[16px] min-h-[16px] mr-1" />
                  <span>{client.codice_fiscale}</span>
                </div>
                {client.partita_iva || client.company_vat ? (
                  <div className="flex items-center">
                    <Apartment className="fill-grey-dark w-4 h-4 min-w-[16px] min-h-[16px] mr-1" />
                    <span>
                      {client.id_paese}
                      {client.partita_iva ?? client.company_vat}
                    </span>
                  </div>
                ) : null}
              </div>
            </div>

            <div className="mb-10 flex">
              {tags.map((tag, key) => {
                return tag.label ? (
                  <TagLabel
                    key={key}
                    border
                    className="bg-white uppercase mr-2"
                    tag={tag.color}
                  >
                    {tag.label}
                  </TagLabel>
                ) : null;
              })}
              {client.diretto ? (
                <TagLabel
                  border
                  className="bg-white uppercase mr-2"
                  tag={"bg-orange-400"}
                >
                  {LABELS.diretto}
                </TagLabel>
              ) : null}
            </div>
            {/* {client.descrizione_attivita ? */}
            <div className="mb-6">
              <span className="block text-xs text-grey-dark font-medium uppercase mb-2.5">
                {LABELS.INPUTS.descrizione}
              </span>
              <p>{client.descrizione_attivita ?? "-"}</p>
            </div>
            {/* : null} */}

            <div className="border-b-[1px] border-grey-blue pb-6 mb-6">
              <div className="grid grid-cols-2 mb-2.5">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.INPUTS.codice_ateco}
                </span>
                <p>{client.codice_ateco ?? "-"}</p>
              </div>
              <div className="grid grid-cols-2">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.INPUTS.mestiere}
                </span>
                <p>{client.unione_mestiere ?? "-"}</p>
              </div>
            </div>

            <div className="border-b-[1px] border-grey-blue pb-6 mb-6">
              <div className="grid grid-cols-2 mb-2.5">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.INPUTS.sede_legale}
                </span>
                <p>
                  {client.indirizzo_legale} <br />
                  {client.comune_legale} {client.provincia_legale}{" "}
                  {client.cap_legale}
                </p>
              </div>
              <div className="grid grid-cols-2">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.INPUTS.sede_operativa}
                </span>
                <p>
                  {client.indirizzo_operativa ?? "-"} <br />
                  {client.comune_operativa} {client.provincia_operativa}{" "}
                  {client.cap_operativa}
                </p>
              </div>
            </div>

            <div className="border-b-[1px] border-grey-blue pb-6 mb-6">
              <div className="grid grid-cols-2 mb-2.5">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.INPUTS.codice_destinatario}
                </span>
                <p>{client.codice_destinatario ?? "-"}</p>
              </div>
              <div className="grid grid-cols-2">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.INPUTS.pec}
                </span>
                <p>{client.pec ?? "-"}</p>
              </div>
            </div>

            <div className="border-b-[1px] border-grey-blue pb-6 mb-6">
              <div className="grid grid-cols-2 mb-2.5">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.INPUTS.telefono}
                </span>
                <p>{client.telefono ?? "-"}</p>
              </div>
              <div className="grid grid-cols-2 mb-2.5">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.INPUTS.mobile}
                </span>
                <p>{client.mobile ?? "-"}</p>
              </div>
              <div className="grid grid-cols-2 mb-2.5">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.INPUTS.sito_web}
                </span>
                <p>{client.sito_web ?? "-"}</p>
              </div>
              <div className="grid grid-cols-2">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.INPUTS.email}
                </span>
                <p>{client.email ?? "-"}</p>
              </div>
            </div>

            <div className="">
              <div className="grid grid-cols-2 mb-2.5">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.contatto_iniziale}
                </span>
                <p>{client.contatto_iniziale ?? "-"}</p>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export interface DialogClientDetailsFetchProps extends WithChildren {
  id?: string;
  clientId: string;
  invoice?: InvoiceProps;
}
export const DialogClientDetailsFetch = ({
  children,
  id,
  clientId,
  invoice,
}: DialogClientDetailsFetchProps) => {
  return (
    <Dialog.Root>
      <div className="flex">
        <Dialog.Trigger className="w-full text-start" asChild>
          <button id={id} className="truncate" style={{ width: "fit-content" }}>
            {children}
          </button>
        </Dialog.Trigger>
      </div>
      <Dialog.Portal>
        <Dialog.Overlay
          id={`client-overlay-${clientId}`}
          className="z-40 bg-black opacity-25 data-[state=open]:animate-overlayShow data-[state=closed]:animate-overlayHide fixed inset-0"
        />
        <Dialog.Content
          className="m-2.5 text-sm overflow-auto data-[state=open]:animate-sideShow data-[state=closed]:animate-sideHide fixed top-0 right-0 w-1/2 rounded bg-grey-light shadow-[hsl(206_22%_7%_/_35%)_0px_10px_38px_-10px,_hsl(206_22%_7%_/_20%)_0px_10px_20px_-15px] focus:outline-none"
          style={{ zIndex: "50", height: "calc(100% - 20px)" }}
        >
          {invoice ? (
            <DialogClientDetailsInvoiceContent invoice={invoice} />
          ) : (
            <DialogClientDetailsFetchContent clientId={clientId} />
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export const DialogClientDetailsInvoiceContent = ({
  invoice,
}: {
  invoice: InvoiceProps;
}) => {
  return (
    <div>
      <div className="sticky top-0 p-2.5 border-b-[1px] border-grey-blue bg-white z-10 flex justify-between items-center">
        <Dialog.Title className="text-xs font-medium first-letter:uppercase truncate">
          <div className="flex items-center truncate">
            <span className="text-grey-dark capitalize">
              {LABELS.anagrafica}
            </span>
            <ArrowRightAlt className="fill-grey-dark w-4 h-4 min-w-[16px] min-h-[16px] mx-2" />
            <span className="truncate">{invoice.client_ragione_sociale}</span>
          </div>
        </Dialog.Title>
        <Dialog.Close asChild>
          <button aria-label="Close">
            <Close className="fill-grey-dark w-5 h-5 min-w-[20px] min-h-[20px]" />
          </button>
        </Dialog.Close>
      </div>

      <div className="p-5">
        <div className="border-[1px] border-grey-blue rounded bg-white font-medium mb-6">
          <div className="p-5 border-b-[1px] border-grey-blue flex items-center justify-between">
            <span className="text-lg">{invoice.client_ragione_sociale}</span>
          </div>
          <div className="p-2.5 flex items-center justify-between text-grey-dark">
            <div className="flex items-center">
              <Face_5 className="fill-grey-dark w-4 h-4 min-w-[16px] min-h-[16px] mr-1" />
              <span>{invoice.client_cf}</span>
            </div>
            {invoice.client_pi ? (
              <div className="flex items-center">
                <Apartment className="fill-grey-dark w-4 h-4 min-w-[16px] min-h-[16px] mr-1" />
                <span>{invoice.client_pi}</span>
              </div>
            ) : null}
          </div>
        </div>

        <>
          <div className="border-b-[1px] border-grey-blue pb-6 mb-6">
            <div className="grid grid-cols-2 mb-2.5">
              <span className="block text-xs text-grey-dark font-medium uppercase">
                {LABELS.INPUTS.sede_legale}
              </span>
              <p>
                {invoice.client_indirizzo} <br />
                {invoice.client_comune} {invoice.client_provincia}{" "}
                {invoice.client_cap}
              </p>
            </div>
          </div>

          <div className="border-b-[1px] border-grey-blue pb-6 mb-6">
            <div className="grid grid-cols-2 mb-2.5">
              <span className="block text-xs text-grey-dark font-medium uppercase">
                {LABELS.INPUTS.codice_destinatario}
              </span>
              <p>{invoice.client_codice_destinatario ?? "-"}</p>
            </div>
            <div className="grid grid-cols-2">
              <span className="block text-xs text-grey-dark font-medium uppercase">
                {LABELS.INPUTS.pec}
              </span>
              <p>{invoice.client_pec ?? "-"}</p>
            </div>
          </div>
        </>
      </div>
    </div>
  );
};

export const DialogClientDetailsFetchContent = ({
  clientId,
}: {
  clientId: string;
}) => {
  const { data: client, isFetching } = UseFetchClientDialog(clientId);

  const [tags, setTags] = useState<{ label: string | null; color: string }[]>();

  useUpdateEffect(() => {
    if (client) {
      type LabelsProps = keyof typeof client.labels;
      let labels = Object.keys(client.labels).map((key) => {
        return client.labels[key as LabelsProps] &&
          client.labels[key as LabelsProps] > 0
          ? key.replace(/_/g, " ")
          : null;
      });

      setTags(
        labels.map((label, key) => {
          return {
            label: label,
            color:
              key === 0
                ? "bg-red"
                : key === 1
                ? "bg-violet"
                : key === 2
                ? "bg-green"
                : key === 3
                ? "bg-blue"
                : key === 4
                ? "bg-yellow"
                : "",
          };
        })
      );
    }
  }, [client]);

  return client ? (
    <div>
      <div className="sticky top-0 p-2.5 border-b-[1px] border-grey-blue bg-white z-10 flex justify-between items-center">
        <Dialog.Title className="text-xs font-medium first-letter:uppercase truncate">
          <div className="flex items-center truncate">
            <span className="text-grey-dark capitalize">
              {LABELS.anagrafica}
            </span>
            <ArrowRightAlt className="fill-grey-dark w-4 h-4 min-w-[16px] min-h-[16px] mx-2" />
            <span className="truncate">
              {!isFetching ? client.ragione_sociale : ""}
            </span>
            {client.deleted > 0 ? (
              <TagLabel className="ml-4 bg-red text-white uppercase ">
                {LABELS.deleted_client}
              </TagLabel>
            ) : null}
          </div>
        </Dialog.Title>
        <Dialog.Close asChild>
          <button aria-label="Close">
            <Close className="fill-grey-dark w-5 h-5 min-w-[20px] min-h-[20px]" />
          </button>
        </Dialog.Close>
      </div>

      <div className="p-5">
        {!isFetching ? (
          <div className="border-[1px] border-grey-blue rounded bg-white font-medium mb-6">
            <div className="p-5 border-b-[1px] border-grey-blue flex items-center justify-between">
              <span className="text-lg">{client.ragione_sociale}</span>
              {client.dimesso === 1 ? (
                <TagLabel className="bg-red text-white uppercase mr-2">
                  {LABELS.dimesso}
                </TagLabel>
              ) : null}
            </div>
            <div className="p-2.5 flex items-center justify-between text-grey-dark">
              <div className="flex items-center">
                <Face_5 className="fill-grey-dark w-4 h-4 min-w-[16px] min-h-[16px] mr-1" />
                <span>{client.codice_fiscale}</span>
              </div>
              {client.partita_iva || client.company_vat ? (
                <div className="flex items-center">
                  <Apartment className="fill-grey-dark w-4 h-4 min-w-[16px] min-h-[16px] mr-1" />
                  <span>
                    {client.id_paese}
                    {client.partita_iva ?? client.company_vat}
                  </span>
                </div>
              ) : null}
            </div>
          </div>
        ) : (
          <div className="h-[111px] w-full bg-grey-blue animate-pulse rounded"></div>
        )}
        {!isFetching ? (
          <>
            <div className="mb-10 flex">
              {tags?.map((tag, key) => {
                return tag.label ? (
                  <TagLabel
                    key={key}
                    border
                    className="bg-white uppercase mr-2"
                    tag={tag.color}
                  >
                    {tag.label}
                  </TagLabel>
                ) : null;
              })}
            </div>
            {/* {client.descrizione_attivita ? */}
            <div className="mb-6">
              <span className="block text-xs text-grey-dark font-medium uppercase mb-2.5">
                {LABELS.INPUTS.descrizione}
              </span>
              <p>{client.descrizione_attivita ?? "-"}</p>
            </div>
            {/* : null} */}

            <div className="border-b-[1px] border-grey-blue pb-6 mb-6">
              <div className="grid grid-cols-2 mb-2.5">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.INPUTS.codice_ateco}
                </span>
                <p>{client.codice_ateco ?? "-"}</p>
              </div>
              <div className="grid grid-cols-2">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.INPUTS.mestiere}
                </span>
                <p>{client.unione_mestiere ?? "-"}</p>
              </div>
            </div>

            <div className="border-b-[1px] border-grey-blue pb-6 mb-6">
              <div className="grid grid-cols-2 mb-2.5">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.INPUTS.sede_legale}
                </span>
                <p>
                  {client.indirizzo_legale} <br />
                  {client.comune_legale} {client.provincia_legale}{" "}
                  {client.cap_legale}
                </p>
              </div>
              <div className="grid grid-cols-2">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.INPUTS.sede_operativa}
                </span>
                <p>
                  {client.indirizzo_operativa ?? "-"} <br />
                  {client.comune_operativa} {client.provincia_operativa}{" "}
                  {client.cap_operativa}
                </p>
              </div>
            </div>

            <div className="border-b-[1px] border-grey-blue pb-6 mb-6">
              <div className="grid grid-cols-2 mb-2.5">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.INPUTS.codice_destinatario}
                </span>
                <p>{client.codice_destinatario ?? "-"}</p>
              </div>
              <div className="grid grid-cols-2">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.INPUTS.pec}
                </span>
                <p>{client.pec ?? "-"}</p>
              </div>
            </div>

            <div className="border-b-[1px] border-grey-blue pb-6 mb-6">
              <div className="grid grid-cols-2 mb-2.5">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.INPUTS.telefono}
                </span>
                <p>{client.telefono ?? "-"}</p>
              </div>
              <div className="grid grid-cols-2 mb-2.5">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.INPUTS.mobile}
                </span>
                <p>{client.mobile ?? "-"}</p>
              </div>
              <div className="grid grid-cols-2 mb-2.5">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.INPUTS.sito_web}
                </span>
                <p>{client.sito_web ?? "-"}</p>
              </div>
              <div className="grid grid-cols-2">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.INPUTS.email}
                </span>
                <p>{client.email ?? "-"}</p>
              </div>
            </div>
            <div className="">
              <div className="grid grid-cols-2 mb-2.5">
                <span className="block text-xs text-grey-dark font-medium uppercase">
                  {LABELS.contatto_iniziale}
                </span>
                <p>{client.contatto_iniziale ?? "-"}</p>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  ) : null;
};
