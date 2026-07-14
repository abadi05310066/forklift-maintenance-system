import { Request, Response } from "express";
import { authService } from "./auth.service";

class AuthController {
  async login(req: Request, res: Response) {
    const { username, password } = req.body;

    const result = await authService.login(username, password);

    return res.json(result);
  }
}

export const authController = new AuthController();