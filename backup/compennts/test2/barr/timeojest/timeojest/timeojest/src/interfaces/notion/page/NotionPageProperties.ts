import { RichText } from "../RichText";

/* OGGETTO CHE CONTIENE IL TITOLO DELLA PAGINA */
export interface NotionPageProperties {
  title: {
    id: string;
    type: string;
    title: RichText[];
  };
}
