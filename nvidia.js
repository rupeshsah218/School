// ============================================================
// NVIDIA AI INTEGRATION CODE FOR AI-SOLUTIONS PROJECT
// ============================================================
// Uses the OpenAI-compatible SDK pointing at NVIDIA's endpoint
// Model: nvidia/nemotron-3-nano-omni-30b-a3b-reasoning
// ============================================================

const { OpenAI } = require('openai');

// ── NVIDIA client (drop-in for OpenAI SDK) ──────────────────
function getNvidiaClient() {
  return new OpenAI({
    apiKey: process.env.NVIDIA_API_KEY,
    baseURL: 'https://integrate.api.nvidia.com/v1',
  });
}

// ============================================================
// 1. CHATBOT HANDLER
//    Replace the Gemini block in routes/main.js → POST /api/chat
// ============================================================
async function nvidiaChat(message, history = []) {
  const client = getNvidiaClient();

  // Build messages array from session history
  const messages = [
    {
      role: 'system',
      content:
        'You are a knowledgeable and friendly AI assistant for AI-Solutions, a company specialising in AI-driven software including automation, NLP, predictive analytics, and computer vision. ' +
        'Help visitors understand our services, case studies, and how to get started. ' +
        'Always provide detailed, helpful responses of at least 2–3 sentences. ' +
        'If asked about NVIDIA, explain that AI-Solutions uses NVIDIA GPU infrastructure (A100/H100) in our training pipelines. ' +
        'Never give one-line answers.',
    },
    // Inject conversation history so the bot never forgets the session
    ...history.map((h) => ({
      role: h.role === 'model' ? 'assistant' : 'user',
      content: h.text,
    })),
    { role: 'user', content: message },
  ];

  let fullContent = '';
  let fullReasoning = '';

  const stream = await client.chat.completions.create({
    model: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning',
    messages,
    temperature: 0.6,
    top_p: 0.95,
    max_tokens: 4096,            // lower for chat speed
    reasoning_budget: 1024,      // reasoning tokens (thinking)
    chat_template_kwargs: { enable_thinking: true },
    stream: true,
  });

  for await (const chunk of stream) {
    const reasoning = chunk.choices[0]?.delta?.reasoning_content;
    const content   = chunk.choices[0]?.delta?.content;
    if (reasoning) fullReasoning += reasoning;
    if (content)   fullContent   += content;
  }

  // Return the visible reply (content), not the internal reasoning
  return fullContent.trim() || fullReasoning.trim() || "I couldn't generate a response. Please try again.";
}


// ============================================================
// 2. CONTACT FORM AI RESPONSE HANDLER
//    Replace the Gemini block in routes/main.js → POST /contact
// ============================================================
async function nvidiaContactResponse({ name, company, job_title, country, job_details }) {
  const client = getNvidiaClient();

  const messages = [
    {
      role: 'system',
      content:
        'You are a professional assistant for AI-Solutions. ' +
        'Draft warm, detailed, helpful initial response emails to customer inquiries. ' +
        'Write at least 3 paragraphs.',
    },
    {
      role: 'user',
      content:
        `Draft a professional response to this customer inquiry.\n\n` +
        `Customer Name: ${name}\n` +
        `Company: ${company || 'N/A'}\n` +
        `Job Title: ${job_title || 'N/A'}\n` +
        `Country: ${country || 'N/A'}\n` +
        `Inquiry: ${job_details}`,
    },
  ];

  let fullContent = '';

  const stream = await client.chat.completions.create({
    model: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning',
    messages,
    temperature: 0.6,
    top_p: 0.95,
    max_tokens: 2048,
    reasoning_budget: 512,
    chat_template_kwargs: { enable_thinking: true },
    stream: true,
  });

  for await (const chunk of stream) {
    fullContent += chunk.choices[0]?.delta?.content || '';
  }

  return (
    fullContent.trim() ||
    'Thank you for reaching out to AI-Solutions. Our team will review your inquiry and respond within 24 hours.'
  );
}


// ============================================================
// 3. ADMIN — REGENERATE AI RESPONSE
//    Replace the Gemini block in routes/admin.js
//    → POST /admin/inquiries/:id/ai-response
// ============================================================
async function nvidiaRegenerateResponse({ name, company, job_title, country, job_details }) {
  const client = getNvidiaClient();

  const messages = [
    {
      role: 'system',
      content:
        'You are a professional AI assistant for AI-Solutions. ' +
        'Draft thorough, helpful responses to customer inquiries. Minimum 3 paragraphs.',
    },
    {
      role: 'user',
      content:
        `Regenerate a detailed response for this inquiry.\n\n` +
        `Customer: ${name}\n` +
        `Company: ${company}\n` +
        `Job Title: ${job_title}\n` +
        `Country: ${country}\n` +
        `Inquiry: ${job_details}`,
    },
  ];

  let fullContent = '';

  const stream = await client.chat.completions.create({
    model: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning',
    messages,
    temperature: 0.6,
    top_p: 0.95,
    max_tokens: 2048,
    reasoning_budget: 512,
    chat_template_kwargs: { enable_thinking: true },
    stream: true,
  });

  for await (const chunk of stream) {
    fullContent += chunk.choices[0]?.delta?.content || '';
  }

  return fullContent.trim() || 'Unable to generate response — please check your NVIDIA API key.';
}


// ============================================================
// EXPORT all three functions
// ============================================================
module.exports = { nvidiaChat, nvidiaContactResponse, nvidiaRegenerateResponse };
