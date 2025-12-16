import { TailwindProps } from "@/types";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

import { Button, Checkbox } from "@/components";
import { LABELS } from "@/constants";
import Export from "@/public/svg/export.svg";

export interface ExportDocProps extends TailwindProps {
  csv: boolean;
  setCsv: (value: boolean) => void;
  xls: boolean;
  setXls: (value: boolean) => void;
  expDoc: CustomEvent<{
    csv: boolean;
    xls: boolean;
  }>;
  loading?: boolean;
}

export const ExportDoc = ({
  className,
  csv,
  setCsv,
  xls,
  setXls,
  expDoc,
  loading,
}: ExportDocProps) => {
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
              {LABELS.exp_servizi}
            </span>
            <Checkbox
              id="csv"
              className="uppercase mb-3 text-xs"
              text="black"
              label={LABELS.csv}
              checked={csv}
              onCheckedChange={(value) => setCsv(value)}
            />
            <Checkbox
              id="xls"
              className="uppercase text-xs"
              text="black"
              label={LABELS.xls}
              checked={xls}
              onCheckedChange={(value) => setXls(value)}
            />
            <Button
              className="mt-10 w-full"
              isLoading={loading}
              onClick={(e) => {
                e.preventDefault();
                window.dispatchEvent(expDoc);
              }}
              disabled={(!csv && !xls) || loading}
            >
              <span>{LABELS.exp}</span>
            </Button>
          </div>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};
