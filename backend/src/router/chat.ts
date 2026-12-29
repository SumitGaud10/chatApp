import { Router } from "express";
import { accessChat, getChat } from "../controller/chat.js";
import authmiddleware from "../middlware/authMiddleware.js";

const chatRouter = Router();

chatRouter.route("/").post(authmiddleware, accessChat);
chatRouter.route("/").get(authmiddleware, getChat);

export default chatRouter;
