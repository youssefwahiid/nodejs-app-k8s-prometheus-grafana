// Import required libraries
const express = require('express');
const client = require('prom-client');

const app = express();
const port = 3000;

// Create a Registry to register metrics
const register = new client.Registry();

// Add default labels to all metrics
register.setDefaultLabels({
  app: 'nodejs_dolfined_app'
});

// Enable collection of default system metrics (CPU, memory, event loop, etc.)
client.collectDefaultMetrics({ register });

// Define a custom counter metric for HTTP requests to the root path
const rootHttpRequestCounter = new client.Counter({
  name: 'http_requests_root_total',
  help: 'Total number of HTTP requests to the root path',
});

// Register the custom metric
register.registerMetric(rootHttpRequestCounter);

// Middleware to increment counter for `/` requests
app.use((req, res, next) => {
  if (req.path === '/') {
    rootHttpRequestCounter.inc();
  }
  next();
});

// Endpoint for Prometheus to scrape metrics
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

// Root endpoint
app.get('/', (req, res) => {
  res.send('Hello Youssef Waheed ,Welcome Back');
});

// Start the server
app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
