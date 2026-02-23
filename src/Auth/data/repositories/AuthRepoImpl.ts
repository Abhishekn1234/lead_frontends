import type { AuthRepository } from "../../domain/repositories/AuthRepository";
import type { IUser } from "../../domain/entities/user.types";
import api from "../../../api/apiinterceptor";

export class AuthRepoImpl implements AuthRepository {

  async register(data: {
    email: string;
    phone: string;
    password: string;
    username: string;
  }): Promise<IUser> {

    const response = await api.post("/api/auth/register", data);
    return response.data;
  }

  async login(data: {
    email: string;
    password: string;
  }): Promise<{
    user: IUser;
    accessToken: string;
    refreshToken: string;
  }> {

    const response = await api.post("/api/auth/login", data);
    return response.data;
  }

  async getProfile(): Promise<IUser> {

    const response = await api.get("/api/auth/profile");
    return response.data;
  }

  async refreshToken(refreshToken: string): Promise<{ accessToken: string }> {

    const response = await api.post("/api/auth/refresh", {
      refreshToken
    });

    return response.data;
  }
}