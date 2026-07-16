# Insurance & Pension Customer Management System (IPMS)

A Java 11 based Modular Monolith application for managing customer Insurance and Pension information 
using GWT, Hibernate, JPA, H2 Database, Gradle, and Design Patterns.

---

# Project Overview

Insurance & Pension Customer Management System (IPMS) allows users to manage customer financial records 
through a web-based GWT user interface.

The application supports:

- Create Customer
- View Customer
- Update Customer
- Delete Customer
- Insurance Premium Calculation
- Pension Forecast Calculation
- Customer Classification
- Form Validation
- Dashboard Management

The application demonstrates enterprise application development concepts including:

- Modular Monolith Architecture
- Command Design Pattern
- Facade Design Pattern
- Factory Design Pattern
- Repository Pattern
- Hibernate ORM
- GWT RPC Communication

---

# Technology Stack

## Frontend

- GWT (Google Web Toolkit)
- GWT RPC

## Backend

- Java 11
- Hibernate ORM
- JPA

## Database

- H2 In-Memory Database

## Build Tool

- Gradle

## Server

- Embedded Jetty

## Architecture

- Modular Monolith

---

# Module Structure

```text
insurance-pension-management-system

├── common
├── customer
├── insurance
├── pension
├── persistence
└── web-app
```

---

# Module Responsibilities

## common

Contains shared objects used throughout the application.

### Contents

```text
CustomerDTO
InsurancePolicyType
PensionPlanType
CustomerCategory
```

---

## insurance-module

Responsible for insurance-related business logic.

### Responsibilities

```text
Premium Calculation
Insurance Validation
Insurance Rules
```

### Supported Insurance Policies

```text
HEALTH
LIFE
AUTO
```

---

## pension-module

Responsible for pension-related calculations.

### Responsibilities

```text
Contribution Validation
Retirement Forecast Calculation
```

### Supported Pension Plans

```text
BASIC
GROWTH
RETIREMENT_PLUS
```

---

## customer-module

Contains business logic and application flow.

### Contains

```text
Service Layer
Command Layer
Facade Layer
Factory Layer
Repository Interfaces
Domain Objects
```

### Does Not Contain

```text
Hibernate
JPA
Database Logic
```

---

## persistence-module

Responsible for database communication.

### Contains

```text
CustomerEntity
CustomerRepository
HibernateUtil
Mappers
```

### Responsibilities

```text
Database CRUD Operations
Entity Mapping
Hibernate Configuration
```

---

## web-app

Presentation Layer.

### Contains

```text
GWT UI
Entry Point
GWT RPC Services
Dashboard
Forms
```

---

# High-Level Architecture

```text
+----------------------+
|      GWT UI          |
+----------------------+
           |
           ▼
+----------------------+
|      GWT RPC         |
+----------------------+
           |
           ▼
+----------------------+
| Command Pattern      |
+----------------------+
           |
           ▼
+----------------------+
| Facade Pattern       |
+----------------------+
           |
           ▼
+----------------------+
| Service Layer        |
+----------------------+
           |
           ▼
+----------------------+
| Factory Layer        |
+----------------------+
           |
           ▼
+----------------------+
| Repository Interface |
+----------------------+
           |
           ▼
+----------------------+
| Persistence Module   |
+----------------------+
           |
           ▼
+----------------------+
| Hibernate ORM        |
+----------------------+
           |
           ▼
+----------------------+
| H2 Database          |
+----------------------+
```

---

# Customer Types

The system supports three customer categories.

## 1. Insurance Only Customer

### Example

```text
Insurance Policy = HEALTH

Pension Plan = NONE
```

### Factory Creates

```java
InsuranceOnlyCustomer
```

### Result

```text
INSURANCE_ONLY
```

---

## 2. Pension Only Customer

### Example

```text
Insurance Policy = NONE

Pension Plan = BASIC
```

### Factory Creates

```java
PensionOnlyCustomer
```

### Result

```text
PENSION_ONLY
```

---

## 3. Insurance and Pension Customer

### Example

```text
Insurance Policy = LIFE

Pension Plan = RETIREMENT_PLUS
```

### Factory Creates

```java
InsuranceAndPensionCustomer
```

### Result

```text
INSURANCE_AND_PENSION
```

---

# Application Flow

## Create Customer Flow

```text
User Opens Form
       |
       ▼
Enter Customer Details
       |
       ▼
Click Save
       |
       ▼
GWT RPC Call
       |
       ▼
CreateCustomerCommand
       |
       ▼
CustomerFacade
       |
       ▼
CustomerService
       |
       ▼
CustomerFactory
       |
       ├── Insurance Module
       |
       └── Pension Module
       |
       ▼
Repository Interface
       |
       ▼
JpaCustomerRepository
       |
       ▼
Hibernate ORM
       |
       ▼
H2 Database
```

---

## Update Customer Flow

```text
Dashboard
      |
      ▼
Select Customer
      |
      ▼
Load Existing Data
      |
      ▼
Modify Details
      |
      ▼
UpdateCustomerCommand
      |
      ▼
CustomerFacade
      |
      ▼
CustomerService
      |
      ▼
Recalculate Premium
      |
      ▼
Recalculate Pension Forecast
      |
      ▼
Save Changes
```

---

## Delete Customer Flow

```text
Dashboard
      |
      ▼
Delete Button
      |
      ▼
DeleteCustomerCommand
      |
      ▼
CustomerFacade
      |
      ▼
CustomerService
      |
      ▼
Repository
      |
      ▼
Delete Record
```

---

# Design Patterns Implementation

## Command Pattern

CRUD operations are encapsulated within command objects.

### Commands

```text
CreateCustomerCommand
UpdateCustomerCommand
DeleteCustomerCommand
ViewCustomerCommand
```

### Example

```java
new CreateCustomerCommand(
        facade,
        customerDTO)
.execute();
```

### Benefits

- Encapsulates business operations
- Improves maintainability
- Supports extension

---

## Facade Pattern

Provides simplified access to the service layer.

### Exposed Methods

```java
addCustomer()

updateCustomer()

deleteCustomer()

getCustomerById()

getCustomers()

calculateInsurancePremium()

calculatePensionForecast()
```

### Benefits

- Hides internal complexity
- Decouples UI from backend implementation
- Improves maintainability

---

## Factory Pattern

Determines which customer type should be created.

### Factory Decision Logic

```text
Insurance Only
     ↓
InsuranceOnlyCustomer

Pension Only
     ↓
PensionOnlyCustomer

Insurance + Pension
     ↓
InsuranceAndPensionCustomer
```

### Benefits

- Centralized object creation
- Open for extension
- Cleaner business logic

---

# Form Validation Rules

## Customer Name

```text
Required
Cannot be Empty
```

## Age

```text
Required
Must be 18 or Above
```

## Insurance Coverage

```text
Required when Insurance Selected

Must be Greater than 0
```

## Pension Contribution

```text
Required when Pension Selected

Must be Greater than 0
```

## Retirement Age

```text
Must be Greater than Current Age
```

## Nominee Name

```text
Required
Cannot be Empty
```

---

# Premium Calculation

Insurance premium is calculated using:

```text
Premium =
Coverage Amount × Risk Rate / 12
```

### Risk Rates

Example:

```text
HEALTH -> 1.2%

LIFE -> 1.0%

AUTO -> 0.8%
```

The actual rate depends on:

- Policy Type
- Customer Age

---

# Pension Forecast Calculation

The pension forecast estimates future retirement savings.

Formula Used:

```text
FV = PMT ×
    ((1 + r)^n - 1)
    ----------------
            r
```

Where:

```text
FV  = Future Value

PMT = Monthly Contribution

r   = Monthly Interest Rate

n   = Number of Months Until Retirement
```

---

# Database Schema

## CUSTOMER

```text
CUSTOMER_ID

NAME

AGE

INSURANCE_POLICY_TYPE

INSURANCE_COVERAGE_AMOUNT

MONTHLY_INSURANCE_PREMIUM

PENSION_PLAN_TYPE

MONTHLY_PENSION_CONTRIBUTION

RETIREMENT_AGE

NOMINEE_NAME

CUSTOMER_CATEGORY

PENSION_FORECAST
```

---

# Repository Architecture

Customer module depends only on abstraction.

```java
CustomerRepository
```

Persistence module provides implementation.

```java
JpaCustomerRepository
```

This allows the application to switch databases without changing business logic.

Example:

```text
Current:
Hibernate + H2

Future:
Hibernate + Oracle

or

MongoDB
```

Only repository implementation changes.

---

# Build Instructions

## Clean Build

```bash
./gradlew clean build
```

---

## Compile GWT

```bash
./gradlew :web-app:gwtCompile
```

---

## Run Application

```bash
./gradlew :web-app:appRun
```

---

# Application URL

```text
http://localhost:8080
```

---

# Sample Scenario

## Create Insurance Customer

```text
Name                : Raja
Age                 : 28

Insurance Policy    : HEALTH
Coverage Amount     : 1000000

Pension Plan        : NONE

Nominee             : John
```

Factory Result:

```text
INSURANCE_ONLY
```

Premium is automatically calculated and saved.

---

## Create Hybrid Customer

```text
Name                : Raja
Age                 : 28

Insurance Policy    : LIFE
Coverage Amount     : 2000000

Pension Plan        : RETIREMENT_PLUS

Monthly Contribution: 5000

Retirement Age      : 60

Nominee             : John
```

Factory Result:

```text
INSURANCE_AND_PENSION
```

System automatically calculates:

- Monthly Insurance Premium
- Future Pension Forecast

and stores the complete customer profile.

---

# Key Features

✅ Modular Monolith Architecture

✅ Java 11

✅ GWT UI

✅ GWT RPC

✅ Hibernate ORM

✅ H2 In-Memory Database

✅ Repository Pattern

✅ Command Pattern

✅ Facade Pattern

✅ Factory Pattern

✅ Insurance Premium Calculation

✅ Pension Forecast Calculation

✅ CRUD Operations

✅ Form Validations

✅ Customer Categorization

---

# Author


**Raja Jha**

Senior Software Engineer

Skills:

- Java
- Spring Boot
- Microservices
- Hibernate
- GWT
- Kafka
- SQL
- Angular

---

# Version

```text
Version: 1.0.0
```