import {
  Button,
  DialogPortal,
  ErrorAlert,
  FormField,
  IconButton,
  Input,
  Select,
  SuccessAlert,
  Switch,
  TagLabel,
} from "@/components";
import { COMPANIES_USERS_LEVEL, LABELS, VALIDATE_EMAIL } from "@/constants";
import {
  UseDeleteUser,
  usePostUsers,
  useUpdateUsers,
  useUpdateUsersProps,
} from "@/hooks";
import AddCircle from "@/public/svg/add_circle.svg";
import Cancel from "@/public/svg/cancel.svg";
import Face_5 from "@/public/svg/face_5.svg";
import { CompanyProps, TailwindProps, UsersProps } from "@/types";
import * as Dialog from "@radix-ui/react-dialog";
import * as Form from "@radix-ui/react-form";
import { Session } from "next-auth";
import { signOut } from "next-auth/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useUpdateEffect } from "usehooks-ts";

export interface UpdateUsersFormProps extends TailwindProps {
  user?: UsersProps;
  companies?: CompanyProps[];
  refetchUsers: () => void;
  session?: Session;
  updateSession: (value: any) => void;
}

export const UpdateUsersForm = ({
  className,
  user,
  companies,
  refetchUsers,
  session,
  updateSession,
}: UpdateUsersFormProps) => {
  const {
    updateUsers,
    isSuccess: updateSucces,
    isError: updateError,
  } = useUpdateUsers("edit", user?.id);

  const {
    postUsers,
    isSuccess: postSucces,
    isError: postError,
  } = usePostUsers();

  const {
    deleteUser,
    isSuccess: deleteSuccess,
    isError: deleteError,
  } = UseDeleteUser(user?.id);

  const [formState, setFormState] = useState<useUpdateUsersProps>({
    name: user?.name,
    email: user?.email,
    firstname: user?.firstname,
    lastname: user?.lastname,
    user_type: user?.user_type ?? 2,
    companies:
      !user || user.companies.length <= 0
        ? [{ level: COMPANIES_USERS_LEVEL.at(-1)?.id ?? 1 }]
        : user.user_type > 1
        ? user.companies
        : [],
  });
  const [formSubmit, setFormSubmit] = useState(false);
  const {
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<useUpdateUsersProps>({
    mode: "onBlur",
    defaultValues: formState,
  });

  const [currentCompanies, setCurrentCompanies] = useState(
    !user || user.companies.length <= 0
      ? [{ level: COMPANIES_USERS_LEVEL.at(-1)?.id ?? 1 }]
      : user.companies
  );
  const [isSuperAdmin, setIsSuperAdmin] = useState(
    formState.user_type && formState.user_type > 1 ? false : true
  );
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = (values: any, e: any) => {
    e.preventDefault();
    user ? updateUsers(formState) : postUsers(formState);
    setIsLoading(true);
  };

  useUpdateEffect(() => {
    if (updateSucces || postSucces || deleteSuccess) {
      refetchUsers();
      setIsLoading(false);

      user && user.id === session?.user.user_data.id
        ? updateSession({
            ...session,
            user: {
              ...session?.user,
              user_data: {
                ...session?.user.user_data,
                name: formState.name,
                firstname: formState.firstname,
                lastname: formState.lastname,
                user_type: formState.user_type,
              },
            },
          })
        : null;

      toast.success(<SuccessAlert />);
    }
  }, [updateSucces, postSucces, deleteSuccess]);

  useUpdateEffect(() => {
    if (updateError || postError || deleteError) {
      setIsLoading(false);
      toast.error(<ErrorAlert />);
    }
  }, [updateError, postError, deleteError]);

  useUpdateEffect(() => {
    isSuperAdmin
      ? setFormState({ ...formState, user_type: 1, companies: [] })
      : setFormState({
          ...formState,
          user_type: 2,
          companies: currentCompanies,
        });
  }, [isSuperAdmin, currentCompanies]);

  const addCompany = () => {
    setCurrentCompanies([
      ...(formState.companies ?? []),
      { level: COMPANIES_USERS_LEVEL.at(-1)?.id ?? 1 },
    ]);
  };

  const removeCompany = (index: number) => {
    const new_companies = formState.companies?.filter(
      (company, key) => index !== key
    );
    setCurrentCompanies(new_companies ?? []);
  };

  const updateCompanies = (index: number, id: number, level: number) => {
    const new_company = companies?.find((company) => company.id === id);

    const new_companies = formState.companies?.map((company, key) => {
      if (index == key && new_company) {
        return {
          id: new_company.id,
          name: new_company.ragione_sociale,
          level: level,
        };
      } else {
        return company;
      }
    });
    return new_companies;
  };

  const getCompaniesOptions = () => {
    const companies_array = companies?.filter(
      (item) => !formState.companies?.find((company) => company.id === item.id)
    );
    const companies_options = companies_array?.map((company) => {
      return {
        id: company.id,
        value: company.ragione_sociale,
      };
    });
    return companies_options;
  };

  const isCompanyNull = formState.companies?.find(
    (company) => company.id === undefined
  )
    ? true
    : false;

  const addIsDisable = () => {
    const companies_array = companies?.filter(
      (item) => !formState.companies?.find((company) => company.id === item.id)
    );
    if (
      !companies_array ||
      companies_array?.length === undefined ||
      companies_array?.length <= 0 ||
      isCompanyNull
    )
      return true;
    else return false;
  };

  return (
    <div className={className}>
      <div className="flex items-center py-2.5 mb-4 font-semibold border-b-[1px] border-grey-blue ">
        <Face_5 className="fill-black w-5 h-5 mr-1 min-w-[20px] min-h-[20px] group-data-[disabled]:fill-grey-dark" />
        <span className="block first-letter:uppercase">
          {user ? LABELS.USERS.update_user : LABELS.USERS.new_user}
        </span>
      </div>
      <Form.Root className="FormRoot w-full" onSubmit={handleSubmit(onSubmit)}>
        <FormField className="mb-3" label={LABELS.INPUTS.nome}>
          <Input
            className="w-full font-xs"
            formSubmit={formSubmit}
            control={control}
            rules={{ required: true }}
            name="name"
            type="text"
            value={formState.firstname}
            onChangeValue={(value) =>
              setFormState({ ...formState, firstname: value })
            }
            placeholder={LABELS.INPUTS.nome_placeholder}
            required
          />
        </FormField>
        <FormField className="mb-3" label={LABELS.INPUTS.cognome}>
          <Input
            className="w-full font-xs"
            formSubmit={formSubmit}
            control={control}
            rules={{ required: true }}
            name="lastname"
            type="text"
            value={formState.lastname}
            onChangeValue={(value) =>
              setFormState({ ...formState, lastname: value })
            }
            placeholder={LABELS.INPUTS.cognome_placeholder}
            required
          />
        </FormField>
        <FormField className="mb-3" label={LABELS.INPUTS.email}>
          <Input
            className="w-full font-xs"
            formSubmit={formSubmit}
            control={control}
            rules={{
              required: true,
              pattern: VALIDATE_EMAIL,
            }}
            name="email"
            type="email"
            value={formState.email}
            onChangeValue={(value) =>
              setFormState({ ...formState, email: value })
            }
            placeholder={LABELS.INPUTS.email_placeholder}
            required
          />
        </FormField>
        <FormField className="mb-3">
          <div className="flex items-center">
            <Switch
              defaultChecked={isSuperAdmin}
              onCheckedChange={(value) => setIsSuperAdmin(value)}
              id={LABELS.INPUTS.stato}
            />
            <TagLabel
              className={`uppercase ml-2 ${isSuperAdmin ? "" : "opacity-50"}`}
            >
              {LABELS.INPUTS.super_admin}
            </TagLabel>
          </div>
        </FormField>

        {formState.companies?.map((company, key) => (
          <div
            key={key}
            className={`relative grid grid-cols-2 gap-4 mb-3 ${
              isSuperAdmin ? "hidden" : "block animate-in fade-in duration-200"
            }`}
          >
            <button
              type="button"
              className={`absolute left-[-25px] bottom-[10px] ${
                formState.companies && formState.companies?.length <= 1
                  ? "hidden"
                  : ""
              } `}
              onClick={(e) => {
                e.preventDefault();
                removeCompany(key);
              }}
            >
              <Cancel className="fill-violet w-4 h-4 min-w-[16px] min-h-[16px]" />
            </button>
            <FormField label={key <= 0 ? LABELS.COMPANIES.azienda : undefined}>
              <Select
                control={control}
                className="w-full font-xs"
                options={getCompaniesOptions()}
                currentValue={company.name}
                onValueChange={(value) =>
                  setCurrentCompanies(
                    updateCompanies(key, parseInt(value), company.level) ?? []
                  )
                }
                placeholder={LABELS.COMPANIES.azienda_placeholder}
                byId
                currentId={company.id}
              />
            </FormField>
            <FormField label={key <= 0 ? LABELS.INPUTS.ruolo : undefined}>
              <Select
                control={control}
                className="w-full font-xs"
                options={COMPANIES_USERS_LEVEL}
                currentValue={
                  COMPANIES_USERS_LEVEL.find(
                    (item) => item.id === company.level
                  )?.value
                }
                onValueChange={(value) =>
                  company.id
                    ? setCurrentCompanies(
                        updateCompanies(key, company.id, parseInt(value)) ?? []
                      )
                    : null
                }
                byId
                disabled={!company.id}
                currentId={company.level}
              />
            </FormField>
          </div>
        ))}

        <IconButton
          label={LABELS.INPUTS.aggiungi_ruolo}
          className={`text-violet ${addIsDisable() ? "opacity-50" : ""} ${
            isSuperAdmin ? "hidden" : "block animate-in fade-in duration-200"
          } `}
          disabled={addIsDisable()}
          onClick={(e) => {
            e.preventDefault();
            addCompany();
          }}
        >
          <AddCircle className="w-4 h-4 min-w-[16px] min-h-[16px] fill-violet" />
        </IconButton>
        <div
          className={`flex items-center justify-between mt-10 transition-all ease-in-out ${
            isSuperAdmin ? "" : "block animate-in fade-in duration-200"
          }`}
        >
          <Dialog.Root>
            <Dialog.Trigger disabled={!user} asChild>
              <div
                className={`capitalize hover:underline hover:cursor-pointer text-sm text-grey-dark ${
                  !user ? " pointer-events-none opacity-50" : ""
                }`}
              >
                {LABELS.elimina}
              </div>
            </Dialog.Trigger>
            <DialogPortal className="w-[30vw] h-[30vh] max-w-[500px] max-h-[250px]">
              <div
                className="flex flex-col items-center justify-center"
                style={{ height: "calc(100% - 40px)" }}
              >
                <div className="first-letter:uppercase text-base w-[100%] text-center">
                  {LABELS.delete_user}{" "}
                  <span className="font-medium">{user?.email}</span>?
                </div>
                <div className="flex items-center justify-between mt-8 w-[60%]">
                  <Dialog.Close asChild>
                    <div className="capitalize hover:underline hover:cursor-pointer text-sm text-grey-dark">
                      {LABELS.annulla}
                    </div>
                  </Dialog.Close>
                  <Button
                    type="button"
                    className="w-[100px] ml-2"
                    onClick={(e) => {
                      e.preventDefault();
                      deleteUser();
                      if (user?.id === session?.user.user_data.id) {
                        signOut();
                      }
                    }}
                  >
                    <span>{LABELS.conferma}</span>
                  </Button>
                </div>
              </div>
            </DialogPortal>
          </Dialog.Root>
          <Form.Submit asChild>
            <Button
              type="submit"
              isLoading={isLoading}
              disabled={isLoading || isCompanyNull}
              className="w-[100px] ml-2"
              onClick={() => setFormSubmit(formSubmit ? false : true)}
            >
              <span>{LABELS.salva}</span>
            </Button>
          </Form.Submit>
        </div>
      </Form.Root>
      {/* <DevTool control={control} /> */}
    </div>
  );
};
