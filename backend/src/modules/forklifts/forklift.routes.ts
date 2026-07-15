import { Router } from "express";
import { forkliftController } from "./forklift.controller";
import { authenticate } from "../../middleware/auth.middleware";

const router = Router();

router.use(authenticate);

router.get("/", (req, res) =>
  forkliftController.findAll(req, res)
);

router.get("/:id", (req, res) =>
  forkliftController.findById(req, res)
);

router.post("/", (req, res) =>
  forkliftController.create(req, res)
);

router.put("/:id", (req, res) =>
  forkliftController.update(req, res)
);

router.delete("/:id", (req, res) =>
  forkliftController.delete(req, res)
);

export default router;