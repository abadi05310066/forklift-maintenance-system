import bcrypt from "bcrypt";
import { userRepository } from "./user.repository";
import type { CreateUserDto } from "./user.validation";
import { ApiError } from "../../common/errors/ApiError";

class UserService {
  async create(data: CreateUserDto) {
    const usernameExists =
      await userRepository.findByUsername(data.username);

    if (usernameExists) {
      throw new ApiError(400, "Username already exists");
    }

    const emailExists =
      await userRepository.findByEmail(data.email);

    if (emailExists) {
      throw new ApiError(400, "Email already exists");
    }

    const password = await bcrypt.hash(data.password, 10);

    return userRepository.create({
      ...data,
      password,
    });
  }

  async getAll() {
    return userRepository.findAll();
  }

  async getById(id: number) {
    return userRepository.findById(id);
  }

  async delete(id: number) {
    return userRepository.delete(id);
  }
}

export const userService = new UserService();