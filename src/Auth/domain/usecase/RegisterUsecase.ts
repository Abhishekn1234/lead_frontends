import type { AuthRepository } from "../repositories/AuthRepository";
import type { IUser } from "../entities/user.types";

export class RegisterUsecase {

  private readonly authRepository: AuthRepository
   constructor(authrepo:AuthRepository){
    this.authRepository=authrepo
   }


  async execute(data: {
    email: string;
    phone: string;
    password: string;
    username: string;
  }): Promise<IUser> {

    return await this.authRepository.register(data);
  }
}