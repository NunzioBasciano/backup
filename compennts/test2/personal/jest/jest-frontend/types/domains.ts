export interface DomainsFetchProps {
  success: boolean;
  response: DomainsProps[];
}

export interface DomainsProps {
  id: number;
  description: string;
  code: string;
  is_active: number;
}
