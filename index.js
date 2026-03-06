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

app.listen(PORT, () => {
  console.log(`Nomad API running on http://localhost:${PORT}`);
  console.log(`Swagger UI: http://localhost:${PORT}/api-docs`);
});
