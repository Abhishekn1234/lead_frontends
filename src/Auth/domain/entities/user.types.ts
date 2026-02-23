export interface IUser {
  _id: string;
  email: string;
  phone: string;
  password: string;
  username: string;
  accessToken?: string;
  refreshToken?: string;
  createdAt?: Date;
  updatedAt?: Date;
}