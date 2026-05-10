import { Alert } from '../types';

export const MOCK_ALERTS: Alert[] = [
  {
    id: '1',
    type: 'disease',
    severity: 'High',
    crop: 'Wheat',
    crop_ur: 'گندم',
    title_en: 'Wheat Rust Warning',
    title_ur: 'گندم کی زنگ کی وارننگ',
    description_en: 'Recent rains have increased the risk of yellow rust in wheat crops. Farmers are advised to monitor fields regularly.',
    description_ur: 'حالیہ بارشوں نے گندم کی فصل میں پیلی زنگ کا خطرہ بڑھا دیا ہے۔ کسانوں کو مشورہ دیا جاتا ہے کہ وہ باقاعدگی سے کھیتوں کی نگرانی کریں۔',
    precautions_en: [
      'Apply recommended fungicide if symptoms appear.',
      'Maintain proper drainage.'
    ],
    precautions_ur: [
      'اگر علامات ظاہر ہوں تو تجویز کردہ فنگی سائیڈ لگائیں۔',
      'نکاسی آب کا مناسب انتظام رکھیں۔'
    ],
    affected_districts: ['Faisalabad', 'Sargodha', 'Sahiwal'],
    valid_from: '2024-03-01',
    valid_until: '2024-03-15',
    source: 'Provincial Agriculture Dept'
  },
  {
    id: '2',
    type: 'pest',
    severity: 'Severe',
    crop: 'Cotton',
    crop_ur: 'کپاس',
    title_en: 'Whitefly Outbreak',
    title_ur: 'سفید مکھی کا حملہ',
    description_en: 'Heavy whitefly infestation reported in southern Punjab districts. Immediate pest management required.',
    description_ur: 'جنوبی پنجاب کے اضلاع میں سفید مکھی کے شدید حملے کی اطلاع ہے۔ فوری پیسٹ مینجمنٹ کی ضرورت ہے۔',
    precautions_en: [
      'Use yellow sticky traps.',
      'Spray neem-based pesticides.'
    ],
    precautions_ur: [
      'پیلے رنگ کے چپکنے والے جال استعمال کریں۔',
      'نیم پر مبنی کیڑے مار ادویات کا سپرے کریں۔'
    ],
    affected_districts: ['Multan', 'Bahawalpur', 'Khanewal'],
    valid_from: '2024-05-10',
    valid_until: '2024-05-30',
    source: 'Agriculture Research Institute'
  },
  {
    id: '3',
    type: 'locust',
    severity: 'Medium',
    crop: 'Multiple',
    crop_ur: 'مختلف',
    title_en: 'Locust Movement Detected',
    title_ur: 'ٹڈی دل کی نقل و حرکت',
    description_en: 'Small locust swarms detected moving towards border areas. Local teams on high alert.',
    description_ur: 'سرحدی علاقوں کی طرف ٹڈی دل کے چھوٹے جھنڈوں کی نقل و حرکت کا پتہ چلا ہے۔ مقامی ٹیمیں ہائی الرٹ پر ہیں۔',
    precautions_en: [
      'Report sightings to the helpline immediately.',
      'Cover nurseries and small plants.'
    ],
    precautions_ur: [
      'ٹڈی دل نظر آنے پر فوری طور پر ہیلپ لائن کو مطلع کریں۔',
      'نرسریوں اور چھوٹے پودوں کو ڈھانپ دیں۔'
    ],
    affected_districts: ['Rahim Yar Khan', 'Bahawalnagar'],
    valid_from: '2024-04-15',
    valid_until: '2024-04-25',
    source: 'Disaster Management Authority'
  }
];
