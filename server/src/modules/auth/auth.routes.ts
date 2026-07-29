import { Router } from "express";
import { requireAuth } from "@clerk/express";

import { getCurrentUser } from "./auth.controller.js";

const router = Router();

router.get("/me", requireAuth(), getCurrentUser);

export default router;