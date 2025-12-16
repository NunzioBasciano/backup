import { TailwindProps } from "@/types";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

import { Button, Checkbox } from "@/components";
import { LABELS } from "@/constants";
import Export from "@/public/svg/export.svg";

export interface ExportInvoicesProps extends TailwindProps {
  pdf: boolean;
  setPdf: (value: boolean) => void;
  xml: boolean;
  setXml: (value: boolean) => void;
  csv: boolean;
  setCsv: (value: boolean) => void;
  expInvoices: CustomEvent<{
    pdf: boolean;
    xml: boolean;
    csv: boolean;
  }>;
  loading?: boolean;
}

export const ExportInvoices = ({
  className,
  pdf,
  setPdf,
  xml,
  setXml,
  csv,
  setCsv,
  expInvoices,
  loading,
}: ExportInvoicesProps) => {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className={className}>
        <Export className="w-10 h-10 min-w-[40px] min-h-[40px]" />
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          sideOffset={20}
          align="end"
          className="z-20 w-full min-w-[170px] bg-white rounded shadow-tooltip p-3 text-xs"
        >
          <div>
            <span className="block text-2xs text-grey-dark uppercase mb-4">
              {LABELS.exp_fatture}
            </span>
            <Checkbox
              id="pdf"
              className="uppercase mb-3 text-xs"
              text="black"
              label={LABELS.pdf}
              checked={pdf}
              onCheckedChange={(value) => setPdf(value)}
            />
            <Checkbox
              id="xml"
              className="uppercase mb-3 text-xs"
              text="black"
              label={LABELS.xml}
              checked={xml}
              onCheckedChange={(value) => setXml(value)}
            />
            <Checkbox
              id="csv"
              className="uppercase text-xs"
              text="black"
              label={LABELS.csv}
              checked={csv}
              onCheckedChange={(value) => setCsv(value)}
            />
            <Button
              className="mt-10 w-full"
              isLoading={loading}
              onClick={(e) => {
                e.preventDefault();
                window.dispatchEvent(expInvoices);
              }}
              disabled={(!pdf && !xml && !csv) || loading}
            >
              <span>{LABELS.exp}</span>
            </Button>
          </div>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};
