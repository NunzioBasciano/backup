export interface Article {
  id: number;
  title: string;
  metadesc: string;
  parag1: string;
  parag2: string;
  keywords: string[];
  date: string; // se vuoi maggiore precisione puoi usare Date
  url: string;
  socialImage: string;
  altText: string;
  publicId: string;
}
