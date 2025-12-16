import { LABELS } from "@/constants";
import {
  findDomains,
  getUserCompanyMeta,
  toCommonDate,
  toEuroString,
} from "@/helpers";
import { UseExportInvoice, UseFetchDomains } from "@/hooks";
import bg from "@/public/images/cna-background.jpeg";
import { InvoiceProps, TailwindProps } from "@/types";
import { Session } from "next-auth";
import { useEffect, useState } from "react";
import { useUpdateEffect } from "usehooks-ts";

export interface ViewerInvoicesProps extends TailwindProps {
  session: Session;
  invoice: InvoiceProps;
}

export const ViewerInvoices = ({
  className,
  session,
  invoice,
}: ViewerInvoicesProps) => {
  const { data: dom_invoice_type_array } = UseFetchDomains("invoice_type");
  const { data: dom_no_iva_type_array } = UseFetchDomains("no_iva_type");

  const [pdf, setPdf] = useState(false);
  const [xml, setXml] = useState(false);
  const [handleExp, setHandleExp] = useState(false);

  useEffect(() => {
    window.addEventListener("exp:invoices", (e: any) => {
      expInvoice(e.detail.pdf, e.detail.xml);
    });

    return () => {
      window.removeEventListener("exp:invoices", (e: any) => {
        expInvoice(e.detail.pdf, e.detail.xml);
      });
    };
  });

  const expInvoice = (pdf: boolean, xml: boolean) => {
    setPdf(pdf);
    setXml(xml);
    setHandleExp(!handleExp);
  };

  useUpdateEffect(() => {
    pdf
      ? UseExportInvoice({
          invoiceId: invoice.id,
          company: getUserCompanyMeta(
            session?.user.user_data.user_companies,
            session?.user.user_data.user_meta
          )?.name,
          invoiceDate: invoice.date,
          invoiceNumber: invoice.numero,
          mode: "pdf",
        })
      : null;
    xml
      ? UseExportInvoice({
          invoiceId: invoice.id,
          company: getUserCompanyMeta(
            session?.user.user_data.user_companies,
            session?.user.user_data.user_meta
          )?.name,
          invoiceDate: invoice.date,
          invoiceNumber: invoice.numero,
          mode: "xml",
        })
      : null;
  }, [handleExp]);

  return dom_invoice_type_array && dom_no_iva_type_array ? (
    <div className={"flex justify-center " + className}>
      <div
        className="border borde-grey-blue rounded p-10 bg-white w-[680px]"
        style={{
          backgroundImage: `url(${bg.src})`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "595px",
        }}
      >
        <div className="w-full flex items-start justify-between mb-14">
          <div className="w-1/2">
            <div className="text-base font-medium leading-[22px] mb-2.5">
              {invoice.company_ragione_sociale}
            </div>
            <div className="text-base text-grey-dark leading-[22px]">
              <div>{invoice.company_indirizzo}</div>
              <div>
                {invoice.company_cap} {invoice.company_comune} (
                {invoice.company_provincia})
              </div>
              <div>
                C.F. e P.IVA: {invoice.company_pi ?? invoice.company_cf}
              </div>
              <div>Tel: {invoice.company_telefono}</div>
              <div>Mail: {invoice.company_email}</div>
              <div>PEC: {invoice.company_pec}</div>
            </div>
          </div>
          <div className="w-1/2 text-end">
            <div className="mb-20">
              <div className="text-base font-medium leading-[22px] first-letter:uppercase mb-0.5">
                {findDomains(
                  invoice.dom_invoice_type_id,
                  dom_invoice_type_array
                )}{" "}
                n.{invoice.numero}
                {invoice.numerazione}
              </div>
              <div className="text-base">{toCommonDate(invoice.date)}</div>
            </div>
            <div className="text-base text-grey-dark leading-[22px]">
              <div>Spett.le</div>
              <div className="text-black">{invoice.client_ragione_sociale}</div>
              <div>{invoice.client_indirizzo}</div>
              <div>
                {invoice.client_cap} {invoice.client_comune} (
                {invoice.client_provincia})
              </div>
              {invoice.client_pi ? <div>P.IVA: {invoice.client_pi}</div> : null}
              <div>C.F: {invoice.client_cf}</div>
            </div>
          </div>
        </div>
        <div className="mb-56">
          <div className="flex items-start justify-between text-base font-medium leading-[22pxpx] mb-4">
            <div>Descrizione</div>
            <div>Importo</div>
          </div>
          {invoice.invoice_services.map((service, key) => (
            <div
              key={key}
              className="text-base text-grey-dark leading-[22px] border-b border-grey-dark last:border-black mb-4"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-2/3 max-w-[70%]">{service.descrizione}</div>
                <div className="w-1/3 text-end">
                  {toEuroString(service.totale_non_ivato ?? "")}
                </div>
              </div>
              {service.esente_iva && service.esente_iva > 0 ? (
                <div className="flex items-start justify-between mb-4">
                  <div className="w-1/2">
                    {findDomains(
                      service.dom_no_iva_type_id,
                      dom_no_iva_type_array
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between mb-4">
                  <div className="w-1/2">IVA</div>
                  <div className="w-1/2 text-end">
                    {service.totale_non_ivato && service.percentuale_iva
                      ? toEuroString(
                          (service.totale_non_ivato * service.percentuale_iva) /
                            100
                        )
                      : null}
                  </div>
                </div>
              )}
            </div>
          ))}
          {invoice.importo_bollo > 0 ? (
            <div className="text-base text-grey-dark leading-[22px] border-b border-grey-dark last:border-black mb-4">
              <div className="flex items-start justify-between mb-4">
                <div className="w-2/3 max-w-[70%]">
                  {LABELS.INPUTS.importo_bollo}
                </div>
              </div>
            </div>
          ) : null}
          <div className="flex items-start justify-between text-base font-medium leading-[22px] mb-4">
            <div>Totale</div>
            <div>{toEuroString(invoice.totale)}</div>
          </div>
        </div>
        <div className="w-2/3 text-base leading-[22px]">
          <div>Coordinate bancarie per il bonifico:</div>
          <div>
            intestato a{" "}
            <span className="font-medium leading-[22px]">
              {invoice.company_ragione_sociale}
            </span>
          </div>
          <div className="font-medium leading-[22px]">
            IBAN: {invoice.company_iban}
          </div>
        </div>
      </div>
    </div>
  ) : null;
};
