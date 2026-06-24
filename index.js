const express = require('express')
const app = express()
app.use(express.json())

// Payments
app.get('/payments', (req, res) => {
  res.json([{ id: 1, amount: 9900, currency: 'USD', status: 'captured' }])
})

app.post('/payments', (req, res) => {
  res.status(201).json({ id: 2, status: 'pending', client_secret: 'pi_...' })
})

app.get('/payments/:id', (req, res) => {
  res.json({ id: req.params.id, amount: 9900, status: 'captured' })
})

app.post('/payments/:id/capture', (req, res) => {
  res.json({ id: req.params.id, status: 'captured' })
})

app.post('/payments/:id/refund', (req, res) => {
  res.json({ id: req.params.id, status: 'refunded' })
})

// Payment methods
app.get('/payment-methods', (req, res) => {
  res.json([{ id: 1, type: 'card', last4: '4242' }])
})

app.post('/payment-methods', (req, res) => {
  res.status(201).json({ id: 2, type: 'card', last4: '1234' })
})

app.delete('/payment-methods/:id', (req, res) => {
  res.sendStatus(204)
})

// Webhooks
app.post('/webhooks/stripe', (req, res) => {
  console.log('stripe webhook received')
  res.json({ received: true })
})

app.get('/health', (req, res) => res.json({ status: 'ok' }))

app.listen(3000, () => console.log('kubix-node payment-service on :3000'))
