import {  Router } from "express";
import * as controller from "../../controller/admin/category.controller";

const router: Router = Router();


router.get("/", controller.index);
router.get("/detail/:id", controller.detail);
router.post("/create", controller.create);
router.patch("/edit/:id", controller.edit);
router.delete("/delete/:id", controller.remove);


export const categoryRoutes: Router = router;