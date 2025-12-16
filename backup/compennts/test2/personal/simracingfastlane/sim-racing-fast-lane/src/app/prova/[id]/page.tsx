import type { Metadata } from "next";
import { getCldOgImageUrl } from "next-cloudinary";
import CloudinaryImage from "@/components/Image";
import { Article } from "@/app/_types/article";
import { fetchArticles } from "@/app/helpers/fetchArticles";

export async function generateMetadata(context: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await context.params;
  const data: Article[] = await fetchArticles();
  const article = data.find((item) => String(item.id) === id);
  /*   const data = BlogData.find((item) => String(item.id) === id); */
  const publicId = article?.publicId;
  const headline = article?.title;
  const body = article?.altText;
  return {
    title: article?.title,
    description: article?.metadesc,
    openGraph: {
      images: [
        {
          // Prefer a different size? Be sure to update the width and height of the
          // metadata as well as the image configuration of getCldOgImageUrl
          width: 1200,
          height: 630,
          url: getCldOgImageUrl({
            src: publicId ?? "",
            effects: [{ colorize: "100,co_white" }],
            overlays: [
              {
                publicId,
                position: {
                  gravity: "north_east",
                },
                effects: [
                  {
                    crop: "fill",
                    gravity: "auto",
                    width: "0.5",
                    height: "1.0",
                  },
                ],
                flags: ["relative"],
              },
              {
                width: 600,
                crop: "fit",
                text: {
                  color: "black",
                  fontFamily: "Source Sans Pro",
                  fontSize: 40,
                  fontWeight: "bold",
                  text: headline ?? "",
                },
                position: {
                  x: 25,
                  y: -50,
                  gravity: "west",
                },
              },
              {
                width: 600,
                crop: "fit",
                text: {
                  color: "black",
                  fontFamily: "Source Sans Pro",
                  fontSize: 20,
                  text: body ?? "",
                },
                position: {
                  x: 25,
                  y: 50,
                  gravity: "west",
                },
              },
            ],
          }),
        },
      ],
    },
  };
}

export default async function Page(context: {
  params: Promise<{ id: string }>;
}) {
  const data: Article[] = await fetchArticles();
  const { id } = await context.params;

  const article = data.find((item) => String(item.id) === id);

  return (
    <div>
      {/*       {data ? (
        <>
          <h1 className="text-3xl font-bold">{data.title}</h1>
          <p>{data.parag1}</p>
          <CloudinaryImage
            publicId={data?.publicId || ""}
            alt={data?.altText || ""}
          />
        </>
      ) : (
        <p>Post non trovato</p>
      )} */}
    </div>
  );
}
