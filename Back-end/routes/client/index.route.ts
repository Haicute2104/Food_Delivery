import { userRoutes } from "./user.route";

const routes = (app) =>{
  app.use("/user", userRoutes);
}

export default routes;