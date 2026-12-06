# Beyond Syntax Labs World

Version: 1.0

---

# Purpose

This document defines the fictional world used throughout Beyond Syntax Labs.

Every article, video, lab, project, API, React example, Java example, Spring Boot example, Kafka example, Docker example, AI example, and System Design example must follow this document.

Never create random companies, products, or locations.

Everything belongs to this world.

---

# Educational Integrity

Beyond Retail is a completely fictional company created solely for educational purposes.

Never reference:

- Real employers
- Internal business logic
- Proprietary algorithms
- Customer implementations
- Confidential information
- Production source code
- Internal architecture

Only teach concepts using publicly available knowledge and open-source technologies.

---

# Company

## Company Name

Beyond Retail

## Industry

Retail Supply Chain

## Head Office

New Delhi, India

## Purpose

A fictional retail company used for teaching software engineering.

---

# Geography

Until further notice, every example happens in Delhi.

Never introduce other cities unless documentation explicitly changes.

---

# Warehouses

## DEL-WH-001

Okhla Warehouse

Primary Distribution Center

---

## DEL-WH-002

Bawana Warehouse

North Delhi Distribution Center

---

## DEL-WH-003

Narela Warehouse

Reserve Warehouse

---

# Stores

## DEL-ST-CP-001

Connaught Place Flagship Store

---

## DEL-ST-SKT-001

Saket Store

---

## DEL-ST-DWK-001

Dwarka Store

---

## DEL-ST-RHN-001

Rohini Store

---

## DEL-ST-KBG-001

Karol Bagh Store

---

## DEL-ST-LJN-001

Lajpat Nagar Store

---

# Products

## PRD-LAP-001

Dell Latitude 5450

---

## PRD-MON-001

Dell 27 Monitor

---

## PRD-KBD-001

Dell Wireless Keyboard

---

## PRD-MSE-001

Logitech Wireless Mouse

---

## PRD-SSD-001

Samsung SSD 1TB

---

# Suppliers

## DEL-SUP-001

Dell India

---

## DEL-SUP-002

HP India

---

## DEL-SUP-003

Lenovo India

---

# Business Modules

- Inventory
- Warehouse
- Orders
- Stores
- Suppliers
- Purchase Orders
- Sales Orders
- Transfers
- Shipments
- Returns
- Forecasting
- Pricing
- Notifications
- Dashboard
- Analytics

---

# Entity Rules

Every entity should contain:

- Id
- Name
- Description

Example:

```text
warehouseId
warehouseName
description
```

Never use:

- `id`
- `name`
- `item`
- `data`
- `object`

Use meaningful names.

---

# API Rules

Always use `/api/v1/`.

Examples:

```text
/api/v1/inventory
/api/v1/warehouses
/api/v1/stores
/api/v1/orders
```

---

# Event Names

- InventoryUpdated
- OrderCreated
- ShipmentDispatched
- ShipmentDelivered
- StockTransferred
- PurchaseOrderCreated

---

# Teaching Rules

Never teach using:

- Todo
- Counter
- Employee
- Student
- Library
- Animal
- Car
- Bank

Always teach using:

- Inventory
- Warehouse
- Store
- Supplier
- Orders
- Shipments
- Stock
- Transfers
- Forecasting
- Retail

---

# Teaching Pattern

Every article follows:

```text
Problem
  ↓
Real Business Story
  ↓
Engineering Problem
  ↓
Naive Solution
  ↓
Limitations
  ↓
Better Solution
  ↓
Technology
  ↓
Code
  ↓
Summary
  ↓
Next Topic
```

---

# Engineering Philosophy

Don't teach syntax first.

Teach:

```text
Why
  ↓
How
  ↓
Implementation
```

Readers should understand why the technology exists before learning its APIs.

---

# Coding Standards

Use:

- Next.js
- React
- TypeScript
- Tailwind CSS
- Spring Boot
- Java
- Kafka
- Docker
- Kubernetes

Only open-source technologies.

---

# Final Rule

Whenever generating code, articles, videos, labs, or examples:

Stay inside the Beyond Retail world.

Never invent a different company.

Never switch domains.

The educational world is permanent.
