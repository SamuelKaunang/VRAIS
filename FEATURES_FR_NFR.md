# 📋 VRAIS - Features & Requirements Documentation

> **Status Reference**: Based on `vrais-backend` v1.0 and `vrais-frontend` v0.1.0 as of January 12, 2026.

This document outlines the **Functional Requirements (FR)** and **Non-Functional Requirements (NFR)** for the VRAIS platform. It distinguishes between features already implemented in the current build and those planned for future releases.

---

## 📊 Status Summary

| Module                    | Status             | Completion                       |
| :------------------------ | :----------------- | :------------------------------- |
| **Authentication**        | ✅ **Implemented** | 100%                             |
| **Verification Logic**    | ✅ **Implemented** | 90% (C2PA using stubs)           |
| **System Infrastructure** | ✅ **Implemented** | 100% (Docker, Redis, PG)         |
| **Frontend Core UI**      | ✅ **Implemented** | 100% (Design System)             |
| **Dashboard**             | ✅ **API Ready**   | 80% (API done, Frontend pending) |
| **Public Certificate**    | ✅ **API Ready**   | 50% (API done, Frontend pending) |
| **Payments**              | 📅 **Planned**     | 0%                               |

---

## 🛠️ Functional Requirements (FR)

### 1. Authentication & User Management

| ID             | Feature                | Description                                                      | Status            |
| :------------- | :--------------------- | :--------------------------------------------------------------- | :---------------- |
| **FR-AUTH-01** | **User Registration**  | Users can sign up with Email, Username, and Password.            | ✅ **DONE**       |
| **FR-AUTH-02** | **Secure Login**       | JWT-based authentication with bcrypt password hashing.           | ✅ **DONE**       |
| **FR-AUTH-03** | **Route Protection**   | Middleware redirects unauthenticated users from protected pages. | ✅ **DONE**       |
| **FR-AUTH-04** | **Token Management**   | Automatic token storage in secure cookies & Axios interceptors.  | ✅ **DONE**       |
| **FR-AUTH-05** | **Profile Management** | Users can update profile picture, bio, and website.              | ✅ **DONE** (API) |
| **FR-AUTH-06** | **Password Change**    | Users can change their password securely.                        | ✅ **DONE** (API) |
| **FR-AUTH-07** | **Token Refresh**      | JWT tokens can be refreshed without re-login.                    | ✅ **DONE** (API) |
| **FR-AUTH-08** | **Logout**             | Users can logout and invalidate session.                         | ✅ **DONE** (API) |

### 2. Verification System (Trinity of Authenticity)

| ID            | Feature                        | Description                                                                                | Status                                            |
| :------------ | :----------------------------- | :----------------------------------------------------------------------------------------- | :------------------------------------------------ |
| **FR-VER-01** | **WIP Hashing (Method A)**     | Backend hashes 3 files (Sketch, Flat, Final) using SHA-256 to prove progression.           | ✅ **DONE**                                       |
| **FR-VER-02** | **Layer Parsing (Method B)**   | Backend analyzes PSD/Clip file headers, layer counts, and names.                           | ✅ **DONE**                                       |
| **FR-VER-03** | **AI Pattern Detection**       | System flags suspicious layer names (e.g., "Generated", "Layer 1" only).                   | ✅ **DONE**                                       |
| **FR-VER-04** | **Authenticity Scoring**       | Algorithm calculates score (0-100) based on methods used.                                  | ✅ **DONE**                                       |
| **FR-VER-05** | **C2PA Validation (Method C)** | Extract and validate Content Credentials metadata.                                         | ⚠️ **PARTIAL** (Structure ready, library pending) |
| **FR-VER-06** | **Badge Assignment**           | System assigns descriptive tags (e.g., "Verified Layer", "Verified WIP") instead of tiers. | ✅ **DONE**                                       |

### 3. Dashboard & Management

| ID             | Feature                 | Description                                                        | Status            |
| :------------- | :---------------------- | :----------------------------------------------------------------- | :---------------- |
| **FR-DASH-01** | **Artist Dashboard**    | Overview of verified works, reputation score, and recent activity. | ✅ **DONE** (API) |
| **FR-DASH-02** | **Dashboard Stats API** | Endpoints for total certificates, badge distribution, reputation.  | ✅ **DONE**       |
| **FR-DASH-03** | **Activity Feed API**   | Recent verification activity with pagination.                      | ✅ **DONE**       |
| **FR-DASH-04** | **Upload Interface**    | Drag-and-drop zone for uploading files for verification.           | 📅 **PLANNED**    |
| **FR-DASH-05** | **Certificate Manager** | List view of all verified certificates with status filter.         | ✅ **DONE** (API) |
| **FR-DASH-06** | **Certificate Update**  | Update certificate title, description, visibility.                 | ✅ **DONE** (API) |
| **FR-DASH-07** | **Certificate Delete**  | Soft delete certificates.                                          | ✅ **DONE** (API) |
| **FR-DASH-08** | **Visibility Toggle**   | Toggle certificate public/private status.                          | ✅ **DONE** (API) |

### 4. Public Access & Social

| ID            | Feature                     | Description                                                                      | Status            |
| :------------ | :-------------------------- | :------------------------------------------------------------------------------- | :---------------- |
| **FR-PUB-01** | **Public Certificate Page** | Dynamic page (`/verify/:id`) showing proof of authenticity for external sharing. | ✅ **DONE** (API) |
| **FR-PUB-02** | **Social Sharing**          | One-click share to Twitter/X, LinkedIn, Instagram.                               | 📅 **PLANNED**    |
| **FR-PUB-03** | **Engagement**              | Users can 'Like' or 'Verify' (community vote) on certificates.                   | 📅 **PLANNED**    |

---

## 🚀 Non-Functional Requirements (NFR)

### 1. Performance & Scalability

| ID              | Requirement           | Metric/Goal                                             | Current Status               |
| :-------------- | :-------------------- | :------------------------------------------------------ | :--------------------------- |
| **NFR-PERF-01** | **API Response Time** | Auth < 200ms, Verification < 2s                         | ✅ **< 100ms** (Healthcheck) |
| **NFR-PERF-02** | **Scalability**       | Microservices architecture ready for horizontal scaling | ✅ **Dockerized**            |
| **NFR-PERF-03** | **Caching**           | Redis implementation for session & data caching         | ✅ **Redis Integrated**      |
| **NFR-PERF-04** | **File Handling**     | Support large files (up to 100MB) without memory leaks  | ✅ **Stream Processing**     |

### 2. Security & Compliance

| ID             | Requirement           | Detail                                        | Current Status             |
| :------------- | :-------------------- | :-------------------------------------------- | :------------------------- |
| **NFR-SEC-01** | **Password Security** | Bcrypt hashing with cost 10+                  | ✅ **Implemented**         |
| **NFR-SEC-02** | **Transmission**      | HTTPS enforced (production) / Secure Cookies  | ✅ **Implemented**         |
| **NFR-SEC-03** | **Input Validation**  | Zod (Frontend) + Type Safety (Backend)        | ✅ **Implemented**         |
| **NFR-SEC-04** | **Rate Limiting**     | Prevent DDoS on verification & auth endpoints | ✅ **Implemented** (Redis) |

### 3. Usability & Experience

| ID            | Requirement         | Detail                                           | Current Status     |
| :------------ | :------------------ | :----------------------------------------------- | :----------------- |
| **NFR-UX-01** | **Visual Identity** | Futuristic Glassmorphism aesthetics              | ✅ **Implemented** |
| **NFR-UX-02** | **Responsiveness**  | Mobile-first design for all pages                | ✅ **Implemented** |
| **NFR-UX-03** | **Feedback**        | Immediate visual feedback (Toasts, Error shakes) | ✅ **Implemented** |

---

## 🔮 Future Roadmap (Functional)

These features are outlined in the Technical Blueprint but not yet prioritized for MVP v1.0:

1.  **Monetization / Subscription System**

    - Stripe/Midtrans integration.

2.  **Admin Dashboard** (Implemented)

    - Manual review interface.
    - User ban/suspend capabilities.
    - Global analytics view.

3.  **API for Marketplaces (B2B)**

    - External API for NFT marketplaces (OpenSea, etc.) to query VRAIS authenticity status programmatically.

4.  **Blockchain Integration (Optional/Phase 3)**
    - Minting "Certificate of Authenticity" as Soulbound Tokens (SBT) on Polygon/Solana.
