/*
  Warnings:

  - You are about to drop the `Tutor` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Tutor" DROP CONSTRAINT "Tutor_userId_fkey";

-- DropTable
DROP TABLE "Tutor";

-- CreateTable
CREATE TABLE "Categorys" (
    "id" TEXT NOT NULL,
    "title" VARCHAR(200) NOT NULL,
    "description" VARCHAR(350),
    "icon" TEXT,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Categorys_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Instructors" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "profilePhoto" TEXT,
    "phoneNumber" TEXT,
    "adress" TEXT,
    "regestationNumber" TEXT NOT NULL,
    "experience" INTEGER NOT NULL DEFAULT 0,
    "gender" "Gender" NOT NULL,
    "apointmentFee" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "qualification" TEXT,
    "currentWorkPlace" TEXT,
    "degnation" DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "Instructors_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Instructor_Categorys" (
    "id" TEXT NOT NULL,
    "instructorId" TEXT NOT NULL,
    "categoryId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Instructor_Categorys_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Student" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "email" TEXT NOT NULL,
    "profilePhoto" TEXT,
    "phoneNumber" TEXT,
    "adress" TEXT,
    "isdeleted" BOOLEAN NOT NULL DEFAULT false,
    "deletedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Student_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "isDeleted_index" ON "Categorys"("isDeleted");

-- CreateIndex
CREATE INDEX "title_index" ON "Categorys"("title");

-- CreateIndex
CREATE UNIQUE INDEX "Instructors_email_key" ON "Instructors"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Instructors_regestationNumber_key" ON "Instructors"("regestationNumber");

-- CreateIndex
CREATE UNIQUE INDEX "Instructors_userId_key" ON "Instructors"("userId");

-- CreateIndex
CREATE INDEX "email_index" ON "Instructors"("email");

-- CreateIndex
CREATE INDEX "tutor_isDeleted_index" ON "Instructors"("isDeleted");

-- CreateIndex
CREATE INDEX "InstructorId_index" ON "Instructor_Categorys"("instructorId");

-- CreateIndex
CREATE INDEX "categoryid_index" ON "Instructor_Categorys"("categoryId");

-- CreateIndex
CREATE UNIQUE INDEX "Instructor_Categorys_instructorId_categoryId_key" ON "Instructor_Categorys"("instructorId", "categoryId");

-- CreateIndex
CREATE UNIQUE INDEX "Student_userId_key" ON "Student"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Student_email_key" ON "Student"("email");

-- AddForeignKey
ALTER TABLE "Instructors" ADD CONSTRAINT "Instructors_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Instructor_Categorys" ADD CONSTRAINT "Instructor_Categorys_instructorId_fkey" FOREIGN KEY ("instructorId") REFERENCES "Instructors"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Instructor_Categorys" ADD CONSTRAINT "Instructor_Categorys_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Categorys"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Student" ADD CONSTRAINT "Student_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
