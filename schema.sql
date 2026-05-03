CREATE DATABASE DawaakDB;
GO

USE DawaakDB;
GO

-- 2. جدول الصيدليات (تخزين بيانات الصيدلية)
CREATE TABLE Pharmacies (
    PharmacyID INT PRIMARY KEY IDENTITY(1,1), -- رقم تعريفي تلقائي
    Name NVARCHAR(150) NOT NULL,              -- اسم الصيدلية
    Address NVARCHAR(250),                    -- العنوان
    City NVARCHAR(50),                        -- المدينة
    PhoneNumber NVARCHAR(20)                  -- رقم الهاتف
);

-- 3. جدول الأدوية (تخزين بيانات الدواء)
CREATE TABLE Medicines (
    MedicineID INT PRIMARY KEY IDENTITY(1,1),
    TradeName NVARCHAR(100) NOT NULL,         -- الاسم التجاري (مثل Panadol)
    GenericName NVARCHAR(100),                -- المادة الفعالة (للبدائل)
    Category NVARCHAR(50)                     -- تصنيف (مسكن، مضاد حيوي، إلخ)
);

-- 4. جدول المخزون (الربط بين الصيدلية والدواء)
-- هذا الجدول هو الأهم لأنه يحدد أي صيدلية تملك أي دواء
CREATE TABLE Inventory (
    InventoryID INT PRIMARY KEY IDENTITY(1,1),
    PharmacyID INT FOREIGN KEY REFERENCES Pharmacies(PharmacyID),
    MedicineID INT FOREIGN KEY REFERENCES Medicines(MedicineID),
    Quantity INT DEFAULT 0,                   -- الكمية المتوفرة
    LastUpdate DATETIME DEFAULT GETDATE()     -- تاريخ آخر تحديث للكمية
);

-- 5. إضافة بيانات تجريبية (للتجربة فقط)
INSERT INTO Pharmacies (Name, Address, City, PhoneNumber) 
VALUES (N'صيدلية العزبي', N'مدينة نصر', N'القاهرة', '19xxx');

INSERT INTO Medicines (TradeName, GenericName, Category) 
VALUES (N'Panadol Extra', N'Paracetamol', N'Painkiller');

-- ربط الدواء بالصيدلية (نقول أن صيدلية 1 عندها 50 علبة من دواء 1)
INSERT INTO Inventory (PharmacyID, MedicineID, Quantity) 
VALUES (1, 1, 50);
CREATE TABLE Orders (
    OrderID INT PRIMARY KEY IDENTITY(1,1),
    PatientName NVARCHAR(100),
    PatientPhone NVARCHAR(20),
    MedicineName NVARCHAR(100),
    OrderDate DATETIME DEFAULT GETDATE(),
    Status NVARCHAR(20) DEFAULT N'قيد الانتظار'
);