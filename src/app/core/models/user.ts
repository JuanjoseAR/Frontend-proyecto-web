import { Role } from "./emuns";

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: Role;
  status: boolean;
  createdAt: string;
}
