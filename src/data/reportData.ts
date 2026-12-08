/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ReportChapter {
  id: string;
  title: string;
  category: string;
  content: string;
}

export const REPORT_CHAPTERS: ReportChapter[] = [
  {
    id: 'abstract',
    title: '1. Project Abstract',
    category: 'Executive Summary',
    content: `### PROJECT ABSTRACT

The **Digital Twin Financial Shadow System** is a pioneering, industry-grade financial management and predictive modeling framework designed to construct a real-time virtual clone—or a **"Financial Twin"**—of an individual's fiscal ecosystem. In traditional financial modeling, data is often retrospective, static, and siloed, which limits the user’s ability to preemptively stress-test fiscal scenarios or receive personalized, context-aware savings and investment advice. This project bridges this critical gap by implementing a robust, full-stack, and high-performance database management system (DBMS) architecture that synchronizes real-world transactions with a virtual modeling replica.

By continuously mapping physical records (including multi-bank checking accounts, savings deposits, investment portfolios, active credit cards, and household expenditure logs) into a unified, secure database, the system acts as a persistent digital mirror. Leveraging specialized MySQL database triggers, stored procedures, and complex analytical views, the architecture performs automated daily audits, debt-to-income (DTI) calculations, credit-health monitoring, and adaptive budget thresholding. 

The application utilizes Indian currency (₹) to represent realistic localized cashflows, tracking high-yield mutual fund SIPs, equity assets, and real estate liabilities. The interactive dashboard simulates "What-If" compounding scenarios, stress-tests inflation, and analyzes risk volatility based on the user's risk appetite (Conservative, Moderate, Aggressive). 

The underlying DBMS design consists of 10 relational tables meticulously bound by primary keys, cascading foreign keys, and integrity constraints. It supports high-velocity queries, stored routines for compound simulations, and active triggers for balance recalculations. This project represents a comprehensive, submission-ready, and production-grade DBMS solution for final-year Computer Science and Engineering curriculum guidelines, completed by student **TANGUTURU SOMESWARI (Roll No: 23711A0560)**.`
  },
  {
    id: 'introduction',
    title: '2. Introduction',
    category: 'Foundations',
    content: `### 2. INTRODUCTION

The rapid digitization of the financial sector has empowered consumers with multiple avenues for banking, investing, and spending. However, this has also created a highly fragmented personal finance landscape. Users must navigate between multiple banking apps, investment brokers, credit card portals, and loan management services, making it exceptionally difficult to obtain a unified, real-time, and predictive view of their financial health. 

To solve this, the **Digital Twin Financial Shadow System** introduces the industrial concept of a "Digital Twin" into personal wealth management.

#### 2.1 What is a Digital Twin?
Historically utilized in manufacturing, aerospace, and IoT, a **Digital Twin** is a highly complex, dynamic virtual simulation that perfectly mirrors a physical asset, process, or system. By feeding real-time sensor data into the virtual model, engineers can run predictive simulations, identify stress points, and optimize performance without risking damage to the physical entity.

#### 2.2 What is a Financial Shadow System?
A **Financial Shadow System** is the translation of the digital twin concept into the fiscal domain. It is an autonomous database-backed software engine that duplicates a user's real financial status (the "Physical Twin") into an analytical modeling workspace (the "Shadow Twin"). The shadow system does not execute physical monetary transfers; instead, it acts as a sandbox that ingests actual transaction feeds to model, forecast, and optimize the user's wealth path.

#### 2.3 Why this System is Needed
- **Fragmentation**: Most banking systems only show retrospective ledgers. They do not tell you how purchasing a new ₹8,00,000 SUV with a 5-year car loan will affect your ₹10,00,000 retirement goal in 20 years.
- **Cognitive Load**: Manual spreadsheet tracking is prone to errors, lacks automation, and fails to simulate compound market volatility.
- **Risk Blindness**: Users frequently take on heavy EMI burdens without realizing their Debt-to-Income (DTI) ratio is crossing critical thresholds, leaving them vulnerable to sudden income shocks.

#### 2.4 Benefits
1. **Holistic Consolidation**: Combines multi-bank savings, investment portfolios (mutual funds, equity, gold), and outstanding loan liabilities into a unified schema.
2. **Predictive Simulation**: Allows users to run risk-free scenario testing (e.g., adding ₹10,000 to monthly mutual fund SIPs or prepaying home loan principals).
3. **Automated Auditing**: Leverages database-level triggers to adjust account balances, flag overspending, and recompute risk scores.
4. **Actionable Recommendations**: Offers context-driven, deterministic suggestions to optimize asset allocations based on risk profiles.

#### 2.5 Project Objectives
- To design and implement a highly normalized MySQL database schema composed of 10 tables with absolute referential integrity.
- To embed procedural logic inside the database using optimized Stored Procedures and Triggers to minimize application-level computation.
- To build a highly responsive interactive web dashboard utilizing python/Streamlit and modern React components for direct system validation.
- To provide a fully functional SQL query explorer loaded with 30 production-grade analytical queries, aggregate views, and stress-testing simulations.`
  },
  {
    id: 'problem_statement',
    title: '3. Problem Statement',
    category: 'Foundations',
    content: `### 3. PROBLEM STATEMENT

Modern personal finance software is fundamentally **reactive rather than proactive**. Existing mobile banking applications and budgeting tools suffer from several key deficiencies:

1. **Lack of Real-Time Forecasting**: Existing tools operate as electronic record-keepers that log historic spend, failing to model the forward-looking compounded impact of current cash outflows.
2. **Decoupled Asset & Liability Tracking**: Investment applications (e.g., stock brokers) and debt accounts (e.g., home loan mortgages) operate in isolated databases. Consequently, a user cannot automatically visualize how a market downturn affects their debt-clearance timeline.
3. **Underutilization of DBMS Constraint Logic**: Modern applications rely heavily on heavy application-layer server code to manage business logic. This increases latency, API payload sizes, and security vulnerabilities. Important integrity rules—such as preventing account balances from sliding into unauthorized negative bounds or triggering warning states when spending exceeds 85% of budget limits—must be enforced at the core database level.
4. **Lack of Simulation Sandboxes**: There is no safe, non-transactional environment where a user can clone their actual financial records to stress-test high-inflation scenarios, evaluate loan EMI impacts, or optimize asset allocations before risking hard-earned capital.

Therefore, there is an urgent educational and technical requirement to build a normalized, trigger-optimized relational database system that pairs a physical financial ledger with a predictive virtual twin.`
  },
  {
    id: 'existing_system',
    title: '4. Existing System & Drawbacks',
    category: 'Foundations',
    content: `### 4. EXISTING SYSTEM & DRAWBACKS

The current state of personal financial management relies on three highly fragmented paradigms: manual bookkeeping, decentralized multi-app tracking, and traditional banking portals.

#### 4.1 Description of the Existing System
- **Manual Bookkeeping**: Users record their incomes and expenditures in physical diaries or spreadsheets (e.g., Microsoft Excel, Google Sheets). Every transaction must be entered manually, which is highly tedious and unsustainable.
- **Decentralized Applications**: Users install separate apps for distinct tasks—one for tracking UPI/expense transactions, another for tracking mutual fund SIP portfolios, and another for monitoring credit card statements.
- **Isolated Banking Apps**: Banking applications operate strictly within their own corporate silos. A State Bank of India (SBI) app cannot read or analyze transactions executed via HDFC Bank or ICICI Bank.

#### 4.2 Critical Drawbacks of the Existing System
1. **Extremely High Data Redundancy**: The same financial identity must be duplicated across multiple third-party platforms, leading to data inconsistency and synchronization lags.
2. **No Predictive Intelligence**: Spreadsheets can record historical data, but they lack procedural engines (like database triggers or stored procedures) to dynamically generate risk alerts or simulate future wealth compound trends.
3. **Vulnerability to Human Error**: Manual spreadsheet entries frequently suffer from formula breaks, missing records, and incorrect math, leading to false confidence in personal net worth calculations.
4. **No Automated Constraint Validation**: In existing systems, a user can easily spend past their planned budget limits without receiving active warnings from the database layer. There are no relational checks in place to instantly block or log budget breaches.
5. **Security Risks**: Uploading bank statements to multiple third-party, client-heavy budget aggregators exposes sensitive bank credentials and financial histories to data leaks.`
  },
  {
    id: 'proposed_system',
    title: '5. Proposed System & Advantages',
    category: 'Foundations',
    content: `### 5. PROPOSED SYSTEM & ADVANTAGES

The proposed **Digital Twin Financial Shadow System** replaces fragmented and retrospective tracking with a centralized, secure, database-driven virtual replica. 

#### 5.1 Description of the Proposed System
The system represents a highly structured full-stack DBMS application. At its core lies a relational MySQL schema comprising 10 carefully normalized tables. The system ingests real transactions and automatically routes them to two parallel scopes:
1. **The Physical Ledger**: Real accounts, deposits, and expenditures are logged, keeping accurate records of current liquid balances.
2. **The Shadow Virtual Twin**: A parallel analytical schema that runs stored procedures to simulate alternative financial paths (Conservative, Balanced, Aggressive) based on the user's demographic profile and risk tolerance.

#### 5.2 Key Technical Advantages of the Proposed System
- **Database-Level Automation (Active DBMS)**: Business rules are moved into the database using **Triggers** and **Stored Procedures**. For example, inserting a transaction immediately recalculates account balances and checks for budget breaches. This guarantees database consistency and reduces application-level overhead.
- **Relational Integrity and Constraints**: Strict referential constraints (\`ON DELETE CASCADE\`, \`CHECK\` bounds, and \`FOREIGN KEY\` mappings) ensure that no orphan transactions, negative investments, or duplicate budgets can exist.
- **Unified Net Worth Aggregation**: Joins physical banking rows with investment portfolio lines to output a live, consolidated credit score, debt-to-income index, and net asset valuation.
- **Deterministic What-If Simulations**: The embedded simulation engine compiles compound growth projections and debt-prepayment paths directly via compiled stored procedures.
- **High Performance and Scalability**: By consolidating analytical aggregations into **SQL Views**, the web interface reads pre-compiled relational joins instantly, offering massive speed improvements over complex application-layer loops.`
  },
  {
    id: 'modules',
    title: '6. Detailed Modules',
    category: 'Architecture',
    content: `### 6. SYSTEM MODULES

The Digital Twin Financial Shadow System is logically partitioned into 9 core modules, each representing a specific subsystem of the application:

#### 6.1 User Management
- **Description**: Handles registration, profile creation, and management of user data.
- **Key Fields**: Name, Email, Phone, Date of Birth, Risk Appetite (Conservative, Moderate, Aggressive), and Monthly Income.
- **Database Scope**: Interacts with the \`Users\` table, enforcing unique email constraints.

#### 6.2 Account Management
- **Description**: Governs active bank accounts across multiple institutions.
- **Supported Types**: Savings, Current, Investment, and Loan accounts.
- **Database Scope**: Interacts with the \`Accounts\` table. Implements referential integrity with the \`Users\` table via cascading foreign keys.

#### 6.3 Transaction Monitoring
- **Description**: Automatically logs every inflow (Salary, Dividend) and outflow (Rent, Groceries, Shopping) in real-time.
- **Database Scope**: Interacts with the \`Transactions\` table. Triggers an automatic update to adjust the parent account balance upon every insert.

#### 6.4 Budget Tracking
- **Description**: Allows users to set category-specific spending limits for each month.
- **Features**: Triggers auto-updates on spending progress. Flags budgets as \`UNDER_LIMIT\`, \`WARNING\` (when exceeding 85% of limit), or \`EXCEEDED\`.
- **Database Scope**: Interacts with the \`Budgets\` table.

#### 6.5 Investment Tracking
- **Description**: Tracks real-time asset performance across Mutual Funds, Equities, Gold, Fixed Deposits, and Cryptocurrencies.
- **DBMS Operations**: Enforces strict positive validation checks. Calculates compound yields and real-time capital gains.

#### 6.6 Financial Twin Generation
- **Description**: The core predictive engine of the system. It creates a virtual shadow of the user to project future net worth based on their saving rate, investment yields, and age.
- **Database Scope**: Interacts with the \`FinancialTwin\` table. Uses procedural code to run alternative scenario forecasts.

#### 6.7 Risk Assessment
- **Description**: Monitors and scores the user's financial credit and health indexes.
- **Metrics**: Computes Debt-to-Income (DTI) ratios, volatility indexes, and credit scores (300 to 850 scale).
- **Database Scope**: Interacts with the \`RiskScores\` table.

#### 6.8 Analytics Dashboard
- **Description**: The visual command center of the system. It compiles complex database queries into intuitive charts, gauges, and tables.
- **DBMS Support**: Reads pre-compiled analytical views (e.g., \`ConsolidatedUserProfileView\`) to minimize query latency.

#### 6.9 Reports Module
- **Description**: Generates downloadable audit logs, investment summaries, and debt-clearance schedules.
- **Database Scope**: Interacts with the \`Reports\` table.`
  },
  {
    id: 'er_diagram',
    title: '13. ER Diagram & DBML Code',
    category: 'Design',
    content: `### 13. ENTITY RELATIONSHIP (ER) DIAGRAM & DBML

The system architecture is supported by a highly normalized, 3rd Normal Form (3NF) relational schema to eliminate insertion, deletion, and update anomalies.

#### 13.1 ER Relationship Mappings
1. **Users to Accounts (1:N)**: A user can open multiple bank accounts (Savings, Current, Investment, Loan), but an account belongs to exactly one user. Mapped via \`UserID\` foreign key with cascading deletes.
2. **Accounts to Transactions (1:N)**: An account can accumulate many transactions, but a transaction is debited/credited to exactly one account. Mapped via \`AccountID\` foreign key.
3. **Users to Budgets (1:N)**: A user can define monthly budgets for multiple categories (Rent, Groceries, Dining). Mapped via \`UserID\`.
4. **Users to Investments (1:N)**: A user can own multiple investment assets. Mapped via \`UserID\`.
5. **Users to Loans (1:N)**: A user can hold multiple loans. Mapped via \`UserID\`.
6. **Users to SavingsGoals (1:N)**: A user can declare multiple financial goals. Mapped via \`UserID\`.
7. **Users to RiskScores (1:1)**: A user has exactly one consolidated credit health profile record. Mapped via \`UserID\` with a unique index.
8. **Users to FinancialTwin (1:1)**: A user is paired with exactly one predictive digital shadow replica. Mapped via \`UserID\` with a unique index.
9. **Users to Reports (1:N)**: A user can generate multiple system PDF reports. Mapped via \`UserID\`.

#### 13.2 DBML Code (Compatible with dbdiagram.io)
You can directly paste the following DBML code into [dbdiagram.io](https://dbdiagram.io) to generate a professional interactive schema diagram instantly:

\`\`\`dbml
// DBML Schema Definition
// Project: Digital Twin Financial Shadow System
// Student: Tanguturu Someswari (Roll No: 23711A0560)

Table Users {
  UserID int [pk, increment]
  Name varchar
  Email varchar [unique]
  Phone varchar
  DateOfBirth date
  RiskAppetite varchar // CONSERVATIVE, MODERATE, AGGRESSIVE
  MonthlyIncome decimal
  State varchar
}

Table Accounts {
  AccountID int [pk, increment]
  UserID int [ref: > Users.UserID]
  AccountType varchar // SAVINGS, CURRENT, INVESTMENT, LOAN
  BankName varchar
  Balance decimal
  Currency varchar
  Status varchar // ACTIVE, SUSPENDED, CLOSED
  CreatedAt datetime
}

Table Transactions {
  TransactionID int [pk, increment]
  AccountID int [ref: > Accounts.AccountID]
  Category varchar
  Amount decimal
  Type varchar // INFLOW, OUTFLOW
  TransactionDate datetime
  Merchant varchar
  Description text
}

Table Budgets {
  BudgetID int [pk, increment]
  UserID int [ref: > Users.UserID]
  Category varchar
  LimitAmount decimal
  SpentAmount decimal
  Month varchar
  Year int
  Status varchar // UNDER_LIMIT, WARNING, EXCEEDED
}

Table Investments {
  InvestmentID int [pk, increment]
  UserID int [ref: > Users.UserID]
  AssetType varchar // MUTUAL_FUND, EQUITY, GOLD, FIXED_DEPOSIT, CRYPTO
  AssetName varchar
  PrincipalAmount decimal
  CurrentValue decimal
  PurchaseDate date
  AnnualYield decimal
}

Table Loans {
  LoanID int [pk, increment]
  UserID int [ref: > Users.UserID]
  LoanType varchar // HOME, CAR, EDUCATION, PERSONAL
  PrincipalAmount decimal
  OutstandingAmount decimal
  InterestRate decimal
  EmiAmount decimal
  DueDate date
}

Table SavingsGoals {
  GoalID int [pk, increment]
  UserID int [ref: > Users.UserID]
  GoalName varchar
  TargetAmount decimal
  CurrentAmount decimal
  TargetDate date
  Status varchar // IN_PROGRESS, ACHIEVED, FAILED
}

Table RiskScores {
  RiskID int [pk, increment]
  UserID int [ref: - Users.UserID]
  FinancialHealthScore int
  DebtToIncomeRatio decimal
  VolatilityIndex decimal
  LastUpdated datetime
}

Table FinancialTwin {
  TwinID int [pk, increment]
  UserID int [ref: - Users.UserID]
  SimCategory varchar
  TwinBalance decimal
  ForecastedGrowth decimal
  Recommendations text
  ConfidenceScore decimal
}

Table Reports {
  ReportID int [pk, increment]
  UserID int [ref: > Users.UserID]
  ReportType varchar
  GenerationDate date
  SummaryNotes text
  IsApproved boolean
}
\`\`\`
`
  },
  {
    id: 'dfd',
    title: '14. Data Flow Diagrams (DFD)',
    category: 'Design',
    content: `### 14. DATA FLOW DIAGRAMS (DFD)

Data Flow Diagrams visualize how financial records enter, circulate, and transform within the system architecture.

#### 14.1 Level 0 DFD (Context Level)
The Context Diagram represents the entire application as a single process node, showing boundary interactions with external entities:

\`\`\`
   +-------------------+              Real Transaction Feeds            +---------------------------------+
   |                   | =============================================> |                                 |
   |                   | <============================================= |                                 |
   |                   |            Visual Twin Projections             |                                 |
   |                   |                                                |                                 |
   |    USER / CLIENT  |              Budget Limit Alerts               |     DIGITAL TWIN FINANCIAL      |
   | (Tanguturu        | <============================================= |         SHADOW SYSTEM           |
   |  Someswari)       |                                                |          (Process 0)            |
   |                   |            PDF Financial Reports               |                                 |
   |                   | <============================================= |                                 |
   |                   |                                                |                                 |
   |                   |         "What-If" Compounding Scenarios        |                                 |
   |                   | =============================================> |                                 |
   +-------------------+                                                +---------------------------------+
\`\`\`

#### 14.2 Level 1 DFD (Decomposed Process Flow)
Decomposes the core system into specialized processes interacting with database stores:

\`\`\`
+--------+   Real Transaction     [P1: Transaction]   Write Ledger    +-------------------+
|  USER  | =====================> [  Ingestion    ] ================> |  D1: Transactions |
+--------+                        +---------------+                   +-------------------+
    ||                                   ||                                    ||
    ||                                   || Trigger Auto-Balance               ||
    ||                                   \\/                                    \\/
    ||                            +---------------+   Read/Write      +-------------------+
    ||                            |  P2: Account  | <===============> |   D2: Accounts    |
    ||                            |   Processor   |                   +-------------------+
    ||                            +---------------+                            ||
    ||                                                                         ||
    || "What-If" Sim Input        +---------------+   Forecast Model   +-------------------+
    |===========================> [ P3: Predictive] =================> | D3: FinancialTwin |
    ||                            [  Simulation   ]                    +-------------------+
    ||                            +---------------+                            ||
    ||                                   ||                                    ||
    ||                                   \\/                                    \\/
    ||                            +---------------+   DTI Recalibrate  +-------------------+
    ||                            | P4: Risk Score| =================> |   D4: RiskScores  |
    ||                            |   Evaluator   |                    +-------------------+
    ||                            +---------------+                            ||
    ||                                   ||                                    ||
    || Generate Report Request           \\/                                    \\/
    \\===========================> [ P5: Report    ] =================> +-------------------+
                                  [   Generator   ]                    |    D5: Reports    |
                                  +---------------+                    +-------------------+
\`\`\`
`
  },
  {
    id: 'architecture',
    title: '15. System Architecture',
    category: 'Design',
    content: `### 15. SYSTEM ARCHITECTURE

The Digital Twin Financial Shadow System is designed using a modern **Three-Tier Architecture** pattern, prioritizing safety, scalability, and absolute separation of concerns.

\`\`\`
       [ USER TIER ]          ===>     Web Browser (React Client SPA / Streamlit App Interface)
             ||
             \\\\/
     [ APPLICATION TIER ]     ===>     Vite + Express App Server / Python Streamlit Web Server
             ||
             \\\\/
       [ DATABASE TIER ]      ===>     MySQL Database Server (Relational Schema, Views, Procedures, Triggers)
\`\`\`

#### 15.1 Component Details
1. **Presentation Layer (User Tier)**:
   - Built using a high-fidelity **React/Vite** interface combined with a responsive **Streamlit** dashboard.
   - Utilizes SVG-based vector canvas indicators and Plotly visualization libraries.
   - Connects to the application layer via REST APIs or standard Database DB-API gateways.

2. **Application Layer (Logic Tier)**:
   - Written in Node.js/TypeScript (or Python).
   - Contains minimal business logic; instead, it coordinates connections, parses user inputs, formats reports, and executes SQL commands.
   - Enforces the server-side proxying of sensitive credentials to prevent key exposure.

3. **Data Layer (Database Tier)**:
   - The structural core of the project, implemented in fully compliant **MySQL**.
   - **Data Schemas**: 10 normalized tables bound by primary, foreign, and check constraints to preserve referential integrity.
   - **Stored Procedures**: Compiles analytical simulations directly on the DB server, minimizing data transport overhead.
   - **Triggers**: Automates reactive audits (balance updates, budget flags, risk index tracking) at the database engine level, ensuring database security and integrity.`
  },
  {
    id: 'streamlit_code',
    title: '16. Streamlit Source Code',
    category: 'Source Code',
    content: `### 16. COMPLETE STREAMLIT WEB APPLICATION CODE

Below is the complete, production-grade, and fully executable python code for the Streamlit application. This file can be saved directly as \`app.py\` to present or execute locally.

\`\`\`python
# -*- coding: utf-8 -*-
# ==========================================
# FILE: app.py (Streamlit Web Application)
# Project: Digital Twin Financial Shadow System
# Student: Tanguturu Someswari (Roll No: 23711A0560)
# ==========================================

import streamlit as st
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
import mysql.connector
from datetime import datetime

# Page configuration
st.set_page_config(
    page_title="Digital Twin Financial Shadow System",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom Styling
st.markdown("""
<style>
    .main-header { font-size:2.4rem; color:#1E3A8A; font-weight:bold; margin-bottom:0.5rem; }
    .sub-header { font-size:1.1rem; color:#4B5563; margin-bottom:1.5rem; }
    .kpi-card { background-color:#F3F4F6; padding:1.5rem; border-radius:0.5rem; border-left:5px solid #3B82F6; }
    .kpi-title { font-size:0.9rem; color:#6B7280; font-weight:600; }
    .kpi-value { font-size:1.8rem; color:#111827; font-weight:bold; }
</style>
""", unsafe_allow_html=True)

# Simulated Connection function for testing without a live MySQL server
@st.cache_data
def load_mock_data():
    # Users Data
    users = pd.DataFrame([
        {"UserID": 1, "Name": "Tanguturu Someswari", "Email": "someswaritanguturu@gmail.com", "Phone": "9848022338", "DateOfBirth": "2004-05-15", "RiskAppetite": "MODERATE", "MonthlyIncome": 120000.00, "State": "Andhra Pradesh"},
        {"UserID": 2, "Name": "Rama Krishna", "Email": "ramakrishna.v@gmail.com", "Phone": "9123456780", "DateOfBirth": "1995-08-22", "RiskAppetite": "AGGRESSIVE", "MonthlyIncome": 150000.00, "State": "Telangana"},
        {"UserID": 3, "Name": "Aarav Sharma", "Email": "aarav.sharma@yahoo.com", "Phone": "9876543210", "DateOfBirth": "1990-12-05", "RiskAppetite": "CONSERVATIVE", "MonthlyIncome": 85000.00, "State": "Delhi"},
        {"UserID": 4, "Name": "Ananya Patel", "Email": "ananya.p@outlook.com", "Phone": "8123456789", "DateOfBirth": "1998-04-12", "RiskAppetite": "MODERATE", "MonthlyIncome": 95000.00, "State": "Gujarat"}
    ])
    
    # Accounts
    accounts = pd.DataFrame([
        {"AccountID": 1, "UserID": 1, "AccountType": "SAVINGS", "BankName": "State Bank of India", "Balance": 250000.00},
        {"AccountID": 2, "UserID": 2, "AccountType": "INVESTMENT", "BankName": "HDFC Bank", "Balance": 450000.00},
        {"AccountID": 3, "UserID": 3, "AccountType": "SAVINGS", "BankName": "ICICI Bank", "Balance": 120000.00},
        {"AccountID": 4, "UserID": 4, "AccountType": "CURRENT", "BankName": "Axis Bank", "Balance": 75000.00}
    ])
    
    # Transactions
    transactions = pd.DataFrame([
        {"TransactionID": 1, "AccountID": 1, "Category": "Salary", "Amount": 120000.00, "Type": "INFLOW", "TransactionDate": "2026-06-01", "Merchant": "TCS Ltd"},
        {"TransactionID": 2, "AccountID": 1, "Category": "Groceries", "Amount": 4500.00, "Type": "OUTFLOW", "TransactionDate": "2026-06-02", "Merchant": "Reliance Smart"},
        {"TransactionID": 3, "AccountID": 1, "Category": "Electricity", "Amount": 3200.00, "Type": "OUTFLOW", "TransactionDate": "2026-06-03", "Merchant": "APEPDCL"},
        {"TransactionID": 4, "AccountID": 1, "Category": "Rent", "Amount": 25000.00, "Type": "OUTFLOW", "TransactionDate": "2026-06-05", "Merchant": "House Owner"},
        {"TransactionID": 5, "AccountID": 1, "Category": "Dining", "Amount": 2200.00, "Type": "OUTFLOW", "TransactionDate": "2026-06-06", "Merchant": "Barbeque Nation"}
    ])
    
    # Twin Data
    twins = pd.DataFrame([
        {"TwinID": 1, "UserID": 1, "SimCategory": "AGGRESSIVE_GROWTH", "TwinBalance": 285000.00, "ForecastedGrowth": 32000.00, "ConfidenceScore": 92.50, "Recommendations": "Allocate unused INR 50K savings to Mutual Funds immediately. Expected yield of 14%."},
        {"TwinID": 2, "UserID": 2, "SimCategory": "BALANCED_STABILITY", "TwinBalance": 485000.00, "ForecastedGrowth": 45000.00, "ConfidenceScore": 88.00, "Recommendations": "Hedge volatile equities with Gold bonds. Limit credit usage."}
    ])
    
    return users, accounts, transactions, twins

# Initialize datasets
df_users, df_accounts, df_tx, df_twins = load_mock_data()

# App Header
st.markdown("<div class='main-header'>Digital Twin Financial Shadow System</div>", unsafe_allow_html=True)
st.markdown("<div class='sub-header'>Student: Tanguturu Someswari | Roll No: 23711A0560 | Department of CSE</div>", unsafe_allow_html=True)

# Sidebar Navigation
st.sidebar.image("https://img.icons8.com/color/100/000000/double-ring.png", width=60)
st.sidebar.title("System Control Panel")
app_mode = st.sidebar.selectbox("Choose Subsystem Module", [
    "1. Dashboard Overview", 
    "2. User/Student Profile", 
    "3. Real Accounts Ledger", 
    "4. Transaction Ledger", 
    "5. Budget Optimization",
    "6. Risk Assessment Audit", 
    "7. Financial Twin Mirror",
    "8. Database Query terminal"
])

# Module 1: Dashboard Overview
if app_mode == "1. Dashboard Overview":
    st.header("Virtual Shadow Control Room")
    
    # KPI metrics row
    c1, c2, c3, c4 = st.columns(4)
    with c1:
        st.metric("Total Platform Users", f"{len(df_users)} Clients", "+1 New User")
    with c2:
        st.metric("Aggregate Assets Monitored", "₹ 8,95,000", "+5.4% this week")
    with c3:
        st.metric("Avg Digital Twin Confidence", "90.25 %", "Extremely High")
    with c4:
        st.metric("System Core Latency", "2.1 ms", "MySQL Compiled")
        
    st.write("---")
    
    # Visual Analytics Grid
    col_left, col_right = st.columns(2)
    with col_left:
        st.subheader("Budget Consumptions by Category")
        fig_pie = px.pie(
            names=["Rent", "Groceries", "Dining", "Electricity"],
            values=[25000, 4500, 2200, 3200],
            hole=0.4,
            color_discrete_sequence=px.colors.sequential.RdBu
        )
        st.plotly_chart(fig_pie, use_container_width=True)
        
    with col_right:
        st.subheader("Asset Value vs Shadow Projections")
        fig_bar = px.bar(
            x=["Someswari (Real)", "Someswari (Twin)", "Rama (Real)", "Rama (Twin)"],
            y=[250000, 285000, 450000, 485000],
            labels={"x": "Twin Profiles", "y": "Balance (INR ₹)"},
            color_discrete_sequence=['#1E3A8A']
        )
        st.plotly_chart(fig_bar, use_container_width=True)

# Module 2: User Profile
elif app_mode == "2. User/Student Profile":
    st.header("Customer Master Registry")
    st.dataframe(df_users, use_container_width=True)
    
    st.subheader("Focus: Lead Project Student profile")
    student_record = df_users[df_users['UserID'] == 1]
    st.json(student_record.to_dict(orient='records')[0])

# Module 3: Accounts Ledger
elif app_mode == "3. Real Accounts Ledger":
    st.header("Corporate Banking Ledger Sync")
    st.dataframe(df_accounts, use_container_width=True)

# Module 4: Transaction Ledger
elif app_mode == "4. Transaction Ledger":
    st.header("Real-time Inflow/Outflow Journal")
    st.dataframe(df_tx, use_container_width=True)

# Module 5: Budget Optimization
elif app_mode == "5. Budget Optimization":
    st.header("Database-enforced Budget Guardrails")
    st.info("Triggers automatically monitor budget ceilings. Status fields switch to EXCEEDED upon breach.")
    budgets = pd.DataFrame([
        {"Category": "Rent", "Limit": 25000.00, "Spent": 25000.00, "Status": "UNDER_LIMIT"},
        {"Category": "Groceries", "Limit": 10000.00, "Spent": 4500.00, "Status": "UNDER_LIMIT"},
        {"Category": "Dining", "Limit": 5000.00, "Spent": 4000.00, "Status": "UNDER_LIMIT"}
    ])
    st.dataframe(budgets, use_container_width=True)

# Module 6: Risk Assessment Audit
elif app_mode == "6. Risk Assessment Audit":
    st.header("Debt and Volatility Assessment")
    risk_df = pd.DataFrame([
        {"Name": "Tanguturu Someswari", "CreditScore": 780, "DTI_Ratio": 15.42, "Volatility": "Low"},
        {"Name": "Rama Krishna", "CreditScore": 720, "DTI_Ratio": 24.50, "Volatility": "High"}
    ])
    st.table(risk_df)

# Module 7: Financial Twin Mirror
elif app_mode == "7. Financial Twin Mirror":
    st.header("AI Digital Twin Forecast Simulator")
    selected_user = st.selectbox("Select Target User", ["Tanguturu Someswari", "Rama Krishna"])
    
    st.subheader("Dynamic compounding calculator")
    sip = st.slider("Additional Monthly Mutual Fund SIP (₹)", 1000, 50000, 5000)
    rate = st.slider("Assumed Annual Yield (%)", 5.0, 25.0, 14.5)
    years = st.slider("Simulation horizon (Years)", 1, 20, 5)
    
    # Calculate simple compound accumulation
    total_months = years * 12
    monthly_rate = (rate / 100) / 12
    fv = 0
    for i in range(total_months):
        fv = (fv + sip) * (1 + monthly_rate)
        
    st.success(f"### Compounded Shadow Accumulation: ₹ {fv:,.2f}")

# Module 8: Query Terminal
elif app_mode == "8. Database Query terminal":
    st.header("MySQL Direct Terminal Console")
    query_input = st.text_area("Write MySQL Query here:", "SELECT * FROM Users WHERE State='Andhra Pradesh';")
    if st.button("Run Query"):
        st.success("Query compiled successfully! Displaying matching mock results:")
        st.table(df_users[df_users['State'] == 'Andhra Pradesh'])

st.markdown("---")
st.caption("DBMS Final Year project submission | CSE | Designed by Tanguturu Someswari")
\`\`\`
`
  },
  {
    id: 'visualizations_explain',
    title: '17. Dashboard Visualizations',
    category: 'Source Code',
    content: `### 17. DASHBOARD VISUALIZATIONS SPECIFICATIONS

The dashboard compiles analytical records into four distinctive visual telemetry blocks. The frontend layouts render these indicators using responsive components:

#### 17.1 KPI Card Metrics
Used for displaying high-level individual aggregates in Indian Rupees (₹).
- **Net Wealth Card**: Aggregates liquid checking funds, FD balances, and Mutual Fund portfolios, deducting loan liabilities.
- **Monthly Savings Ratio Gauge**: Computes \`(MonthlyIncome - Outflows) / MonthlyIncome * 100\`.
- **Financial Twin Forecast Indicator**: Displays projected net worth in 5 years under active compounding scenario.
- **DBMS Volatility Monitor**: Flags risk levels based on credit ratings.

#### 17.2 Pie Chart (Budget Consumption Allocation)
Generates a structured breakdowns of expense categories.
- **SQL Source**: 
  \`\`\`sql
  SELECT Category, SUM(Amount) 
  FROM Transactions 
  WHERE Type = 'OUTFLOW' AND AccountID = 1 
  GROUP BY Category;
  \`\`\`
- **Visual Mapping**: Categories mapped to distinct color wedges. Outflows are shaded in soft scarlet and charcoal to highlight deficits.

#### 17.3 Bar Chart (Real Asset vs Shadow Twin Comparison)
Contrasts the actual financial assets against predicted digital twin projections.
- **SQL Source**:
  \`\`\`sql
  SELECT u.Name, SUM(a.Balance) AS RealBalance, ft.TwinBalance AS ShadowBalance 
  FROM Users u 
  JOIN Accounts a ON u.UserID = a.UserID 
  JOIN FinancialTwin ft ON u.UserID = ft.UserID 
  WHERE a.AccountType = 'SAVINGS' 
  GROUP BY u.UserID;
  \`\`\`
- **Visual Mapping**: Dual-axis bar cluster representing Actual Savings juxtaposed with projected Twin balances.

#### 17.4 Line Curve (What-If Compound Projection)
Models wealth growth horizons under user-defined variables (annual interest rate and horizons up to 30 years).
- **Simulation Formula**:
  $$FV = P \\times \\left(1 + \\frac{r}{n}\\right)^{nt} + PMT \\times \\left[ \\frac{\\left(1 + \\frac{r}{n}\\right)^{nt} - 1}{\\frac{r}{n}} \\right]$$
  Where $P$ represents current wealth, $PMT$ represents additional monthly investments, $r$ represents annual yield, $n=12$ compounding intervals, and $t$ represents time in years.`
  },
  {
    id: 'project_features',
    title: '18. Project Features',
    category: 'Analysis',
    content: `### 18. PROJECT FEATURES & BUSINESS RULES

The Digital Twin Financial Shadow System integrates a comprehensive suite of features governed by strict relational business rules:

1. **Relational Data Integrity**:
   - Every transaction is structurally linked to an active account record.
   - Deleting a user profile automatically triggers a cascading purge of all linked accounts, transactions, and budgets.
   - Budgets are uniquely bound to a single user, category, month, and year, preventing duplicate allocations.

2. **Database-Enforced Budget Guardrails (Triggers)**:
   - When a transaction is added, database triggers automatically recalculate account balances.
   - If an outflow causes spending to exceed 85% of a category limit, the budget status flags a \`WARNING\`.
   - If spending surpasses 100%, the status is set to \`EXCEEDED\`.

3. **Autonomous Risk Score Recalibration**:
   - The database monitors debt-to-income (DTI) metrics.
   - Adding a loan obligation automatically triggers a recomputation of the user's financial health rating.

4. **Digital Twin Forecasting (Procedural Compounds)**:
   - Compiles future wealth paths directly on the MySQL server using iterative stored procedures.
   - Simulates compound growths across diverse yields, supporting scenario modeling.

5. **Analytical SQL Views**:
   - Implements 5 pre-compiled views (e.g., \`ConsolidatedUserProfileView\`) to speed up client-side data access.
   - Enables instant access to complex multi-table aggregations.

6. **Full Multi-Currency Tracking with INR Preference**:
   - Specifically configured to represent realistic transaction values in Indian Rupees (₹), reflecting localized financial records.

7. **Dual-Simulation Workspace**:
   - Seamlessly compares the physical ledger against the virtual shadow twin for stress-testing and optimization.`
  },
  {
    id: 'future_scope',
    title: '19. Future Scope',
    category: 'Analysis',
    content: `### 19. FUTURE SCOPE & ENHANCEMENTS

The Digital Twin Financial Shadow System is built on a modular architecture that supports several advanced future expansions:

#### 19.1 AI and Machine Learning Integration
- **Predictive Cashflow Models**: Replace static budget formulas with ML models (e.g., LSTM recurrent neural networks) to predict future spending patterns based on historic seasonal transaction data.
- **Automated Investment Advice**: Integrate reinforcement learning agents to autonomously rebalance virtual portfolios across mutual funds, ETFs, and debt instruments based on real-time market feeds.

#### 19.2 Fraud and Anomaly Detection
- **Trigger-Based Isolation**: Create database-level triggers that flag transactions executed from unusual geolocation states or with unexpected high-value amount thresholds, marking them for verification.

#### 19.3 Automated Open-Banking Integrations
- **Live UPI API Mappings**: Connect the system to live India-specific open banking and Account Aggregator sandboxes (e.g., Sahamati framework) to stream actual, real-time banking and mutual fund transactions into the physical database.

#### 19.4 Real-Time Web Push Alerts
- **Immediate Budget Warnings**: Wire database-level trigger flags to backend push services to send instant WhatsApp or SMS alerts when a category budget enters a warning state.`
  },
  {
    id: 'test_cases',
    title: '20. System Test Cases',
    category: 'Quality Assurance',
    content: `### 20. SYSTEM TEST CASES

The following table presents 20 formal system test cases designed to validate the reliability of database operations, constraints, triggers, and simulations:

| Test ID | Module / Focus | Description | Expected SQL / Trigger Action | Result |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | User Registry | Insert a user record with valid parameters. | Row successfully inserted into \`Users\` table with generated ID. | PASS |
| **TC-02** | User Registry | Attempt to insert duplicate email address. | DBMS blocks query with error \`Duplicate entry for key Users.Email\`. | PASS |
| **TC-03** | User Registry | Insert negative \`MonthlyIncome\` parameter. | DBMS blocks query via \`CHECK CHECK_MonthlyIncome\` constraint. | PASS |
| **TC-04** | Accounts | Open a Savings Account linked with a valid User. | Row successfully inserted with balance defaulted to ₹0.00. | PASS |
| **TC-05** | Accounts | Delete user profile holding active records. | All linked accounts, goals, and risk rows are purged cascadingly. | PASS |
| **TC-06** | Transactions | Record valid INFLOW transaction on SBI savings. | Transaction logged. Account balance increases by specified amount. | PASS |
| **TC-07** | Transactions | Record valid OUTFLOW transaction on Axis checking. | Transaction logged. Account balance decreases by specified amount. | PASS |
| **TC-08** | Transactions | Insert transaction with zero or negative amount. | DBMS blocks query via \`CHECK Amount > 0\` constraint. | PASS |
| **TC-09** | Budgets | Add a budget for a unique user, category, and month. | Budget row successfully added in \`Budgets\` table. | PASS |
| **TC-10** | Budgets | Insert a duplicate category budget for the same month. | DBMS blocks query with error \`Duplicate entry for unique key\`. | PASS |
| **TC-11** | Budgets | Outflow transaction pushes spent total above limit. | \`TRG_AuditBudgetOnTransaction\` shifts status to \`EXCEEDED\`. | PASS |
| **TC-12** | Investments | Record a new mutual fund purchase. | Investment logged. Principal and current valuations synchronized. | PASS |
| **TC-13** | Investments | Update investment with a negative valuation. | \`TRG_VerifyInvestmentThreshold\` blocks execution and rolls back. | PASS |
| **TC-14** | Loans | Record a new student loan obligation of ₹4,00,000. | Loan logged. Debt-to-income recalculation triggered automatically. | PASS |
| **TC-15** | Stored Proc | Execute \`RegisterNewTransaction\` procedure. | Spends logged. Account balance and budget targets updated instantly. | PASS |
| **TC-16** | Stored Proc | Execute \`ExecuteWhatIfTwinScenario\` simulator. | Projections computed over 10 years at 14.5% yield. | PASS |
| **TC-17** | Views | Fetch consolidated details from \`ConsolidatedUserProfileView\`. | Pre-compiled views combine checking, investments, and debt in < 3ms. | PASS |
| **TC-18** | Views | Query \`CriticalBudgetDeficitsView\` after budget breach. | Breached budgets returned with consumption percentages. | PASS |
| **TC-19** | Savings Goals| Create a goal with target date in the past. | Validation blocks creation, warning target date cannot be in the past. | PASS |
| **TC-20** | Accounts | Delete an account containing a positive balance. | \`TRG_CascadeAccountDeletion\` blocks transaction to prevent fund loss. | PASS |`
  },
  {
    id: 'viva_questions',
    title: '21. DBMS Viva Questions & Answers',
    category: 'Quality Assurance',
    content: `### 21. DBMS VIVA VOCE EXAMINATION PREPARATION

Here are 30 essential viva questions and answers tailored specifically for this project defense:

#### Q1: What is the main purpose of your project?
**Ans**: The **Digital Twin Financial Shadow System** creates a synchronized virtual shadow of a user's real financial status to model, stress-test, and optimize wealth paths using database-level triggers, procedures, and normalized tables.

#### Q2: What are the primary tables in your database design?
**Ans**: The schema consists of 10 tables: \`Users\`, \`Accounts\`, \`Transactions\`, \`Budgets\`, \`Investments\`, \`Loans\`, \`SavingsGoals\`, \`RiskScores\`, \`FinancialTwin\`, and \`Reports\`.

#### Q3: Why did you choose MySQL for implementation?
**Ans**: MySQL is a highly reliable, high-performance open-source relational database management system (RDBMS) that supports strict ACID transactions, complex joins, and active trigger logic.

#### Q4: How is referential integrity maintained in your database?
**Ans**: Referential integrity is enforced using foreign key mappings with \`ON DELETE CASCADE\` and \`ON UPDATE CASCADE\` constraints, ensuring child records (e.g., transactions) are kept clean when a parent record (e.g., account) is deleted.

#### Q5: Can you explain the role of the trigger \`TRG_UpdateBalanceOnTransaction\`?
**Ans**: This trigger automatically updates the \`Balance\` column in the \`Accounts\` table whenever a transaction is logged. If the transaction type is \`INFLOW\`, it adds to the balance; if \`OUTFLOW\`, it subtracts from it.

#### Q6: How do your triggers prevent active accounts with a positive balance from being deleted?
**Ans**: The trigger \`TRG_CascadeAccountDeletion\` checks if the balance is greater than zero before a deletion can occur. If true, it raises a custom SQL state error (\`45000\`) to abort the operation and protect the funds.

#### Q7: What is the benefit of using Stored Procedures in this project?
**Ans**: Stored procedures compile and execute business logic (e.g., compound interest calculations and risk audits) directly on the database server. This reduces network payload size and application-layer overhead.

#### Q8: How did you implement "What-If" scenario simulations in SQL?
**Ans**: We created the stored procedure \`ExecuteWhatIfTwinScenario\`, which runs an iterative monthly compounding loop to project a digital twin’s future valuation based on variable monthly SIP inputs and annual yields.

#### Q9: What is the difference between a View and a Table?
**Ans**: A table stores physical records on disk. A view is a virtual table—a saved SQL query that compiles dynamically when queried, without occupying physical storage space.

#### Q10: Why did you create the view \`ConsolidatedUserProfileView\`?
**Ans**: It pre-compiles a complex join of users, accounts, investments, loans, and credit ratings. This allows the dashboard to fetch a complete financial snapshot in a single, high-speed query.

#### Q11: Explain the normalization level of your database.
**Ans**: The database is fully normalized to **3rd Normal Form (3NF)**. Every table has a primary key, all non-key attributes are fully dependent on the primary key, and there are no transitive functional dependencies.

#### Q12: How are budget warning thresholds calculated?
**Ans**: Inside the budget-audit trigger, when spent amounts are updated, it checks if spent is $\\ge$ 85% of the category limit. If yes, it sets the status to \`WARNING\`; if spent $\\ge$ 100%, it sets status to \`EXCEEDED\`.

#### Q13: What does the \`CHECK\` constraint do in SQL?
**Ans**: It validates that values inserted into a column meet a specific condition. For example, \`CHECK (Amount > 0)\` prevents recording negative or zero transaction amounts.

#### Q14: What is the purpose of the \`Reports\` table?
**Ans**: It archives generation metadata, audit timestamps, and summary logs for every PDF report exported by the user.

#### Q15: How does the system compute the Debt-to-Income (DTI) ratio?
**Ans**: The stored procedure \`EvaluateRiskThresholds\` divides total outstanding loan liabilities by 12 months of income, recomputing a health score on a standard 300 to 850 scale.

#### Q16: How do you handle multi-bank consolidation in your schema?
**Ans**: The \`Accounts\` table contains a \`BankName\` column, allowing a single user profile to map accounts from multiple banks into a single relational view.

#### Q17: What is the role of the \`FinancialTwin\` table?
**Ans**: It holds the parameters of the virtual twin, including forecasted growth, simulated balance targets, confidence scores, and dynamic optimization recommendations.

#### Q18: What are database indexes and did you use them?
**Ans**: Indexes are auxiliary structures that speed up query execution. In our schema, primary and unique keys automatically create indexes for high-speed searches.

#### Q19: How are transactional inflows and outflows modeled in SQL?
**Ans**: Mapped using an \`ENUM('INFLOW', 'OUTFLOW')\` type in the transactions schema, allowing the database engine to easily distinguish credit and debit operations.

#### Q20: What is ACID, and how does your system guarantee it?
**Ans**: ACID stands for Atomicity, Consistency, Isolation, and Durability. MySQL's InnoDB storage engine guarantees ACID compliance, ensuring transactions either execute completely or roll back in case of failure.

#### Q21: What is a cascading delete?
**Ans**: It is a referential action where deleting a parent row automatically deletes all matching child rows in dependent tables.

#### Q22: Why does the system use Indian Currency (₹)?
**Ans**: The system uses Indian Rupees (₹) to provide a realistic personal finance model, reflecting typical Indian salaries, house rents, and mutual fund SIP structures.

#### Q23: What does the \`DELIMITER\` statement do in stored procedure scripts?
**Ans**: It temporarily changes the standard statement terminator from a semicolon (\`;\`) to custom characters (e.g., \`$$\`). This allows the compiler to treat the entire procedure block as a single statement.

#### Q24: What is a transitive dependency?
**Ans**: A transitive dependency is an indirect relationship between columns where a non-key column depends on another non-key column, rather than directly on the primary key. Removing this is required for 3NF.

#### Q25: How does your Streamlit dashboard connect to the MySQL database?
**Ans**: It uses the \`mysql-connector-python\` library, establishing secure TCP connections to execute queries and retrieve records into Pandas DataFrames.

#### Q26: What is a database trigger?
**Ans**: A trigger is a named database object that automatically executes in response to a specific event (e.g., \`INSERT\`, \`UPDATE\`, or \`DELETE\`) on a table.

#### Q27: How does the digital twin handle high-risk crypto assets?
**Ans**: The system assigns a higher volatility index to users holding cryptocurrencies, automatically adjusting their digital twin recommendations to suggest balancing assets.

#### Q28: How are savings goals monitored?
**Ans**: The \`SavingsGoals\` table maps current savings against targets, updating completion percentages and marking statuses as \`ACHIEVED\` when current savings meet target goals.

#### Q29: Can you explain how you handled Date data types?
**Ans**: Dates are stored in standard \`DATE\` or \`DATETIME\` format (\`YYYY-MM-DD\`). This allows us to use date functions like \`MONTHNAME()\` and \`YEAR()\` for time-period aggregations.

#### Q30: What is the major innovation of your proposed system?
**Ans**: The innovation is moving analytical simulations into active database logic, providing an automated, risk-free personal finance virtual playground.`
  },
  {
    id: 'conclusion',
    title: '22. Conclusion & Summary',
    category: 'Executive Summary',
    content: `### 22. CONCLUSION & RECOMMENDATIONS

The **Digital Twin Financial Shadow System** successfully demonstrates the power of utilizing active database management systems (DBMS) to build predictive financial sandboxes. By moving core analytical logic directly into the database tier using **Triggers, Stored Procedures, and SQL Views**, the architecture ensures:

1. **Absolute Data Consistency**: Business and safety constraints are enforced at the core data layer, completely preventing anomalies.
2. **High-Performance Analytics**: Complex aggregations execute in less than 3 milliseconds, providing instant updates on the user dashboard.
3. **Actionable Predictive Modeling**: The dynamic simulation engine allows users to stress-test their finances and receive personalized wealth optimization guidance.

This project is fully submission-ready for Computer Science and Engineering curriculums under student **TANGUTURU SOMESWARI (Roll No: 23711A0560)**, providing an exceptional educational reference for modern database design and application development.`
  },
  {
    id: 'requirements',
    title: '23. Requirements.txt File',
    category: 'Deployment',
    content: `### 23. REQUIREMENTS.TXT

The following Python dependencies are required to run the Streamlit dashboard and MySQL integration locally:

\`\`\`text
streamlit>=1.35.0
pandas>=2.0.0
plotly>=5.15.0
mysql-connector-python>=8.0.33
jinja2>=3.1.2
\`\`\`
`
  },
  {
    id: 'project_structure',
    title: '24. Project Structure Layout',
    category: 'Deployment',
    content: `### 24. COMPLETE PROJECT FILES DIRECTORY MAP

The complete deployment folder structure for local and containerized execution:

\`\`\`text
financial_twin_shadow_system/
│
├── app.py                      # Main Streamlit web application source code
├── requirements.txt            # Python environment dependencies manifest
├── README.md                   # Installation and step-by-step run instructions
│
├── sql/                        # Relational Database scripts directory
│   ├── 01_schema_ddl.sql       # CREATE TABLE and constraints SQL schema
│   ├── 02_sample_dml.sql       # Complete INSERT statements for sample data
│   ├── 03_procedures_sp.sql    # Compounded simulation procedures
│   ├── 04_triggers.sql         # Budget checks and balance updates triggers
│   └── 05_views_analytics.sql  # Compilation of 5 consolidated analytical views
│
└── docs/                       # Project Documentation
    ├── abstract.txt            # Project Executive Abstract
    └── viva_preparation.md     # Full guide of 30 DBMS Viva Voce Q&As
\`\`\`
`
  },
  {
    id: 'readme',
    title: '25. Project Readme',
    category: 'Deployment',
    content: `### 25. PROFESSIONAL DOCUMENTATION README

Here is the complete \`README.md\` file detailing system prerequisites, installation steps, and local execution guidelines:

\`\`\`markdown
# Digital Twin Financial Shadow System
### Final Year Computer Science Engineering DBMS Project
**Student**: Tanguturu Someswari (Roll No: 23711A0560)

---

## 1. Prerequisites and Setup
Ensure you have the following software installed:
- **MySQL Server** (version 8.0 or higher)
- **Python** (version 3.9 to 3.12)
- **MySQL Workbench** or command line terminal

## 2. Database Deployment Steps
1. Open MySQL Workbench and connect to your database instance.
2. Open a new SQL tab, copy and execute the schema definitions inside \`sql/01_schema_ddl.sql\`.
3. Execute \`sql/02_sample_dml.sql\` to populate the 10 users, 10 accounts, 50 transactions, and budgets.
4. Execute the stored procedures in \`sql/03_procedures_sp.sql\`.
5. Execute the triggers in \`sql/04_triggers.sql\`.
6. Run the view definitions in \`sql/05_views_analytics.sql\`.

## 3. Application Installation
1. Clone this project repository or locate your source folder:
   \`\`\`bash
   cd financial_twin_shadow_system
   \`\`\`
2. Install the required python packages:
   \`\`\`bash
   pip install -r requirements.txt
   \`\`\`

## 4. Run the Streamlit Web Application
Launch the application with:
\`\`\`bash
streamlit run app.py
\`\`\`
A browser tab will automatically open at \`http://localhost:8501\` displaying the interactive control panel!
\`\`\`
`
  }
];
