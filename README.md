# Compra Layout Agent

A simple chat-based layout agent web app for design JSON transformation.

## Overview

This project includes:
- A React frontend for chat and preview
- An Express backend to call OpenAI and validate JSON layout transformations
- A starter design JSON layout that can be modified through natural language instructions

## Setup

1. Install backend dependencies:
   ```bash
   cd server
   npm install
   ```
2. Install frontend dependencies:
   ```bash
   cd ../client
   npm install
   ```
3. Create `.env` in `server` with your OpenAI API key:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   PORT=3002
   ```

4. Start the backend:
   ```bash
   cd server
   npm run dev
   ```
5. Start the frontend:
   ```bash
   cd ../client
   npm run dev
   ```

## Usage

- Open the frontend in your browser.
- Use the chat input to give instructions like:
  - "Convert this design to 9:16"
  - "Move the headline to the top"
  - "Make the headline smaller"
  - "Change the headline color to red"
- The layout JSON and wireframe preview will update with each response.

## Notes

- Keep `.env` out of version control.
- This project uses normalized coordinates to preserve layout position when resizing the artboard.
