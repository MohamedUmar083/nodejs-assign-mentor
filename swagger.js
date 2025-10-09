import swaggerAutogen from "swagger-autogen";
import dotenv from "dotenv";
dotenv.config();
const doc = {
  info: {
    title: "My API",
    description: "Description",
  },
  host: `localhost:${process.env.PORT}`,
};

const outputFile = "./swagger-output.json";
const routes = ["./index.js"];

swaggerAutogen()(outputFile, routes, doc).then(async () => {
  await import("./index.js"); // Your project's root file
});
