export interface CustomButtonProps {
  background: string;
  textColor: string;
  border?: string;
  onCLick?: () => void;
  textButton: string;
  htmlType?: 'button' | 'submit' | 'reset' | undefined;
  loading?: boolean;
  isBlock?: boolean;
  disabled?: string | boolean;
  link?: string;
}
