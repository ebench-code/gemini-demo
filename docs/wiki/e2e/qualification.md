# Service Qualification Flow & Synthetic Test Data

## Supported Qualification States
- `FIBER_ELIGIBLE`: Single-family premise qualifies immediately for Fiber 1G (1000 Mbps).
- `MDU_PENDING`: Multi-dwelling unit premise requires secondary unit/apartment verification (`[data-testid="secondary-unit-input"]`, `[data-testid="verify-unit-btn"]`, result in `[data-testid="unit-result"]`).

## Approved Synthetic Addresses (Non-PII)
- `100 FIBER WAY` -> Returns `FIBER_ELIGIBLE`
- `400 TOWER PL` with Secondary Unit `4B` -> Returns `MDU_PENDING`, then `Unit 4B eligible for Fiber 1G`

## Out of Scope Flows
- Copper SMB qualification
- Appointment Booking (`/appointment`)
- Order Retry (`/order-retry`)