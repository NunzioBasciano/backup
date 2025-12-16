import { PROJECT_QUOTES_RENDER } from '@/constants/projects/projectQuotesRender';
import { toEuroString } from '@/helpers';
import { PojectQuotesRenderProps } from '@/types/logged/projects/pojectQuotesRenderProps';
import React from 'react';

function ProjectQuotesRender(props: PojectQuotesRenderProps) {
  const { totalAmount, QuotesArray } = props;
  return (
    <div className="w-full bg-lavender_10 border-[1px] border-lavender_base flex mb-[10px]">
      <div className="w-1/4 p-[20px]">
        <div className="text-[12px] leading-[12px] text-indigo_40 font-inter font-normal tracking-[0px]">
          {PROJECT_QUOTES_RENDER.total_amount}
        </div>
        <div className="font-medium text-[28px] leading-[32px] text-gray_100">
          {totalAmount}
        </div>
      </div>
      <div className="flex w-3/4">
        {QuotesArray &&
          QuotesArray.map((quote, i) => (
            <div
              key={i}
              className="w-1/3 border-l-[1px] border-lavender_base p-[20px]"
            >
              <div className="text-[12px] leading-[12px] text-indigo_40 font-inter font-normal tracking-[0px]">
                {PROJECT_QUOTES_RENDER.municipality_quote}
                {quote?.municipality?.descr}
              </div>
              <div className="font-normal text-[20px] leading-[32px] text-gray_100">
                {toEuroString(quote.amount)}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default ProjectQuotesRender;
