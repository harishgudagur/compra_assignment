# Approach

This assignment is built as a two-part app:

- `client/` contains a React + Vite frontend with a chat UI, JSON viewer, and wireframe preview.
- `server/` contains an Express API that forwards instructions to the OpenAI chat model and validates the returned layout JSON.

Key ideas:

- The layout JSON uses both absolute pixel values and normalized coordinates (`nx`, `ny`, `nw`, `nh`).
- The backend relies on a strict system prompt so the model returns only valid JSON.
- The frontend maintains the last few chat messages for context and displays a live preview of the layout.

Trade-offs:

- The backend currently uses OpenAI; with more time this could be extended to Anthropic Claude.
- The system prompt is intentionally strict to reduce invalid JSON output.
- Layout transformations are validated before being applied, preventing broken updates.
