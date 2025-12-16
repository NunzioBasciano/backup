import { fetchDatabase } from "@/action/notion/fetchDatabase";
import { fetchDatabaseItems } from "@/action/notion/fetchDatabaseItem";
import NotionRenderer from "@/components/notion/NotionRender";
import { PageTitleUpdater } from "@/components/PageTitlteUpdater";
import {
  NotionDatabaseProps,
  NotionDatabaseItem,
} from "@/interfaces/notion/database/database";

async function DatabasePage({ params }: { params: Promise<{ id: string }> }) {
  const paramsPage = await params;

  const database: NotionDatabaseProps = await fetchDatabase(
    String(paramsPage.id)
  );
  const databaseItems = await fetchDatabaseItems(String(paramsPage.id));
  const title = database.title[0].plain_text;
  return (
    <div className="px-[20px] pt-[20px]  bg-white rounded-[4px] border-[1px] border-gray100 shadow-[0px_4px_12px_0px_var(--tw-shadow-color)] shadow-gray100">
      <PageTitleUpdater title={title} />
      {database && (
        <div className="w-full">
          <h2 className="font-semibold text-[20px] leading-[12px] tracking-[-1px] text-gray500 mb-[20px]">
            {database.title.map((el) => el.plain_text)}
          </h2>

          {/* DESCRIPTION */}
          <h3 className="text-gray600 mb-[20px]">
            {database.description.map((el) => el.plain_text)}
          </h3>

          {/* TABLE HEAD */}
          <table className="w-full mb-[20px]">
            <thead className="w-full ">
              <tr className="w-full  font-ibm font-normal text-[12px] leading-[16px] tracking-[0] text-gray400 border-b-[20px] border-white">
                {Object.entries(database.properties).map(([key, prop]) => (
                  <td key={key} className="uppercase">
                    {prop.name}
                  </td>
                ))}
              </tr>
            </thead>

            <tbody>
              {/* TABLE BODY */}
              {databaseItems.results?.map(
                (item: NotionDatabaseItem, i: number) => (
                  <tr
                    key={i}
                    className="font-normal text-[14px] leading-[18px] tracking-[0] text-gray600 border-b-[10px] border-white"
                  >
                    {Object.entries(database.properties).map(([key]) => (
                      <td key={key} className="">
                        <NotionRenderer
                          properties={{ [key]: item.properties[key] }}
                        />
                      </td>
                    ))}
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default DatabasePage;
