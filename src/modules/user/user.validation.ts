import { z } from "zod";

export const createInstructorValidationSchema = z.object({
  body: z.object({
    password: z.string().min(6, "Password কমপক্ষে ৬ অক্ষর হতে হবে"),
    
    Category: z.array(z.string()).min(1, "কমপক্ষে একটি Category দিতে হবে"),

    Instructor: z.object({
      name: z.string().min(1, "নাম দিতে হবে"),
      email: z.string().email("সঠিক Email format দিতে হবে"),
      profilePhoto: z.string().url("সঠিক URL দিতে হবে").optional(),
      phoneNumber: z.string().min(1, "Phone number দিতে হবে"),
      adress: z.string().min(1, "ঠিকানা দিতে হবে").optional(),
      regestationNumber: z.string().min(1, "Registration Number দিতে হবে"),
      experience: z.number().int().min(0, "Experience ০ এর নিচে হতে পারবে না").default(0),
      gender: z.enum(["MALE", "FEMALE"]),
      apointmentFee: z.number().min(0).default(0),
      qualification: z.string().optional(),
      currentWorkPlace: z.string().optional(),
      degnation: z.number().min(0).default(0.0),
    }),
  }),
});

export const InstructorValidations = {
    createInstructorValidationSchema,
};