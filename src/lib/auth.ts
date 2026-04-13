import { betterAuth, string } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "./prisma";
import { Role, UserStatus } from "@generated/prisma";
// If your Prisma file is located elsewhere, you can change the path


export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql", // or "mysql", "postgresql", ...etc
    }),
    emailAndPassword: { 
    enabled: true, 
  }, 
  user :{
    additionalFields:{
      role:{
        type: "string",
        required: true,
        defaultValue: Role.STUDENT
      },
      status:{
        type: "string",
        required: true,
        defaultValue : UserStatus.ACTIVE
      },
      needPasswoardChange :{
        type: "boolean",
        required: true,
        defaultValue : false
      },
       isDeleted: {
            type: "boolean",
            required: true,
            defaultValue: false
        }
    }
  },
  trustedOrigins: [
    "http://localhost:5000", 
    "http://localhost:3000"  
]
});