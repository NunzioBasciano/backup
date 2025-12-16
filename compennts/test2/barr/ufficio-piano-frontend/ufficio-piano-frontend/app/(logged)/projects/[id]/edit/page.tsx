'use client';
import Content from '@/components/logged/Content';
import CustomButtonText from '@/components/logged/CustomButtonText';
import FormInputBox from '@/components/logged/FormInputBox';
import Header from '@/components/logged/Header';
import InputComponent from '@/components/logged/InputComponents';
import FormRow from '@/components/logged/projects/FormRow';
import ProjectActionSection from '@/components/logged/projects/ProjectActionSection';
import Label from '@/components/logged/users/Label';
import WindowBox from '@/components/logged/WindowBox';
import { PROJECT_NEW } from '@/constants/projects/projectsNew';
import { toEuroString } from '@/helpers';
import { getProject, patchProject } from '@/helpers/projects';
import { NewProjectFormProps } from '@/types/logged/projects/newProjectFormProps';
import { Checkbox, DatePicker } from 'antd';
import { useParams } from 'next/navigation';
import { PlusOutlined } from '@ant-design/icons';
import React, { useEffect, useState } from 'react';
import CustomButton from '@/components/logged/CustomButton';
import dayjs from 'dayjs';
import HeaderLineSection from '@/components/logged/projects/HeaderLineSection';
import { useToast } from '@/context/ToastProvider';
import { useRouter } from 'next/navigation';
import { ErrorPostProjectProps } from '@/types/logged/projects/errorPostProjectProps';
import { reduceQuotes } from '@/helpers/function/reduceQuotes';
import { reduceActions } from '@/helpers/function/reduceActions';
import { PROJECT_CARD } from '@/constants/projects/projectCard';
import { euro } from '@/helpers/function/euro';
import { formattStringToNumber } from '@/helpers/function/formattStringToNumber';
import Image from 'next/image';
import ProjectCardRow from '@/components/logged/projects/ProjectCardRow';
import { calculateDiffBetweenQuoteActions } from '@/helpers/function/calculateDiffBetweenQuoteActions';

const { RangePicker } = DatePicker;

function ProjectDetailPage() {
  const param = useParams();
  const id = Number(param.id);
  const { showToast } = useToast();
  const router = useRouter();
  const [form, setForm] = useState<NewProjectFormProps>({
    name: '',
    cup: '',
    no_cup: 0,
    date_from: '',
    date_to: '',
    amount: 0,
    quotes: [],
    actions: [],
  });
  const [formCopy, setFormCopy] = useState<NewProjectFormProps>({
    name: '',
    cup: '',
    no_cup: 0,
    date_from: '',
    date_to: '',
    amount: 0,
    quotes: [],
    actions: [],
  });
  const [formFinal, setFormFinal] = useState<NewProjectFormProps>({
    name: '',
    cup: '',
    no_cup: 0,
    date_from: '',
    date_to: '',
    amount: 0,
    quotes: [],
    actions: [],
  });
  const [actionSections, setActionSections] = useState<number[]>([0]);
  const [actions, setActions] = useState<Record<number, any>>({});
  const [error, setError] = useState<ErrorPostProjectProps>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const finalData = {
      ...formFinal,
      amount: +formFinal.amount,
    };
    const response = await patchProject(id, finalData, setError);
    if (response?.status === 200) {
      showToast('success', response.data.response);
      router.push('/');
    }
  };
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };
  const handleQuotesChange = (municipalityId: number, value: string) => {
    setForm((prevForm) => ({
      ...prevForm,
      quotes: prevForm.quotes.map((quote) =>
        quote.municipality_id === municipalityId
          ? {
              ...quote,
              amount: Number(value),
            }
          : quote,
      ),
    }));
  };

  useEffect(() => {
    const getData = async () => {
      const projectData: NewProjectFormProps = await getProject(id);
      setFormCopy((prevForm: any) => ({
        ...prevForm,
        name: projectData.name,
        cup: projectData.cup,
        no_cup: projectData.no_cup,
        date_from: projectData.date_from,
        date_to: projectData.date_to,
        amount: projectData.amount,
        quotes: reduceQuotes(projectData.quotes),
        actions: reduceActions(projectData.actions),
      }));
    };

    getData();
  }, [id]);

  useEffect(() => {
    const isFormEmpty = Object.values(form).every(
      (value) =>
        value === '' ||
        value === 0 ||
        (Array.isArray(value) && value.length === 0),
    );

    if (formCopy.name && isFormEmpty) {
      setForm(formCopy);
    }
  }, [formCopy]);

  useEffect(() => {
    const allActions = Object.values(actions).flat();
    setFormFinal((prevForm: any) => ({
      ...prevForm,
      name: form.name,
      cup: form.cup,
      no_cup: form.no_cup,
      date_from: form.date_from,
      date_to: form.date_to,
      amount: Number(form.amount),
      actions: allActions,
    }));
  }, [actions]);

  useEffect(() => {
    setFormFinal((prevState) => ({
      ...prevState,
      name: form.name,
      date_from: form.date_from,
      date_to: form.date_to,
      cup: form.cup,
      no_cup: form.no_cup,
      amount: Number(form.amount),
      quotes: form.quotes,
    }));
  }, [form]);

  useEffect(() => {
    if (form) {
      const indices = form?.actions.map((_: any, i: any) => i);
      setActionSections(indices);
    }
  }, [form]);

  const diff =
    form?.amount -
    form.quotes[0]?.amount -
    form.quotes[1]?.amount -
    form.quotes[2]?.amount;

  const removeAction = (indexToRemove: number) => {
    setActionSections((prev) => prev.filter((_, i) => i !== indexToRemove));
    setActions((prev) => {
      const updated = { ...prev };
      delete updated[indexToRemove];
      return updated;
    });
  };

  return (
    <WindowBox>
      <Header title={'Modifica progetto'}>
        <div className="header flex items-center gap-[10px]"></div>
      </Header>
      <Content>
        {/* Form */}
        <form className="w-full" onSubmit={handleSubmit} action="">
          <HeaderLineSection title={PROJECT_NEW.FORM.INFO.info_project} />
          {/* Info progetto section*/}
          <FormRow>
            <FormInputBox
              onChange={handleChange}
              title={PROJECT_NEW.FORM.INFO.project_name}
              name={PROJECT_NEW.FORM.INFO.project_name_data}
              placeHolder={PROJECT_NEW.FORM.INFO.project_name}
              dataValue={form?.name}
            />
            <FormInputBox title={PROJECT_NEW.FORM.INFO.date_start_end}>
              <RangePicker
                value={
                  form.date_from.length !== 0 && form.date_to.length !== 0
                    ? [dayjs(form?.date_from), dayjs(form?.date_to)]
                    : null
                }
                className="w-full rounded-[0px] py-[4px] border-[1px] border-gray_10 font-inter font-normal  !leading-[24px] tracking-[0px]"
                onChange={(_, dateStrings) => {
                  setForm({
                    ...form,
                    date_from: dateStrings[0],
                    date_to: dateStrings[1],
                  });
                }}
              />
            </FormInputBox>
            <FormInputBox title={PROJECT_NEW.FORM.INFO.cup}>
              <InputComponent
                id={PROJECT_NEW.FORM.INFO.cup_data}
                name={PROJECT_NEW.FORM.INFO.cup_data}
                placeHolder={PROJECT_NEW.FORM.INFO.cup_placeholder}
                onChange={handleChange}
                inputValue={form?.cup}
              />
              <div className="mt-[4px] ">
                <Checkbox
                  defaultChecked={form?.no_cup !== 0}
                  className=" mt-[0px]"
                  onChange={(value) => {
                    setForm({ ...form, no_cup: !value.target.checked ? 0 : 1 });
                  }}
                >
                  <Label
                    lineHeigth="leading-[20px]"
                    marginBottom="mb-[0px]"
                    text={PROJECT_NEW.FORM.INFO.project_has_not_cup}
                  />
                </Checkbox>
              </div>
            </FormInputBox>
          </FormRow>
          {/* Budget progetto section*/}
          <HeaderLineSection title={PROJECT_NEW.FORM.BUDGET.project_budget} />
          {/* Prima riga */}
          <FormRow alignItems="items-center" marginBottom="mb-[20px]">
            <FormInputBox
              onChange={handleChange}
              title={PROJECT_NEW.FORM.BUDGET.total_budget_amount}
              name={PROJECT_NEW.FORM.BUDGET.total_budget_amount_data}
              placeHolder={PROJECT_NEW.FORM.BUDGET.amount_placeholder}
              dataValue={String(form?.amount) ?? ''}
              inputType="number"
              isEuro={true}
            />
            <div className="w-1/2">
              <Label text={PROJECT_NEW.FORM.BUDGET.budget_remaining} />
              <div className="font-inter font-normal text-[16px] leading-[38px] tracking-[0xp] text-[#316AE8]">
                {form.amount === 0
                  ? PROJECT_NEW.FORM.BUDGET.amount_placeholder
                  : toEuroString(Number(diff.toFixed(2)))}
              </div>
            </div>
          </FormRow>
          {/* Seconda riga */}
          <FormRow marginBottom="mb-[30px]">
            <FormInputBox
              onChange={(e) => handleQuotesChange(1, e.target.value)}
              title={PROJECT_NEW.FORM.BUDGET.quote_lentini}
              name={PROJECT_NEW.FORM.BUDGET.quote_lentini_data}
              placeHolder={PROJECT_NEW.FORM.BUDGET.amount_placeholder}
              dataValue={String(form.quotes[0]?.amount ?? '')}
              inputType="number"
              isEuro={true}
            />
            <FormInputBox
              onChange={(e) => handleQuotesChange(2, e.target.value)}
              title={PROJECT_NEW.FORM.BUDGET.quote_carlentini}
              name={PROJECT_NEW.FORM.BUDGET.quote_carlentini_data}
              placeHolder={PROJECT_NEW.FORM.BUDGET.amount_placeholder}
              dataValue={String(form.quotes[1]?.amount ?? '')}
              inputType="number"
              isEuro={true}
            />
            <FormInputBox
              onChange={(e) => handleQuotesChange(3, e.target.value)}
              title={PROJECT_NEW.FORM.BUDGET.quote_francofonte}
              name={PROJECT_NEW.FORM.BUDGET.quote_francofonte_data}
              placeHolder={PROJECT_NEW.FORM.BUDGET.amount_placeholder}
              dataValue={String(form.quotes[2]?.amount ?? '')}
              inputType="number"
              isEuro={true}
            />
          </FormRow>
          {/* Azioni progetto section*/}
          <HeaderLineSection title={PROJECT_NEW.FORM.ACTIONS.pproject_action} />
          {/* Actions */}
          {actionSections.map((_, sectionId) => {
            return (
              <div key={sectionId} className="flex relative">
                <div className="w-full">
                  <ProjectActionSection
                    key={sectionId}
                    index={sectionId}
                    setService={setActions}
                    onRemove={() => removeAction(sectionId)}
                    action={formCopy.actions[sectionId]}
                  />
                </div>
              </div>
            );
          })}
          <FormRow>
            <CustomButtonText
              onCLick={() =>
                setActionSections([...actionSections, actionSections.length])
              }
              textButton="Aggiungi nuova azione"
            >
              <PlusOutlined
                style={{ color: '#271485' }}
                width={18}
                height={18}
              />
            </CustomButtonText>
          </FormRow>

          <div className="flex justify-end">
            <CustomButton
              background="#271485"
              textColor="#F7F8FB"
              textButton="Salva progetto"
              htmlType="submit"
              isBlock={false}
            />
          </div>
        </form>
        <div className="bg-lavender_10 border-[1px] border-lavender_base whitespace-nowrap font-inter font-normal tracking-[0px] min-w-[360px] max-h-fit">
          <div className="flex flex-col gap-[10px] border-b-[1px] border-b-lavender_base py-[10px] px-[20px]">
            <h3 className=" text-[16px] leading-[20px] text-gray_100">
              {form.name || PROJECT_CARD.PROJECT_NAME}
            </h3>
            {form.cup.length !== 0 && (
              <div className="flex gap-[4px] items-center text-[14px] leading-[100%]">
                <div className="text-indigo_40">{PROJECT_CARD.CUP}</div>
                <div className="text-gray_80">
                  {form.cup || PROJECT_CARD.INSERT_CUP}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-b-[1px] border-b-lavender_base py-[20px] px-[20px]">
            <div className="">
              <h4 className="text-[12px] leading-[100%] text-indigo_40">
                {PROJECT_CARD.TOTAL_AMOUNT}
              </h4>
              <div className="text-[26px] leading-[38px] text-gray_100">
                {form.amount === 0
                  ? PROJECT_CARD.TOTAL_AMOUNT_PLACEHOLDER
                  : euro(formattStringToNumber(String(form.amount)))}
              </div>
            </div>
            <Image
              alt={`coming soon image`}
              width={86}
              height={86}
              src="/coming_soon.svg"
              priority={true}
            />
          </div>
          <ProjectCardRow
            municipality={PROJECT_CARD.QUOTES.lentini_municipality_name}
            amount={
              form.quotes[0]?.amount === undefined
                ? PROJECT_CARD.TOTAL_AMOUNT_PLACEHOLDER
                : toEuroString(
                    formattStringToNumber(String(form.quotes[0]?.amount || 0)),
                  )
            }
            result={
              form.quotes[0]?.amount === undefined
                ? PROJECT_CARD.TOTAL_AMOUNT_PLACEHOLDER
                : toEuroString(
                    formattStringToNumber(
                      String(
                        form.quotes[0]?.amount -
                          calculateDiffBetweenQuoteActions(form.actions, 1),
                      ),
                    ),
                  )
            }
          />
          <ProjectCardRow
            municipality={PROJECT_CARD.QUOTES.carlentini_municipality_name}
            amount={
              form.quotes[1]?.amount === undefined
                ? PROJECT_CARD.TOTAL_AMOUNT_PLACEHOLDER
                : toEuroString(
                    formattStringToNumber(String(form.quotes[1]?.amount || 0)),
                  )
            }
            result={
              form.quotes[1]?.amount === undefined
                ? PROJECT_CARD.TOTAL_AMOUNT_PLACEHOLDER
                : toEuroString(
                    formattStringToNumber(
                      String(
                        form.quotes[1]?.amount -
                          calculateDiffBetweenQuoteActions(form.actions, 2),
                      ),
                    ),
                  )
            }
          />
          <ProjectCardRow
            municipality={PROJECT_CARD.QUOTES.francofonte_municipality_name}
            amount={
              form.quotes[2]?.amount === undefined
                ? PROJECT_CARD.TOTAL_AMOUNT_PLACEHOLDER
                : toEuroString(
                    formattStringToNumber(String(form.quotes[2]?.amount || 0)),
                  )
            }
            result={
              form.quotes[2]?.amount === undefined
                ? PROJECT_CARD.TOTAL_AMOUNT_PLACEHOLDER
                : toEuroString(
                    formattStringToNumber(
                      String(
                        form.quotes[2]?.amount -
                          calculateDiffBetweenQuoteActions(form.actions, 3),
                      ),
                    ),
                  )
            }
            isLastRow={true}
          />
        </div>
      </Content>
    </WindowBox>
  );
}

export default ProjectDetailPage;
