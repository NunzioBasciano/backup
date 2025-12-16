"use client";
import React, { SetStateAction, useEffect, useState } from "react";
import FormInputBox from "./FormInputBox";
import CustomButton from "./CustomButton";
import "@ant-design/v5-patch-for-react-19";

import { DatePicker } from "antd";
import { randomUUID } from "crypto";

export interface ModalNewIncomeProps {
  isOpen: (value: SetStateAction<boolean>) => void;
}

interface formNewIncomeProps {
  id: string;
  data: string;
  description: string;
  amount: string;
  from: string;
}

function ModalNewIncome(props: ModalNewIncomeProps) {
  const { isOpen } = props;
  const [formNewIncome, setFormNewIncome] = useState<formNewIncomeProps>({
    id: "1",
    data: "",
    description: "",
    amount: "",
    from: "",
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormNewIncome({
      ...formNewIncome,
      [event.target.name]: event.target.value,
    });
  };
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    console.log(formNewIncome);
    localStorage.setItem("formNewIncome", JSON.stringify(formNewIncome));
    /*   localStorage.setItem("income", JSON.stringify(formNewIncome)); */
    /*     localStorage.setItem("formNewIncome", JSON.stringify(formNewIncome));
     */
  };
  useEffect(() => {
    console.log(localStorage.getItem("income"));
  }, []);

  return (
    <form
      className="flex flex-col gap-[10px]"
      action=""
      onSubmit={handleSubmit}
    >
      <FormInputBox width="w-full" title={"Data"}>
        <DatePicker
          className="w-full !rounded-[0px] py-[4px] border-[1px] border-gray_10 font-inter font-normal  !leading-[24px] tracking-[0px]"
          onChange={(value) => {
            setFormNewIncome({
              ...formNewIncome,
              data: value ? value.format("YYYY-MM-DD") : "",
            });
          }}
        />
      </FormInputBox>
      <FormInputBox
        width="w-full"
        onChange={handleChange}
        title="Descrizione"
        name="description"
        placeHolder="Es. Stipendio febbraio"
      />
      <FormInputBox
        width="w-full"
        onChange={handleChange}
        title="Importo"
        name="amount"
        placeHolder="Es. 2000"
      />
      <FormInputBox
        width="w-full"
        onChange={handleChange}
        title="Azienda o Ente"
        name="from"
        placeHolder="Es. Signor Rossi"
      />

      <div className="flex mt-[20px] justify-between">
        <CustomButton
          background="white"
          textColor="#271485"
          border="#271485"
          onCLick={() => {
            isOpen(false);
            setFormNewIncome({
              id: "",
              data: "",
              description: "",
              amount: "",
              from: "",
            });
          }}
          textButton="Annulla"
        />
        <CustomButton
          border="#271485"
          background="#271485"
          textColor="#F7F8FB"
          textButton="Confirm"
          htmlType={"submit"}
        />
      </div>
    </form>
  );
}

export default ModalNewIncome;
