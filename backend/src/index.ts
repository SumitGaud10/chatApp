import express from "express";
import dbConnect from "./dbConnect.js";
import { auth } from "./auth.js";
import { toNodeHandler } from "better-auth/node";
import cors from "cors";
import environment from "./enviroment.js";
import morgan from "morgan";
import { errorHandler } from "./middlware/errorMiddleware.js";
import chatRouter from "./router/chat.js";

const app = express();

dbConnect();

app.use(
  cors({
    origin: environment.frontend, // Replace with your frontend's origin
    methods: ["GET", "POST", "PUT", "DELETE"], // Specify allowed HTTP methods
    credentials: true, // Allow credentials (cookies, authorization headers, etc.)
  }),
);

app.use(
  morgan(
    "[:method] :url :status :response-time ms - :res[content-length] bytes",
  ),
);

app.use(express.json());

app.all("/api/auth/{*any}", toNodeHandler(auth));

app.use("/chat", chatRouter);

app.use(errorHandler);

app.listen(3000, () =>
  console.log(
    `[Start-Up] Server has been start successfully at port ${environment.port}`,
  ),
);
