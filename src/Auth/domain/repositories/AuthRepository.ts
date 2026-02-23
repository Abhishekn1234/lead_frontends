import type { IUser } from "../entities/user.types";

export interface AuthRepository {

  register(data: {
    email: string;
    phone: string;
    password: string;
    username: string;
  }): Promise<IUser>;

  login(data: {
    email: string;
    password: string;
  }): Promise<{
    user: IUser;
    accessToken: string;
    refreshToken: string;
  }>;

  getProfile(): Promise<IUser>;

  refreshToken(refreshToken: string): Promise<{
    accessToken: string;
  }>;
}