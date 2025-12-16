"use client";
import React, { useEffect, useState } from "react";
import Content from "../components/Content";
import Heading from "../components/Heading";
import CustomButton from "../components/CustomButton";
import TableHead from "../components/TableHead";
import { tableHeadIncome } from "../constant/tableHeadIncome";
import TabContentBody from "../components/TableContentBody";
import { Modal } from "antd";
import ModalNewIncome from "../components/ModalNewIncome";
import ModalNewCost from "../components/ModalNewCost";

const costs = [
  {
    id: 1,
    date: "2023-10-01",
    description: "spesa",
    amount: "20",
    from: "Coop",
  },
  {
    id: 2,
    date: "2023-10-05",
    description: "Droga",
    amount: "20",
    from: "S. Giuliano",
  },
];

function Page() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  useEffect(() => {
    /*    const income = localStorage.getItem("income"); */
    /*     localStorage.clear();
     */
  }, []);
  return (
    <Content>
      <div className="flex items-center justify-between">
        <Heading type="h2" text="Le mie uscite" />
        <CustomButton
          border="#b91823"
          background="#b91823"
          textColor="white"
          textButton="Aggiungi uscita"
          onCLick={() => setIsModalOpen(!isModalOpen)}
        />
      </div>
      <Modal title={"Nuova uscita"} open={isModalOpen}>
        {isModalOpen && (
          <ModalNewCost isOpen={() => setIsModalOpen(!isModalOpen)} />
        )}
      </Modal>
      <table className="w-full table-fixed mt-[10px]">
        <TableHead headerColumn={tableHeadIncome} />
        <tbody className="align-baseline">
          {costs.map((item, i) => (
            <TabContentBody
              key={i}
              data={item.date}
              description={item.description}
              amount={item.amount}
              from={item.from}
            />
          ))}
        </tbody>
      </table>
    </Content>
  );
}

export default Page;
