import React from "react";
import { componentBlocks } from "./componentsBlocks";
import { NotionBlockProps } from "@/interfaces/notion/blocks/NotionBlockProps";
import { NotionPropertyType } from "@/interfaces/notion/database/NotionPropertyType";
import { RichText } from "@/interfaces/notion/RichText";

interface NotionRendererProps {
  blocks?: NotionBlockProps[];
  properties?: Record<string, NotionPropertyType>;
  property?: RichText[];
  isHome?: boolean;
}

const NotionRenderer = (props: NotionRendererProps) => {
  const { blocks, properties, property, isHome } = props;

  return (
    <div className="">
      {property &&
        property.map((item, i) => {
          const PropertyComponent = componentBlocks[item.type as any];
          return (
            <div key={i}>
              <PropertyComponent {...item} />
            </div>
          );
        })}
      {properties &&
        Object.entries(properties).map(([key, property]) => {
          const PropertyComponent = componentBlocks[property.type as any];
          return PropertyComponent ? (
            <div key={key} className="property-block">
              <PropertyComponent {...property} />
            </div>
          ) : null;
        })}
      {blocks &&
        blocks.map((block) => {
          const Block = componentBlocks[block.type as any];
          return (
            <div key={block.id}>
              <Block {...block} isHome={isHome} />
            </div>
          );
        })}
    </div>
  );
};

export default NotionRenderer;
