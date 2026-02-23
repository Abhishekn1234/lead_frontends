import { useState } from "react";
import { LoginUsecase } from "../../domain/usecase/LoginUsecase";
import { AuthRepoImpl } from "../../data/repositories/AuthRepoImpl";
import { useTogetherStore } from "../../../config/core/auth";
export const useLogin = () => {

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const repo = new AuthRepoImpl();
  const loginUsecase = new LoginUsecase(repo);

  const { setToken, setRefreshToken, setUser } =
    useTogetherStore.getState();

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);

      const result = await loginUsecase.execute({
        email,
        password
      });

      setToken(result.accessToken);
      setRefreshToken(result.refreshToken);
      setUser(result.user);

      return result;
    } catch (err: any) {
      setError(err?.response?.data?.message || "Login failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
};