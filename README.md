# kubix-node

Example Node.js/Express microservice for kubix demo.

**Service:** Payment processing  
**Owner:** payments-team  
**Language:** JavaScript (Express)  

## Endpoints

- `GET /payments` — List payments
- `POST /payments` — Create payment intent
- `GET /payments/:id` — Get payment
- `POST /payments/:id/capture` — Capture
- `POST /payments/:id/refund` — Refund
- `GET /payment-methods` — List methods
- `POST /payment-methods` — Add method
- `DELETE /payment-methods/:id` — Remove method
- `POST /webhooks/stripe` — Stripe webhook

## Dependencies

- **kubix-go** — user lookup for payment methods

## Kubix Integration

This repo uses `.kubix/catalog.yaml` for service metadata.
The kubix-collector automatically extracts API routes from
`app.get()`, `app.post()` calls in `index.js`.
