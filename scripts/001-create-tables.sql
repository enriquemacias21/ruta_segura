-- Create enums
CREATE TYPE "UserRole" AS ENUM ('CITIZEN', 'AMBASSADOR', 'MODERATOR', 'ADMIN');
CREATE TYPE "ReportType" AS ENUM ('THEFT', 'ASSAULT', 'HARASSMENT', 'LIGHTING', 'INFRASTRUCTURE', 'SUSPICIOUS', 'ACCIDENT', 'OTHER');
CREATE TYPE "ReportStatus" AS ENUM ('PENDING', 'VERIFIED', 'RESOLVED', 'DISMISSED');
CREATE TYPE "Emotion" AS ENUM ('HAPPY', 'CALM', 'NEUTRAL', 'ANXIOUS', 'STRESSED', 'SCARED', 'SAD', 'ANGRY');
CREATE TYPE "InitiativeCategory" AS ENUM ('MENTAL_HEALTH', 'COMMUNITY_WATCH', 'DIGITAL_LITERACY', 'ENVIRONMENTAL', 'CULTURAL', 'SPORTS', 'EDUCATIONAL', 'OTHER');
CREATE TYPE "InitiativeStatus" AS ENUM ('PROPOSED', 'APPROVED', 'ACTIVE', 'COMPLETED', 'CANCELLED');
CREATE TYPE "ZoneType" AS ENUM ('POLICE_STATION', 'HOSPITAL', 'UNIVERSITY', 'SAFE_BUSINESS', 'COMMUNITY_CENTER', 'OTHER');
CREATE TYPE "ResourceCategory" AS ENUM ('DIGITAL_SECURITY', 'MENTAL_HEALTH', 'CIVIC_RIGHTS', 'EMERGENCY', 'EDUCATION');

-- Create User table
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT,
    "role" "UserRole" NOT NULL DEFAULT 'CITIZEN',
    "avatar" TEXT,
    "isAmbassador" BOOLEAN NOT NULL DEFAULT false,
    "neighborhood" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- Create Report table
CREATE TABLE "Report" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "address" TEXT,
    "type" "ReportType" NOT NULL,
    "severity" INTEGER NOT NULL DEFAULT 1,
    "description" TEXT NOT NULL,
    "isAnonymous" BOOLEAN NOT NULL DEFAULT false,
    "status" "ReportStatus" NOT NULL DEFAULT 'PENDING',
    "images" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Report_pkey" PRIMARY KEY ("id")
);

-- Create EmotionalLog table
CREATE TABLE "EmotionalLog" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "emotion" "Emotion" NOT NULL,
    "intensity" INTEGER NOT NULL DEFAULT 3,
    "note" TEXT,
    "triggers" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "EmotionalLog_pkey" PRIMARY KEY ("id")
);

-- Create Route table
CREATE TABLE "Route" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "startLat" DOUBLE PRECISION NOT NULL,
    "startLng" DOUBLE PRECISION NOT NULL,
    "endLat" DOUBLE PRECISION NOT NULL,
    "endLng" DOUBLE PRECISION NOT NULL,
    "waypoints" JSONB,
    "safetyScore" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "emotionalScore" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "distance" DOUBLE PRECISION,
    "duration" INTEGER,
    "isPublic" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Route_pkey" PRIMARY KEY ("id")
);

-- Create Initiative table
CREATE TABLE "Initiative" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "category" "InitiativeCategory" NOT NULL,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "address" TEXT,
    "startDate" TIMESTAMP(3),
    "endDate" TIMESTAMP(3),
    "status" "InitiativeStatus" NOT NULL DEFAULT 'PROPOSED',
    "participants" INTEGER NOT NULL DEFAULT 0,
    "maxParticipants" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Initiative_pkey" PRIMARY KEY ("id")
);

-- Create SafeZone table
CREATE TABLE "SafeZone" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "radius" DOUBLE PRECISION NOT NULL DEFAULT 100,
    "type" "ZoneType" NOT NULL,
    "schedule" JSONB,
    "contact" TEXT,
    "isVerified" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SafeZone_pkey" PRIMARY KEY ("id")
);

-- Create Comment table
CREATE TABLE "Comment" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "reportId" TEXT,
    "initiativeId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Comment_pkey" PRIMARY KEY ("id")
);

-- Create DigitalResource table
CREATE TABLE "DigitalResource" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "category" "ResourceCategory" NOT NULL,
    "url" TEXT,
    "content" TEXT,
    "author" TEXT,
    "views" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "DigitalResource_pkey" PRIMARY KEY ("id")
);

-- Add foreign keys
ALTER TABLE "Report" ADD CONSTRAINT "Report_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "EmotionalLog" ADD CONSTRAINT "EmotionalLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Route" ADD CONSTRAINT "Route_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Initiative" ADD CONSTRAINT "Initiative_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Comment" ADD CONSTRAINT "Comment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Comment" ADD CONSTRAINT "Comment_reportId_fkey" FOREIGN KEY ("reportId") REFERENCES "Report"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Comment" ADD CONSTRAINT "Comment_initiativeId_fkey" FOREIGN KEY ("initiativeId") REFERENCES "Initiative"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Create indexes for better performance
CREATE INDEX "Report_userId_idx" ON "Report"("userId");
CREATE INDEX "Report_latitude_longitude_idx" ON "Report"("latitude", "longitude");
CREATE INDEX "EmotionalLog_userId_idx" ON "EmotionalLog"("userId");
CREATE INDEX "EmotionalLog_latitude_longitude_idx" ON "EmotionalLog"("latitude", "longitude");
CREATE INDEX "Route_userId_idx" ON "Route"("userId");
CREATE INDEX "Initiative_userId_idx" ON "Initiative"("userId");
CREATE INDEX "SafeZone_latitude_longitude_idx" ON "SafeZone"("latitude", "longitude");
CREATE INDEX "Comment_reportId_idx" ON "Comment"("reportId");
CREATE INDEX "Comment_initiativeId_idx" ON "Comment"("initiativeId");
