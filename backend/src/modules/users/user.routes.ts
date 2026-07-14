import { Router } from "express";
import { userController } from "./user.controller";
import { authenticate } from "../../middleware/auth.middleware";
const router = Router();

router.get("/", authenticate, userController.getAll);

router.get("/:id", authenticate, userController.getById);

router.post("/", authenticate, userController.create);

router.delete("/:id", authenticate, userController.delete);

export default router;