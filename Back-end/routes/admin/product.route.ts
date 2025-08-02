import {  Router } from "express";
import * as controller from "../../controller/admin/product.controller";

const router: Router = Router();


router.get("/", controller.index);
router.get("/:id", controller.detail);

router.post("/create", controller.create);
router.patch("/edit/:id", controller.edit);
router.delete("/delete/:id", controller.deleteProduct);

router.patch("/change-status/:id/:status", controller.changeStatus);
router.patch("/change-multi", controller.changeMulti)


export const productRoutes: Router = router;