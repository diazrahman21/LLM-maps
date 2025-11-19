import express from 'express';
import * as llmController from '../controllers/llm.controller.js';
import { validateRequest } from '../middlewares/validateRequest.js';
import { llmQuerySchema } from '../models/places.schema.js';

const router = express.Router();

/**
 * @route   GET /api/llm/health
 * @desc    Health check for LLM integration service
 * @access  Public
 */
router.get('/health', llmController.healthCheck);

/**
 * @route   POST /api/llm/query
 * @desc    Process natural language query from LLM (Open WebUI)
 * @access  Public
 * @body    { message, latitude?, longitude?, radius? }
 */
router.post(
  '/query',
  validateRequest(llmQuerySchema),
  llmController.processLLMQuery
);

export default router;
