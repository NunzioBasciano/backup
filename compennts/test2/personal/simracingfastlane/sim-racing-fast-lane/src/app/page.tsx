import Card from "@/components/ui/card/Card";
import { fetchArticles } from "./helpers/fetchArticles";
import { Article } from "./_types/article";
import Heading from "@/components/site/Heading";
import Paragraph from "@/components/site/Paragraph";
import Lable from "@/components/site/Lable";
import Button from "@/components/site/Button";
import Image from "next/image";
import { Loader2Icon } from "lucide-react";
import LinkGen from "@/components/site/Link";
import Tag from "@/components/site/Tag";

export default async function Home() {
  const data: Article[] = await fetchArticles();

  return (
    <main className="">
      <div className="m-9">
        <Heading
          type="h1"
          textContent="Titolo"
          textColor="white"
          isBig={true}
        />
        <Heading
          type="h1"
          textContent="Titolo"
          textColor="white"
          isHome={true}
        />
        <Heading
          type="h1"
          textContent="Titolo"
          textColor="white"
          isSmall={true}
        />
        <Heading
          type="h2"
          textContent="Titolo"
          textColor="white"
          isHome={true}
        />
        <Heading
          type="h3"
          textContent="Titolo"
          textColor="white"
          isHome={true}
        />

        <Heading
          type="h4"
          textContent="Titolo"
          textColor="white"
          isHome={true}
        />
      </div>
      <div className="m-8 font-normal">
        <Paragraph
          textColor="white"
          textContent="<p>paragrafo <strong>grassetto</strong> fine</p>"
          type="small"
        />
        <Paragraph
          textColor="white"
          textContent="<p>paragrafo <strong>grassetto</strong> fine</p>"
          type="normal"
        />
        <Paragraph
          textColor="white"
          textContent="<p>paragrafo <strong>grassetto</strong> fine</p>"
          type="big"
        />
      </div>
      <div className="m-8 flex flex-col">
        <Lable textContent="label" textColor="white" type="label" />
        <Lable textContent="note" textColor="white" type="note" />
      </div>
      <div className="m-8 flex gap-[8px]">
        <Button textContent="Bottone" type="primary" />
        <Button textContent="Bottone" type="secondary" />
        <Button textContent="Bottone" type="alert" />
        <Button textContent="Bottone" type="outline" />
        <Button textContent="Bottone" type="ghost" />
      </div>
      <div className="m-8 flex gap-[8px] items-center">
        <Button type="primary">
          <Image
            src="/favicon.svg"
            alt="icon"
            width={20}
            height={20}
            className="bg-white rounded-full z-10"
          />
        </Button>
        <Button type="primary" textContent="Bottone">
          <Image
            src="/favicon.svg"
            alt="icon"
            width={20}
            height={20}
            className="bg-white rounded-full z-10"
          />
        </Button>
        <Button type="primary" textContent="Bottone">
          <Loader2Icon className="animate-spin w-[20px] h-[20px]" />
        </Button>
      </div>
      <div className="m-8 flex gap-[8px]">
        <LinkGen
          href="/"
          textContent="Link"
          textColor="nunzio-orange"
          type="regular"
        />
        <LinkGen
          href="/"
          textContent="Link"
          textColor="nunzio-orange"
          type="underline"
        />
      </div>
      <div className="m-8">
        <Tag textContent="Tag" textColor="nunzio-blackasz" />
      </div>
    </main>
    /*     <main className="grid gap-[24px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {data.map((item, i) => (
        <Card
          key={i}
          tags={item.keywords}
          title={item.title}
          date={item.date}
          publicId={item.publicId}
          altText={item.altText}
          paragraph1={item.parag1}
          paragraph2={item.parag2}
        />
      ))}
    </main> */
  );
}
