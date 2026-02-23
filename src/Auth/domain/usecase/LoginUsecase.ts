import type { AuthRepository } from "../repositories/AuthRepository";
import type { IUser } from "../entities/user.types";

export class LoginUsecase {

 
    private readonly authRepository: AuthRepository
   constructor(authrepo:AuthRepository){
    this.authRepository=authrepo
   }

  async execute(data: {
    email: string;
    password: string;
  }): Promise<{
    user: IUser;
    accessToken: string;
    refreshToken: string;
  }> {

    return await this.authRepository.login(data);
  }
}