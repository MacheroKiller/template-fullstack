export interface CustomerDTO {
  id?: number;
  email: string;
  password: string;
  username: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}
