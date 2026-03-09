const express = require('express');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const app = express();
const PORT = process.env.PORT || 3000;

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Nomad API',
      version: '0.1.0',
      description: 'Nomad agentic framework API',
    },
    servers: [{ url: `http://localhost:${PORT}` }],
  },
  apis: ['./index.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Health check
 *     description: Returns service health status and current timestamp
 *     responses:
 *       200:
 *         description: Service is healthy
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: ok
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                   example: '2026-03-06T20:00:00.000Z'
 */
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

/**
 * @swagger
 * /status:
 *   get:
 *     summary: Framework status
 *     description: Returns Nomad framework metadata and process uptime
 *     responses:
 *       200:
 *         description: Framework status
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 framework:
 *                   type: string
 *                   example: Nomad
 *                 version:
 *                   type: string
 *                   example: 0.1.0
 *                 agents:
 *                   type: array
 *                   items:
 *                     type: string
 *                   example: ['Axiom', 'Hwek']
 *                 uptime:
 *                   type: number
 *                   example: 42.5
 */
app.get('/status', (req, res) => {
  res.json({
    framework: 'Nomad',
    version: '0.1.0',
    agents: ['Axiom', 'Hwek'],
    uptime: process.uptime(),
  });
});

/**
 * @swagger
 * /api/data:
 *   get:
 *     summary: Fetch structured data for display
 *     description: Returns a paginated array of data objects. Supports optional limit parameter. No authentication required - public MVP endpoint.
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *           minimum: 1
 *           maximum: 100
 *         description: Maximum number of items to return
 *     responses:
 *       200:
 *         description: Successfully retrieved data array
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     description: Unique identifier for the data item
 *                     example: item-001
 *                   title:
 *                     type: string
 *                     description: Display title of the item
 *                     example: Sample Data Item
 *                   description:
 *                     type: string
 *                     description: Brief description of the item
 *                     example: This is a sample data item for testing
 *                   timestamp:
 *                     type: string
 *                     format: date-time
 *                     description: ISO 8601 timestamp when item was created
 *                     example: '2026-03-09T11:50:00.000Z'
 *                   status:
 *                     type: string
 *                     enum: ['active', 'inactive', 'pending']
 *                     description: Current status of the item
 *                     example: active
 *             examples:
 *               success:
 *                 summary: Example successful response
 *                 value:
 *                   - id: item-001
 *                     title: Setup API Contract
 *                     description: Define REST endpoint for data display feature
 *                     timestamp: '2026-03-09T11:50:00.000Z'
 *                     status: active
 *                   - id: item-002
 *                     title: Build React Component
 *                     description: Create data display component with TypeScript
 *                     timestamp: '2026-03-09T12:00:00.000Z'
 *                     status: pending
 *                   - id: item-003
 *                     title: Integration Tests
 *                     description: End-to-end testing of API and frontend
 *                     timestamp: '2026-03-08T15:30:00.000Z'
 *                     status: inactive
 *       400:
 *         description: Invalid query parameters
 */
app.get('/api/data', (req, res) => {
  // Parse limit from query parameters (default 10, max 100)
  let limit = parseInt(req.query.limit) || 10;
  if (isNaN(limit) || limit < 1) limit = 10;
  if (limit > 100) limit = 100;

  // Sample data - in production this would come from a database or service
  const allData = [
    {
      id: 'item-001',
      title: 'Setup API Contract',
      description: 'Define REST endpoint for data display feature',
      timestamp: '2026-03-09T11:50:00.000Z',
      status: 'active',
    },
    {
      id: 'item-002',
      title: 'Build React Component',
      description: 'Create data display component with TypeScript',
      timestamp: '2026-03-09T12:00:00.000Z',
      status: 'pending',
    },
    {
      id: 'item-003',
      title: 'Integration Tests',
      description: 'End-to-end testing of API and frontend',
      timestamp: '2026-03-08T15:30:00.000Z',
      status: 'inactive',
    },
    {
      id: 'item-004',
      title: 'API Documentation',
      description: 'Write Swagger docs and deployment guide',
      timestamp: '2026-03-07T09:15:00.000Z',
      status: 'active',
    },
    {
      id: 'item-005',
      title: 'Code Review',
      description: 'Cross-team review of API and component',
      timestamp: '2026-03-06T14:45:00.000Z',
      status: 'pending',
    },
  ];

  // Return sliced data based on limit
  const data = allData.slice(0, limit);
  res.json(data);
});

app.listen(PORT, () => {
  console.log(`Nomad API running on http://localhost:${PORT}`);
  console.log(`Swagger UI: http://localhost:${PORT}/api-docs`);
});
