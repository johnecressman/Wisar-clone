# User Provisioning System

A full-stack enterprise user provisioning and access management application.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS |
| Backend | NestJS 10 with Fastify adapter |
| Database | PostgreSQL 16 with Prisma ORM |
| Validation | Zod (frontend), class-validator (backend) |
| API Docs | Swagger / OpenAPI |
| Containers | Docker Desktop + Docker Compose |

---

## Project Structure

```
TomProject/
├── docker-compose.yml        # Orchestrates web, api, db containers
├── README.md
├── api/                      # NestJS backend
│   ├── Dockerfile
│   ├── prisma/
│   │   ├── schema.prisma     # Database schema
│   │   └── seed.ts           # Reference data seed
│   └── src/
│       ├── main.ts
│       ├── app.module.ts
│       ├── prisma/           # Prisma service (global)
│       ├── users/            # User CRUD
│       ├── requests/         # Provisioning request CRUD
│       ├── demographics/     # Request demographics
│       ├── catalog/          # Reference data (apps, shares, etc.)
│       ├── access/           # Request access items
│       ├── preview/          # Preview diff generation
│       ├── audit/            # Audit log
│       └── notifications/    # Notification recipients
└── web/                      # Next.js frontend
    ├── Dockerfile
    └── src/
        ├── app/
        │   ├── page.tsx           # Home - action selector
        │   ├── requests/page.tsx  # All requests list
        │   └── users/
        │       ├── add/page.tsx      # Add user flow
        │       ├── modify/page.tsx   # Modify user flow
        │       └── delete/page.tsx   # Delete user flow
        ├── components/
        │   ├── DualListSelector.tsx   # Reusable dual-list UI
        │   ├── DemographicsForm.tsx   # User demographics form
        │   ├── RequestHeader.tsx      # Step indicator header
        │   ├── TabbedAccessEditor.tsx # Tabbed access editor
        │   └── PreviewDiffCard.tsx    # Preview diff display
        ├── hooks/
        │   └── useCatalog.ts
        ├── lib/
        │   └── api.ts           # Axios API client
        └── types/
            └── index.ts         # Shared TypeScript types
```

---

## Quick Start (Docker Desktop)

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running
- Ports 3000, 4000, 5432 available on your machine

### 1. Clone / navigate to the project

```bash
cd D:/TomProject
```

### 2. Start all services

```bash
docker compose up --build
```

This will:
1. Start PostgreSQL on port **5432**
2. Build and start the NestJS API on port **4000** (runs migrations + seed automatically)
3. Build and start the Next.js web app on port **3000**

First build takes ~3–5 minutes. Subsequent starts are much faster.

### 3. Open the application

| Service | URL |
|---|---|
| Web App | http://localhost:3000 |
| REST API | http://localhost:4000 |
| Swagger Docs | http://localhost:4000/api/docs |

### 4. Stop services

```bash
docker compose down
```

To also remove the database volume:

```bash
docker compose down -v
```

---

## Local Development (without Docker)

### Prerequisites

- Node.js 20+
- PostgreSQL 16 running locally

### API setup

```bash
cd api
cp .env.example .env
# Edit .env with your DATABASE_URL if needed

npm install
npx prisma migrate dev --name init
npx prisma db seed
npm run start:dev
```

API runs on http://localhost:4000

### Web setup

```bash
cd web
cp .env.example .env.local
# NEXT_PUBLIC_API_URL=http://localhost:4000

npm install
npm run dev
```

Web runs on http://localhost:3000

---

## API Endpoints

All endpoints are documented at `/api/docs` (Swagger UI).

### Users
| Method | Path | Description |
|---|---|---|
| GET | /users | List all active users |
| GET | /users/search?q= | Search users |
| GET | /users/:id | Get user by ID/userId/employeeId |
| POST | /users | Create user |
| PUT | /users/:id | Update user |
| DELETE | /users/:id | Deactivate user |

### Requests
| Method | Path | Description |
|---|---|---|
| GET | /requests | List all requests |
| GET | /requests/:id | Get request |
| POST | /requests | Create request (ADD/MODIFY/DELETE) |
| POST | /requests/:id/submit | Submit request |
| PATCH | /requests/:id/status | Update status |
| DELETE | /requests/:id | Delete draft |

### Request sub-resources
| Method | Path | Description |
|---|---|---|
| GET/PUT | /requests/:id/demographics | Get/upsert demographics |
| GET/PUT | /requests/:id/access | Get/replace access items |
| DELETE | /requests/:id/access/:itemId | Remove access item |
| GET/PUT | /requests/:id/notifications | Get/replace notification recipients |
| GET | /requests/:id/preview | Generate preview diff |

### Catalog (reference data)
| Method | Path | Description |
|---|---|---|
| GET | /catalog | All catalog data |
| GET | /catalog/applications | Applications |
| GET | /catalog/application-classes | Application classes |
| GET | /catalog/data-shares | Data shares |
| GET | /catalog/public-folders | Public folders |
| GET | /catalog/mail-lists | Mail lists |
| GET | /catalog/job-titles | Job titles |
| GET | /catalog/user-types | User types |

### Audit
| Method | Path | Description |
|---|---|---|
| GET | /audit/requests/:id | Audit log for request |
| GET | /audit/users/:id | Audit log for user |

---

## Database Schema

Key tables:

- **users** — provisioned user accounts
- **requests** — provisioning requests (ADD/MODIFY/DELETE)
- **request_demographics** — demographics data for a request
- **request_access_items** — access selections per request
- **request_notifications** — notification recipients per request
- **audit_logs** — full audit history
- **applications**, **application_classes**, **data_shares**, **public_folders**, **mail_lists** — catalog/reference items
- **ref_job_titles**, **ref_user_types** — reference lookup tables

---

## Features

### Provisioning Flows

1. **Add User** — 3 steps: Demographics → Access → Preview & Submit
2. **Modify User** — 4 steps: Find User → Demographics → Access → Preview & Submit
3. **Delete User** — 3 steps: Find User → Confirm → Preview & Submit

### Access Editor

- Five tabs: Applications, Data Shares/X Drive, Shared Mail/Public Folders, Mail Lists, Optional App Classes
- Dual-list selector with search/filter on both sides
- Draft saved per tab — changes persist as you navigate between tabs

### Preview

- Shows current vs. requested values for all demographics fields
- Shows adds/removes for each access category
- Validation warnings before submission
- Blocks submit if required fields are missing

### Audit

- All requests linked to audit log entries
- Audit history shown during delete flow

---

## Architecture Notes

### Future LDAP/AD Integration

The `UsersService` and `AccessService` are structured to support an adapter pattern. To integrate with LDAP/AD:

1. Create `src/adapters/ldap.adapter.ts` implementing a common `IDirectoryAdapter` interface
2. Inject the adapter into `UsersService`
3. Replace direct Prisma writes with adapter calls that sync to AD and write to the local DB for caching/audit

### Environment Variables

| Variable | Default | Description |
|---|---|---|
| `DATABASE_URL` | — | PostgreSQL connection string |
| `PORT` | 4000 | API port |
| `NODE_ENV` | development | Node environment |
| `NEXT_PUBLIC_API_URL` | http://localhost:4000 | API base URL for the frontend |
