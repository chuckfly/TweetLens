import type { APIConfig, GeminiResponse, LLMAnalysisResponse, AnalysisResult } from '../shared/types';
import { buildAnalysisPrompt } from '../shared/prompt';

interface OpenAIResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
}

type APIFormat = 'gemini' | 'openai';

function detectAPIFormat(baseURL: string): APIFormat {
  if (baseURL.includes('googleapis.com') || baseURL.includes('generativelanguage')) {
    return 'gemini';
  }
  return 'openai';
}

export async function analyzeTweet(
  tweetId: string,
  tweetText: string,
  config: APIConfig,
  customPrompt?: string
): Promise<AnalysisResult> {
  const prompt = buildAnalysisPrompt(tweetText, customPrompt);
  const format = detectAPIFormat(config.baseURL);
  
  if (format === 'openai') {
    return analyzeTweetOpenAI(tweetId, prompt, config);
  } else {
    return analyzeTweetGemini(tweetId, prompt, config);
  }
}

async function analyzeTweetGemini(
  tweetId: string,
  prompt: string,
  config: APIConfig
): Promise<AnalysisResult> {
  const baseURL = config.baseURL.replace(/\/+$/, '');
  const url = `${baseURL}/models/${config.model}:generateContent`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': config.apiKey,
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 2000,
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API 请求失败: ${response.status} - ${errorText}`);
  }

  const data: GeminiResponse = await response.json();
  const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!responseText) {
    throw new Error('API 返回空响应');
  }

  const parsed = parseAnalysisResponse(responseText);
  
  return {
    tweetId,
    type: parsed.type,
    tags: parsed.tags,
    confidence: parsed.confidence,
    reason: parsed.reason,
    analyzedAt: Date.now(),
    model: config.model,
  };
}

async function analyzeTweetOpenAI(
  tweetId: string,
  prompt: string,
  config: APIConfig
): Promise<AnalysisResult> {
  let baseURL = config.baseURL.replace(/\/+$/, '');
  
  if (!baseURL.endsWith('/v1')) {
    baseURL = `${baseURL}/v1`;
  }
  
  const url = `${baseURL}/chat/completions`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.3,
      max_tokens: 2000,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API 请求失败: ${response.status} - ${errorText}`);
  }

  const data: OpenAIResponse = await response.json();
  const responseText = data.choices?.[0]?.message?.content;

  if (!responseText) {
    throw new Error('API 返回空响应');
  }

  const parsed = parseAnalysisResponse(responseText);
  
  return {
    tweetId,
    type: parsed.type,
    tags: parsed.tags,
    confidence: parsed.confidence,
    reason: parsed.reason,
    analyzedAt: Date.now(),
    model: config.model,
  };
}

function parseAnalysisResponse(text: string): LLMAnalysisResponse {
  const jsonBlocks = Array.from(text.matchAll(/```json\s*([\s\S]*?)\s*```/g)).map(match => match[1]);
  const candidates = jsonBlocks.length > 0 ? jsonBlocks : extractJsonCandidates(text);

  if (candidates.length === 0) {
    throw new Error('无法解析 API 响应');
  }

  for (const candidate of candidates) {
    const parsed = tryParseJson(candidate);
    if (parsed) {
      return {
        type: parsed.type || '互动',
        tags: Array.isArray(parsed.tags) ? parsed.tags : [],
        confidence: typeof parsed.confidence === 'number' ? parsed.confidence : 0.5,
        reason: parsed.reason || '',
      };
    }
  }

  throw new Error('JSON 解析失败');
}

function extractJsonCandidates(text: string): string[] {
  const candidates: string[] = [];
  let depth = 0;
  let startIndex = -1;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (char === '{') {
      if (depth === 0) {
        startIndex = i;
      }
      depth += 1;
    } else if (char === '}') {
      if (depth > 0) {
        depth -= 1;
        if (depth === 0 && startIndex >= 0) {
          candidates.push(text.slice(startIndex, i + 1));
          startIndex = -1;
        }
      }
    }
  }

  return candidates;
}

function tryParseJson(candidate: string): LLMAnalysisResponse | null {
  try {
    return JSON.parse(candidate) as LLMAnalysisResponse;
  } catch {
    return null;
  }
}

export async function testAPIConnection(config: APIConfig): Promise<boolean> {
  try {
    const format = detectAPIFormat(config.baseURL);
    if (format === 'openai') {
      return testAPIConnectionOpenAI(config);
    } else {
      return testAPIConnectionGemini(config);
    }
  } catch {
    return false;
  }
}

async function testAPIConnectionGemini(config: APIConfig): Promise<boolean> {
  const baseURL = config.baseURL.replace(/\/+$/, '');
  const url = `${baseURL}/models/${config.model}:generateContent`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': config.apiKey,
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: 'Say "ok" in one word.' }] }],
      generationConfig: { maxOutputTokens: 100 },
    }),
  });

  return response.ok;
}

async function testAPIConnectionOpenAI(config: APIConfig): Promise<boolean> {
  let baseURL = config.baseURL.replace(/\/+$/, '');
  
  if (!baseURL.endsWith('/v1')) {
    baseURL = `${baseURL}/v1`;
  }
  
  const url = `${baseURL}/chat/completions`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model,
      messages: [{ role: 'user', content: 'Say "ok" in one word.' }],
      max_tokens: 100,
    }),
  });

  return response.ok;
}
