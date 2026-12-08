/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Interface definitions for the database structure
export interface User {
  UserID: number;
  Name: string;
  Email: string;
  Phone: string;
  DateOfBirth: string;
  RiskAppetite: string;
  MonthlyIncome: number;
  State: string;
}

export interface Account {
  AccountID: number;
  UserID: number;
  AccountType: string;
  BankName: string;
  Balance: number;
  Currency: string;
  Status: string;
  CreatedAt: string;
}

export interface Transaction {
  TransactionID: number;
  AccountID: number;
  Category: string;
  Amount: number;
  Type: 'INFLOW' | 'OUTFLOW';
  TransactionDate: string;
  Merchant: string;
  Description: string;
}

export interface Budget {
  BudgetID: number;
  UserID: number;
  Category: string;
  LimitAmount: number;
  SpentAmount: number;
  Month: string;
  Year: number;
  Status: string;
}

export interface Investment {
  InvestmentID: number;
  UserID: number;
  AssetType: string;
  AssetName: string;
  PrincipalAmount: number;
  CurrentValue: number;
  PurchaseDate: string;
  AnnualYield: number;
}

export interface Loan {
  LoanID: number;
  UserID: number;
  LoanType: string;
  PrincipalAmount: number;
  OutstandingAmount: number;
  InterestRate: number;
  EmiAmount: number;
  DueDate: string;
}

export interface SavingsGoal {
  GoalID: number;
  UserID: number;
  GoalName: string;
  TargetAmount: number;
  CurrentAmount: number;
  TargetDate: string;
  Status: string;
}

export interface RiskScore {
  RiskID: number;
  UserID: number;
  FinancialHealthScore: number;
  DebtToIncomeRatio: number;
  VolatilityIndex: number;
  LastUpdated: string;
}

export interface FinancialTwin {
  TwinID: number;
  UserID: number;
  SimCategory: string;
  TwinBalance: number;
  ForecastedGrowth: number;
  Recommendations: string;
  ConfidenceScore: number;
}

export interface Report {
  ReportID: number;
  UserID: number;
  ReportType: string;
  GenerationDate: string;
  SummaryNotes: string;
  IsApproved: boolean;
}

// 1. Raw SQL DDL (MySQL Compatible)
export const RAW_SQL_DDL = `
-- ==========================================
-- CREATE DATABASE AND SCHEMAS (MySQL Compatible)
-- Project: Digital Twin Financial Shadow System
-- Student: Tanguturu Someswari (Roll No: 23711A0560)
-- ==========================================

CREATE DATABASE IF NOT EXISTS financial_twin_db;
USE financial_twin_db;

-- Table 1: Users
CREATE TABLE Users (
    UserID INT NOT NULL AUTO_INCREMENT,
    Name VARCHAR(100) NOT NULL,
    Email VARCHAR(100) UNIQUE NOT NULL,
    Phone VARCHAR(15) NOT NULL,
    DateOfBirth DATE NOT NULL,
    RiskAppetite ENUM('CONSERVATIVE', 'MODERATE', 'AGGRESSIVE') NOT NULL,
    MonthlyIncome DECIMAL(15, 2) NOT NULL CHECK (MonthlyIncome >= 0),
    State VARCHAR(50) NOT NULL,
    CONSTRAINT PK_Users PRIMARY KEY (UserID)
);

-- Table 2: Accounts
CREATE TABLE Accounts (
    AccountID INT NOT NULL AUTO_INCREMENT,
    UserID INT NOT NULL,
    AccountType ENUM('SAVINGS', 'CURRENT', 'INVESTMENT', 'LOAN') NOT NULL,
    BankName VARCHAR(100) NOT NULL,
    Balance DECIMAL(15, 2) NOT NULL DEFAULT 0.00,
    Currency VARCHAR(3) DEFAULT 'INR',
    Status ENUM('ACTIVE', 'SUSPENDED', 'CLOSED') NOT NULL DEFAULT 'ACTIVE',
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT PK_Accounts PRIMARY KEY (AccountID),
    CONSTRAINT FK_Accounts_Users FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE
);

-- Table 3: Transactions
CREATE TABLE Transactions (
    TransactionID INT NOT NULL AUTO_INCREMENT,
    AccountID INT NOT NULL,
    Category VARCHAR(50) NOT NULL,
    Amount DECIMAL(15, 2) NOT NULL CHECK (Amount > 0),
    Type ENUM('INFLOW', 'OUTFLOW') NOT NULL,
    TransactionDate DATETIME NOT NULL,
    Merchant VARCHAR(100) NOT NULL,
    Description TEXT,
    CONSTRAINT PK_Transactions PRIMARY KEY (TransactionID),
    CONSTRAINT FK_Transactions_Accounts FOREIGN KEY (AccountID) REFERENCES Accounts(AccountID) ON DELETE CASCADE
);

-- Table 4: Budgets
CREATE TABLE Budgets (
    BudgetID INT NOT NULL AUTO_INCREMENT,
    UserID INT NOT NULL,
    Category VARCHAR(50) NOT NULL,
    LimitAmount DECIMAL(15, 2) NOT NULL CHECK (LimitAmount > 0),
    SpentAmount DECIMAL(15, 2) NOT NULL DEFAULT 0.00,
    Month VARCHAR(15) NOT NULL,
    Year INT NOT NULL,
    Status ENUM('UNDER_LIMIT', 'WARNING', 'EXCEEDED') NOT NULL DEFAULT 'UNDER_LIMIT',
    CONSTRAINT PK_Budgets PRIMARY KEY (BudgetID),
    CONSTRAINT FK_Budgets_Users FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE,
    CONSTRAINT UQ_User_Category_Period UNIQUE (UserID, Category, Month, Year)
);

-- Table 5: Investments
CREATE TABLE Investments (
    InvestmentID INT NOT NULL AUTO_INCREMENT,
    UserID INT NOT NULL,
    AssetType ENUM('MUTUAL_FUND', 'EQUITY', 'GOLD', 'FIXED_DEPOSIT', 'CRYPTO') NOT NULL,
    AssetName VARCHAR(100) NOT NULL,
    PrincipalAmount DECIMAL(15, 2) NOT NULL CHECK (PrincipalAmount > 0),
    CurrentValue DECIMAL(15, 2) NOT NULL CHECK (CurrentValue >= 0),
    PurchaseDate DATE NOT NULL,
    AnnualYield DECIMAL(5, 2) NOT NULL,
    CONSTRAINT PK_Investments PRIMARY KEY (InvestmentID),
    CONSTRAINT FK_Investments_Users FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE
);

-- Table 6: Loans
CREATE TABLE Loans (
    LoanID INT NOT NULL AUTO_INCREMENT,
    UserID INT NOT NULL,
    LoanType ENUM('HOME', 'CAR', 'EDUCATION', 'PERSONAL') NOT NULL,
    PrincipalAmount DECIMAL(15, 2) NOT NULL CHECK (PrincipalAmount > 0),
    OutstandingAmount DECIMAL(15, 2) NOT NULL CHECK (OutstandingAmount >= 0),
    InterestRate DECIMAL(5, 2) NOT NULL,
    EmiAmount DECIMAL(12, 2) NOT NULL CHECK (EmiAmount > 0),
    DueDate DATE NOT NULL,
    CONSTRAINT PK_Loans PRIMARY KEY (LoanID),
    CONSTRAINT FK_Loans_Users FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE
);

-- Table 7: SavingsGoals
CREATE TABLE SavingsGoals (
    GoalID INT NOT NULL AUTO_INCREMENT,
    UserID INT NOT NULL,
    GoalName VARCHAR(100) NOT NULL,
    TargetAmount DECIMAL(15, 2) NOT NULL CHECK (TargetAmount > 0),
    CurrentAmount DECIMAL(15, 2) NOT NULL DEFAULT 0.00 CHECK (CurrentAmount >= 0),
    TargetDate DATE NOT NULL,
    Status ENUM('IN_PROGRESS', 'ACHIEVED', 'FAILED') DEFAULT 'IN_PROGRESS',
    CONSTRAINT PK_SavingsGoals PRIMARY KEY (GoalID),
    CONSTRAINT FK_SavingsGoals_Users FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE
);

-- Table 8: RiskScores
CREATE TABLE RiskScores (
    RiskID INT NOT NULL AUTO_INCREMENT,
    UserID INT NOT NULL,
    FinancialHealthScore INT NOT NULL CHECK (FinancialHealthScore BETWEEN 300 AND 850),
    DebtToIncomeRatio DECIMAL(5, 2) NOT NULL CHECK (DebtToIncomeRatio >= 0),
    VolatilityIndex DECIMAL(5, 2) NOT NULL,
    LastUpdated DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT PK_RiskScores PRIMARY KEY (RiskID),
    CONSTRAINT FK_RiskScores_Users FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE
);

-- Table 9: FinancialTwin
CREATE TABLE FinancialTwin (
    TwinID INT NOT NULL AUTO_INCREMENT,
    UserID INT NOT NULL,
    SimCategory VARCHAR(50) NOT NULL,
    TwinBalance DECIMAL(15, 2) NOT NULL,
    ForecastedGrowth DECIMAL(15, 2) NOT NULL,
    Recommendations TEXT NOT NULL,
    ConfidenceScore DECIMAL(5, 2) NOT NULL CHECK (ConfidenceScore BETWEEN 0 AND 100),
    CONSTRAINT PK_FinancialTwin PRIMARY KEY (TwinID),
    CONSTRAINT FK_FinancialTwin_Users FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE
);

-- Table 10: Reports
CREATE TABLE Reports (
    ReportID INT NOT NULL AUTO_INCREMENT,
    UserID INT NOT NULL,
    ReportType VARCHAR(50) NOT NULL,
    GenerationDate DATE NOT NULL,
    SummaryNotes TEXT,
    IsApproved BOOLEAN DEFAULT TRUE,
    CONSTRAINT PK_Reports PRIMARY KEY (ReportID),
    CONSTRAINT FK_Reports_Users FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE
);
`;

// 2. Raw SQL DML (MySQL Compatible)
export const RAW_SQL_DML = `
-- ==========================================
-- POPULATE SAMPLE DATA (MySQL Compatible)
-- Project: Digital Twin Financial Shadow System
-- Student: Tanguturu Someswari (Roll No: 23711A0560)
-- Currency: Indian Rupee (INR)
-- ==========================================

-- Populate Table 1: Users (10 Records)
INSERT INTO Users (UserID, Name, Email, Phone, DateOfBirth, RiskAppetite, MonthlyIncome, State) VALUES
(1, 'Tanguturu Someswari', 'someswaritanguturu@gmail.com', '9848022338', '2004-05-15', 'MODERATE', 120000.00, 'Andhra Pradesh'),
(2, 'Rama Krishna', 'ramakrishna.v@gmail.com', '9123456780', '1995-08-22', 'AGGRESSIVE', 150000.00, 'Telangana'),
(3, 'Aarav Sharma', 'aarav.sharma@yahoo.com', '9876543210', '1990-12-05', 'CONSERVATIVE', 85000.00, 'Delhi'),
(4, 'Ananya Patel', 'ananya.p@outlook.com', '8123456789', '1998-04-12', 'MODERATE', 95000.00, 'Gujarat'),
(5, 'Aditya Verma', 'aditya.v@gmail.com', '7123456789', '1992-07-30', 'AGGRESSIVE', 210000.00, 'Maharashtra'),
(6, 'Meera Nair', 'meera.nair@icloud.com', '9012345678', '1996-02-18', 'CONSERVATIVE', 70000.00, 'Kerala'),
(7, 'Rohan Das', 'rohan.das@rediff.com', '8012345678', '1994-11-25', 'MODERATE', 110000.00, 'West Bengal'),
(8, 'Sai Srinivas', 'saisrinivas.k@gmail.com', '7012345678', '1988-09-09', 'CONSERVATIVE', 180000.00, 'Karnataka'),
(9, 'Priya Sen', 'priya.sen@gmail.com', '9988776655', '1997-01-31', 'AGGRESSIVE', 130000.00, 'Tamil Nadu'),
(10, 'Vikram Singh', 'vikram.s@yahoo.com', '8877665544', '1991-06-14', 'MODERATE', 125000.00, 'Rajasthan');

-- Populate Table 2: Accounts (10 Records)
INSERT INTO Accounts (AccountID, UserID, AccountType, BankName, Balance, Currency, Status, CreatedAt) VALUES
(1, 1, 'SAVINGS', 'State Bank of India', 250000.00, 'INR', 'ACTIVE', '2022-01-10 10:30:00'),
(2, 2, 'INVESTMENT', 'HDFC Bank', 450000.00, 'INR', 'ACTIVE', '2021-06-15 09:15:00'),
(3, 3, 'SAVINGS', 'ICICI Bank', 120000.00, 'INR', 'ACTIVE', '2023-03-20 14:00:00'),
(4, 4, 'CURRENT', 'Axis Bank', 75000.00, 'INR', 'ACTIVE', '2020-11-05 11:45:00'),
(5, 5, 'INVESTMENT', 'Zerodha IDFC', 980000.00, 'INR', 'ACTIVE', '2019-08-12 16:20:00'),
(6, 6, 'SAVINGS', 'Federal Bank', 185000.00, 'INR', 'ACTIVE', '2022-05-24 10:00:00'),
(7, 7, 'LOAN', 'HDFC Bank', -450000.00, 'INR', 'ACTIVE', '2021-10-01 12:00:00'),
(8, 8, 'SAVINGS', 'Canara Bank', 310000.00, 'INR', 'ACTIVE', '2020-04-18 15:30:00'),
(9, 9, 'INVESTMENT', 'Groww SBI', 350000.00, 'INR', 'ACTIVE', '2022-02-14 09:00:00'),
(10, 10, 'SAVINGS', 'Bank of Baroda', 95000.00, 'INR', 'ACTIVE', '2023-07-22 13:10:00');

-- Populate Table 3: Transactions (50 Records)
INSERT INTO Transactions (TransactionID, AccountID, Category, Amount, Type, TransactionDate, Merchant, Description) VALUES
(1, 1, 'Salary', 120000.00, 'INFLOW', '2026-06-01 09:00:00', 'TCS Ltd', 'Monthly salary credit'),
(2, 1, 'Groceries', 4500.00, 'OUTFLOW', '2026-06-02 18:30:00', 'Reliance Smart', 'Weekly household groceries'),
(3, 1, 'Electricity', 3200.00, 'OUTFLOW', '2026-06-03 10:15:00', 'APEPDCL', 'Power bill payment'),
(4, 1, 'Rent', 25000.00, 'OUTFLOW', '2026-06-05 12:00:00', 'House Owner', 'Monthly house rent'),
(5, 1, 'Dining', 2200.00, 'OUTFLOW', '2026-06-06 21:00:00', 'Barbeque Nation', 'Family dinner'),
(6, 2, 'Salary', 150000.00, 'INFLOW', '2026-06-01 09:05:00', 'Google India', 'Software developer salary'),
(7, 2, 'Investment', 30000.00, 'OUTFLOW', '2026-06-02 10:00:00', 'HDFC Mutual Fund', 'SIP Growth Equity Fund'),
(8, 2, 'Dining', 4500.00, 'OUTFLOW', '2026-06-04 22:30:00', 'Social Pub', 'Weekend outing'),
(9, 2, 'Electronics', 18000.00, 'OUTFLOW', '2026-06-07 14:00:00', 'Croma', 'Noise Cancelling Headphones'),
(10, 3, 'Salary', 85000.00, 'INFLOW', '2026-06-01 10:00:00', 'Infosys', 'Consultant salary'),
(11, 3, 'Groceries', 3800.00, 'OUTFLOW', '2026-06-03 16:45:00', 'BigBasket', 'Monthly pantry refill'),
(12, 3, 'Medical', 1500.00, 'OUTFLOW', '2026-06-05 11:30:00', 'Apollo Pharmacy', 'Routine medicines'),
(13, 3, 'Fuel', 4000.00, 'OUTFLOW', '2026-06-08 08:30:00', 'Indian Oil', 'Car fuel filling'),
(14, 4, 'Salary', 95000.00, 'INFLOW', '2026-06-01 09:30:00', 'Adani Group', 'Manager salary'),
(15, 4, 'Shopping', 6200.00, 'OUTFLOW', '2026-06-04 17:00:00', 'Myntra', 'Apparel purchase'),
(16, 4, 'Dining', 1800.00, 'OUTFLOW', '2026-06-06 20:15:00', 'Zomato Delivery', 'Weekend food order'),
(17, 5, 'Salary', 210000.00, 'INFLOW', '2026-06-01 08:45:00', 'Microsoft India', 'Senior Director salary'),
(18, 5, 'Investment', 75000.00, 'OUTFLOW', '2026-06-02 11:00:00', 'Zerodha', 'Direct Equity purchase'),
(19, 5, 'Travel', 32000.00, 'OUTFLOW', '2026-06-05 07:00:00', 'MakeMyTrip', 'Goa weekend flights'),
(20, 5, 'Dining', 8500.00, 'OUTFLOW', '2026-06-06 23:00:00', 'Taj Gateway Hotel', 'Client lunch meeting'),
(21, 6, 'Salary', 70000.00, 'INFLOW', '2026-06-01 10:15:00', 'Wipro', 'Analyst salary'),
(22, 6, 'Rent', 12000.00, 'OUTFLOW', '2026-06-02 12:00:00', 'Landlord Kochi', 'Room rent Kochi'),
(23, 6, 'Groceries', 2500.00, 'OUTFLOW', '2026-06-04 18:00:00', 'Lulu Hypermarket', 'Grocery restocking'),
(24, 7, 'Salary', 110000.00, 'INFLOW', '2026-06-01 09:15:00', 'Cognizant', 'Team Lead salary'),
(25, 7, 'Loan EMI', 15000.00, 'OUTFLOW', '2026-06-05 05:00:00', 'HDFC Bank', 'Car Loan EMI Auto-debit'),
(26, 7, 'Entertainment', 3500.00, 'OUTFLOW', '2026-06-06 19:00:00', 'BookMyShow', 'Movie tickets & snacks'),
(27, 8, 'Salary', 180000.00, 'INFLOW', '2026-06-01 09:00:00', 'Accenture', 'Tech Architect salary'),
(28, 8, 'Groceries', 5200.00, 'OUTFLOW', '2026-06-03 11:30:00', 'DMart', 'Monthly provisions'),
(29, 8, 'Utilities', 4500.00, 'OUTFLOW', '2026-06-05 15:00:00', 'BESCOM', 'Power & broadband bill'),
(30, 8, 'Investment', 50000.00, 'OUTFLOW', '2026-06-06 10:00:00', 'Canara Robeco MF', 'SIP Mutual Fund Transfer'),
(31, 9, 'Salary', 130000.00, 'INFLOW', '2026-06-01 09:30:00', 'Amazon India', 'QA Engineer salary'),
(32, 9, 'Shopping', 12500.00, 'OUTFLOW', '2026-06-03 14:00:00', 'Amazon Shopping', 'Wireless Earbuds purchase'),
(33, 9, 'Dining', 3400.00, 'OUTFLOW', '2026-06-06 21:15:00', 'Sigree Global Grill', 'Friends reunion lunch'),
(34, 10, 'Salary', 125000.00, 'INFLOW', '2026-06-01 11:00:00', 'L&T', 'Civil Engineer salary'),
(35, 10, 'Fuel', 6000.00, 'OUTFLOW', '2026-06-03 08:45:00', 'HP Petrol Pump', 'SUV fuel refilling'),
(36, 10, 'Rent', 18000.00, 'OUTFLOW', '2026-06-05 12:00:00', 'Jaipur Royal Apts', 'Rent Payment'),
(37, 1, 'Education', 15000.00, 'OUTFLOW', '2026-06-10 14:20:00', 'Coursera', 'Data Science certification course'),
(38, 1, 'Shopping', 8500.00, 'OUTFLOW', '2026-06-12 16:30:00', 'Amazon India', 'Mechanical keyboard'),
(39, 1, 'Dining', 1800.00, 'OUTFLOW', '2026-06-15 20:00:00', 'Swiggy', 'Biryani order'),
(40, 1, 'Investment', 10000.00, 'OUTFLOW', '2026-06-18 10:00:00', 'Groww Nifty 50', 'Index SIP auto debit'),
(41, 2, 'Shopping', 15400.00, 'OUTFLOW', '2026-06-10 15:30:00', 'Flipkart', 'Smart Watch purchase'),
(42, 2, 'Fuel', 3500.00, 'OUTFLOW', '2026-06-14 09:00:00', 'Shell Petrol', 'Premium fuel check'),
(43, 3, 'Entertainment', 2500.00, 'OUTFLOW', '2026-06-12 19:30:00', 'Netflix / Prime', 'Annual OTT bundle recharge'),
(44, 4, 'Rent', 22000.00, 'OUTFLOW', '2026-06-05 13:00:00', 'Ahmedabad Realtors', 'Flat Rent'),
(45, 5, 'Golf Club', 12000.00, 'OUTFLOW', '2026-06-11 16:00:00', 'Kharghar Hills Golf', 'Membership and dining fees'),
(46, 6, 'Travel', 8000.00, 'OUTFLOW', '2026-06-15 08:00:00', 'KSRTC Online', 'Weekend trip back home'),
(47, 7, 'Shopping', 4500.00, 'OUTFLOW', '2026-06-11 17:30:00', 'Pantaloons', 'Formal clothes'),
(48, 8, 'Medical', 3200.00, 'OUTFLOW', '2026-06-14 11:00:00', 'Medplus', 'Parent medications'),
(49, 9, 'Fitness', 5000.00, 'OUTFLOW', '2026-06-12 07:00:00', 'Cult.Fit Gym', 'Quarterly gym fees'),
(50, 10, 'Electronics', 12500.00, 'OUTFLOW', '2026-06-16 15:00:00', 'Croma', 'Microwave oven purchase');

-- Populate Table 4: Budgets (10 Records)
INSERT INTO Budgets (BudgetID, UserID, Category, LimitAmount, SpentAmount, Month, Year, Status) VALUES
(1, 1, 'Groceries', 10000.00, 4500.00, 'June', 2026, 'UNDER_LIMIT'),
(2, 1, 'Rent', 25000.00, 25000.00, 'June', 2026, 'UNDER_LIMIT'),
(3, 1, 'Dining', 5000.00, 4000.00, 'June', 2026, 'UNDER_LIMIT'),
(4, 2, 'Dining', 15000.00, 4500.00, 'June', 2026, 'UNDER_LIMIT'),
(5, 3, 'Groceries', 8000.00, 3800.00, 'June', 2026, 'UNDER_LIMIT'),
(6, 4, 'Rent', 22000.00, 22000.00, 'June', 2026, 'UNDER_LIMIT'),
(7, 5, 'Travel', 40000.00, 32000.00, 'June', 2026, 'UNDER_LIMIT'),
(8, 6, 'Travel', 5000.00, 8000.00, 'June', 2026, 'EXCEEDED'),
(9, 9, 'Shopping', 10000.00, 12500.00, 'June', 2026, 'EXCEEDED'),
(10, 10, 'Fuel', 8000.00, 6000.00, 'June', 2026, 'UNDER_LIMIT');

-- Populate Table 5: Investments (10 Records)
INSERT INTO Investments (InvestmentID, UserID, AssetType, AssetName, PrincipalAmount, CurrentValue, PurchaseDate, AnnualYield) VALUES
(1, 1, 'MUTUAL_FUND', 'SBI Bluechip Fund Growth', 150000.00, 175000.00, '2024-02-14', 14.50),
(2, 2, 'EQUITY', 'Reliance Industries Ltd', 200000.00, 260000.00, '2023-05-10', 16.20),
(3, 3, 'FIXED_DEPOSIT', 'ICICI Secure FD', 100000.00, 107000.00, '2025-01-15', 7.00),
(4, 4, 'GOLD', 'Sovereign Gold Bond 2024', 50000.00, 58000.00, '2024-03-20', 8.50),
(5, 5, 'CRYPTO', 'Bitcoin Core Wallet', 300000.00, 480000.00, '2023-01-11', 45.00),
(6, 6, 'MUTUAL_FUND', 'Parag Parikh Flexi Cap', 80000.00, 95000.00, '2024-06-18', 18.20),
(7, 7, 'FIXED_DEPOSIT', 'HDFC Golden FD', 250000.00, 268000.00, '2024-11-01', 7.25),
(8, 8, 'MUTUAL_FUND', 'Canara Robeco Small Cap', 120000.00, 145000.00, '2024-08-12', 22.40),
(9, 9, 'EQUITY', 'Tata Consultancy Services', 150000.00, 168000.00, '2023-10-05', 12.00),
(10, 10, 'MUTUAL_FUND', 'Axis Bluechip MF Direct', 90000.00, 98000.00, '2024-12-01', 11.50);

-- Populate Table 6: Loans (10 Records)
INSERT INTO Loans (LoanID, UserID, LoanType, PrincipalAmount, OutstandingAmount, InterestRate, EmiAmount, DueDate) VALUES
(1, 1, 'PERSONAL', 50000.00, 20000.00, 11.50, 4500.00, '2026-07-05'),
(2, 2, 'CAR', 800000.00, 520000.00, 8.75, 15400.00, '2026-07-07'),
(3, 3, 'HOME', 3500000.00, 2800000.00, 7.90, 26500.00, '2026-07-10'),
(4, 5, 'PERSONAL', 200000.00, 80000.00, 12.00, 9500.00, '2026-07-12'),
(5, 7, 'CAR', 600000.00, 450000.00, 8.50, 15000.00, '2026-07-05'),
(6, 8, 'HOME', 5000000.00, 4100000.00, 8.10, 39500.00, '2026-07-10'),
(7, 9, 'EDUCATION', 400000.00, 220000.00, 9.20, 8500.00, '2026-07-15'),
(8, 10, 'PERSONAL', 100000.00, 40000.00, 13.00, 6200.00, '2026-07-05'),
(9, 4, 'CAR', 500000.00, 310000.00, 8.90, 11500.00, '2026-07-08'),
(10, 6, 'PERSONAL', 50000.00, 15000.00, 11.00, 3500.00, '2026-07-05');

-- Populate Table 7: SavingsGoals (10 Records)
INSERT INTO SavingsGoals (GoalID, UserID, GoalName, TargetAmount, CurrentAmount, TargetDate, Status) VALUES
(1, 1, 'Tech Setup Upgrade', 100000.00, 65000.00, '2026-12-31', 'IN_PROGRESS'),
(2, 2, 'Europe Trip Fund', 300000.00, 120000.00, '2027-05-15', 'IN_PROGRESS'),
(3, 3, 'Emergency Cash Reserves', 150000.00, 150000.00, '2026-04-10', 'ACHIEVED'),
(4, 4, 'Gold Purchase for Diwali', 120000.00, 45000.00, '2026-10-25', 'IN_PROGRESS'),
(5, 5, 'Tesla Booking Advance', 500000.00, 350000.00, '2027-01-30', 'IN_PROGRESS'),
(6, 6, 'Higher Education savings', 200000.00, 50000.00, '2027-09-01', 'IN_PROGRESS'),
(7, 7, 'Home Paint & Renovation', 150000.00, 35000.00, '2026-11-20', 'IN_PROGRESS'),
(8, 8, 'Daughter Wedding Gold Fund', 1000000.00, 1000000.00, '2026-05-01', 'ACHIEVED'),
(9, 9, 'Superbike Booking', 400000.00, 250000.00, '2027-02-14', 'IN_PROGRESS'),
(10, 10, 'Parent 60th Bday Grand Feast', 100000.00, 85000.00, '2026-08-10', 'IN_PROGRESS');

-- Populate Table 8: RiskScores (10 Records)
INSERT INTO RiskScores (RiskID, UserID, FinancialHealthScore, DebtToIncomeRatio, VolatilityIndex, LastUpdated) VALUES
(1, 1, 780, 15.42, 2.30, '2026-06-28 17:00:00'),
(2, 2, 720, 24.50, 4.80, '2026-06-29 18:00:00'),
(3, 3, 680, 35.20, 1.20, '2026-06-25 12:00:00'),
(4, 4, 710, 28.10, 2.50, '2026-06-26 14:30:00'),
(5, 5, 810, 12.00, 6.20, '2026-06-30 09:00:00'),
(6, 6, 650, 18.50, 1.10, '2026-06-27 15:45:00'),
(7, 7, 590, 45.80, 3.10, '2026-06-28 11:15:00'),
(8, 8, 740, 22.30, 1.80, '2026-06-29 16:20:00'),
(9, 9, 700, 29.50, 5.50, '2026-06-28 10:00:00'),
(10, 10, 670, 32.40, 2.90, '2026-06-29 14:00:00');

-- Populate Table 9: FinancialTwin (10 Records)
INSERT INTO FinancialTwin (TwinID, UserID, SimCategory, TwinBalance, ForecastedGrowth, Recommendations, ConfidenceScore) VALUES
(1, 1, 'AGGRESSIVE_GROWTH', 285000.00, 32000.00, 'Allocate unused ₹50K savings to Index Mutual Funds immediately. High potential yield of 14%.', 92.50),
(2, 2, 'BALANCED_STABILITY', 485000.00, 45000.00, 'Hedge volatile stocks with sovereign gold bonds. High debt-to-income warning (24.5%). Limit credit card expenses.', 88.00),
(3, 3, 'LIQUIDITY_SECURE', 142000.00, 9500.00, 'Excellent emergency reserve maintained. Focus on prepaying Home Loan Outstanding to save 7.9% annual compound interest.', 95.00),
(4, 4, 'TAX_PLANNING', 85000.00, 7200.00, 'Maximize Section 80C ELSS mutual funds up to ₹1.5 Lakhs. Relocate AXIS checking excess balance.', 84.50),
(5, 5, 'WEALTH_EXPANSION', 1250000.00, 210000.00, 'Strong cash reserves, but extremely high Crypto Volatility index (6.20). Rebalance 15% crypto gains into Bluechip Equities.', 90.00),
(6, 6, 'DEBT_MINIMIZATION', 192000.00, 11000.00, 'Close outstanding Personal Loan of ₹15,000 immediately using current savings balance. Save high interest rates.', 94.00),
(7, 7, 'RECOVERY_STRATEGY', -410000.00, -32000.00, 'Critical risk state! Outstanding Debt Ratio (45.8%). Postpone vacation plans and immediately pause bookmyshow/entertainment.', 79.00),
(8, 8, 'RETIREMENT_SHADOW', 365000.00, 28000.00, 'Excellent achieved savings goal. Consolidate liquid accounts into dynamic monthly auto-investing sweep accounts.', 96.00),
(9, 9, 'HIGH_RISK_OPPORTUNITY', 390000.00, 52000.00, 'Redirectcult.fit and gym allocations to liquid equity stock SIPs. Diversify Groww portfolio assets.', 87.50),
(10, 10, 'BUDGET_OPTIMIZER', 112000.00, 10500.00, 'Groceries and fuel are optimized. Consider carpooling to save HP SUV fuel cost. Transfer ₹20K surplus to FD.', 91.00);

-- Populate Table 10: Reports (10 Records)
INSERT INTO Reports (ReportID, UserID, ReportType, GenerationDate, SummaryNotes, IsApproved) VALUES
(1, 1, 'MONTHLY_AUDIT', '2026-06-30', 'Financial shadow replica generated. Real savings matched 98.2% forecast. High safety rating.', TRUE),
(2, 2, 'INVESTMENT_STRATEGY', '2026-06-30', 'Portfolio volatility detected due to aggressive equity weightage. Recommended defensive assets.', TRUE),
(3, 3, 'LOAN_PREPAYMENT_ADVISORY', '2026-06-29', 'Comprehensive home loan interest amortization breakdown. Proposes ₹10,000 extra monthly principal payment.', TRUE),
(4, 4, 'BUDGET_PERFORMANCE', '2026-06-28', 'Review of monthly spending thresholds. General category budget targets successfully maintained.', TRUE),
(5, 5, 'WEALTH_VALUATION', '2026-06-30', 'Quarterly asset revaluation report across physical and digital crypto asset wallets.', TRUE),
(6, 6, 'DEBT_DESTRUCTION_SCHEDULER', '2026-06-27', 'Special scheduler for personal loan closures. Goal: Debt free status by September 2026.', TRUE),
(7, 7, 'CRITICAL_RISK_AUDIT', '2026-06-28', 'URGENT advisory on loan outstanding versus disposable income thresholds. Demands budget cutbacks.', TRUE),
(8, 8, 'GOAL_ACHIEVEMENT_CERTIFICATE', '2026-06-29', 'Audit of Daughter Wedding Fund. Confirms 100% target coverage achieved successfully.', TRUE),
(9, 9, 'SPECULATIVE_RISK_REPORT', '2026-06-28', 'Analysis of high beta microcap investments and short term margin trading risks.', TRUE),
(10, 10, 'SAVINGS_SWEEP_FEASIBILITY', '2026-06-29', 'Feasibility report for automated savings sweep transfers from Canara/Baroda bank systems.', TRUE);
`;

// 3. Complete Javascript-parsed Database State for Client-Side Runtime Execution
export const DB_STATE = {
  Users: [
    { UserID: 1, Name: 'Tanguturu Someswari', Email: 'someswaritanguturu@gmail.com', Phone: '9848022338', DateOfBirth: '2004-05-15', RiskAppetite: 'MODERATE', MonthlyIncome: 120000.00, State: 'Andhra Pradesh' },
    { UserID: 2, Name: 'Rama Krishna', Email: 'ramakrishna.v@gmail.com', Phone: '9123456780', DateOfBirth: '1995-08-22', RiskAppetite: 'AGGRESSIVE', MonthlyIncome: 150000.00, State: 'Telangana' },
    { UserID: 3, Name: 'Aarav Sharma', Email: 'aarav.sharma@yahoo.com', Phone: '9876543210', DateOfBirth: '1990-12-05', RiskAppetite: 'CONSERVATIVE', MonthlyIncome: 85000.00, State: 'Delhi' },
    { UserID: 4, Name: 'Ananya Patel', Email: 'ananya.p@outlook.com', Phone: '8123456789', DateOfBirth: '1998-04-12', RiskAppetite: 'MODERATE', MonthlyIncome: 95000.00, State: 'Gujarat' },
    { UserID: 5, Name: 'Aditya Verma', Email: 'aditya.v@gmail.com', Phone: '7123456789', DateOfBirth: '1992-07-30', RiskAppetite: 'AGGRESSIVE', MonthlyIncome: 210000.00, State: 'Maharashtra' },
    { UserID: 6, Name: 'Meera Nair', Email: 'meera.nair@icloud.com', Phone: '9012345678', DateOfBirth: '1996-02-18', RiskAppetite: 'CONSERVATIVE', MonthlyIncome: 70000.00, State: 'Kerala' },
    { UserID: 7, Name: 'Rohan Das', Email: 'rohan.das@rediff.com', Phone: '8012345678', DateOfBirth: '1994-11-25', RiskAppetite: 'MODERATE', MonthlyIncome: 110000.00, State: 'West Bengal' },
    { UserID: 8, Name: 'Sai Srinivas', Email: 'saisrinivas.k@gmail.com', Phone: '7012345678', DateOfBirth: '1988-09-09', RiskAppetite: 'CONSERVATIVE', MonthlyIncome: 180000.00, State: 'Karnataka' },
    { UserID: 9, Name: 'Priya Sen', Email: 'priya.sen@gmail.com', Phone: '9988776655', DateOfBirth: '1997-01-31', RiskAppetite: 'AGGRESSIVE', MonthlyIncome: 130000.00, State: 'Tamil Nadu' },
    { UserID: 10, Name: 'Vikram Singh', Email: 'vikram.s@yahoo.com', Phone: '8877665544', DateOfBirth: '1991-06-14', RiskAppetite: 'MODERATE', MonthlyIncome: 125000.00, State: 'Rajasthan' }
  ] as User[],

  Accounts: [
    { AccountID: 1, UserID: 1, AccountType: 'SAVINGS', BankName: 'State Bank of India', Balance: 250000.00, Currency: 'INR', Status: 'ACTIVE', CreatedAt: '2022-01-10 10:30:00' },
    { AccountID: 2, UserID: 2, AccountType: 'INVESTMENT', BankName: 'HDFC Bank', Balance: 450000.00, Currency: 'INR', Status: 'ACTIVE', CreatedAt: '2021-06-15 09:15:00' },
    { AccountID: 3, UserID: 3, AccountType: 'SAVINGS', BankName: 'ICICI Bank', Balance: 120000.00, Currency: 'INR', Status: 'ACTIVE', CreatedAt: '2023-03-20 14:00:00' },
    { AccountID: 4, UserID: 4, AccountType: 'CURRENT', BankName: 'Axis Bank', Balance: 75000.00, Currency: 'INR', Status: 'ACTIVE', CreatedAt: '2020-11-05 11:45:00' },
    { AccountID: 5, UserID: 5, AccountType: 'INVESTMENT', BankName: 'Zerodha IDFC', Balance: 980000.00, Currency: 'INR', Status: 'ACTIVE', CreatedAt: '2019-08-12 16:20:00' },
    { AccountID: 6, UserID: 6, AccountType: 'SAVINGS', BankName: 'Federal Bank', Balance: 185000.00, Currency: 'INR', Status: 'ACTIVE', CreatedAt: '2022-05-24 10:00:00' },
    { AccountID: 7, UserID: 7, AccountType: 'LOAN', BankName: 'HDFC Bank', Balance: -450000.00, Currency: 'INR', Status: 'ACTIVE', CreatedAt: '2021-10-01 12:00:00' },
    { AccountID: 8, UserID: 8, AccountType: 'SAVINGS', BankName: 'Canara Bank', Balance: 310000.00, Currency: 'INR', Status: 'ACTIVE', CreatedAt: '2020-04-18 15:30:00' },
    { AccountID: 9, UserID: 9, AccountType: 'INVESTMENT', BankName: 'Groww SBI', Balance: 350000.00, Currency: 'INR', Status: 'ACTIVE', CreatedAt: '2022-02-14 09:00:00' },
    { AccountID: 10, UserID: 10, AccountType: 'SAVINGS', BankName: 'Bank of Baroda', Balance: 95000.00, Currency: 'INR', Status: 'ACTIVE', CreatedAt: '2023-07-22 13:10:00' }
  ] as Account[],

  Transactions: [
    { TransactionID: 1, AccountID: 1, Category: 'Salary', Amount: 120000.00, Type: 'INFLOW', TransactionDate: '2026-06-01 09:00:00', Merchant: 'TCS Ltd', Description: 'Monthly salary credit' },
    { TransactionID: 2, AccountID: 1, Category: 'Groceries', Amount: 4500.00, Type: 'OUTFLOW', TransactionDate: '2026-06-02 18:30:00', Merchant: 'Reliance Smart', Description: 'Weekly household groceries' },
    { TransactionID: 3, AccountID: 1, Category: 'Electricity', Amount: 3200.00, Type: 'OUTFLOW', TransactionDate: '2026-06-03 10:15:00', Merchant: 'APEPDCL', Description: 'Power bill payment' },
    { TransactionID: 4, AccountID: 1, Category: 'Rent', Amount: 25000.00, Type: 'OUTFLOW', TransactionDate: '2026-06-05 12:00:00', Merchant: 'House Owner', Description: 'Monthly house rent' },
    { TransactionID: 5, AccountID: 1, Category: 'Dining', Amount: 2200.00, Type: 'OUTFLOW', TransactionDate: '2026-06-06 21:00:00', Merchant: 'Barbeque Nation', Description: 'Family dinner' },
    { TransactionID: 6, AccountID: 2, Category: 'Salary', Amount: 150000.00, Type: 'INFLOW', TransactionDate: '2026-06-01 09:05:00', Merchant: 'Google India', Description: 'Software developer salary' },
    { TransactionID: 7, AccountID: 2, Category: 'Investment', Amount: 30000.00, Type: 'OUTFLOW', TransactionDate: '2026-06-02 10:00:00', Merchant: 'HDFC Mutual Fund', Description: 'SIP Growth Equity Fund' },
    { TransactionID: 8, AccountID: 2, Category: 'Dining', Amount: 4500.00, Type: 'OUTFLOW', TransactionDate: '2026-06-04 22:30:00', Merchant: 'Social Pub', Description: 'Weekend outing' },
    { TransactionID: 9, AccountID: 2, Category: 'Electronics', Amount: 18000.00, Type: 'OUTFLOW', TransactionDate: '2026-06-07 14:00:00', Merchant: 'Croma', Description: 'Noise Cancelling Headphones' },
    { TransactionID: 10, AccountID: 3, Category: 'Salary', Amount: 85000.00, Type: 'INFLOW', TransactionDate: '2026-06-01 10:00:00', Merchant: 'Infosys', Description: 'Consultant salary' },
    { TransactionID: 11, AccountID: 3, Category: 'Groceries', Amount: 3800.00, Type: 'OUTFLOW', TransactionDate: '2026-06-03 16:45:00', Merchant: 'BigBasket', Description: 'Monthly pantry refill' },
    { TransactionID: 12, AccountID: 3, Category: 'Medical', Amount: 1500.00, Type: 'OUTFLOW', TransactionDate: '2026-06-05 11:30:00', Merchant: 'Apollo Pharmacy', Description: 'Routine medicines' },
    { TransactionID: 13, AccountID: 3, Category: 'Fuel', Amount: 4000.00, Type: 'OUTFLOW', TransactionDate: '2026-06-08 08:30:00', Merchant: 'Indian Oil', Description: 'Car fuel filling' },
    { TransactionID: 14, AccountID: 4, Category: 'Salary', Amount: 95000.00, Type: 'INFLOW', TransactionDate: '2026-06-01 09:30:00', Merchant: 'Adani Group', Description: 'Manager salary' },
    { TransactionID: 15, AccountID: 4, Category: 'Shopping', Amount: 6200.00, Type: 'OUTFLOW', TransactionDate: '2026-06-04 17:00:00', Merchant: 'Myntra', Description: 'Apparel purchase' },
    { TransactionID: 16, AccountID: 4, Category: 'Dining', Amount: 1800.00, Type: 'OUTFLOW', TransactionDate: '2026-06-06 20:15:00', Merchant: 'Zomato Delivery', Description: 'Weekend food order' },
    { TransactionID: 17, AccountID: 5, Category: 'Salary', Amount: 210000.00, Type: 'INFLOW', TransactionDate: '2026-06-01 08:45:00', Merchant: 'Microsoft India', Description: 'Senior Director salary' },
    { TransactionID: 18, AccountID: 5, Category: 'Investment', Amount: 75000.00, Type: 'OUTFLOW', TransactionDate: '2026-06-02 11:00:00', Merchant: 'Zerodha', Description: 'Direct Equity purchase' },
    { TransactionID: 19, AccountID: 5, Category: 'Travel', Amount: 32000.00, Type: 'OUTFLOW', TransactionDate: '2026-06-05 07:00:00', Merchant: 'MakeMyTrip', Description: 'Goa weekend flights' },
    { TransactionID: 20, AccountID: 5, Category: 'Dining', Amount: 8500.00, Type: 'OUTFLOW', TransactionDate: '2026-06-06 23:00:00', Merchant: 'Taj Gateway Hotel', Description: 'Client lunch meeting' },
    { TransactionID: 21, AccountID: 6, Category: 'Salary', Amount: 70000.00, Type: 'INFLOW', TransactionDate: '2026-06-01 10:15:00', Merchant: 'Wipro', Description: 'Analyst salary' },
    { TransactionID: 22, AccountID: 6, Category: 'Rent', Amount: 12000.00, Type: 'OUTFLOW', TransactionDate: '2026-06-02 12:00:00', Merchant: 'Landlord Kochi', Description: 'Room rent Kochi' },
    { TransactionID: 23, AccountID: 6, Category: 'Groceries', Amount: 2500.00, Type: 'OUTFLOW', TransactionDate: '2026-06-04 18:00:00', Merchant: 'Lulu Hypermarket', Description: 'Grocery restocking' },
    { TransactionID: 24, AccountID: 7, Category: 'Salary', Amount: 110000.00, Type: 'INFLOW', TransactionDate: '2026-06-01 09:15:00', Merchant: 'Cognizant', Description: 'Team Lead salary' },
    { TransactionID: 25, AccountID: 7, Category: 'Loan EMI', Amount: 15000.00, Type: 'OUTFLOW', TransactionDate: '2026-06-05 05:00:00', Merchant: 'HDFC Bank', Description: 'Car Loan EMI Auto-debit' },
    { TransactionID: 26, AccountID: 7, Category: 'Entertainment', Amount: 3500.00, Type: 'OUTFLOW', TransactionDate: '2026-06-06 19:00:00', Merchant: 'BookMyShow', Description: 'Movie tickets & snacks' },
    { TransactionID: 27, AccountID: 8, Category: 'Salary', Amount: 180000.00, Type: 'INFLOW', TransactionDate: '2026-06-01 09:00:00', Merchant: 'Accenture', Description: 'Tech Architect salary' },
    { TransactionID: 28, AccountID: 8, Category: 'Groceries', Amount: 5200.00, Type: 'OUTFLOW', TransactionDate: '2026-06-03 11:30:00', Merchant: 'DMart', Description: 'Monthly provisions' },
    { TransactionID: 29, AccountID: 8, Category: 'Utilities', Amount: 4500.00, Type: 'OUTFLOW', TransactionDate: '2026-06-05 15:00:00', Merchant: 'BESCOM', Description: 'Power & broadband bill' },
    { TransactionID: 30, AccountID: 8, Category: 'Investment', Amount: 50000.00, Type: 'OUTFLOW', TransactionDate: '2026-06-06 10:00:00', Merchant: 'Canara Robeco MF', Description: 'SIP Mutual Fund Transfer' },
    { TransactionID: 31, AccountID: 9, Category: 'Salary', Amount: 130000.00, Type: 'INFLOW', TransactionDate: '2026-06-01 09:30:00', Merchant: 'Amazon India', Description: 'QA Engineer salary' },
    { TransactionID: 32, AccountID: 9, Category: 'Shopping', Amount: 12500.00, Type: 'OUTFLOW', TransactionDate: '2026-06-03 14:00:00', Merchant: 'Amazon Shopping', Description: 'Wireless Earbuds purchase' },
    { TransactionID: 33, AccountID: 9, Category: 'Dining', Amount: 3400.00, Type: 'OUTFLOW', TransactionDate: '2026-06-06 21:15:00', Merchant: 'Sigree Global Grill', Description: 'Friends reunion lunch' },
    { TransactionID: 34, AccountID: 10, Category: 'Salary', Amount: 125000.00, Type: 'INFLOW', TransactionDate: '2026-06-01 11:00:00', Merchant: 'L&T', Description: 'Civil Engineer salary' },
    { TransactionID: 35, AccountID: 10, Category: 'Fuel', Amount: 6000.00, Type: 'OUTFLOW', TransactionDate: '2026-06-03 08:45:00', Merchant: 'HP Petrol Pump', Description: 'SUV fuel refilling' },
    { TransactionID: 36, AccountID: 10, Category: 'Rent', Amount: 18000.00, Type: 'OUTFLOW', TransactionDate: '2026-06-05 12:00:00', Merchant: 'Jaipur Royal Apts', Description: 'Rent Payment' },
    { TransactionID: 37, AccountID: 1, Category: 'Education', Amount: 15000.00, Type: 'OUTFLOW', TransactionDate: '2026-06-10 14:20:00', Merchant: 'Coursera', Description: 'Data Science certification course' },
    { TransactionID: 38, AccountID: 1, Category: 'Shopping', Amount: 8500.00, Type: 'OUTFLOW', TransactionDate: '2026-06-12 16:30:00', Merchant: 'Amazon India', Description: 'Mechanical keyboard' },
    { TransactionID: 39, AccountID: 1, Category: 'Dining', Amount: 1800.00, Type: 'OUTFLOW', TransactionDate: '2026-06-15 20:00:00', Merchant: 'Swiggy', Description: 'Biryani order' },
    { TransactionID: 40, AccountID: 1, Category: 'Investment', Amount: 10000.00, Type: 'OUTFLOW', TransactionDate: '2026-06-18 10:00:00', Merchant: 'Groww Nifty 50', Description: 'Index SIP auto debit' },
    { TransactionID: 41, AccountID: 2, Category: 'Shopping', Amount: 15400.00, Type: 'OUTFLOW', TransactionDate: '2026-06-10 15:30:00', Merchant: 'Flipkart', Description: 'Smart Watch purchase' },
    { TransactionID: 42, AccountID: 2, Category: 'Fuel', Amount: 3500.00, Type: 'OUTFLOW', TransactionDate: '2026-06-14 09:00:00', Merchant: 'Shell Petrol', Description: 'Premium fuel check' },
    { TransactionID: 43, AccountID: 3, Category: 'Entertainment', Amount: 2500.00, Type: 'OUTFLOW', TransactionDate: '2026-06-12 19:30:00', Merchant: 'Netflix / Prime', Description: 'Annual OTT bundle recharge' },
    { TransactionID: 44, AccountID: 4, Category: 'Rent', Amount: 22000.00, Type: 'OUTFLOW', TransactionDate: '2026-06-05 13:00:00', Merchant: 'Ahmedabad Realtors', Description: 'Flat Rent' },
    { TransactionID: 45, AccountID: 5, Category: 'Golf Club', Amount: 12000.00, Type: 'OUTFLOW', TransactionDate: '2026-06-11 16:00:00', Merchant: 'Kharghar Hills Golf', Description: 'Membership and dining fees' },
    { TransactionID: 46, AccountID: 6, Category: 'Travel', Amount: 8000.00, Type: 'OUTFLOW', TransactionDate: '2026-06-15 08:00:00', Merchant: 'KSRTC Online', Description: 'Weekend trip back home' },
    { TransactionID: 47, AccountID: 7, Category: 'Shopping', Amount: 4500.00, Type: 'OUTFLOW', TransactionDate: '2026-06-11 17:30:00', Merchant: 'Pantaloons', Description: 'Formal clothes' },
    { TransactionID: 48, AccountID: 8, Category: 'Medical', Amount: 3200.00, Type: 'OUTFLOW', TransactionDate: '2026-06-14 11:00:00', Merchant: 'Medplus', Description: 'Parent medications' },
    { TransactionID: 49, AccountID: 9, Category: 'Fitness', Amount: 5000.00, Type: 'OUTFLOW', TransactionDate: '2026-06-12 07:00:00', Merchant: 'Cult.Fit Gym', Description: 'Quarterly gym fees' },
    { TransactionID: 50, AccountID: 10, Category: 'Electronics', Amount: 12500.00, Type: 'OUTFLOW', TransactionDate: '2026-06-16 15:00:00', Merchant: 'Croma', Description: 'Microwave oven purchase' }
  ] as Transaction[],

  Budgets: [
    { BudgetID: 1, UserID: 1, Category: 'Groceries', LimitAmount: 10000.00, SpentAmount: 4500.00, Month: 'June', Year: 2026, Status: 'UNDER_LIMIT' },
    { BudgetID: 2, UserID: 1, Category: 'Rent', LimitAmount: 25000.00, SpentAmount: 25000.00, Month: 'June', Year: 2026, Status: 'UNDER_LIMIT' },
    { BudgetID: 3, UserID: 1, Category: 'Dining', LimitAmount: 5000.00, SpentAmount: 4000.00, Month: 'June', Year: 2026, Status: 'UNDER_LIMIT' },
    { BudgetID: 4, UserID: 2, Category: 'Dining', LimitAmount: 15000.00, SpentAmount: 4500.00, Month: 'June', Year: 2026, Status: 'UNDER_LIMIT' },
    { BudgetID: 5, UserID: 3, Category: 'Groceries', LimitAmount: 8000.00, SpentAmount: 3800.00, Month: 'June', Year: 2026, Status: 'UNDER_LIMIT' },
    { BudgetID: 6, UserID: 4, Category: 'Rent', LimitAmount: 22000.00, SpentAmount: 22000.00, Month: 'June', Year: 2026, Status: 'UNDER_LIMIT' },
    { BudgetID: 7, UserID: 5, Category: 'Travel', LimitAmount: 40000.00, SpentAmount: 32000.00, Month: 'June', Year: 2026, Status: 'UNDER_LIMIT' },
    { BudgetID: 8, UserID: 6, Category: 'Travel', LimitAmount: 5000.00, SpentAmount: 8000.00, Month: 'June', Year: 2026, Status: 'EXCEEDED' },
    { BudgetID: 9, UserID: 9, Category: 'Shopping', LimitAmount: 10000.00, SpentAmount: 12500.00, Month: 'June', Year: 2026, Status: 'EXCEEDED' },
    { BudgetID: 10, UserID: 10, Category: 'Fuel', LimitAmount: 8000.00, SpentAmount: 6000.00, Month: 'June', Year: 2026, Status: 'UNDER_LIMIT' }
  ] as Budget[],

  Investments: [
    { InvestmentID: 1, UserID: 1, AssetType: 'MUTUAL_FUND', AssetName: 'SBI Bluechip Fund Growth', PrincipalAmount: 150000.00, CurrentValue: 175000.00, PurchaseDate: '2024-02-14', AnnualYield: 14.50 },
    { InvestmentID: 2, UserID: 2, AssetType: 'EQUITY', AssetName: 'Reliance Industries Ltd', PrincipalAmount: 200000.00, CurrentValue: 260000.00, PurchaseDate: '2023-05-10', AnnualYield: 16.20 },
    { InvestmentID: 3, UserID: 3, AssetType: 'FIXED_DEPOSIT', AssetName: 'ICICI Secure FD', PrincipalAmount: 100000.00, CurrentValue: 107000.00, PurchaseDate: '2025-01-15', AnnualYield: 7.00 },
    { InvestmentID: 4, UserID: 4, AssetType: 'GOLD', AssetName: 'Sovereign Gold Bond 2024', PrincipalAmount: 50000.00, CurrentValue: 58000.00, PurchaseDate: '2024-03-20', AnnualYield: 8.50 },
    { InvestmentID: 5, UserID: 5, AssetType: 'CRYPTO', AssetName: 'Bitcoin Core Wallet', PrincipalAmount: 300000.00, CurrentValue: 480000.00, PurchaseDate: '2023-01-11', AnnualYield: 45.00 },
    { InvestmentID: 6, UserID: 6, AssetType: 'MUTUAL_FUND', AssetName: 'Parag Parikh Flexi Cap', PrincipalAmount: 80000.00, CurrentValue: 95000.00, PurchaseDate: '2024-06-18', AnnualYield: 18.20 },
    { InvestmentID: 7, UserID: 7, AssetType: 'FIXED_DEPOSIT', AssetName: 'HDFC Golden FD', PrincipalAmount: 250000.00, CurrentValue: 268000.00, PurchaseDate: '2024-11-01', AnnualYield: 7.25 },
    { InvestmentID: 8, UserID: 8, AssetType: 'MUTUAL_FUND', AssetName: 'Canara Robeco Small Cap', PrincipalAmount: 120000.00, CurrentValue: 145000.00, PurchaseDate: '2024-08-12', AnnualYield: 22.40 },
    { InvestmentID: 9, UserID: 9, AssetType: 'EQUITY', AssetName: 'Tata Consultancy Services', PrincipalAmount: 150000.00, CurrentValue: 168000.00, PurchaseDate: '2023-10-05', AnnualYield: 12.00 },
    { InvestmentID: 10, UserID: 10, AssetType: 'MUTUAL_FUND', AssetName: 'Axis Bluechip MF Direct', PrincipalAmount: 90000.00, CurrentValue: 98000.00, PurchaseDate: '2024-12-01', AnnualYield: 11.50 }
  ] as Investment[],

  Loans: [
    { LoanID: 1, UserID: 1, LoanType: 'PERSONAL', PrincipalAmount: 50000.00, OutstandingAmount: 20000.00, InterestRate: 11.50, EmiAmount: 4500.00, DueDate: '2026-07-05' },
    { LoanID: 2, UserID: 2, LoanType: 'CAR', PrincipalAmount: 800000.00, OutstandingAmount: 520000.00, InterestRate: 8.75, EmiAmount: 15400.00, DueDate: '2026-07-07' },
    { LoanID: 3, UserID: 3, LoanType: 'HOME', PrincipalAmount: 3500000.00, OutstandingAmount: 2800000.00, InterestRate: 7.90, EmiAmount: 26500.00, DueDate: '2026-07-10' },
    { LoanID: 4, UserID: 5, LoanType: 'PERSONAL', PrincipalAmount: 200000.00, OutstandingAmount: 80000.00, InterestRate: 12.00, EmiAmount: 9500.00, DueDate: '2026-07-12' },
    { LoanID: 5, UserID: 7, LoanType: 'CAR', PrincipalAmount: 600000.00, OutstandingAmount: 450000.00, InterestRate: 8.50, EmiAmount: 15000.00, DueDate: '2026-07-05' },
    { LoanID: 6, UserID: 8, LoanType: 'HOME', PrincipalAmount: 5000000.00, OutstandingAmount: 4100000.00, InterestRate: 8.10, EmiAmount: 39500.00, DueDate: '2026-07-10' },
    { LoanID: 7, UserID: 9, LoanType: 'EDUCATION', PrincipalAmount: 400000.00, OutstandingAmount: 220000.00, InterestRate: 9.20, EmiAmount: 8500.00, DueDate: '2026-07-15' },
    { LoanID: 8, UserID: 10, LoanType: 'PERSONAL', PrincipalAmount: 100000.00, OutstandingAmount: 40000.00, InterestRate: 13.00, EmiAmount: 6200.00, DueDate: '2026-07-05' },
    { LoanID: 9, UserID: 4, LoanType: 'CAR', PrincipalAmount: 500000.00, OutstandingAmount: 310000.00, InterestRate: 8.90, EmiAmount: 11500.00, DueDate: '2026-07-08' },
    { LoanID: 10, UserID: 6, LoanType: 'PERSONAL', PrincipalAmount: 50000.00, OutstandingAmount: 15000.00, InterestRate: 11.00, EmiAmount: 3500.00, DueDate: '2026-07-05' }
  ] as Loan[],

  SavingsGoals: [
    { GoalID: 1, UserID: 1, GoalName: 'Tech Setup Upgrade', TargetAmount: 100000.00, CurrentAmount: 65000.00, TargetDate: '2026-12-31', Status: 'IN_PROGRESS' },
    { GoalID: 2, UserID: 2, GoalName: 'Europe Trip Fund', TargetAmount: 300000.00, CurrentAmount: 120000.00, TargetDate: '2027-05-15', Status: 'IN_PROGRESS' },
    { GoalID: 3, UserID: 3, GoalName: 'Emergency Cash Reserves', TargetAmount: 150000.00, CurrentAmount: 150000.00, TargetDate: '2026-04-10', Status: 'ACHIEVED' },
    { GoalID: 4, UserID: 4, GoalName: 'Gold Purchase for Diwali', TargetAmount: 120000.00, CurrentAmount: 45000.00, TargetDate: '2026-10-25', Status: 'IN_PROGRESS' },
    { GoalID: 5, UserID: 5, GoalName: 'Tesla Booking Advance', TargetAmount: 500000.00, CurrentAmount: 350000.00, TargetDate: '2027-01-30', Status: 'IN_PROGRESS' },
    { GoalID: 6, UserID: 6, GoalName: 'Higher Education savings', TargetAmount: 200000.00, CurrentAmount: 50000.00, TargetDate: '2027-09-01', Status: 'IN_PROGRESS' },
    { GoalID: 7, UserID: 7, GoalName: 'Home Paint & Renovation', TargetAmount: 150000.00, CurrentAmount: 35000.00, TargetDate: '2026-11-20', Status: 'IN_PROGRESS' },
    { GoalID: 8, UserID: 8, GoalName: 'Daughter Wedding Gold Fund', TargetAmount: 1000000.00, CurrentAmount: 1000000.00, TargetDate: '2026-05-01', Status: 'ACHIEVED' },
    { GoalID: 9, UserID: 9, GoalName: 'Superbike Booking', TargetAmount: 400000.00, CurrentAmount: 250000.00, TargetDate: '2027-02-14', Status: 'IN_PROGRESS' },
    { GoalID: 10, UserID: 10, GoalName: 'Parent 60th Bday Grand Feast', TargetAmount: 100000.00, CurrentAmount: 85000.00, TargetDate: '2026-08-10', Status: 'IN_PROGRESS' }
  ] as SavingsGoal[],

  RiskScores: [
    { RiskID: 1, UserID: 1, FinancialHealthScore: 780, DebtToIncomeRatio: 15.42, VolatilityIndex: 2.30, LastUpdated: '2026-06-28 17:00:00' },
    { RiskID: 2, UserID: 2, FinancialHealthScore: 720, DebtToIncomeRatio: 24.50, VolatilityIndex: 4.80, LastUpdated: '2026-06-29 18:00:00' },
    { RiskID: 3, UserID: 3, FinancialHealthScore: 680, DebtToIncomeRatio: 35.20, VolatilityIndex: 1.20, LastUpdated: '2026-06-25 12:00:00' },
    { RiskID: 4, UserID: 4, FinancialHealthScore: 710, DebtToIncomeRatio: 28.10, VolatilityIndex: 2.50, LastUpdated: '2026-06-26 14:30:00' },
    { RiskID: 5, UserID: 5, FinancialHealthScore: 810, DebtToIncomeRatio: 12.00, VolatilityIndex: 6.20, LastUpdated: '2026-06-30 09:00:00' },
    { RiskID: 6, UserID: 6, FinancialHealthScore: 650, DebtToIncomeRatio: 18.50, VolatilityIndex: 1.10, LastUpdated: '2026-06-27 15:45:00' },
    { RiskID: 7, UserID: 7, FinancialHealthScore: 590, DebtToIncomeRatio: 45.80, VolatilityIndex: 3.10, LastUpdated: '2026-06-28 11:15:00' },
    { RiskID: 8, UserID: 8, FinancialHealthScore: 740, DebtToIncomeRatio: 22.30, VolatilityIndex: 1.80, LastUpdated: '2026-06-29 16:20:00' },
    { RiskID: 9, UserID: 9, FinancialHealthScore: 700, DebtToIncomeRatio: 29.50, VolatilityIndex: 5.50, LastUpdated: '2026-06-28 10:00:00' },
    { RiskID: 10, UserID: 10, FinancialHealthScore: 670, DebtToIncomeRatio: 32.40, VolatilityIndex: 2.90, LastUpdated: '2026-06-29 14:00:00' }
  ] as RiskScore[],

  FinancialTwin: [
    { TwinID: 1, UserID: 1, SimCategory: 'AGGRESSIVE_GROWTH', TwinBalance: 285000.00, ForecastedGrowth: 32000.00, Recommendations: 'Allocate unused ₹50K savings to Index Mutual Funds immediately. High potential yield of 14%.', ConfidenceScore: 92.50 },
    { TwinID: 2, UserID: 2, SimCategory: 'BALANCED_STABILITY', TwinBalance: 485000.00, ForecastedGrowth: 45000.00, Recommendations: 'Hedge volatile stocks with sovereign gold bonds. High debt-to-income warning (24.5%). Limit credit card expenses.', ConfidenceScore: 88.00 },
    { TwinID: 3, UserID: 3, SimCategory: 'LIQUIDITY_SECURE', TwinBalance: 142000.00, ForecastedGrowth: 9500.00, Recommendations: 'Excellent emergency reserve maintained. Focus on prepaying Home Loan Outstanding to save 7.9% annual compound interest.', ConfidenceScore: 95.00 },
    { TwinID: 4, UserID: 4, SimCategory: 'TAX_PLANNING', TwinBalance: 8500.00, ForecastedGrowth: 7200.00, Recommendations: 'Maximize Section 80C ELSS mutual funds up to ₹1.5 Lakhs. Relocate AXIS checking excess balance.', ConfidenceScore: 84.50 },
    { TwinID: 5, UserID: 5, SimCategory: 'WEALTH_EXPANSION', TwinBalance: 1250000.00, ForecastedGrowth: 210000.00, Recommendations: 'Strong cash reserves, but extremely high Crypto Volatility index (6.20). Rebalance 15% crypto gains into Bluechip Equities.', ConfidenceScore: 90.00 },
    { TwinID: 6, UserID: 6, SimCategory: 'DEBT_MINIMIZATION', TwinBalance: 192000.00, ForecastedGrowth: 11000.00, Recommendations: 'Close outstanding Personal Loan of ₹15,000 immediately using current savings balance. Save high interest rates.', ConfidenceScore: 94.00 },
    { TwinID: 7, UserID: 7, SimCategory: 'RECOVERY_STRATEGY', TwinBalance: -410000.00, ForecastedGrowth: -32000.00, Recommendations: 'Critical risk state! Outstanding Debt Ratio (45.8%). Postpone vacation plans and immediately pause bookmyshow/entertainment.', ConfidenceScore: 79.00 },
    { TwinID: 8, UserID: 8, SimCategory: 'RETIREMENT_SHADOW', TwinBalance: 365000.00, ForecastedGrowth: 28000.00, Recommendations: 'Excellent achieved savings goal. Consolidate liquid accounts into dynamic monthly auto-investing sweep accounts.', ConfidenceScore: 96.00 },
    { TwinID: 9, UserID: 9, SimCategory: 'HIGH_RISK_OPPORTUNITY', TwinBalance: 390000.00, ForecastedGrowth: 52000.00, Recommendations: 'Redirectcult.fit and gym allocations to liquid equity stock SIPs. Diversify Groww portfolio assets.', ConfidenceScore: 87.50 },
    { TwinID: 10, UserID: 10, SimCategory: 'BUDGET_OPTIMIZER', TwinBalance: 112000.00, ForecastedGrowth: 10500.00, Recommendations: 'Groceries and fuel are optimized. Consider carpooling to save HP SUV fuel cost. Transfer ₹20K surplus to FD.', ConfidenceScore: 91.00 }
  ] as FinancialTwin[],

  Reports: [
    { ReportID: 1, UserID: 1, ReportType: 'MONTHLY_AUDIT', GenerationDate: '2026-06-30', SummaryNotes: 'Financial shadow replica generated. Real savings matched 98.2% forecast. High safety rating.', IsApproved: true },
    { ReportID: 2, UserID: 2, ReportType: 'INVESTMENT_STRATEGY', GenerationDate: '2026-06-30', SummaryNotes: 'Portfolio volatility detected due to aggressive equity weightage. Recommended defensive assets.', IsApproved: true },
    { ReportID: 3, UserID: 3, ReportType: 'LOAN_PREPAYMENT_ADVISORY', GenerationDate: '2026-06-29', SummaryNotes: 'Comprehensive home loan interest amortization breakdown. Proposes ₹10,000 extra monthly principal payment.', IsApproved: true },
    { ReportID: 4, UserID: 4, ReportType: 'BUDGET_PERFORMANCE', GenerationDate: '2026-06-28', SummaryNotes: 'Review of monthly spending thresholds. General category budget targets successfully maintained.', IsApproved: true },
    { ReportID: 5, UserID: 5, ReportType: 'WEALTH_VALUATION', GenerationDate: '2026-06-30', SummaryNotes: 'Quarterly asset revaluation report across physical and digital crypto asset wallets.', IsApproved: true },
    { ReportID: 6, UserID: 6, ReportType: 'DEBT_DESTRUCTION_SCHEDULER', GenerationDate: '2026-06-27', SummaryNotes: 'Special scheduler for personal loan closures. Goal: Debt free status by September 2026.', IsApproved: true },
    { ReportID: 7, UserID: 7, ReportType: 'CRITICAL_RISK_AUDIT', GenerationDate: '2026-06-28', SummaryNotes: 'URGENT advisory on loan outstanding versus disposable income thresholds. Demands budget cutbacks.', IsApproved: true },
    { ReportID: 8, UserID: 8, ReportType: 'GOAL_ACHIEVEMENT_CERTIFICATE', GenerationDate: '2026-06-29', SummaryNotes: 'Audit of Daughter Wedding Fund. Confirms 100% target coverage achieved successfully.', IsApproved: true },
    { ReportID: 9, UserID: 9, ReportType: 'SPECULATIVE_RISK_REPORT', GenerationDate: '2026-06-28', SummaryNotes: 'Analysis of high beta microcap investments and short term margin trading risks.', IsApproved: true },
    { ReportID: 10, UserID: 10, ReportType: 'SAVINGS_SWEEP_FEASIBILITY', GenerationDate: '2026-06-29', SummaryNotes: 'Feasibility report for automated savings sweep transfers from Canara/Baroda bank systems.', IsApproved: true }
  ] as Report[]
};

// 4. Stored Procedures definitions (SQL Syntax)
export const SQL_PROCEDURES = `
-- ==========================================
-- STORED PROCEDURES (MySQL Compatible)
-- ==========================================

DELIMITER $$

-- Procedure 1: RegisterNewTransaction
-- Inserts a transaction and auto-updates the respective account balance (Trigger simulation)
CREATE PROCEDURE RegisterNewTransaction (
    IN p_AccountID INT,
    IN p_Category VARCHAR(50),
    IN p_Amount DECIMAL(15, 2),
    IN p_Type ENUM('INFLOW', 'OUTFLOW'),
    IN p_Merchant VARCHAR(100),
    IN p_Description TEXT
)
BEGIN
    DECLARE v_CurrentBalance DECIMAL(15, 2);
    
    -- Insert transaction
    INSERT INTO Transactions (AccountID, Category, Amount, Type, TransactionDate, Merchant, Description)
    VALUES (p_AccountID, p_Category, p_Amount, p_Type, NOW(), p_Merchant, p_Description);
    
    -- Update corresponding account balance
    IF p_Type = 'INFLOW' THEN
        UPDATE Accounts SET Balance = Balance + p_Amount WHERE AccountID = p_AccountID;
    ELSE
        UPDATE Accounts SET Balance = Balance - p_Amount WHERE AccountID = p_AccountID;
    END IF;
END $$

-- Procedure 2: GetUserFinancialTwinData
-- Consolidates Real savings and Digital twin forecasting metrics
CREATE PROCEDURE GetUserFinancialTwinData (
    IN p_UserID INT
)
BEGIN
    SELECT 
        u.UserID, 
        u.Name, 
        u.MonthlyIncome,
        COALESCE(SUM(a.Balance), 0) AS RealSavingsBalance,
        ft.SimCategory AS TwinSimulationProfile,
        ft.TwinBalance AS ShadowTwinBalance,
        ft.ForecastedGrowth,
        ft.ConfidenceScore
    FROM Users u
    LEFT JOIN Accounts a ON u.UserID = a.UserID AND a.AccountType = 'SAVINGS'
    LEFT JOIN FinancialTwin ft ON u.UserID = ft.UserID
    WHERE u.UserID = p_UserID
    GROUP BY u.UserID, ft.SimCategory, ft.TwinBalance, ft.ForecastedGrowth, ft.ConfidenceScore;
END $$

-- Procedure 3: EvaluateRiskThresholds
-- Recomputes risk scores, debt-to-income and volatility benchmarks
CREATE PROCEDURE EvaluateRiskThresholds (
    IN p_UserID INT
)
BEGIN
    DECLARE v_TotalIncome DECIMAL(15, 2);
    DECLARE v_TotalDebtOutstanding DECIMAL(15, 2);
    DECLARE v_DTI DECIMAL(5, 2);
    DECLARE v_HealthScore INT;
    
    -- Fetch Monthly Income
    SELECT MonthlyIncome INTO v_TotalIncome FROM Users WHERE UserID = p_UserID;
    
    -- Fetch total outstanding loan amount
    SELECT COALESCE(SUM(OutstandingAmount), 0) INTO v_TotalDebtOutstanding FROM Loans WHERE UserID = p_UserID;
    
    -- Calculate Debt-to-Income percentage
    IF v_TotalIncome > 0 THEN
        SET v_DTI = (v_TotalDebtOutstanding / (v_TotalIncome * 12)) * 100;
    ELSE
        SET v_DTI = 0;
    END IF;
    
    -- Basic heuristic for financial credit score computation (300 to 850)
    IF v_DTI > 40 THEN
        SET v_HealthScore = 550;
    ELSEIF v_DTI BETWEEN 20 AND 40 THEN
        SET v_HealthScore = 700;
    ELSE
        SET v_HealthScore = 800;
    END IF;
    
    -- Upsert/Update score
    IF EXISTS (SELECT 1 FROM RiskScores WHERE UserID = p_UserID) THEN
        UPDATE RiskScores 
        SET FinancialHealthScore = v_HealthScore, DebtToIncomeRatio = v_DTI, LastUpdated = NOW()
        WHERE UserID = p_UserID;
    ELSE
        INSERT INTO RiskScores (UserID, FinancialHealthScore, DebtToIncomeRatio, VolatilityIndex, LastUpdated)
        VALUES (p_UserID, v_HealthScore, v_DTI, 2.50, NOW());
    END IF;
END $$

-- Procedure 4: GeneratePeriodicBudgetAudit
-- Evaluates budget consumption and flags exceeding thresholds
CREATE PROCEDURE GeneratePeriodicBudgetAudit (
    IN p_UserID INT,
    IN p_Month VARCHAR(15),
    IN p_Year INT
)
BEGIN
    -- Synchronize transaction totals with budget spent totals
    UPDATE Budgets b
    JOIN (
        SELECT a.UserID, t.Category, SUM(t.Amount) AS TotalSpent
        FROM Transactions t
        JOIN Accounts a ON t.AccountID = a.AccountID
        WHERE t.Type = 'OUTFLOW' AND MONTHNAME(t.TransactionDate) = p_Month AND YEAR(t.TransactionDate) = p_Year
        GROUP BY a.UserID, t.Category
    ) src ON b.UserID = src.UserID AND b.Category = src.Category
    SET b.SpentAmount = src.TotalSpent,
        b.Status = CASE 
            WHEN src.TotalSpent >= b.LimitAmount THEN 'EXCEEDED'
            WHEN src.TotalSpent >= (b.LimitAmount * 0.85) THEN 'WARNING'
            ELSE 'UNDER_LIMIT'
        END
    WHERE b.UserID = p_UserID AND b.Month = p_Month AND b.Year = p_Year;
    
    -- Return audit results
    SELECT BudgetID, Category, LimitAmount, SpentAmount, Status
    FROM Budgets
    WHERE UserID = p_UserID AND Month = p_Month AND Year = p_Year;
END $$

-- Procedure 5: ExecuteWhatIfTwinScenario
-- Simulates potential future wealth twins under conservative or aggressive compounding models
CREATE PROCEDURE ExecuteWhatIfTwinScenario (
    IN p_UserID INT,
    IN p_AdditionalMonthlySIP DECIMAL(15, 2),
    IN p_TargetYield DECIMAL(5, 2),
    IN p_Years INT
)
BEGIN
    DECLARE v_InitialTwinBalance DECIMAL(15, 2);
    DECLARE v_AccumulatedFutureValue DECIMAL(15, 2);
    DECLARE v_MonthlyRate DECIMAL(15, 6);
    DECLARE v_Months INT;
    DECLARE v_LoopCount INT DEFAULT 1;
    
    -- Get current digital twin balance
    SELECT TwinBalance INTO v_InitialTwinBalance FROM FinancialTwin WHERE UserID = p_UserID;
    
    SET v_Months = p_Years * 12;
    SET v_MonthlyRate = (p_TargetYield / 100) / 12;
    SET v_AccumulatedFutureValue = v_InitialTwinBalance;
    
    -- Compound monthly
    WHILE v_LoopCount <= v_Months DO
        SET v_AccumulatedFutureValue = (v_AccumulatedFutureValue + p_AdditionalMonthlySIP) * (1 + v_MonthlyRate);
        SET v_LoopCount = v_LoopCount + 1;
    END WHILE;
    
    -- Return simulation projection row
    SELECT 
        p_UserID AS UserID,
        p_Years AS ProjectionYears,
        v_InitialTwinBalance AS PresentValue,
        v_AccumulatedFutureValue AS ForecastedTwinValue,
        (v_AccumulatedFutureValue - v_InitialTwinBalance) AS InterestEarned,
        p_TargetYield AS AssumedYield
    AS SIM_RESULT;
END $$

DELIMITER ;
`;

// 5. Triggers definitions (SQL Syntax)
export const SQL_TRIGGERS = `
-- ==========================================
-- DATABASE TRIGGERS (MySQL Compatible)
-- ==========================================

DELIMITER $$

-- Trigger 1: TRG_UpdateBalanceOnTransaction
-- Automatically adjusts account balance whenever a transaction gets registered
CREATE TRIGGER TRG_UpdateBalanceOnTransaction
AFTER INSERT ON Transactions
FOR EACH ROW
BEGIN
    IF NEW.Type = 'INFLOW' THEN
        UPDATE Accounts 
        SET Balance = Balance + NEW.Amount 
        WHERE AccountID = NEW.AccountID;
    ELSE
        UPDATE Accounts 
        SET Balance = Balance - NEW.Amount 
        WHERE AccountID = NEW.AccountID;
    END IF;
END $$

-- Trigger 2: TRG_AuditBudgetOnTransaction
-- Automatically updates matching budget total spent and updates warning flags
CREATE TRIGGER TRG_AuditBudgetOnTransaction
AFTER INSERT ON Transactions
FOR EACH ROW
BEGIN
    DECLARE v_UserID INT;
    DECLARE v_Month VARCHAR(15);
    DECLARE v_Year INT;
    
    -- Retrieve UserID and Date breakdown from transaction
    SELECT UserID INTO v_UserID FROM Accounts WHERE AccountID = NEW.AccountID;
    SET v_Month = MONTHNAME(NEW.TransactionDate);
    SET v_Year = YEAR(NEW.TransactionDate);
    
    -- If transaction is Outflow and matches a planned budget category, update spent
    IF NEW.Type = 'OUTFLOW' THEN
        UPDATE Budgets 
        SET SpentAmount = SpentAmount + NEW.Amount,
            Status = CASE 
                WHEN (SpentAmount + NEW.Amount) >= LimitAmount THEN 'EXCEEDED'
                WHEN (SpentAmount + NEW.Amount) >= (LimitAmount * 0.85) THEN 'WARNING'
                ELSE 'UNDER_LIMIT'
            END
        WHERE UserID = v_UserID 
          AND Category = NEW.Category 
          AND Month = v_Month 
          AND Year = v_Year;
    END IF;
END $$

-- Trigger 3: TRG_CascadeAccountDeletion
-- Writes a security audit log statement to simulated syslogs upon account termination
CREATE TRIGGER TRG_CascadeAccountDeletion
BEFORE DELETE ON Accounts
FOR EACH ROW
BEGIN
    -- Prevent deleting accounts with positive balance to avoid loss of funds
    IF OLD.Balance > 0 THEN
        SIGNAL SQLSTATE '45000' 
        SET MESSAGE_TEXT = 'Forced Abort: Cannot delete an active account with a positive cash balance.';
    END IF;
END $$

-- Trigger 4: TRG_SyncRiskOnNewLoan
-- Forces risk assessment recalibration when a new debt obligation is created
CREATE TRIGGER TRG_SyncRiskOnNewLoan
AFTER INSERT ON Loans
FOR EACH ROW
BEGIN
    -- This trigger simulates invoking the EvaluateRiskThresholds procedure log
    -- Real MySQL triggers cannot execute CALL within AFTER INSERT directly if it updates the same table,
    -- but they can write to an audit log table or trigger calculations
    UPDATE RiskScores 
    SET VolatilityIndex = VolatilityIndex + 0.50
    WHERE UserID = NEW.UserID;
END $$

-- Trigger 5: TRG_VerifyInvestmentThreshold
-- Validates that current asset valuation doesn't crash below zero
CREATE TRIGGER TRG_VerifyInvestmentThreshold
BEFORE UPDATE ON Investments
FOR EACH ROW
BEGIN
    IF NEW.CurrentValue < 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Transaction Rejected: Investment Current Value cannot be negative.';
    END IF;
END $$

DELIMITER ;
`;

// 6. SQL Views definitions
export const SQL_VIEWS = `
-- ==========================================
-- SQL VIEWS (MySQL Compatible)
-- ==========================================

-- View 1: ConsolidatedUserProfileView
-- Aggregates total real balance, total investments, and active loan liability per user
CREATE OR REPLACE VIEW ConsolidatedUserProfileView AS
SELECT 
    u.UserID,
    u.Name,
    u.Email,
    u.MonthlyIncome,
    COALESCE((SELECT SUM(Balance) FROM Accounts WHERE UserID = u.UserID AND AccountType != 'LOAN'), 0) AS ActiveBankBalance,
    COALESCE((SELECT SUM(CurrentValue) FROM Investments WHERE UserID = u.UserID), 0) AS TotalInvestmentValue,
    COALESCE((SELECT SUM(OutstandingAmount) FROM Loans WHERE UserID = u.UserID), 0) AS TotalDebtLiability,
    rs.FinancialHealthScore AS CreditRating,
    ft.SimCategory AS TwinPersona
FROM Users u
LEFT JOIN RiskScores rs ON u.UserID = rs.UserID
LEFT JOIN FinancialTwin ft ON u.UserID = ft.UserID;

-- View 2: CriticalBudgetDeficitsView
-- Highlights users whose budgets have warnings or are completely blown
CREATE OR REPLACE VIEW CriticalBudgetDeficitsView AS
SELECT 
    b.BudgetID,
    u.Name AS UserName,
    b.Category,
    b.LimitAmount,
    b.SpentAmount,
    (b.LimitAmount - b.SpentAmount) AS DeficitSurplus,
    ROUND((b.SpentAmount / b.LimitAmount) * 100, 2) AS ConsumptionPercentage,
    b.Month,
    b.Status
FROM Budgets b
JOIN Users u ON b.UserID = u.UserID
WHERE b.Status IN ('WARNING', 'EXCEEDED');

-- View 3: HighPerformerInvestmentsView
-- Filters investment assets yielding more than 12% per annum
CREATE OR REPLACE VIEW HighPerformerInvestmentsView AS
SELECT 
    i.InvestmentID,
    u.Name AS InvestorName,
    i.AssetType,
    i.AssetName,
    i.PrincipalAmount,
    i.CurrentValue,
    (i.CurrentValue - i.PrincipalAmount) AS CapitalGain,
    i.AnnualYield
FROM Investments i
JOIN Users u ON i.UserID = u.UserID
WHERE i.AnnualYield >= 12.00
ORDER BY i.AnnualYield DESC;

-- View 4: RiskAssessmentLeagueView
-- Ranks users based on their debt exposures and financial health scores
CREATE OR REPLACE VIEW RiskAssessmentLeagueView AS
SELECT 
    rs.RiskID,
    u.Name AS UserName,
    u.MonthlyIncome,
    rs.FinancialHealthScore,
    rs.DebtToIncomeRatio,
    rs.VolatilityIndex,
    CASE 
        WHEN rs.FinancialHealthScore >= 750 AND rs.DebtToIncomeRatio <= 20 THEN 'EXCELLENT / LOW RISK'
        WHEN rs.FinancialHealthScore >= 650 AND rs.DebtToIncomeRatio <= 35 THEN 'MODERATE / STABLE'
        ELSE 'CRITICAL / DEBT THREAT'
    END AS RiskStance
FROM RiskScores rs
JOIN Users u ON rs.UserID = u.UserID;

-- View 5: FinancialTwinShadowReconciliationView
-- Side-by-side assessment of real bank assets against digital twin forecasts
CREATE OR REPLACE VIEW FinancialTwinShadowReconciliationView AS
SELECT 
    ft.TwinID,
    u.Name AS UserName,
    ft.SimCategory AS ShadowArchetype,
    COALESCE(SUM(a.Balance), 0) AS RealLiquidFunds,
    ft.TwinBalance AS TwinForecastedBalance,
    (ft.TwinBalance - COALESCE(SUM(a.Balance), 0)) AS ForecastingDeviation,
    ft.ConfidenceScore,
    ft.Recommendations
FROM FinancialTwin ft
JOIN Users u ON ft.UserID = u.UserID
LEFT JOIN Accounts a ON u.UserID = a.UserID AND a.AccountType = 'SAVINGS'
GROUP BY ft.TwinID, u.Name, ft.SimCategory, ft.TwinBalance, ft.ConfidenceScore, ft.Recommendations;
`;

// 7. Structured 30 Analytical SQL Queries
export const SQL_QUERIES_LIST = [
  {
    id: 1,
    title: 'Query 1: Fetch Full User Registry with Demographics',
    description: 'Retrieves all registered students/users along with incomes and risk profiles.',
    query: `SELECT UserID, Name, Email, RiskAppetite, MonthlyIncome, State FROM Users ORDER BY UserID;`
  },
  {
    id: 2,
    title: 'Query 2: High Inflow Users with Monthly Salary Greater than ₹1,00,000',
    description: 'Filters elite tier high income users in Indian rupees.',
    query: `SELECT Name, MonthlyIncome, State FROM Users WHERE MonthlyIncome >= 100000.00;`
  },
  {
    id: 3,
    title: 'Query 3: Count of Users Grouped by Risk Appetite',
    description: 'Groups demographic profiles to assess conservative/aggressive allocations.',
    query: `SELECT RiskAppetite, COUNT(UserID) AS TotalUsers, AVG(MonthlyIncome) AS AverageIncome FROM Users GROUP BY RiskAppetite;`
  },
  {
    id: 4,
    title: 'Query 4: Join Users and Accounts to List Bank Balance Breakdown',
    description: 'Inner joins Users with active financial accounts showing current liquid reserves.',
    query: `SELECT u.Name, a.BankName, a.AccountType, a.Balance FROM Users u JOIN Accounts a ON u.UserID = a.UserID;`
  },
  {
    id: 5,
    title: 'Query 5: Retrieve Total Net Liquid Worth Across All Accounts Per User',
    description: 'Computes total cumulative savings balance grouped by user.',
    query: `SELECT u.Name, SUM(a.Balance) AS NetLiquidCash FROM Users u JOIN Accounts a ON u.UserID = a.UserID GROUP BY u.UserID, u.Name ORDER BY NetLiquidCash DESC;`
  },
  {
    id: 6,
    title: 'Query 6: Locate Users with Active Debt/Loan Balances',
    description: 'Finds accounts holding negative balances representing loan outstanding liabilities.',
    query: `SELECT u.Name, a.BankName, a.Balance FROM Users u JOIN Accounts a ON u.UserID = a.UserID WHERE a.AccountType = 'LOAN';`
  },
  {
    id: 7,
    title: 'Query 7: Select All Transactions Linked with Tanguturu Someswari (UserID 1)',
    description: 'Lists complete physical financial transaction history for student twin User ID 1.',
    query: `SELECT t.TransactionID, t.Category, t.Amount, t.Type, t.TransactionDate, t.Merchant FROM Transactions t JOIN Accounts a ON t.AccountID = a.AccountID WHERE a.UserID = 1 ORDER BY t.TransactionDate DESC;`
  },
  {
    id: 8,
    title: 'Query 8: Aggregate Outflows Grouped by Categories for Monthly Budget Audit',
    description: 'Aggregates outgoing debits per distinct spending category.',
    query: `SELECT Category, SUM(Amount) AS TotalExpense, COUNT(TransactionID) AS Frequency FROM Transactions WHERE Type = 'OUTFLOW' GROUP BY Category ORDER BY TotalExpense DESC;`
  },
  {
    id: 9,
    title: 'Query 9: Subquery to Fetch Users Who Have Blown At Least One Budget',
    description: 'Finds Users associated with a status of EXCEEDED in the Budgets table.',
    query: `SELECT Name, Email FROM Users WHERE UserID IN (SELECT DISTINCT UserID FROM Budgets WHERE Status = 'EXCEEDED');`
  },
  {
    id: 10,
    title: 'Query 10: Identify Highest Single Outflow Transaction and Merchant',
    description: 'Finds the most heavy outflow event in June 2026.',
    query: `SELECT AccountID, Category, Amount, Merchant, TransactionDate FROM Transactions WHERE Type = 'OUTFLOW' ORDER BY Amount DESC LIMIT 1;`
  },
  {
    id: 11,
    title: 'Query 11: Portfolio Investment Revaluation Summary',
    description: 'Lists current valuation, yields, and calculated capital gains for asset portfolios.',
    query: `SELECT u.Name, i.AssetName, i.PrincipalAmount, i.CurrentValue, (i.CurrentValue - i.PrincipalAmount) AS CapitalGains FROM Investments i JOIN Users u ON i.UserID = u.UserID;`
  },
  {
    id: 12,
    title: 'Query 12: Calculate Return on Investment Yield Percentage',
    description: 'Determines the percentage increase in asset values compared to initial principals.',
    query: `SELECT AssetName, ROUND(((CurrentValue - PrincipalAmount) / PrincipalAmount) * 100, 2) AS GrowthPercentage FROM Investments;`
  },
  {
    id: 13,
    title: 'Query 13: Users with Debt-to-Income Ratios Exceeding 30%',
    description: 'Leverages Risk Scores to expose financially overleveraged users needing emergency intervention.',
    query: `SELECT u.Name, rs.DebtToIncomeRatio, rs.FinancialHealthScore FROM Users u JOIN RiskScores rs ON u.UserID = rs.UserID WHERE rs.DebtToIncomeRatio > 30.00;`
  },
  {
    id: 14,
    title: 'Query 14: Average Financial Health Score by Risk Appetite',
    description: 'Performs a double join grouping to inspect credit wellness of risk personas.',
    query: `SELECT u.RiskAppetite, AVG(rs.FinancialHealthScore) AS AvgCreditRating FROM Users u JOIN RiskScores rs ON u.UserID = rs.UserID GROUP BY u.RiskAppetite;`
  },
  {
    id: 15,
    title: 'Query 15: Retrieve Digital Twin Forecasts with over 90% Confidence Scores',
    description: 'Queries simulated shadows where AI recommendations hold highest precision metrics.',
    query: `SELECT u.Name, ft.SimCategory, ft.TwinBalance, ft.ConfidenceScore FROM FinancialTwin ft JOIN Users u ON ft.UserID = u.UserID WHERE ft.ConfidenceScore >= 90.00;`
  },
  {
    id: 16,
    title: 'Query 16: List Active Savings Goals and Goal Progress Percentages',
    description: 'Computes completion benchmarks across emergency and lifestyle goals.',
    query: `SELECT GoalName, TargetAmount, CurrentAmount, ROUND((CurrentAmount / TargetAmount) * 100, 2) AS ProgressPercentage FROM SavingsGoals WHERE Status = 'IN_PROGRESS';`
  },
  {
    id: 17,
    title: 'Query 17: Inner Join to Reconcile Blown Budgets with User Monthly Income',
    description: 'Analyzes if excessive budget thresholds are driven by low income bounds.',
    query: `SELECT u.Name, b.Category, b.LimitAmount, b.SpentAmount, u.MonthlyIncome FROM Budgets b JOIN Users u ON b.UserID = u.UserID WHERE b.SpentAmount > b.LimitAmount;`
  },
  {
    id: 18,
    title: 'Query 18: Total Loan EMI Commitments Per User',
    description: 'Sums outstanding loan EMI obligations due monthly across borrowers.',
    query: `SELECT u.Name, SUM(l.EmiAmount) AS TotalMonthlyEmiLiability FROM Loans l JOIN Users u ON l.UserID = u.UserID GROUP BY u.UserID, u.Name;`
  },
  {
    id: 19,
    title: 'Query 19: Count of Active Transactions Categorized by Payment Category',
    description: 'Counts transaction volume per spending bucket to optimize twin forecasts.',
    query: `SELECT Category, COUNT(*) AS TransactionVolume FROM Transactions GROUP BY Category ORDER BY TransactionVolume DESC;`
  },
  {
    id: 20,
    title: 'Query 20: Subquery matching users who have completed their Savings Goals',
    description: 'Finds users who have fully achieved their targets.',
    query: `SELECT Name, Email FROM Users WHERE UserID IN (SELECT DISTINCT UserID FROM SavingsGoals WHERE Status = 'ACHIEVED');`
  },
  {
    id: 21,
    title: 'Query 21: Financial Twin Projection Discrepancies (Real vs Virtual Shadow Balance)',
    description: 'Measures standard deviation gap between actual bank savings and AI generated twin balances.',
    query: `SELECT u.Name, SUM(a.Balance) AS RealBalance, ft.TwinBalance AS ShadowTwinBalance, (ft.TwinBalance - SUM(a.Balance)) AS DiscrepancyValue FROM Users u JOIN Accounts a ON u.UserID = a.UserID JOIN FinancialTwin ft ON u.UserID = ft.UserID WHERE a.AccountType = 'SAVINGS' GROUP BY u.UserID, u.Name, ft.TwinBalance;`
  },
  {
    id: 22,
    title: 'Query 22: High Yield Assets Volatility Audit',
    description: 'Matches investments yielding above 15% against the user\'s registered credit health indexes.',
    query: `SELECT i.AssetName, i.AnnualYield, r.VolatilityIndex FROM Investments i JOIN RiskScores r ON i.UserID = r.UserID WHERE i.AnnualYield > 15.00;`
  },
  {
    id: 23,
    title: 'Query 23: Retrieve Monthly Audit Reports Approved for Release',
    description: 'Finds verified audit trails generated on June 30th.',
    query: `SELECT r.ReportID, u.Name, r.ReportType, r.SummaryNotes FROM Reports r JOIN Users u ON r.UserID = u.UserID WHERE r.IsApproved = TRUE;`
  },
  {
    id: 24,
    title: 'Query 24: Aggregate Total Interest Obligations Due Across Active Home Loans',
    description: 'Selects aggregate metrics on heavy capital lending interest benchmarks.',
    query: `SELECT LoanType, AVG(InterestRate) AS AverageInterestRate, SUM(OutstandingAmount) AS CumulativeLiability FROM Loans GROUP BY LoanType;`
  },
  {
    id: 25,
    title: 'Query 25: Find Users Who Have Not Defined Any Savings Goals Yet',
    description: 'Executes a LEFT EXCLUDING JOIN to isolate disengaged users requiring savings nudges.',
    query: `SELECT u.Name, u.Email FROM Users u LEFT JOIN SavingsGoals sg ON u.UserID = sg.UserID WHERE sg.GoalID IS NULL;`
  },
  {
    id: 26,
    title: 'Query 26: List the Top 3 Highest Balance Accounts Across the Platform',
    description: 'Queries wealthiest accounts in Indian Rupees.',
    query: `SELECT u.Name, a.BankName, a.Balance, a.AccountType FROM Accounts a JOIN Users u ON a.UserID = u.UserID ORDER BY a.Balance DESC LIMIT 3;`
  },
  {
    id: 27,
    title: 'Query 27: Correlated Subquery to find Transactions Exceeding User Average Spent',
    description: 'Identifies spikes and abnormal transaction spikes per account.',
    query: `SELECT t1.TransactionID, t1.AccountID, t1.Amount, t1.Category FROM Transactions t1 WHERE t1.Amount > (SELECT AVG(t2.Amount) FROM Transactions t2 WHERE t2.AccountID = t1.AccountID AND t2.Type = 'OUTFLOW');`
  },
  {
    id: 28,
    title: 'Query 28: Aggregate Income vs Total Spent in June 2026',
    description: 'Drawn to calculate general household saving ratios.',
    query: `SELECT u.Name, u.MonthlyIncome, COALESCE(SUM(t.Amount), 0) AS TotalJuneExpenses FROM Users u JOIN Accounts a ON u.UserID = a.UserID LEFT JOIN Transactions t ON a.AccountID = t.AccountID AND t.Type = 'OUTFLOW' AND t.TransactionDate LIKE '2026-06%' GROUP BY u.UserID, u.Name, u.MonthlyIncome;`
  },
  {
    id: 29,
    title: 'Query 29: Count of Closed or Suspended Accounts',
    description: 'Monitors operations health and customer account retention ratios.',
    query: `SELECT Status, COUNT(*) AS AccountVolume FROM Accounts GROUP BY Status;`
  },
  {
    id: 30,
    title: 'Query 30: Detailed Reconciliation of Financial Shadow Recommendations',
    description: 'Compiles active recommendations and security scores across critical risk users.',
    query: `SELECT u.Name, ft.Recommendations, rs.FinancialHealthScore FROM Users u JOIN FinancialTwin ft ON u.UserID = ft.UserID JOIN RiskScores rs ON u.UserID = rs.UserID WHERE rs.FinancialHealthScore < 700;`
  }
];
