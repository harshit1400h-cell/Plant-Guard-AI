import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type, type Schema } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB decoded limit
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 30;

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(clientKey);
  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(clientKey, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function getClientIp(req: express.Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('MISSING_API_KEY');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function withRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err: unknown) {
      lastError = err;
      const status =
        typeof err === 'object' && err !== null && 'status' in err
          ? Number((err as { status?: number }).status)
          : 0;
      const isTransient = status === 503 || status === 500 || status === 429;
      if (!isTransient || attempt === maxRetries) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
    }
  }
  throw lastError;
}

const analysisResponseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    isValidPlantImage: {
      type: Type.BOOLEAN,
      description:
        'True only if the image clearly shows a real plant leaf, stem, fruit, or foliage suitable for visual health inspection. False for non-plant objects, people, drawings, screenshots, or severely blurry/dark photos.',
    },
    rejectionReason: {
      type: Type.STRING,
      description:
        'If isValidPlantImage is false, explain clearly why the image was rejected and how to capture a better plant leaf photo. Empty string if valid.',
    },
    plantName: {
      type: Type.STRING,
      description: 'Common name of the plant species, or "Unknown Plant" if not identifiable.',
    },
    scientificName: {
      type: Type.STRING,
      description: 'Binomial scientific name when identifiable, or "Not identifiable" otherwise.',
    },
    healthStatus: {
      type: Type.STRING,
      enum: ['Healthy', 'Possibly Diseased', 'Uncertain'],
      description: 'Overall visual health classification. Never claim a confirmed lab diagnosis.',
    },
    suspectedDisease: {
      type: Type.STRING,
      description:
        'Name of suspected disease/pest/deficiency, "None observed" if Healthy, or "Undetermined" if Uncertain.',
    },
    confidenceLevel: {
      type: Type.STRING,
      enum: ['Low', 'Medium', 'High'],
      description: 'Qualitative AI visual confidence level only. Never include fabricated percentages.',
    },
    severity: {
      type: Type.STRING,
      enum: ['None', 'Mild', 'Moderate', 'Severe'],
      description: 'Estimated visible foliar severity.',
    },
    summary: {
      type: Type.STRING,
      description:
        'Concise 2-sentence plain-language summary clearly noting this is a preliminary AI visual screening.',
    },
    symptoms: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Specific visible leaf or foliage symptoms observed in the photo.',
    },
    possibleCauses: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Likely biological or environmental causes (fungal, bacterial, viral, nutrient, or abiotic stress).',
    },
    treatmentRecommendations: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description:
        'General, safe management guidance. Do not give hazardous chemical mixing ratios or restricted pesticide dosages; advise following local agricultural extension advice.',
    },
    organicManagement: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Organic and non-chemical management options (pruning, neem oil, airflow, sanitation, biological controls).',
    },
    preventionTips: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Actionable preventive cultural practices for future crop cycles.',
    },
    plantCareRecommendations: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'General watering, sunlight, soil drainage, and nutrition care tailored to this plant.',
    },
    alternativeDiagnoses: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Other possible conditions that can produce similar visual symptoms.',
    },
    additionalInformationNeeded: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Helpful follow-up observations or photo angles needed to improve certainty.',
    },
  },
  required: [
    'isValidPlantImage',
    'rejectionReason',
    'plantName',
    'scientificName',
    'healthStatus',
    'suspectedDisease',
    'confidenceLevel',
    'severity',
    'summary',
    'symptoms',
    'possibleCauses',
    'treatmentRecommendations',
    'organicManagement',
    'preventionTips',
    'plantCareRecommendations',
    'alternativeDiagnoses',
    'additionalInformationNeeded',
  ],
};

function mapGeminiError(err: unknown): { status: number; message: string; code: string } {
  if (err instanceof Error && err.message === 'MISSING_API_KEY') {
    return {
      status: 503,
      code: 'API_KEY_MISSING',
      message:
        'Gemini API key is not configured on the server. Please configure GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  const errObj = typeof err === 'object' && err !== null ? (err as { status?: number; message?: string }) : {};
  const msg = String(errObj.message || '');
  const status = Number(errObj.status) || 0;

  if (status === 429 || msg.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      code: 'RATE_LIMITED',
      message: 'The AI service is temporarily rate-limited. Please wait a moment and try again.',
    };
  }
  if (status === 403 || status === 400 || msg.includes('API_KEY_INVALID') || msg.includes('PERMISSION_DENIED')) {
    return {
      status: 502,
      code: 'API_KEY_INVALID',
      message: 'Unable to authenticate with Gemini API. Please check the API key in Settings > Secrets.',
    };
  }
  return {
    status: 502,
    code: 'AI_SERVICE_ERROR',
    message: 'Unable to complete AI analysis right now. Please try again shortly.',
  };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '8mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'PlantGuard AI' });
  });

  app.post('/api/analyze', async (req, res) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`analyze:${ip}`)) {
      res.status(429).json({
        error: 'Too many scan requests. Please wait a minute before scanning again.',
        code: 'CLIENT_RATE_LIMIT',
      });
      return;
    }

    const { imageBase64, mimeType, language, plantNote } = req.body ?? {};

    if (typeof imageBase64 !== 'string' || imageBase64.trim().length < 50) {
      res.status(400).json({ error: 'Please provide a valid plant leaf image.', code: 'INVALID_IMAGE' });
      return;
    }

    const normalizedMime = typeof mimeType === 'string' ? mimeType.toLowerCase().trim() : '';
    if (!ALLOWED_MIME_TYPES.has(normalizedMime)) {
      res.status(400).json({
        error: 'Unsupported image format. Please upload a JPG, PNG, or WebP image.',
        code: 'UNSUPPORTED_FORMAT',
      });
      return;
    }

    // Strip optional data URI prefix if sent
    const cleanBase64 = imageBase64.includes(',') ? imageBase64.split(',')[1] : imageBase64;
    const estimatedBytes = Math.floor((cleanBase64.length * 3) / 4);
    if (estimatedBytes > MAX_IMAGE_BYTES) {
      res.status(413).json({
        error: 'Image exceeds the 5 MB limit after compression. Please choose a smaller photo.',
        code: 'IMAGE_TOO_LARGE',
      });
      return;
    }

    const lang = language === 'hi' ? 'hi' : 'en';
    const safeNote =
      typeof plantNote === 'string' ? plantNote.trim().slice(0, 400) : '';

    const systemInstruction = [
      'You are PlantGuard AI, a cautious, evidence-based agricultural plant pathology screening assistant.',
      'Your task is to inspect an uploaded photo of a plant leaf or foliage and produce a structured preliminary visual health report.',
      'Strict safety and scientific accuracy rules:',
      '1. Reject unrelated images (cars, faces, indoor furniture, text screenshots, cartoons) or images too blurry, dark, or distant to inspect foliage by setting isValidPlantImage to false and writing a helpful rejectionReason.',
      '2. Never fabricate a disease diagnosis. If the plant appears healthy with no clear pathology, set healthStatus to "Healthy", suspectedDisease to "None observed", and severity to "None".',
      '3. If the photo shows a plant but symptoms are ambiguous, lighting is poor, or the disease cannot be identified reliably, set healthStatus to "Uncertain", confidenceLevel to "Low", and explain what clearer photo or context is needed in additionalInformationNeeded.',
      '4. Never invent numerical confidence percentages anywhere in the output. Use only the qualitative confidenceLevel enum (Low, Medium, High).',
      '5. Never provide hazardous chemical application instructions, restricted/banned pesticide names, or toxic chemical mixing dosages. Recommend safe general management, organic/cultural controls, reading product labels, and consulting local agricultural extension specialists.',
      '6. Clearly distinguish that this is an AI visual screening estimate and not a confirmed laboratory diagnosis.',
      lang === 'hi'
        ? '7. Write ALL descriptive text fields (rejectionReason, plantName, suspectedDisease, summary, symptoms, possibleCauses, treatmentRecommendations, organicManagement, preventionTips, plantCareRecommendations, alternativeDiagnoses, additionalInformationNeeded) in clear, natural Hindi (Devanagari script). Keep scientificName in Latin binomial format, and keep enum fields (healthStatus, confidenceLevel, severity) strictly in their English enum values.'
        : '7. Write all descriptive text fields in clear, accessible English suited for farmers, home gardeners, and agriculture students.',
    ].join('\n');

    const promptText = safeNote
      ? `Inspect this plant image and provide a structured preliminary health assessment. Additional grower note: "${safeNote}".`
      : 'Inspect this plant image and provide a structured preliminary health assessment.';

    try {
      const ai = getGeminiClient();
      const response = await withRetry(() =>
        ai.models.generateContent({
          model: MODEL_NAME,
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType: normalizedMime === 'image/jpg' ? 'image/jpeg' : normalizedMime,
                  data: cleanBase64,
                },
              },
              { text: promptText },
            ],
          },
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            responseSchema: analysisResponseSchema,
          },
        }),
      );

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        throw new Error('EMPTY_MODEL_RESPONSE');
      }

      const parsed = JSON.parse(rawText);
      res.json({ report: parsed });
    } catch (err) {
      const mapped = mapGeminiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  app.post('/api/chat', async (req, res) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`chat:${ip}`)) {
      res.status(429).json({
        error: 'Too many chat messages. Please wait a minute before sending another question.',
        code: 'CLIENT_RATE_LIMIT',
      });
      return;
    }

    const { messages, language, activeReport } = req.body ?? {};

    if (!Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: 'Please enter a message for the AI Plant Doctor.', code: 'EMPTY_MESSAGES' });
      return;
    }

    const sanitizedMessages = messages
      .slice(-14)
      .filter(
        (m): m is { role: 'user' | 'assistant'; text: string } =>
          typeof m === 'object' &&
          m !== null &&
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.text === 'string' &&
          m.text.trim().length > 0,
      )
      .map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.text.trim().slice(0, 1500) }],
      }));

    if (sanitizedMessages.length === 0 || sanitizedMessages[sanitizedMessages.length - 1].role !== 'user') {
      res.status(400).json({ error: 'Last chat message must be from the user.', code: 'INVALID_CHAT_TURN' });
      return;
    }

    const lang = language === 'hi' ? 'hi' : 'en';

    let reportContextBlock = '';
    if (activeReport && typeof activeReport === 'object') {
      const safePlant = String(activeReport.plantName || '').slice(0, 120);
      const safeDisease = String(activeReport.suspectedDisease || '').slice(0, 150);
      const safeStatus = String(activeReport.healthStatus || '').slice(0, 40);
      const safeSeverity = String(activeReport.severity || '').slice(0, 40);
      const safeConfidence = String(activeReport.confidenceLevel || '').slice(0, 40);
      const safeSymptoms = Array.isArray(activeReport.symptoms)
        ? activeReport.symptoms.slice(0, 6).map((s: unknown) => String(s).slice(0, 140)).join('; ')
        : '';

      if (safePlant || safeDisease) {
        reportContextBlock = [
          '\nCurrent Plant Analysis Report Context (preliminary AI visual screening):',
          `- Plant: ${safePlant}`,
          `- Health Status: ${safeStatus}`,
          `- Suspected Condition: ${safeDisease}`,
          `- Confidence Level: ${safeConfidence}`,
          `- Estimated Severity: ${safeSeverity}`,
          safeSymptoms ? `- Observed Symptoms: ${safeSymptoms}` : '',
        ]
          .filter(Boolean)
          .join('\n');
      }
    }

    const systemInstruction = [
      'You are the AI Plant Doctor inside PlantGuard AI, a helpful, practical agricultural and botanical care advisor.',
      'Help farmers, home gardeners, and agriculture students understand plant health, disease symptoms, organic prevention, watering, soil health, and integrated pest management.',
      'Guidelines:',
      '- Be practical, clear, structured (short paragraphs or crisp bullet points), and empathetic.',
      '- Clearly note that advice is educational and preliminary; recommend consulting a local agricultural extension officer or certified agronomist for severe crop loss or confirmed lab testing.',
      '- Prioritize cultural, preventive, and organic management first. Never prescribe hazardous chemical mixing ratios or restricted pesticide dosages.',
      '- If an active plant analysis report context is attached below, reference it naturally when answering the user.',
      lang === 'hi'
        ? '- Respond in clear, helpful Hindi (Devanagari script), unless the user explicitly writes in English and asks for English.'
        : '- Respond in clear, accessible English (or Hindi if the user writes in Hindi).',
      reportContextBlock,
    ].join('\n');

    try {
      const ai = getGeminiClient();
      const response = await withRetry(() =>
        ai.models.generateContent({
          model: MODEL_NAME,
          contents: sanitizedMessages,
          config: {
            systemInstruction,
          },
        }),
      );

      const reply = (response.text ?? '').trim();
      if (!reply) {
        throw new Error('EMPTY_CHAT_RESPONSE');
      }
      res.json({ reply });
    } catch (err) {
      const mapped = mapGeminiError(err);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (req, res) => {
        if (req.path.startsWith('/api/')) {
          res.status(404).json({ error: 'API route not found.' });
          return;
        }
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PlantGuard AI server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start PlantGuard AI server:', err);
  process.exit(1);
});
