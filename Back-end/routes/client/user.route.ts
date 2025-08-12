import {  Router } from "express";
import * as controller from "../../controller/client/user.controller";
import * as middleware from "../../middleware/auth.middleware";

const router: Router = Router();


router.get("/detail", middleware.requiredAuth, controller.detail);
router.post("/register", controller.register);
router.post("/login", controller.login);
router.get("/logout",middleware.requiredAuth, controller.logout)

router.post("/password/forgot", controller.forgotPassword);
router.post("/password/otp", controller.otpPassword);
router.post("/password/reset", middleware.requiredAuth, controller.resetPassword);

export const userRoutes: Router = router;