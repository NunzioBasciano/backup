export interface FormAddBeneficiaryProps {
  id_project: number;
  id_project_action: number;
  tutor: string;
  services: Services[];
}
interface Services {
  id_service: number;
  professional_id: number;
  hours: number;
  hour_cost: number;
}

export interface BeneficiaryProps {
  project_customer_id: number;
  name: string;
}
