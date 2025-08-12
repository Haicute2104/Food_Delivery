import express, { Express, Request, Response } from "express";
import * as database from "./config/database";
import dotenv from "dotenv";
import cors from "cors";
import routesAdmin from "./routes/admin/index.route";
import routesClient from "./routes/client/index.route";
dotenv.config();
database.connect();

const app: Express = express();

const port: string | number = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({extended: true}))
app.use(cors());
//
routesClient(app);
routesAdmin(app);


app.listen(port, () => {
  console.log(`App listening pon port ${port}`)
})