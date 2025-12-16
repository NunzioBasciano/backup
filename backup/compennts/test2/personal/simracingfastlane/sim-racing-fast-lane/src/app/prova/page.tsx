import { Metadata } from "next";
import { Article } from "../_types/article";
import { fetchArticles } from "../helpers/fetchArticles";

export const metadata: Metadata = {
  title: "Il primo sito di Sim Racing in Italia",
  description: "Benvenuti nel mondo del Sim Racing",
};

export default async function ProvaPage() {
  const data: Article[] = await fetchArticles();
  return (
    <>
      {/*       <h1>Pagina Prova</h1>
      <p>Questa è la pagina di prova del blog.</p>
      {data.map((item) => (
        <div key={item.id}>{item.title}</div>
      ))} */}
    </>
  );
}
