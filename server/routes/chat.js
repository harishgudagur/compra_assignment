import express from 'express';
import { buildSystemPrompt } from '../prompts/systemPrompt.js';
import { callLLM } from '../services/llmService.js';
import { resizeArtboard, updateNodePosition, scaleNode } from '../services/layoutTransforms.js';
import { validateLayout } from '../utils/jsonValidator.js';

const router = express.Router();

function findNodeByName(layout, name) {
  const lowerName = name.toLowerCase();
  return Object.keys(layout.nodes).find((id) => (layout.nodes[id].name || '').toLowerCase().includes(lowerName));
}

function applyLocalTransform(message, layout) {
  const lower = (message || '').toLowerCase();
  const updated = structuredClone(layout);

  if (
    lower.includes('9:16') ||
    lower.includes('1080x1920') ||
    lower.includes('instagram story') ||
    lower.includes('story size') ||
    lower.includes('story')
  ) {
    return {
      assistantMessage: 'Converted the layout to Instagram Story size.',
      updatedLayout: resizeArtboard(updated, 1080, 1920)
    };
  }

  if (lower.includes('move') && lower.includes('headline') && lower.includes('top')) {
    const headlineId = findNodeByName(updated, 'headline');
    if (headlineId) {
      const artboard = updated.nodes[updated.rootNodes[0]];
      const newY = Math.round(artboard.height * 0.02);
      return {
        assistantMessage: 'Moved the headline to the top.',
        updatedLayout: updateNodePosition(updated, headlineId, updated.nodes[headlineId].x, newY)
      };
    }
  }

  if (lower.includes('make') && lower.includes('headline') && lower.includes('smaller')) {
    const headlineId = findNodeByName(updated, 'headline');
    if (headlineId) {
      return {
        assistantMessage: 'Made the headline smaller.',
        updatedLayout: scaleNode(updated, headlineId, 0.7)
      };
    }
  }

  return null;
}

router.post('/', async (req, res) => {
  try {
    const { message, layout, history = [] } = req.body;

    if (!message || !layout) {
      return res.status(400).json({ error: 'Message and layout are required.' });
    }

    validateLayout(layout);

    const localResponse = applyLocalTransform(message, layout);
    if (localResponse) {
      validateLayout(localResponse.updatedLayout);
      return res.json(localResponse);
    }

    const systemPrompt = buildSystemPrompt();
    try {
      const response = await callLLM(systemPrompt, history, message, layout);

      if (!response || !response.updatedLayout) {
        throw new Error('Invalid assistant response.');
      }

      validateLayout(response.updatedLayout);
      return res.json({ assistantMessage: response.explanation, updatedLayout: response.updatedLayout });
    } catch (llmError) {
      console.error('LLM error, applying fallback transform:', llmError?.message || llmError);

      const fallbackResponse = applyLocalTransform(message, layout);
      if (fallbackResponse) {
        validateLayout(fallbackResponse.updatedLayout);
        return res.json(fallbackResponse);
      }

      return res.json({ assistantMessage: 'Could not reach LLM - returned current layout as fallback.', updatedLayout: layout });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: error.message || 'Server error' });
  }
});

export default router;
