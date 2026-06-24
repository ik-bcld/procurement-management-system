# CLAUDE.md

# CLAUDE.md — Procurement Management System

This file is the single source of truth for Claude when working on this codebase.
Read this entire file before writing any code, suggesting changes, or answering questions about the system.

---

## Project Overview

A full-stack Procurement Management System built with:
- **Frontend:** React.js (Vite + Tailwind CSS + shadcn/ui)
- **Backend:** Node.js + Express.js
- **Database:** PostgreSQL + Prisma ORM
- **Auth:** JWT-based with role-based access control (RBAC)

---

## Repository & Branch Strategy

```
master                  → stable, production-ready base (shared config, auth, DB schema)
├── feature/supplier-management
├── feature/purchase-requisition
├── feature/purchase-order
├── feature/inventory-receiving
├── feature/approval-workflow
└── feature/invoice-payment-reports
```

**Rules:**
- `master` holds shared infrastructure: Prisma schema, auth middleware, base API structure, shared UI components, and env config. No module-specific business logic lives here.
- Each module branch is derived from `master` and contains only code relevant to that module.
- PRs must target `master`. Squash-merge to keep history clean.
- Never commit directly to `master`.
- All branches must stay in sync with `master` via `git rebase origin/master` (not merge) to keep history linear.

---

## Monorepo Structure

```
procurement-system/
├── CLAUDE.md
├── .env.example
├── docker-compose.yml
├── package.json                    # root scripts only
│
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma           # single source of truth for DB schema
│   │   └── migrations/
│   ├── src/
│   │   ├── index.js                # Express entry point
│   │   ├── config/
│   │   │   └── db.js               # Prisma client singleton
│   │   ├── middleware/
│   │   │   ├── auth.js             # JWT verification
│   │   │   ├── rbac.js             # role-based access control
│   │   │   └── errorHandler.js
│   │   ├── modules/
│   │   │   ├── supplier/
│   │   │   │   ├── supplier.routes.js
│   │   │   │   ├── supplier.controller.js
│   │   │   │   └── supplier.service.js
│   │   │   ├── requisition/
│   │   │   ├── purchase-order/
│   │   │   ├── inventory/
│   │   │   ├── approval/
│   │   │   └── invoice/
│   │   └── shared/
│   │       ├── utils/
│   │       └── validators/
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── main.jsx
    │   ├── App.jsx
    │   ├── api/                    # axios instances and API calls per module
    │   ├── components/
    │   │   └── ui/                 # shared shadcn/ui components
    │   ├── layouts/
    │   │   └── DashboardLayout.jsx
    │   ├── modules/
    │   │   ├── supplier/
    │   │   │   ├── pages/
    │   │   │   ├── components/
    │   │   │   └── hooks/
    │   │   ├── requisition/
    │   │   ├── purchase-order/
    │   │   ├── inventory/
    │   │   ├── approval/
    │   │   └── invoice/
    │   ├── store/                  # Zustand global state
    │   └── utils/
    └── package.json
```

---

## Tech Stack & Key Libraries

### Backend
| Package | Purpose |
|---------|---------|
| `express` | HTTP server and routing |
| `prisma` | ORM and DB migrations |
| `@prisma/client` | Type-safe DB queries |
| `jsonwebtoken` | JWT auth |
| `bcryptjs` | Password hashing |
| `zod` | Request validation |
| `cors` | Cross-origin requests |
| `helmet` | Security headers |
| `morgan` | HTTP request logging |
| `dotenv` | Env variable loading |
| `nodemailer` | Email notifications (approvals, alerts) |

### Frontend
| Package | Purpose |
|---------|---------|
| `react` + `vite` | UI framework and bundler |
| `react-router-dom` | Client-side routing |
| `@tanstack/react-query` | Server state and data fetching |
| `axios` | HTTP client |
| `tailwindcss` | Utility-first styling |
| `shadcn/ui` | Prebuilt accessible components |
| `react-hook-form` | Form state and validation |
| `zod` | Shared schema validation |
| `zustand` | Global client state (auth, UI) |
| `recharts` | Charts for reports and dashboards |
| `date-fns` | Date formatting and manipulation |
| `lucide-react` | Icons |

---

## Environment Variables

Use `.env.example` as the canonical reference. Never commit `.env`.

```env
# Backend (.env in /backend)
NODE_ENV=development
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/procurement_db
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d
SMTP_HOST=smtp.mailtrap.io
SMTP_PORT=2525
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_pass
EMAIL_FROM=noreply@procurement.local

# Frontend (.env in /frontend)
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## Database Schema (Prisma)

The schema lives in `backend/prisma/schema.prisma`. All modules share a single schema file. When adding tables for a module branch, add models here and run `npx prisma migrate dev --name <migration-name>`.

### Core Models

```prisma
model User {
  id           String   @id @default(uuid())
  name         String
  email        String   @unique
  passwordHash String
  role         Role
  department   String?
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  requisitions  PurchaseRequisition[]
  approvals     Approval[]
}

enum Role {
  ADMIN
  PROCUREMENT_OFFICER
  FINANCE
  WAREHOUSE
  REQUESTOR
  APPROVER
}

model Supplier {
  id            String         @id @default(uuid())
  supplierCode  String         @unique
  legalName     String
  tradeName     String?
  tier          SupplierTier   @default(APPROVED)
  status        SupplierStatus @default(ACTIVE)
  riskRating    RiskRating     @default(LOW)
  email         String?
  phone         String?
  address       String?
  taxId         String?
  paymentTerms  Int            @default(30)
  createdAt     DateTime       @default(now())
  updatedAt     DateTime       @updatedAt

  contacts      SupplierContact[]
  purchaseOrders PurchaseOrder[]
  evaluations   SupplierEvaluation[]
  contracts     Contract[]
}

enum SupplierTier   { STRATEGIC PREFERRED APPROVED PROVISIONAL }
enum SupplierStatus { ACTIVE INACTIVE SUSPENDED BLACKLISTED }
enum RiskRating     { LOW MEDIUM HIGH CRITICAL }

model PurchaseRequisition {
  id            String      @id @default(uuid())
  prNumber      String      @unique
  requestedBy   User        @relation(fields: [userId], references: [id])
  userId        String
  department    String
  status        PRStatus    @default(DRAFT)
  priority      Priority    @default(NORMAL)
  requiredDate  DateTime
  notes         String?
  totalAmount   Decimal     @db.Decimal(12, 2) @default(0)
  createdAt     DateTime    @default(now())
  updatedAt     DateTime    @updatedAt

  lineItems     PRLineItem[]
  approvals     Approval[]
  purchaseOrder PurchaseOrder?
}

enum PRStatus { DRAFT SUBMITTED UNDER_REVIEW APPROVED REJECTED CONVERTED CANCELLED }
enum Priority { LOW NORMAL HIGH URGENT }

model PRLineItem {
  id           String              @id @default(uuid())
  pr           PurchaseRequisition @relation(fields: [prId], references: [id])
  prId         String
  description  String
  quantity     Decimal             @db.Decimal(10, 2)
  unitPrice    Decimal             @db.Decimal(12, 2)
  unit         String
  totalPrice   Decimal             @db.Decimal(12, 2)
}

model PurchaseOrder {
  id            String      @id @default(uuid())
  poNumber      String      @unique
  supplier      Supplier    @relation(fields: [supplierId], references: [id])
  supplierId    String
  pr            PurchaseRequisition? @relation(fields: [prId], references: [id])
  prId          String?     @unique
  status        POStatus    @default(DRAFT)
  orderDate     DateTime    @default(now())
  expectedDate  DateTime
  totalAmount   Decimal     @db.Decimal(12, 2)
  createdAt     DateTime    @default(now())
  updatedAt     DateTime    @updatedAt

  lineItems     POLineItem[]
  receipts      GoodsReceipt[]
  invoices      Invoice[]
  approvals     Approval[]
}

enum POStatus { DRAFT SENT ACKNOWLEDGED PARTIAL_RECEIVED RECEIVED CLOSED CANCELLED }

model POLineItem {
  id             String        @id @default(uuid())
  po             PurchaseOrder @relation(fields: [poId], references: [id])
  poId           String
  description    String
  quantity       Decimal       @db.Decimal(10, 2)
  unitPrice      Decimal       @db.Decimal(12, 2)
  unit           String
  totalPrice     Decimal       @db.Decimal(12, 2)
  receivedQty    Decimal       @db.Decimal(10, 2) @default(0)
}

model GoodsReceipt {
  id            String        @id @default(uuid())
  grnNumber     String        @unique
  po            PurchaseOrder @relation(fields: [poId], references: [id])
  poId          String
  receivedBy    String
  receivedDate  DateTime      @default(now())
  status        GRNStatus     @default(PENDING)
  notes         String?

  lineItems     GRNLineItem[]
}

enum GRNStatus { PENDING INSPECTED ACCEPTED PARTIALLY_ACCEPTED REJECTED }

model GRNLineItem {
  id           String       @id @default(uuid())
  grn          GoodsReceipt @relation(fields: [grnId], references: [id])
  grnId        String
  poLineItemId String
  description  String
  orderedQty   Decimal      @db.Decimal(10, 2)
  receivedQty  Decimal      @db.Decimal(10, 2)
  acceptedQty  Decimal      @db.Decimal(10, 2)
  condition    String?
}

model Approval {
  id           String      @id @default(uuid())
  entityType   EntityType
  entityId     String
  approver     User        @relation(fields: [approverId], references: [id])
  approverId   String
  step         Int
  status       ApprovalStatus @default(PENDING)
  comments     String?
  decidedAt    DateTime?
  createdAt    DateTime    @default(now())

  pr           PurchaseRequisition? @relation(fields: [prId], references: [id])
  prId         String?
  po           PurchaseOrder?       @relation(fields: [poId], references: [id])
  poId         String?
}

enum EntityType    { PURCHASE_REQUISITION PURCHASE_ORDER INVOICE }
enum ApprovalStatus { PENDING APPROVED REJECTED DELEGATED }

model Invoice {
  id             String        @id @default(uuid())
  invoiceNumber  String        @unique
  po             PurchaseOrder @relation(fields: [poId], references: [id])
  poId           String
  supplierId     String
  invoiceDate    DateTime
  dueDate        DateTime
  amount         Decimal       @db.Decimal(12, 2)
  tax            Decimal       @db.Decimal(12, 2) @default(0)
  totalAmount    Decimal       @db.Decimal(12, 2)
  status         InvoiceStatus @default(PENDING)
  createdAt      DateTime      @default(now())
  updatedAt      DateTime      @updatedAt

  payments       Payment[]
}

enum InvoiceStatus { PENDING UNDER_REVIEW APPROVED PAID PARTIALLY_PAID OVERDUE DISPUTED }

model Payment {
  id            String        @id @default(uuid())
  invoice       Invoice       @relation(fields: [invoiceId], references: [id])
  invoiceId     String
  amount        Decimal       @db.Decimal(12, 2)
  paymentDate   DateTime
  method        PaymentMethod
  reference     String?
  notes         String?
  createdAt     DateTime      @default(now())
}

enum PaymentMethod { BANK_TRANSFER CHECK CREDIT_CARD OTHER }

model Contract {
  id            String         @id @default(uuid())
  contractNumber String        @unique
  supplier      Supplier       @relation(fields: [supplierId], references: [id])
  supplierId    String
  type          ContractType
  startDate     DateTime
  endDate       DateTime
  value         Decimal        @db.Decimal(12, 2)
  status        ContractStatus @default(ACTIVE)
  documentUrl   String?
  createdAt     DateTime       @default(now())
  updatedAt     DateTime       @updatedAt
}

enum ContractType   { MSA SOW PO NDA }
enum ContractStatus { DRAFT ACTIVE EXPIRING EXPIRED TERMINATED }
```

---

## API Conventions

- Base path: `/api/v1`
- All responses follow this envelope:

```json
{
  "success": true,
  "data": {},
  "message": "Optional message",
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

- Errors follow:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human-readable message",
    "details": []
  }
}
```

- Use HTTP status codes correctly: `200`, `201`, `400`, `401`, `403`, `404`, `409`, `422`, `500`
- Always paginate list endpoints: `?page=1&limit=20`
- Always validate request bodies with Zod before hitting the service layer

### Route Map

```
/api/v1/auth
  POST   /login
  POST   /logout
  GET    /me

/api/v1/suppliers
  GET    /                     list with filters
  POST   /                     create supplier
  GET    /:id                  get supplier detail
  PUT    /:id                  update supplier
  DELETE /:id                  deactivate (soft delete)
  GET    /:id/evaluations      list evaluations
  POST   /:id/evaluations      submit evaluation
  GET    /:id/contracts        list contracts

/api/v1/requisitions
  GET    /                     list PRs
  POST   /                     create PR
  GET    /:id                  get PR detail
  PUT    /:id                  update PR (DRAFT only)
  POST   /:id/submit           submit for approval
  POST   /:id/cancel           cancel PR
  POST   /:id/convert          convert approved PR to PO

/api/v1/purchase-orders
  GET    /                     list POs
  POST   /                     create PO
  GET    /:id                  get PO detail
  PUT    /:id                  update PO (DRAFT only)
  POST   /:id/send             send PO to supplier
  POST   /:id/cancel           cancel PO

/api/v1/inventory
  GET    /receipts             list GRNs
  POST   /receipts             create GRN (receive goods)
  GET    /receipts/:id         get GRN detail
  PUT    /receipts/:id/inspect update inspection result

/api/v1/approvals
  GET    /pending              list approvals pending for current user
  POST   /:id/approve          approve
  POST   /:id/reject           reject
  POST   /:id/delegate         delegate to another approver

/api/v1/invoices
  GET    /                     list invoices
  POST   /                     create invoice
  GET    /:id                  get invoice detail
  POST   /:id/approve          approve invoice
  POST   /:id/pay              record payment

/api/v1/reports
  GET    /spend-by-supplier    spend analytics
  GET    /spend-by-department  department spend breakdown
  GET    /po-status-summary    PO pipeline summary
  GET    /invoice-aging        overdue invoice report
  GET    /supplier-performance KPI scores per supplier
```

---

## Modules

### 1. Supplier Management (`feature/supplier-management`)

**Purpose:** Onboard, classify, evaluate, and manage supplier records.

**Key Features:**
- Supplier registration form with document checklist
- Tier classification (Strategic / Preferred / Approved / Provisional)
- Risk rating matrix
- Supplier performance scorecard (OTD, quality, invoice accuracy)
- Contract tracking with expiry alerts
- Status management: Active / Inactive / Suspended / Blacklisted

**Frontend Pages:**
- `/suppliers` — searchable, filterable supplier list
- `/suppliers/new` — onboarding form
- `/suppliers/:id` — supplier profile (overview, contacts, contracts, evaluations, PO history)
- `/suppliers/:id/evaluate` — submit performance scorecard

**Business Rules:**
- Supplier codes are auto-generated (`SUP-YYYYMMDD-XXXX`)
- Blacklisted suppliers cannot be selected on any PO or PR
- Tier 1 (Strategic) suppliers require quarterly evaluation
- Contract expiry triggers email alert 90 days before end date

---

### 2. Purchase Requisition (`feature/purchase-requisition`)

**Purpose:** Allow any authorized user to request goods or services before a PO is raised.

**Key Features:**
- Multi-line item requisition form
- Priority flagging (Low / Normal / High / Urgent)
- Auto-generated PR numbers (`PR-YYYYMMDD-XXXX`)
- Status lifecycle: Draft → Submitted → Under Review → Approved / Rejected → Converted
- Routing to approval workflow on submission
- Conversion of approved PR to Purchase Order

**Frontend Pages:**
- `/requisitions` — list with status filter tabs
- `/requisitions/new` — create PR form
- `/requisitions/:id` — PR detail with line items and approval history
- `/requisitions/:id/edit` — edit (DRAFT status only)

**Business Rules:**
- Only DRAFT PRs can be edited
- Submitted PRs trigger the approval workflow automatically
- A PR can only be converted to a PO once (status becomes CONVERTED)
- Total amount is calculated server-side from line items (not trusted from client)

---

### 3. Purchase Order Management (`feature/purchase-order`)

**Purpose:** Formalize procurement commitments to suppliers after PR approval.

**Key Features:**
- Create PO from approved PR or from scratch
- Auto-generated PO numbers (`PO-YYYYMMDD-XXXX`)
- Link PO to supplier and line items
- Status lifecycle: Draft → Sent → Acknowledged → Partial/Full Received → Closed
- PDF generation for sending to suppliers
- Track received quantities per line item

**Frontend Pages:**
- `/purchase-orders` — PO list with status and supplier filter
- `/purchase-orders/new` — create PO (prefilled if from PR)
- `/purchase-orders/:id` — PO detail with line items, receipts, and invoices
- `/purchase-orders/:id/edit` — edit (DRAFT status only)

**Business Rules:**
- A PO requires at least one line item
- PO total must match sum of line items (validated server-side)
- A PO can only be closed when all GRNs are accepted
- Cancelled POs cannot be reopened

---

### 4. Inventory & Receiving (`feature/inventory-receiving`)

**Purpose:** Record goods received against a PO and perform quality inspection.

**Key Features:**
- Create Goods Receipt Note (GRN) linked to a PO
- Line-item level: ordered qty vs received qty vs accepted qty
- Condition notes per line item
- GRN status: Pending → Inspected → Accepted / Partially Accepted / Rejected
- Auto-updates received quantities on PO line items

**Frontend Pages:**
- `/inventory/receipts` — list of all GRNs
- `/inventory/receipts/new` — create GRN (select PO, fill quantities)
- `/inventory/receipts/:id` — GRN detail and inspection form

**Business Rules:**
- GRNs can only be created against POs in SENT or ACKNOWLEDGED status
- Received quantity cannot exceed ordered quantity per line item
- Partially accepted GRNs update PO status to PARTIAL_RECEIVED
- Full acceptance updates PO status to RECEIVED

---

### 5. Approval Workflow (`feature/approval-workflow`)

**Purpose:** Route PRs, POs, and Invoices through configurable multi-step approvals.

**Key Features:**
- Step-based approval chain (configurable per entity type and amount threshold)
- Approve / Reject / Delegate actions
- Email notifications on each action
- Full audit trail of decisions with timestamps and comments
- Pending approvals dashboard

**Frontend Pages:**
- `/approvals` — inbox of pending approvals for the logged-in user
- `/approvals/:id` — approval detail with entity preview and action buttons

**Approval Rules:**
- PRs ≤ ₱50,000: 1 approver (Department Head)
- PRs ₱50,001–₱500,000: 2 approvers (Department Head → Procurement Manager)
- PRs > ₱500,000: 3 approvers (Department Head → Procurement Manager → Finance Director)
- POs follow the same thresholds
- Rejection at any step cancels the entire chain and notifies the requestor
- Delegation is allowed once per step; delegated approver cannot re-delegate

> **Note:** Approval thresholds should be moved to a config table in the database if they need to be editable at runtime.

---

### 6. Invoice, Payment & Reports (`feature/invoice-payment-reports`)

**Purpose:** Process supplier invoices against POs, record payments, and generate procurement reports.

**Key Features:**
- Create invoice linked to a PO
- 3-way match validation: PO qty → GRN qty → Invoice qty
- Invoice approval before payment
- Payment recording with method and reference
- Overdue invoice tracking
- Reports: spend by supplier, spend by department, PO pipeline, invoice aging, supplier KPIs

**Frontend Pages:**
- `/invoices` — invoice list with status filter
- `/invoices/new` — create invoice (select PO, auto-fill supplier and amounts)
- `/invoices/:id` — invoice detail with payment history
- `/reports` — reports dashboard with charts and export

**Business Rules:**
- Invoice amount cannot exceed PO total without Finance Director approval
- 3-way match discrepancies flag the invoice as DISPUTED automatically
- Payments are immutable once recorded (no edit/delete; issue a credit note instead)
- All reports are date-range filterable and exportable to CSV

---

## RBAC — Role Permissions Matrix

| Action | ADMIN | PROCUREMENT | FINANCE | WAREHOUSE | REQUESTOR | APPROVER |
|--------|-------|-------------|---------|-----------|-----------|----------|
| Create/edit suppliers | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Create PR | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ |
| Approve PR/PO | ✅ | ❌ | ✅ | ❌ | ❌ | ✅ |
| Create/edit PO | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Receive goods (GRN) | ✅ | ✅ | ❌ | ✅ | ❌ | ❌ |
| Create/approve invoice | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ |
| Record payment | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ |
| View reports | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| Manage users | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |

---

## Coding Standards

### General
- Use `async/await` throughout — no raw Promise chains
- All errors must be caught and passed to `next(err)` in Express
- No business logic in route files — routes call controllers, controllers call services
- Services call Prisma directly — no raw SQL unless Prisma cannot handle the query
- Use UUIDs for all primary keys (`@default(uuid())`)
- Soft delete suppliers and users (set `status = INACTIVE`) — never hard delete

### Backend
- Validate all incoming request bodies with a Zod schema before the controller runs
- Use `prisma.$transaction()` for any operation that writes to more than one table
- Auto-generate reference numbers (PR, PO, GRN, etc.) in the service layer, not the client
- Log all approval decisions with `approverId`, `decidedAt`, and `comments`

### Frontend
- All API calls go through `/src/api/` — never call `axios` directly in a component
- Use React Query for all server state — no `useEffect` + `useState` for data fetching
- Use React Hook Form + Zod for all forms
- Use shadcn/ui components first before building custom UI
- Status badges must use consistent color coding across all modules:
  - `DRAFT` → gray
  - `SUBMITTED / PENDING` → yellow
  - `APPROVED / ACTIVE / RECEIVED` → green
  - `REJECTED / SUSPENDED / CANCELLED` → red
  - `PARTIAL` → orange
  - `CLOSED / CONVERTED` → blue

### Naming Conventions
- Files: `kebab-case.js` for backend, `PascalCase.jsx` for React components
- Database columns: `camelCase` in Prisma, mapped to `snake_case` in raw queries
- API routes: `kebab-case` (`/purchase-orders`, not `/purchaseOrders`)
- React Query keys: `['entity', id, 'subresource']` pattern

---

## Auto-Generated Reference Numbers

All reference numbers are generated server-side using this pattern:

```javascript
// Example: PR-20250624-0042
async function generateRefNumber(prefix, model, field) {
  const today = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const count = await prisma[model].count({
    where: { [field]: { startsWith: `${prefix}-${today}` } }
  });
  const seq = String(count + 1).padStart(4, '0');
  return `${prefix}-${today}-${seq}`;
}
```

| Entity | Prefix | Example |
|--------|--------|---------|
| Supplier | `SUP` | `SUP-20250624-0001` |
| Purchase Requisition | `PR` | `PR-20250624-0001` |
| Purchase Order | `PO` | `PO-20250624-0001` |
| Goods Receipt Note | `GRN` | `GRN-20250624-0001` |
| Invoice | `INV` | `INV-20250624-0001` |

---

## Getting Started (Local Development)

```bash
# 1. Clone and install
git clone <repo-url>
cd procurement-system
cp .env.example backend/.env
cp .env.example frontend/.env

# 2. Install dependencies
cd backend && npm install
cd ../frontend && npm install

# 3. Start PostgreSQL (Docker)
docker-compose up -d db

# 4. Run migrations and seed
cd backend
npx prisma migrate dev
npx prisma db seed

# 5. Start servers
# Terminal 1 — backend
cd backend && npm run dev

# Terminal 2 — frontend
cd frontend && npm run dev
```

Backend runs on `http://localhost:5000`
Frontend runs on `http://localhost:5173`

---

## docker-compose.yml (reference)

```yaml
version: '3.9'
services:
  db:
    image: postgres:16-alpine
    restart: unless-stopped
    environment:
      POSTGRES_USER: procurement
      POSTGRES_PASSWORD: procurement
      POSTGRES_DB: procurement_db
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

volumes:
  pgdata:
```

---

## Important Notes for Claude

- When working on a module branch, only add/edit files inside that module's folder (`backend/src/modules/<module>/` and `frontend/src/modules/<module>/`). Do not touch other modules.
- When adding a new Prisma model, always add it to `backend/prisma/schema.prisma` and generate a named migration.
- Never expose `passwordHash` in any API response. Use Prisma `select` to exclude it explicitly.
- Never trust `totalAmount` or calculated fields from the client. Always recalculate server-side.
- When in doubt about which role can perform an action, refer to the RBAC matrix in this file.
- Status transitions must be enforced in the service layer. Always check current status before allowing a transition.
- All monetary values are stored as `Decimal(12, 2)` in Postgres. Use `parseFloat()` carefully on the frontend — display with `toLocaleString()` and the correct currency.