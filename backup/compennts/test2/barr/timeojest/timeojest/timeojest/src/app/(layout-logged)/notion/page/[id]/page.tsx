import { fetchChildren } from "@/action/notion/fetchChildren";
import { fetchPageDetail } from "@/action/notion/fetchPageDetail";
import NotionRenderer from "@/components/notion/NotionRender";
import { PageTitleUpdater } from "@/components/PageTitlteUpdater";

async function Childpage({ params }: { params: Promise<{ id: string }> }) {
  const paramsPage = await params;
  const child = await fetchChildren(String(paramsPage.id));
  const page = await fetchPageDetail(String(paramsPage.id));
  const title = page.properties.title.title[0].plain_text;
  return (
    <div className="px-[20px] pt-[20px] bg-white rounded-[4px] border-[1px] border-gray100 shadow-[0px_4px_12px_0px_var(--tw-shadow-color)] shadow-gray100">
      <PageTitleUpdater title={title} />
      {child && <NotionRenderer blocks={child} />}
    </div>
  );
}

export default Childpage;
