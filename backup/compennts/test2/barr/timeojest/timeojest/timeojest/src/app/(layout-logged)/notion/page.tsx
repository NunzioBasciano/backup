import { fetchPage } from "@/action/notion/fetchData";
import { fetchBlocks } from "@/action/notion/fetchBlocks";
import { NotionPage } from "@/interfaces/notion/page/Page";
import NotionRenderer from "@/components/notion/NotionRender";
import { NotionBlockProps } from "@/interfaces/notion/blocks/NotionBlockProps";

export default async function NotionHome() {
  const notionPage: NotionPage = await fetchPage();
  const notionBlocks: NotionBlockProps[] = await fetchBlocks();

  return (
    <div className="px-[20px] pt-[20px] bg-white rounded-[4px] border-[1px] border-gray100 shadow-[0px_4px_12px_0px_var(--tw-shadow-color)] shadow-gray100">
      {notionPage.properties.title.title.map((item, index) => (
        <h2
          className="font-semibold text-[20px] leading-[12px] tracking-[-1px] text-gray500"
          key={index}
        >
          {item.text.content}
        </h2>
      ))}

      <div className="">
        {notionBlocks && <NotionRenderer blocks={notionBlocks} isHome={true} />}
      </div>
    </div>
  );
}
