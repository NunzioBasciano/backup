import { LABELS } from "@/constants";
import { findDomains } from "@/helpers";
import {
  UseFetchClientCitiesDistinct,
  UseFetchClientJobs,
  UseFetchDomains,
  UseFetchMestieri,
} from "@/hooks";
import Tune from "@/public/svg/tune.svg";
import { TailwindProps } from "@/types";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useEffectOnce } from "usehooks-ts";
import {
  Button,
  Checkbox,
  InputSearchAutocomplete,
  Select,
  TagLabel,
} from "..";

export interface FilterListingProps extends TailwindProps {
  mestiere?: string;
  set_mestiere: (value?: string) => void;
  macro_job?: number;
  set_macro_job: (value?: number) => void;
  micro_job?: number;
  set_micro_job: (value?: number) => void;
  city?: string;
  set_city: (value?: string) => void;
  labels?: (string | undefined)[];
  set_labels: (value?: (string | undefined)[]) => void;
  tags?: (number | undefined)[];
  set_tags: (value?: (number | undefined)[]) => void;
}

export const FilterListing = ({
  className,
  mestiere,
  set_mestiere,
  macro_job,
  set_macro_job,
  micro_job,
  set_micro_job,
  city,
  set_city,
  labels,
  set_labels,
  tags,
  set_tags,
}: FilterListingProps) => {
  const { control } = useForm();

  const [curr_mestiere, set_curr_mestiere] = useState(mestiere);
  const [curr_macro_job, set_curr_macro_job] = useState(macro_job);
  const [curr_micro_job, set_curr_micro_job] = useState(micro_job);
  const [curr_city, set_curr_city] = useState(city);
  const [id_curr_city, set_id_curr_city] = useState<number>();
  const [curr_labels, set_curr_labels] = useState<(string | undefined)[]>();

  const [socio_cna, set_socio_cna] = useState(labels?.[0] ? true : false);
  const [artigiano, set_artigiano] = useState(labels?.[0] ? true : false);
  const [collaboratore, set_collaboratore] = useState(
    labels?.[0] ? true : false
  );
  const [erogatore, set_erogatore] = useState(labels?.[0] ? true : false);
  const [procacciatore, set_procacciatore] = useState(
    labels?.[0] ? true : false
  );

  // const [filterLabels, setFilterLabels] = useState<(string | undefined)[]>();
  // const [macroJob, setMacroJobs] = useState<number>();
  // const [microJob, setMicroJobs] = useState<number>();

  const { data: dom_mestieri_array } = UseFetchMestieri();
  const { data: dom_macro_job_array } = UseFetchDomains("macro_job");
  const { data: dom_micro_job_array } = UseFetchClientJobs();
  const { data: cities } = UseFetchClientCitiesDistinct(curr_city, true);

  useEffectOnce(() => {
    set_labels([undefined, undefined, undefined, undefined, undefined]);
  });

  useEffect(() => {
    set_curr_labels([
      socio_cna ? "socio_cna" : undefined,
      artigiano ? "artigiano" : undefined,
      collaboratore ? "collaboratore" : undefined,
      erogatore ? "erogatore" : undefined,
      procacciatore ? "procacciatore" : undefined,
    ]);
  }, [socio_cna, artigiano, collaboratore, erogatore, procacciatore]);

  const setfilter = () => {
    set_mestiere(curr_mestiere);
    set_macro_job(curr_macro_job);
    set_micro_job(curr_micro_job);
    set_city(curr_city);
    set_labels([
      socio_cna ? "socio_cna" : undefined,
      artigiano ? "artigiano" : undefined,
      collaboratore ? "collaboratore" : undefined,
      erogatore ? "erogatore" : undefined,
      procacciatore ? "procacciatore" : undefined,
    ]);
  };

  const resetFilter = () => {
    set_curr_mestiere(undefined);
    set_curr_macro_job(undefined);
    set_curr_micro_job(undefined);
    set_curr_city(undefined);
    set_mestiere(undefined);
    set_macro_job(undefined);
    set_micro_job(undefined);
    set_city(undefined);
    set_socio_cna(false);
    set_artigiano(false);
    set_collaboratore(false);
    set_erogatore(false);
    set_procacciatore(false);
    set_labels([undefined, undefined, undefined, undefined, undefined]);
  };

  const applyDisable = () => {
    if (
      curr_mestiere === mestiere &&
      curr_macro_job === macro_job &&
      curr_micro_job === micro_job &&
      curr_city === city &&
      JSON.stringify(curr_labels) == JSON.stringify(labels)
    )
      return true;
    else return false;
  };

  const countFilter = () => {
    let count = 0;
    mestiere ? count++ : null;
    macro_job ? count++ : null;
    micro_job ? count++ : null;
    labels?.map((label) => (label ? count++ : null));
    return count;
  };

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className={className}>
        <div className="py-1 px-2 bg-white border-[1px] border-grey-blue rounded flex items-center">
          <Tune className="w-4 h-4 min-w-[16px] min-h-[16px] fill-black mr-1" />
          <span className="font-xs">{LABELS.INPUTS.filtri}</span>
          {countFilter() > 0 ? (
            <TagLabel className="bg-red text-white ml-1 ">
              {countFilter()}
            </TagLabel>
          ) : null}
        </div>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          sideOffset={4}
          align="end"
          className="z-20 w-[250px] bg-white rounded shadow-tooltip p-3 text-xs"
        >
          <div>
            <span className="block text-2xs text-grey-dark uppercase mb-4">
              {LABELS.seleziona_filtri}
            </span>
            {/* <div className="mb-2.5">
              <Select
                control={control}
                name="mestieri"
                className="w-full font-xs"
                options={dom_mestieri_array?.mestieri?.map((item, key) => {
                  return {
                    id: key,
                    value: item,
                  };
                })}
                currentValue={curr_mestiere ?? ""}
                onValueChange={(value) => {
                  set_curr_mestiere(value);
                }}
                placeholder={LABELS.INPUTS.unione_mestiere}
                isNegative
              />
            </div> */}
            <div className="mb-2.5">
              <Select
                control={control}
                name="macro_job"
                className="w-full font-xs"
                options={dom_macro_job_array
                  ?.filter((item) => item.is_active > 0)
                  .map((item) => {
                    return {
                      id: item.id,
                      value: item.description,
                    };
                  })}
                currentValue={
                  findDomains(curr_macro_job, dom_macro_job_array) ?? ""
                }
                onValueChange={(value) => {
                  set_curr_macro_job(parseInt(value));
                  set_curr_micro_job(undefined);
                }}
                placeholder={LABELS.INPUTS.unione_mestiere}
                byId
                currentId={curr_macro_job}
                isNegative
              />
            </div>
            <div className="mb-2.5">
              <Select
                control={control}
                name="micro_job"
                className="w-full font-xs"
                options={dom_micro_job_array
                  ?.filter((item) =>
                    curr_macro_job ? item.macro_id === curr_macro_job : true
                  )
                  .map((item) => {
                    return {
                      id: item.micro_id,
                      value: item.micro_descr,
                    };
                  })}
                currentValue={
                  dom_micro_job_array?.find(
                    (item) => item.micro_id === curr_micro_job
                  )?.micro_descr ?? ""
                }
                onValueChange={(value) => {
                  set_curr_micro_job(parseInt(value));
                }}
                placeholder={LABELS.INPUTS.mestiere}
                byId
                currentId={curr_micro_job}
                isNegative
              />
            </div>

            <div className="mb-4">
              <InputSearchAutocomplete
                control={control}
                name="citta"
                index="citta"
                items={cities?.map((item, key) => {
                  return {
                    id: key,
                    value: item,
                  };
                })}
                update_items={(value) => set_curr_city(value)}
                current_value={curr_city ?? ""}
                id={id_curr_city}
                set_id={set_id_curr_city}
                placeholder={LABELS.INPUTS.comune}
                isNegative
                required
              />
            </div>

            <span className="block text-2xs text-grey-dark uppercase mb-4">
              {LABELS.tags}
            </span>
            <Checkbox
              id={"socio_cna"}
              className="text-xs mb-2.5"
              text="black"
              checked={socio_cna}
              label={LABELS.socio_cna}
              onCheckedChange={(value) => set_socio_cna(value)}
            />
            <Checkbox
              id={"artigiano"}
              className="text-xs mb-2.5"
              text="black"
              checked={artigiano}
              label={LABELS.artigiano}
              onCheckedChange={(value) => set_artigiano(value)}
            />
            <Checkbox
              id={"collaboratore"}
              className="text-xs mb-2.5"
              text="black"
              checked={collaboratore}
              label={LABELS.collaboratore}
              onCheckedChange={(value) => set_collaboratore(value)}
            />
            <Checkbox
              id={"erogatore"}
              className="text-xs mb-2.5"
              text="black"
              checked={erogatore}
              label={LABELS.SERVICES.erogatore}
              onCheckedChange={(value) => set_erogatore(value)}
            />
            <Checkbox
              id={"procacciatore"}
              className="text-xs"
              text="black"
              checked={procacciatore}
              label={LABELS.SERVICES.procacciatore}
              onCheckedChange={(value) => set_procacciatore(value)}
            />

            <div className="mt-10 flex items-center justify-between">
              <Button
                variant="grey"
                onClick={(e) => {
                  e.preventDefault();
                  resetFilter();
                }}
              >
                <span>{LABELS.INPUTS.rimuovi}</span>
              </Button>
              <Button
                disabled={applyDisable()}
                onClick={(e) => {
                  e.preventDefault();
                  setfilter();
                }}
              >
                <span>{LABELS.applica_filtri}</span>
              </Button>
            </div>
          </div>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};
