import { QuoteProps } from '@/types/logged/projects/projectProps';

export function reduceQuotes(array: QuoteProps[]) {
  const copyQuotes = array.map((item) => {
    return {
      municipality_id: item?.municipality?.id,
      amount: item.amount,
    };
  });
  return copyQuotes;
}
