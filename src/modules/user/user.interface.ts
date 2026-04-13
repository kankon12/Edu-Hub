import { Gender } from "@generated/prisma";


export interface IcreateInstructorPayload {
  password: string,
  Instructor: {
    name: string;
    email: string;
    profilePhoto?: string;
    phonetNumber?: string;
    adress?: string;
    regestationNumber: string;
    experience?: number;
    gender: Gender;
    apointmentFee?: number;
    qualification?: string;
    currentWorkPlace?: string;
    degnation?: number;
  },
  Category: string[]
}