import { betterAuth } from "better-auth";
import { mongooseAdapter } from "better-auth-mongoose";
import mongoose from "mongoose";
import environment from "./enviroment";

export const auth = betterAuth({
  database: mongooseAdapter(mongoose.connection),
  trustedOrigins: [environment.frontend],
  emailAndPassword: { enabled: true },
});
