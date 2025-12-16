import { QuoteProps } from '@/types/logged/projects/projectProps';

export const getQuotes = (quotes: QuoteProps[], id: number): number => {
  const quote = quotes.find((el) => el.municipality?.id === id)?.amount;
  return quote ?? 0;
};
