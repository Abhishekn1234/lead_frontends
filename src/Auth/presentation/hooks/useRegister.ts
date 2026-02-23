import { useState } from "react";
import { RegisterUsecase } from "../../domain/usecase/RegisterUsecase";
import { AuthRepoImpl } from "../../data/repositories/AuthRepoImpl";
export const useRegister = () => {

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const repo = new AuthRepoImpl();
  const registerUsecase = new RegisterUsecase(repo);

  const register = async (
    email: string,
    phone: string,
    password: string,
    username: string
  ) => {
    try {
      setLoading(true);
      setError(null);

      const result = await registerUsecase.execute({
        email,
        phone,
        password,
        username
      });

      return result;
    } catch (err: any) {
      setError(err?.response?.data?.message || "Register failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { register, loading, error };
};