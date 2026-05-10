import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DiseaseResult } from '../types';

const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

const DISEASE_PROMPT = `You are an expert agricultural pathologist specializing in Pakistani crops 
including wheat (گندم), cotton (کپاس), rice (چاول), sugarcane (گنا), and maize (مکئی).

Analyze this crop photo carefully. Respond ONLY with a valid JSON object, no markdown, no extra text:

{
  "healthy": false,
  "crop_type_en": "Wheat",
  "crop_type_ur": "گندم",
  "disease_name_en": "Wheat Stem Rust",
  "disease_name_ur": "گندم کا تنا زنگ",
  "severity": "High",
  "confidence_percent": 94,
  "symptoms_ur": "تنے اور پتوں پر نارنجی بھورے پاؤڈر دار دھبے۔ پتے زرد پڑ جاتے ہیں۔",
  "symptoms_en": "Orange-brown powdery pustules on stem and leaves. Leaves turn yellow.",
  "treatment_ur": "48 گھنٹوں کے اندر پروپیکونازول فنگی سائیڈ لگائیں۔ شدید متاثرہ پودے جلا دیں۔",
  "treatment_en": "Apply Propiconazole fungicide within 48 hours. Burn heavily infected plants.",
  "prevention_ur": "مزاحم اقسام جیسے NARC-11 لگائیں۔ فصل کی گردش کریں۔",
  "prevention_en": "Plant resistant varieties like NARC-11. Practice crop rotation."
}

Rules:
- If plant is healthy: set healthy=true, disease fields=null
- If not a plant: set disease_name_en="Not a plant image"
- severity must be one of: Low, Medium, High, Severe
- Always respond in this exact JSON structure`;

export async function getStoredApiKey(): Promise<string> {
  const key = await AsyncStorage.getItem('kisanai_api_key');
  if (!key) throw new Error('API key نہیں ملی۔ Settings میں API key داخل کریں۔');
  return key;
}

export async function analyzeCropDisease(
  imageBase64: string,
  mimeType: string = 'image/jpeg'
): Promise<DiseaseResult> {
  const apiKey = await getStoredApiKey();
  
  const response = await axios.post(
    `${GEMINI_URL}?key=${apiKey}`,
    {
      contents: [{
        parts: [
          { inline_data: { mime_type: mimeType, data: imageBase64 } },
          { text: DISEASE_PROMPT }
        ]
      }]
    },
    { timeout: 30000 }
  );

  const text = response.data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  const clean = text.replace(/```json|```/g, '').trim();
  
  try {
    return JSON.parse(clean) as DiseaseResult;
  } catch {
    throw new Error('نتیجہ پڑھنے میں خرابی آئی۔ دوبارہ کوشش کریں۔');
  }
}
