
export interface ApiError {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
  violations: FieldViolation[];
}

export interface FieldViolation {
  field: string;
  message: string;
}