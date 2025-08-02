import {  Router } from "express";
import * as controller from "../../controller/admin/role.controller";

const router: Router = Router();


router.get("/", controller.index);
router.post("/create", controller.create);
router.patch("/edit/:id", controller.edit);
router.delete("/delete/:id", controller.remove);
router.patch("/permission", controller.permissions);

export const roleRoutes: Router = router;