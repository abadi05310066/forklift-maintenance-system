import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { ApiError } from "../../common/errors/ApiError";
import { authRepository } from "./auth.repository";

class AuthService {
  async login(username: string, password: string) {
    const user = await authRepository.findByUsername(username);

    if (!user) {
      throw new ApiError(401, "Invalid username or password");
    }

    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      throw new ApiError(401, "Invalid username or password");
    }

    await authRepository.updateLastLogin(user.id);

    const token = jwt.sign(
      {
        id: user.id,
        username: user.username,
        roleId: user.roleId,
      },
      process.env.JWT_SECRET || "oscar-secret",
      {
        expiresIn: "8h",
      }
    );

    return {
      accessToken: token,
      user: {
        id: user.id,
        fullName: user.fullName,
        username: user.username,
        email: user.email,
        role: user.role.name,
        isActive: user.isActive,
      },
    };
  }
}

export const authService = new AuthService();