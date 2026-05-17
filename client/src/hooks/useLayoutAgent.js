// client/src/hooks/useLayoutAgent.js

import { useState } from 'react';
import initialLayout from '../data/initialLayout.json';
import { postChatMessage } from '../utils/api';

export function useLayoutAgent() {
  const [layout, setLayout] = useState(initialLayout);

  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(false);

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    const userMessage = {
      role: 'user',
      content: text,
    };

    // IMPORTANT FIX:
    // Create updated messages FIRST
    const updatedMessages = [
      ...messages,
      userMessage,
    ];

    // Update UI immediately
    setMessages(updatedMessages);

    setLoading(true);

    try {
      const response = await postChatMessage({
        message: text,
        layout,
        history: updatedMessages.slice(-6),
      });

      if (response.updatedLayout) {
        setLayout(response.updatedLayout);
      }

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            response.explanation ||
            response.assistantMessage ||
            'Layout updated successfully.',
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'Something went wrong while updating the layout.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return {
    layout,
    messages,
    loading,
    sendMessage,
  };
}