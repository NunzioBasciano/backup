export interface Operator {
  name: string;
  hourlyRate: string;
  hours: number;
  dayForTask: number;
  status?: number;
  notes?: string[];
}

export interface Department {
  departmentName: string | undefined;
  operators: Operator[];
}
