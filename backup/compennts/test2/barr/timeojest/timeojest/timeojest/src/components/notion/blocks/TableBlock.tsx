"use client";

import { fetchChildren } from "@/action/notion/fetchChildren";
import { TableBlockProps } from "@/interfaces/notion/blocks/table";
import React, { useEffect, useState } from "react";

function TableBlock(props: TableBlockProps) {
  const { has_children, id } = props;
  const [rows, setRows] = useState<TableBlockProps[]>([]);
  useEffect(() => {
    const getData = async () => {
      if (has_children) {
        try {
          const response = await fetchChildren(id);

          setRows(response);
        } catch (error) {
          console.error("Errore nel fetch:", error);
        }
      }
    };

    getData();
  }, [id, has_children]);

  return (
    <>
      {rows.length > 0 ? (
        <table className="">
          <tbody>
            {Array.from({
              length: Math.max(
                ...rows.map((row) => row.table_row?.cells.length || 0)
              ),
            }).map((_, colIndex) => (
              <tr
                key={colIndex}
                className="font-normal text-[14px] leading-[18px] tracking-[0] text-gray600 border-b-[1px] border-dashed border-gray100   "
              >
                {rows.map((row, rowIndex) => (
                  <td key={rowIndex} className="px-4 py-4 ">
                    {row.table_row?.cells[colIndex]?.map((cell, i) => (
                      <span key={i}>{cell.plain_text}</span>
                    ))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>Caricamento...</p>
      )}
    </>
  );
}

export default TableBlock;
