import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./Database/dbConfig.js";
import mentor from "./Routers/mentorRouter.js";
import student from "./Routers/studentRouter.js";
import swaggerUi from "swagger-ui-express";
import fs from "fs";
import path from "path";

const __dirname = path.resolve(); // for ES modules

const swaggerDocument = JSON.parse(
  fs.readFileSync(path.join(__dirname, "swagger-output.json"), "utf-8")
);

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api", mentor);
app.use("/api", student);

app.get("/", (req, res) => {
  res.status(200).send("Welcome to Home-Page");
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.listen(process.env.PORT, () => {
  console.log("App is running successfully");
});
