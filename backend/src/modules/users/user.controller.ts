import { Request, Response } from "express";
import { userService } from "./user.service";
import { createUserSchema } from "./user.validation";

class UserController {
  async create(req: Request, res: Response) {
    const body = createUserSchema.parse(req.body);

    const user = await userService.create(body);

    res.status(201).json(user);
  }

  async getAll(req: Request, res: Response) {
    const users = await userService.getAll();

    res.json(users);
  }

  async getById(req: Request, res: Response) {
    const id = Number(req.params.id);

    const user = await userService.getById(id);

    res.json(user);
  }

  async delete(req: Request, res: Response) {
    const id = Number(req.params.id);

    await userService.delete(id);

    res.json({
      success: true,
    });
  }
}

export const userController = new UserController();