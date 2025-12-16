'use client';
import React, { useEffect, useState } from 'react';
import FormRow from './FormRow';
import FormInputBox from '../FormInputBox';
import { PROJECT_NEW } from '@/constants/projects/projectsNew';
import ButtonMinus from '../ButtonMinus';
import { ActionsProps } from '@/types/logged/projects/actions';
import { DefaultProps } from '@/types/logged/registry/defaultProps';

interface ProjectActionSectionProps {
  setService: React.Dispatch<React.SetStateAction<Record<number, any>>>;
  index: number;
  onRemove: () => void;
  action?: ActionsProps;
}

export interface ActionDetail {
  id: number;
  action_name: string;
  budgets: Budget[];
}

interface Budget {
  amount: number;
  used: number;
  remaining: number;
  municipality: DefaultProps;
}

function ProjectActionSection(props: ProjectActionSectionProps) {
  const { setService, index, action } = props;

  const [form, setForm] = useState({
    action_name: action?.action_name,
    budgets: [
      {
        municipality_id: 1,
        budget_amount: action?.budgets[0].budget_amount,
      },
      {
        municipality_id: 2,
        budget_amount: action?.budgets[1].budget_amount,
      },
      {
        municipality_id: 3,
        budget_amount: action?.budgets[2].budget_amount,
      },
    ],
  });

  useEffect(() => {
    if (action !== undefined) {
      setForm({
        ...form,
        action_name: action.action_name,
        budgets: action.budgets.map((budget) => ({
          municipality_id: budget.municipality_id ?? 0,
          budget_amount: budget.budget_amount,
        })),
      });
    }
  }, [action]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleBudgetChange = (municipalityId: number, value: string) => {
    setForm({
      ...form,
      budgets: form.budgets.map((budget) =>
        budget.municipality_id === municipalityId
          ? { ...budget, budget_amount: parseFloat(value) }
          : budget,
      ),
    });
  };

  useEffect(() => {
    setService((prev) => ({
      ...prev,
      [index]: form,
    }));
  }, [form]);

  return (
    <>
      <FormRow marginBottom="mb-[20px]">
        <FormInputBox
          onChange={handleChange}
          title={PROJECT_NEW.FORM.ACTIONS.action_name}
          name="action_name"
          placeHolder={PROJECT_NEW.FORM.ACTIONS.action_name}
          width="w-full"
          dataValue={form.action_name}
        />
      </FormRow>
      {/* Seconda riga */}
      <FormRow marginBottom="mb-[20px]">
        <FormInputBox
          onChange={(e) => handleBudgetChange(1, e.target.value)}
          title={PROJECT_NEW.FORM.ACTIONS.action_quote_lentini}
          name="action_lentini"
          placeHolder={PROJECT_NEW.FORM.BUDGET.amount_placeholder}
          width="w-full"
          dataValue={String(
            form.budgets.find((el) => el.municipality_id === 1)
              ?.budget_amount ?? '',
          )}
          inputType="number"
          isEuro={true}
        />
        <FormInputBox
          onChange={(e) => handleBudgetChange(2, e.target.value)}
          title={PROJECT_NEW.FORM.ACTIONS.action_quote_carlentini}
          name="action_carlentini"
          placeHolder={PROJECT_NEW.FORM.BUDGET.amount_placeholder}
          width="w-full"
          dataValue={String(
            form.budgets.find((el) => el.municipality_id === 2)
              ?.budget_amount ?? '',
          )}
          inputType="number"
          isEuro={true}
        />
        <FormInputBox
          onChange={(e) => handleBudgetChange(3, e.target.value)}
          title={PROJECT_NEW.FORM.ACTIONS.action_quote_francofonte}
          name="action_francofonte"
          placeHolder={PROJECT_NEW.FORM.BUDGET.amount_placeholder}
          width="w-full"
          dataValue={String(
            form.budgets.find((el) => el.municipality_id === 3)
              ?.budget_amount ?? '',
          )}
          inputType="number"
          isEuro={true}
        />
      </FormRow>
      {index !== null && (
        <ButtonMinus
          onclick={(e) => {
            e.preventDefault();
            props.onRemove();
          }}
        />
      )}
    </>
  );
}

export default ProjectActionSection;
