-- Run this script once to create the KGD6_DB schema
-- Prerequisites: CREATE DATABASE KGD6_DB; USE KGD6_DB;

CREATE TABLE PersonnelLog (
    PersonnelID  INT           IDENTITY(1,1) PRIMARY KEY,
    Name         NVARCHAR(100) NOT NULL,
    BadgeNumber  NVARCHAR(50)  NULL,
    Area         NVARCHAR(30)  NOT NULL
        CONSTRAINT CK_PersonnelLog_Area CHECK (
            Area IN ('OnshoreTerminal', 'CRP', 'FPSO', 'Shorebase', 'ISBL')
        ),
    CheckInTime  DATETIME2     NOT NULL DEFAULT GETDATE(),
    CheckOutTime DATETIME2     NULL,
    IsOnboard    BIT           NOT NULL DEFAULT 1
);

CREATE INDEX IX_PersonnelLog_Area_IsOnboard
    ON PersonnelLog (Area, IsOnboard);

CREATE TABLE WeatherReadings (
    ReadingID   INT           IDENTITY(1,1) PRIMARY KEY,
    Location    NVARCHAR(30)  NOT NULL
        CONSTRAINT CK_WeatherReadings_Location CHECK (
            Location IN ('OnshoreTerminal', 'CRP', 'FPSO')
        ),
    Temperature DECIMAL(5,2)  NOT NULL,
    Visibility  DECIMAL(6,2)  NOT NULL,
    WindSpeed   DECIMAL(6,2)  NOT NULL,
    Pressure    DECIMAL(7,2)  NOT NULL,
    RecordedAt  DATETIME2     NOT NULL DEFAULT GETDATE()
);

CREATE INDEX IX_WeatherReadings_Location_RecordedAt
    ON WeatherReadings (Location, RecordedAt DESC);
