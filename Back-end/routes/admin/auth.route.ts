import {  Router } from "express";
import * as controller from "../../controller/admin/auth.controller";
import * as requiredAuth from "../../middleware/auth.middleware";

const router: Router = Router();


router.post("/login", controller.login);
router.get("/logout", requiredAuth.requiredAdminAuth, controller.logout);

export const authRoutes: Router = router;