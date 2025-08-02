import {  Router } from "express";
import * as controller from "../../controller/admin/account.controller";
import * as requiredAuth from "../../middleware/auth.middleware";

const router: Router = Router();


router.post("/create", controller.create);
router.patch("/edit/:id", controller.edit);
router.delete("/delete/:id", controller.remove);
router.get("/detail", controller.detail);
router.get("/", controller.index);


export const accountRoutes: Router = router;