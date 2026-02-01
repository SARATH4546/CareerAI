-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create Enums
DO $$ BEGIN
    CREATE TYPE "Role" AS ENUM ('STUDENT', 'ADMIN');
    CREATE TYPE "EducationStage" AS ENUM ('CLASS_10', 'CLASS_11', 'CLASS_12', 'UNDERGRADUATE', 'GRADUATE', 'WORKING_PROFESSIONAL');
    CREATE TYPE "FinancialBg" AS ENUM ('LOW', 'MEDIUM', 'HIGH');
    CREATE TYPE "CareerGoal" AS ENUM ('ENGINEERING', 'MEDICAL', 'CIVIL_SERVICES', 'DEFENCE', 'TEACHING', 'RESEARCH', 'ENTREPRENEURSHIP', 'CORPORATE_JOB', 'FREELANCING', 'OTHER');
    CREATE TYPE "AssessmentType" AS ENUM ('CAREER_INTEREST', 'PERSONALITY', 'APTITUDE', 'SUBJECT_STREAM');
    CREATE TYPE "CollegeType" AS ENUM ('GOVERNMENT', 'PRIVATE', 'DEEMED', 'AIDED');
    CREATE TYPE "ExamCategory" AS ENUM ('ENGINEERING', 'MEDICAL', 'CIVIL_SERVICES', 'DEFENCE', 'LAW', 'MANAGEMENT', 'BANKING', 'SSC', 'TEACHING', 'OTHER');
    CREATE TYPE "InternshipType" AS ENUM ('REMOTE', 'ON_SITE', 'HYBRID');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Create User Table
CREATE TABLE IF NOT EXISTS "User" (
    "id" TEXT NOT NULL DEFAULT uuid_generate_v4(),
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT,
    "role" "Role" NOT NULL DEFAULT 'STUDENT',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- Create Index for User
CREATE UNIQUE INDEX IF NOT EXISTS "User_email_key" ON "User"("email");

-- Create Profile Table
CREATE TABLE IF NOT EXISTS "Profile" (
    "id" TEXT NOT NULL DEFAULT uuid_generate_v4(),
    "userId" TEXT NOT NULL,
    "currentStage" "EducationStage" NOT NULL,
    "marks" JSONB,
    "rank" INTEGER,
    "interests" TEXT[],
    "financialBg" "FinancialBg",
    "locationPref" TEXT[],
    "careerGoal" "CareerGoal",
    "timeline" TEXT,

    CONSTRAINT "Profile_pkey" PRIMARY KEY ("id")
);

-- Create Index for Profile
CREATE UNIQUE INDEX IF NOT EXISTS "Profile_userId_key" ON "Profile"("userId");

-- Add ForeignKey
ALTER TABLE "Profile" DROP CONSTRAINT IF EXISTS "Profile_userId_fkey";
ALTER TABLE "Profile" ADD CONSTRAINT "Profile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Create Assessment Table
CREATE TABLE IF NOT EXISTS "Assessment" (
    "id" TEXT NOT NULL DEFAULT uuid_generate_v4(),
    "userId" TEXT NOT NULL,
    "type" "AssessmentType" NOT NULL,
    "responses" JSONB NOT NULL,
    "aiAnalysis" JSONB,
    "recommendations" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Assessment_pkey" PRIMARY KEY ("id")
);

-- Add ForeignKey
ALTER TABLE "Assessment" DROP CONSTRAINT IF EXISTS "Assessment_userId_fkey";
ALTER TABLE "Assessment" ADD CONSTRAINT "Assessment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Create GeneratedPDF Table
CREATE TABLE IF NOT EXISTS "GeneratedPDF" (
    "id" TEXT NOT NULL DEFAULT uuid_generate_v4(),
    "userId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GeneratedPDF_pkey" PRIMARY KEY ("id")
);

-- Add ForeignKey
ALTER TABLE "GeneratedPDF" DROP CONSTRAINT IF EXISTS "GeneratedPDF_userId_fkey";
ALTER TABLE "GeneratedPDF" ADD CONSTRAINT "GeneratedPDF_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Create Stream Table
CREATE TABLE IF NOT EXISTS "Stream" (
    "id" TEXT NOT NULL DEFAULT uuid_generate_v4(),
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "pros" TEXT[],
    "cons" TEXT[],
    "outcomes" TEXT[],
    "eligibility" TEXT,

    CONSTRAINT "Stream_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "Stream_name_key" ON "Stream"("name");

-- Create College Table
CREATE TABLE IF NOT EXISTS "College" (
    "id" TEXT NOT NULL DEFAULT uuid_generate_v4(),
    "name" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "type" "CollegeType" NOT NULL,
    "ranking" INTEGER,
    "streams" TEXT[],
    "fees" JSONB,
    "placements" JSONB,

    CONSTRAINT "College_pkey" PRIMARY KEY ("id")
);

-- Create Exam Table
CREATE TABLE IF NOT EXISTS "Exam" (
    "id" TEXT NOT NULL DEFAULT uuid_generate_v4(),
    "name" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "category" "ExamCategory" NOT NULL,
    "eligibility" TEXT NOT NULL,
    "dates" JSONB NOT NULL,
    "syllabus" JSONB,
    "resources" JSONB,

    CONSTRAINT "Exam_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "Exam_name_key" ON "Exam"("name");

-- Create GovernmentJob Table
CREATE TABLE IF NOT EXISTS "GovernmentJob" (
    "id" TEXT NOT NULL DEFAULT uuid_generate_v4(),
    "name" TEXT NOT NULL,
    "department" TEXT NOT NULL,
    "eligibility" JSONB NOT NULL,
    "ageLimit" JSONB NOT NULL,
    "exams" TEXT[],
    "salary" TEXT,

    CONSTRAINT "GovernmentJob_pkey" PRIMARY KEY ("id")
);

-- Create Internship Table
CREATE TABLE IF NOT EXISTS "Internship" (
    "id" TEXT NOT NULL DEFAULT uuid_generate_v4(),
    "title" TEXT NOT NULL,
    "company" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "type" "InternshipType" NOT NULL,
    "duration" TEXT NOT NULL,
    "stipend" TEXT,
    "skills" TEXT[],
    "applyUrl" TEXT,

    CONSTRAINT "Internship_pkey" PRIMARY KEY ("id")
);
