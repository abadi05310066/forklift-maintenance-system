import { Request, Response } from "express";
import { forkliftService } from "./forklift.service";

export class ForkliftController {
  async findAll(req: Request, res: Response) {
    const forklifts = await forkliftService.findAll();

    return res.status(200).json(forklifts);
  }

  async findById(req: Request, res: Response) {
    const id = Number(req.params.id);

    const forklift = await forkliftService.findById(id);

    if (!forklift) {
      return res.status(404).json({
        message: "Forklift not found",
      });
    }

    return res.status(200).json(forklift);
  }

  async create(req: Request, res: Response) {
    const forklift = await forkliftService.create(req.body);

    return res.status(201).json(forklift);
  }

  async update(req: Request, res: Response) {
    const id = Number(req.params.id);

    const forklift = await forkliftService.update(
      id,
      req.body
    );

    return res.status(200).json(forklift);
  }

  async delete(req: Request, res: Response) {
    const id = Number(req.params.id);

    await forkliftService.delete(id);

    return res.status(204).send();
  }
}

export const forkliftController = new ForkliftController();