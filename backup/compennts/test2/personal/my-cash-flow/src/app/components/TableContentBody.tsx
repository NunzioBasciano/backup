export interface TabContentBodyProps {
  data: string;
  description: string;
  amount: string;
  from: string;
}

function TabContentBody(props: TabContentBodyProps) {
  const { data, description, amount, from } = props;

  return (
    <tr className="w-full border-b border-[#E2E2E2] font-inter font-normal text-[14px] leading-[100%] tracking-[0px] text-gray_100 hover:bg-[#F0F0F0] hover:cursor-pointer">
      <td className="w-1/4 py-[12px] align-top">{data}</td>
      <td className="w-1/4 py-[12px] align-top">{description}</td>
      <td className="w-1/4 py-[12px] align-top">{from}</td>
      <td className="w-1/4 py-[12px] align-top text-right">{amount}</td>
    </tr>
  );
}

export default TabContentBody;
