import { RequestHandler } from "express";
import Chat from "../model/chat.js";
import mongoose from "mongoose";
import { asyncHandler } from "../utils/asynchandler.js";

export const accessChat: RequestHandler = asyncHandler(async (req, res) => {
  const { userId } = req.body;

  if (!userId) {
    res.status(401).json({
      message: "No userid was provided",
    });
    return;
  }
  const me = req.user.id;

  const existingChat = await Chat.findOne({
    isGroup: false,
    $and: [{ members: me }, { members: userId }],
  }).populate("members");

  if (existingChat) {
    console.log("Chat exists");
    res.status(200).json({
      message: "Chat found",
      success: true,
      data: existingChat,
    });
    return;
  }

  const newChat = new Chat({ isGroup: false, members: [userId, me] });
  await newChat.save();

  return res.status(201).json({
    message: "Chat created",
    success: true,
    data: newChat,
  });
});

export const getChat: RequestHandler = asyncHandler(async (req, res) => {
  const userId = new mongoose.Types.ObjectId(req.user.id);
  const chats = (await Chat.find({ members: userId })) || [];

  res.status(200).json(chats);
});
