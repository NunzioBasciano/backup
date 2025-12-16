export interface NotionIcon {
  type: string;
  external?: {
    url: string;
  };
  custom_emoji: {
    id: string;
    name: string;
    url: string;
  };
}
