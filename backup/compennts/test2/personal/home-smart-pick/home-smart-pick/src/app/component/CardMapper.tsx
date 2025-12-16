import React from "react";
import CategorieCard, { Categoryprops } from "./CategorieCard";
import Heading from "./Heading";
import { Carousel } from "antd";

interface CardMapperProps {
  arrayOfCards: Categoryprops[];
  title: string;
  id?: string;
}
function CardMapper(props: CardMapperProps) {
  const { arrayOfCards, title, id } = props;
  const responsiveSettings = [
    {
      breakpoint: 1024, // max-width 1024px → tablet / mobile
      settings: {
        slidesToShow: 1, // 1 slide per volta
        dots: true,
      },
    },
    {
      breakpoint: 9999, // qualsiasi larghezza maggiore di 1024px → desktop
      settings: {
        slidesToShow: 3, // 4 slide per volta
        dots: false,
      },
    },
  ];

  return (
    <section
      id={id}
      className="mt-12 bg-white p-[16px] pb-[40px] lg:p-[40px] rounded-2xl"
    >
      <Heading type="h3" text={title} />
      <Carousel
        arrows
        infinite={true}
        autoplay={true}
        slidesToShow={1} // default
        responsive={responsiveSettings}
      >
        {arrayOfCards.map((card, i) => (
          <CategorieCard
            key={i}
            icon={card.icon}
            label={card.label}
            description={card.description}
          />
        ))}
      </Carousel>
    </section>
  );
}

export default CardMapper;
