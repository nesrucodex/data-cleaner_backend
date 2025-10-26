import { Router } from "express";
import { router as fkreRouter } from "../FKRE/router";

const router = Router();

router.use("/", fkreRouter);

export default router;
