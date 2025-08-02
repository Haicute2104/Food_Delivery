import { accountRoutes } from "./account.route";
import { authRoutes } from "./auth.route";
import { categoryRoutes } from "./category.route";
import { productRoutes } from "./product.route";
import { roleRoutes } from "./role.route";
import * as authMiddleware from "../../middleware/auth.middleware";


const routes = (app) =>{
  app.use(`/${process.env.PATH_ADMIN}/product`, productRoutes);
  app.use(`/${process.env.PATH_ADMIN}/category`, categoryRoutes);
  app.use(`/${process.env.PATH_ADMIN}/roles`,authMiddleware.requiredAdminAuth, roleRoutes);
  app.use(`/${process.env.PATH_ADMIN}/account`, authMiddleware.requiredAdminAuth, accountRoutes);
  app.use(`/${process.env.PATH_ADMIN}/auth`, authRoutes);
}

export default routes;