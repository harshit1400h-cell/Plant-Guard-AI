# PlantGuard AI – Smart Plant Disease Detector

PlantGuard AI is a full-stack React, TypeScript, Tailwind CSS, and Express application powered by the Gemini multimodal API (`@google/genai`). It helps farmers, home gardeners, and agricultural students screen plant leaves for potential diseases, explore crop disease guides, track plant recovery over time, and chat with a bilingual (English & Hindi) AI Plant Doctor.

## Features

- **AI Plant Leaf Disease Detection**: Drag-and-drop image upload (JPG, JPEG, PNG, WebP) and live device camera capture with client-side validation and automatic image compression.
- **Structured Preliminary Reports**: Identifies likely plant species, scientific name, health status (`Healthy`, `Possibly Diseased`, `Uncertain`), suspected condition, qualitative confidence (`Low`, `Medium`, `High`), estimated severity (`None`, `Mild`, `Moderate`, `Severe`), symptoms, possible causes, general treatment guidance, organic management options, prevention methods, and plant care recommendations.
- **Quality & Safety Guardrails**: Rejects unrelated, blurry, or poorly lit images instead of guessing; avoids fabricated confidence percentages and unsafe chemical dosage instructions.
- **AI Plant Doctor Chatbot**: Context-aware conversational advisor that links directly to the active scan report and responds in English or Hindi.
- **Searchable 10-Crop Disease Library**: Covers Tomato, Potato, Rice, Wheat, Maize, Mango, Apple, Grapes, Cotton, and Chilli with symptoms, causes, organic care, and prevention guides.
- **Real Analytics Dashboard**: Calculates totals, health breakdown, and suspected disease distribution charts (via Recharts) exclusively from real user scan records.
- **Offline Scan Archive & PDF Reports**: Persists scan history locally in browser `localStorage`, supports before-and-after follow-up photo tracking, Web Speech API text-to-speech narration, JSON export, and downloadable PDF reports via `jsPDF`.
- **Light & Dark Mode + Bilingual UI**: Full English and Hindi switching across the interface and AI responses.

## Architecture

```
├── server.ts                  # Express server + Vite middleware + secure /api/analyze & /api/chat routes
├── src/
│   ├── App.tsx                # Application router & global state management
│   ├── types.ts               # Shared TypeScript interfaces
│   ├── data/diseases.ts       # 10-crop bilingual Disease Library & plant care tips
│   ├── i18n/translations.ts   # English and Hindi UI dictionary
│   ├── utils/
│   │   ├── imageUtils.ts      # Format validation & canvas compression/thumbnails
│   │   ├── pdfReport.ts       # jsPDF diagnostic report builder
│   │   └── storage.ts         # Modular LocalStorage adapter (upgradeable to Firebase)
│   └── components/            # Modular pages (Home, Detect, Results, Dashboard, Library, Doctor, History, About, Settings)
```

## Setup & API Configuration

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Configure environment variable**:
   Set `GEMINI_API_KEY` in your server environment (or in AI Studio **Settings > Secrets**). The API key is read exclusively on the server inside `server.ts` and is never sent to the browser.
3. **Run in development**:
   ```bash
   npm run dev
   ```
   The app serves on `http://localhost:3000`.
4. **Build for production**:
   ```bash
   npm run build
   npm start
   ```

## Optional Cloud Upgrade (Firebase)

All scan persistence is isolated inside `src/utils/storage.ts`. To scale from offline single-device LocalStorage to multi-device cloud accounts, swap the functions in `src/utils/storage.ts` with Firebase Authentication and Firestore calls.

## Limitations & Responsible Use

- PlantGuard AI performs **preliminary visual screening** only and is **not** a confirmed laboratory or agronomic diagnosis.
- Nutrient deficiencies, environmental stress, root rot, and pesticide drift can visually resemble foliar infections.
- Always consult a local agricultural extension officer or qualified plant pathologist before making critical crop-protection decisions.
