-- Drop existing tables if they exist (in reverse order of dependencies)
DROP TABLE IF EXISTS "Session" CASCADE;
DROP TABLE IF EXISTS "Comment" CASCADE;
DROP TABLE IF EXISTS "DigitalResource" CASCADE;
DROP TABLE IF EXISTS "SafeZone" CASCADE;
DROP TABLE IF EXISTS "Initiative" CASCADE;
DROP TABLE IF EXISTS "Route" CASCADE;
DROP TABLE IF EXISTS "EmotionalLog" CASCADE;
DROP TABLE IF EXISTS "Report" CASCADE;
DROP TABLE IF EXISTS "User" CASCADE;

-- Drop existing enums if they exist
DROP TYPE IF EXISTS "UserRole" CASCADE;
DROP TYPE IF EXISTS "ReportType" CASCADE;
DROP TYPE IF EXISTS "ReportStatus" CASCADE;
DROP TYPE IF EXISTS "Emotion" CASCADE;
DROP TYPE IF EXISTS "InitiativeCategory" CASCADE;
DROP TYPE IF EXISTS "InitiativeStatus" CASCADE;
DROP TYPE IF EXISTS "ZoneType" CASCADE;
DROP TYPE IF EXISTS "ResourceCategory" CASCADE;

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

-- Create Session table
CREATE TABLE "Session" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Session_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX "Session_userId_idx" ON "Session"("userId");
CREATE INDEX "Session_expiresAt_idx" ON "Session"("expiresAt");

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
    CONSTRAINT "Report_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Report_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX "Report_userId_idx" ON "Report"("userId");
CREATE INDEX "Report_latitude_longitude_idx" ON "Report"("latitude", "longitude");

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
    CONSTRAINT "EmotionalLog_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "EmotionalLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX "EmotionalLog_userId_idx" ON "EmotionalLog"("userId");
CREATE INDEX "EmotionalLog_latitude_longitude_idx" ON "EmotionalLog"("latitude", "longitude");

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
    CONSTRAINT "Route_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Route_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX "Route_userId_idx" ON "Route"("userId");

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
    CONSTRAINT "Initiative_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Initiative_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX "Initiative_userId_idx" ON "Initiative"("userId");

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

CREATE INDEX "SafeZone_latitude_longitude_idx" ON "SafeZone"("latitude", "longitude");

-- Create Comment table
CREATE TABLE "Comment" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "reportId" TEXT,
    "initiativeId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Comment_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Comment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Comment_reportId_fkey" FOREIGN KEY ("reportId") REFERENCES "Report"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Comment_initiativeId_fkey" FOREIGN KEY ("initiativeId") REFERENCES "Initiative"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX "Comment_reportId_idx" ON "Comment"("reportId");
CREATE INDEX "Comment_initiativeId_idx" ON "Comment"("initiativeId");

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

-- Insert sample safe zones in Portoviejo
INSERT INTO "SafeZone" ("id", "name", "description", "latitude", "longitude", "radius", "type", "isVerified", "contact") VALUES
('sz1', 'Universidad Tecnica de Manabi', 'Campus principal UTM - Zona segura universitaria', -1.0546, -80.4528, 500, 'UNIVERSITY', true, '052-632-677'),
('sz2', 'Hospital Verdi Cevallos Balda', 'Hospital publico principal', -1.0571, -80.4545, 200, 'HOSPITAL', true, '052-632-100'),
('sz3', 'UPC Centro', 'Unidad de Policia Comunitaria', -1.0558, -80.4551, 150, 'POLICE_STATION', true, '911'),
('sz4', 'Parque Vicente Amador Flor', 'Parque central con vigilancia', -1.0553, -80.4534, 100, 'COMMUNITY_CENTER', true, NULL),
('sz5', 'Mall del Pacifico', 'Centro comercial con seguridad privada', -1.0489, -80.4612, 300, 'SAFE_BUSINESS', true, '052-633-000');

-- Insert sample digital resources
INSERT INTO "DigitalResource" ("id", "title", "description", "category", "content", "author") VALUES
('dr1', 'Guia de Seguridad Digital Basica', 'Aprende a proteger tus cuentas y datos personales en linea', 'DIGITAL_SECURITY', 'Consejos esenciales: 1) Usa contraseñas seguras, 2) Activa la verificacion en dos pasos, 3) No compartas informacion personal en redes sociales', 'Equipo UTM'),
('dr2', 'Manejo del Estres Universitario', 'Tecnicas para manejar la ansiedad y el estres academico', 'MENTAL_HEALTH', 'Tecnicas de respiracion, organizacion del tiempo, y cuando buscar ayuda profesional', 'Bienestar Estudiantil UTM'),
('dr3', 'Conoce tus Derechos Ciudadanos', 'Informacion sobre derechos constitucionales en Ecuador', 'CIVIC_RIGHTS', 'Derechos fundamentales, como denunciar, recursos legales gratuitos', 'Facultad de Derecho UTM'),
('dr4', 'Numeros de Emergencia Portoviejo', 'Lista completa de contactos de emergencia locales', 'EMERGENCY', '911 - Emergencias | 052-632-100 - Hospital | 052-632-677 - UTM | 1800-DELITO - Denuncias', 'Seguridad Ciudadana');
