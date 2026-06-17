-- Seed data matching screenshot values:
-- Total 150: OnshoreTerminal=0, CRP=36, FPSO=114, Shorebase=0, ISBL=0

-- CRP personnel (36)
DECLARE @i INT = 1;
WHILE @i <= 36
BEGIN
    INSERT INTO PersonnelLog (Name, BadgeNumber, Area, IsOnboard)
    VALUES (
        CONCAT('CRP Personnel ', @i),
        CONCAT('KGD-CRP-', FORMAT(@i, '000')),
        'CRP',
        1
    );
    SET @i = @i + 1;
END;

-- FPSO personnel (114)
SET @i = 1;
WHILE @i <= 114
BEGIN
    INSERT INTO PersonnelLog (Name, BadgeNumber, Area, IsOnboard)
    VALUES (
        CONCAT('FPSO Personnel ', @i),
        CONCAT('KGD-FPSO-', FORMAT(@i, '000')),
        'FPSO',
        1
    );
    SET @i = @i + 1;
END;

-- Weather readings (matching screenshot: Onshore Terminal 32°C, 20 km, 3 km/h, 999 hPa)
INSERT INTO WeatherReadings (Location, Temperature, Visibility, WindSpeed, Pressure)
VALUES
    ('OnshoreTerminal', 32.0, 20.0,  3.0,  999.0),
    ('CRP',             29.5,  8.5, 18.3, 1010.8),
    ('FPSO',            28.8,  6.2, 22.4, 1009.3);
