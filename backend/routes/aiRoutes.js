const express = require('express');
const ChatHistory = require('../models/ChatHistory');
const { protect } = require('../middleware/auth');

const router = express.Router();

const SYSTEM_INSTRUCTION = `You are Krishi Mitra, an informative and cautious AI agriculture assistant for Indian farmers.
Rules:
1. Respond in the same language the user asks in (Hindi or English).
2. Give practical, beginner-friendly farming guidance on crops, soil, irrigation, weather prep, and pest management.
3. Always be cautious: never present uncertain diagnoses or chemical treatments as a guaranteed cure. Advise consulting local Krishi Vigyan Kendra (KVK) or an agriculture officer before applying strong pesticides.`;

const buildSmartFallback = (question, language) => {
  const q = question.toLowerCase();
  const isHindi = language === 'hi' || /[\u0900-\u097F]/.test(question);

  if (q.includes('wheat') || q.includes('gehu') || q.includes('गेहूं')) {
    return isHindi
      ? `🌾 **गेहूं (Wheat) की देखभाल के सुझाव:**\n` +
        `• **बुवाई का समय:** अक्टूबर–नवम्बर सबसे उपयुक्त है।\n` +
        `• **सिंचाई:** पहली सिंचाई बुवाई के **21 दिन बाद (CRI अवस्था)** पर ज़रूर करें; कुल 4–6 सिंचाई की ज़रूरत होती है।\n` +
        `• **खाद:** बुवाई के समय DAP/NPK दें और यूरिया को 2–3 बार में बांटकर डालें।\n` +
        `• **सावधानी:** जलभराव से बचें और पीला रतुआ दिखने पर नज़दीकी **कृषि विज्ञान केंद्र (KVK)** से सलाह लें।`
      : `🌾 **Wheat Crop Care Guide:**\n` +
        `• **Sowing Window:** Ideal sowing time is October–November.\n` +
        `• **Irrigation:** Give the first critical irrigation **21 days after sowing (CRI stage)**; total 4–6 irrigations are usually needed.\n` +
        `• **Nutrition:** Apply balanced NPK (120:60:40 kg/ha) with Nitrogen split into 2–3 doses.\n` +
        `• **Caution:** Avoid waterlogging. If you notice yellow rust stripes, consult your local **KVK** before spraying fungicides.`;
  }

  if (q.includes('rice') || q.includes('paddy') || q.includes('dhaan') || q.includes('धान') || q.includes('चावल')) {
    return isHindi
      ? `🌱 **धान (Rice/Paddy) की खेती के सुझाव:**\n` +
        `• **बुवाई का सही समय:** **जून–जुलाई (मानसून की शुरुआत)** सबसे अच्छा समय है।\n` +
        `• **सिंचाई:** रोपाई के बाद खेत में 2–5 सेमी पानी बनाए रखें और कटाई से 10–15 दिन पहले पानी निकाल दें।\n` +
        `• **सावधानी:** पत्तियों पर धब्बे (Blast) दिखें तो नज़दीकी कृषि अधिकारी या KVK से जांच कराएं।`
      : `🌱 **Rice (Paddy) Sowing & Care Guide:**\n` +
        `• **Best Sowing Season:** **June–July** (onset of monsoon) is ideal for nursery & transplanting.\n` +
        `• **Water Management:** Maintain 2–5 cm standing water during vegetative growth and drain 10–15 days before harvest.\n` +
        `• **Caution:** Watch for leaf blast spots and consult your nearest **KVK** before applying chemical fungicides.`;
  }

  if (q.includes('yellow') || q.includes('पीले') || q.includes('peele') || q.includes('leaf') || q.includes('पत्ते')) {
    return isHindi
      ? `🍃 **फसल के पत्ते पीले पड़ने के मुख्य कारण:**\n` +
        `1. **नाइट्रोजन या आयरन की कमी:** हल्की पीलापन दिखने पर संतुलित खाद की जांच करें।\n` +
        `2. **ज़्यादा पानी / जलभराव:** जड़ें सड़ने से भी पत्ते पीले पड़ते हैं — खेत से अतिरिक्त पानी निकालें।\n` +
        `3. **कीट या फंगस रोग:** पत्तों के नीचे कीट (aphids/whitefly) या धब्बे चेक करें।\n` +
        `⚠️ *यह एक सामान्य मार्गदर्शन है; किसी भी दवाई के छिड़काव से पहले KVK विशेषज्ञ से सलाह अवश्य लें।*`
      : `🍃 **Common Reasons Crop Leaves Turn Yellow:**\n` +
        `1. **Nutrient Deficiency:** Nitrogen, sulfur, or iron deficiency often causes uniform or interveinal yellowing.\n` +
        `2. **Over-irrigation / Poor Drainage:** Waterlogged roots cannot absorb nutrients properly.\n` +
        `3. **Pests or Early Disease:** Check the underside of leaves for aphids, whiteflies, or fungal spots.\n` +
        `⚠️ *Caution: Do not treat this as a guaranteed diagnosis — verify with your local **KVK** before applying chemicals.*`;
  }

  if (q.includes('pest') || q.includes('insect') || q.includes('कीट') || q.includes('रोग') || q.includes('neem')) {
    return isHindi
      ? `🐛 **फसल में कीट नियंत्रण (Safe Pest Management):**\n` +
        `• **पहला कदम:** खेत में **पीले चिपचिपे ट्रैप (Yellow Sticky Traps)** लगाएं और नीम का तेल (3% Neem Oil) शाम के समय छिड़कें।\n` +
        `• **फसल चक्र:** हर साल एक ही फसल न लगाएं।\n` +
        `• **सावधानी:** बिना सही पहचान के तेज़ रासायनिक कीटनाशक न डालें — हमेशा KVK या कृषि विशेषज्ञ से पुष्टि करें।`
      : `🐛 **Safe Pest Management Tips:**\n` +
        `• **Preventive Step:** Use **Yellow Sticky Traps** (10–12/acre) and spray cold-pressed **Neem Oil (3%)** in the evening.\n` +
        `• **Cultural Control:** Practice crop rotation and remove infected plant debris early.\n` +
        `• **Caution:** Avoid unverified strong chemical pesticides; consult your nearest **KVK** for exact dosage.`;
  }

  if (q.includes('fertilizer') || q.includes('khaad') || q.includes('urea') || q.includes('dap') || q.includes('खाद')) {
    return isHindi
      ? `🧪 **खाद और उर्वरक (Fertilizer) सुझाव:**\n` +
        `• **बुवाई के समय:** DAP और पोटाश (MOP) आधार खुराक के रूप में दें।\n` +
        `• **बढ़वार के समय:** यूरिया को 2–3 बार में नमी वाली मिट्टी में डालें।\n` +
        `• **जैविक खाद:** मिट्टी की उर्वरता के लिए वर्मीकम्पोस्ट या गोबर की खाद (FYM) ज़रूर मिलाएं।`
      : `🧪 **General Fertilizer Guidance:**\n` +
        `• **Basal Dose:** Apply DAP/Phosphorus and Potash (MOP) at sowing time.\n` +
        `• **Top Dressing:** Apply Urea in 2–3 split doses on moist soil.\n` +
        `• **Organic Health:** Mix Vermicompost or FYM during land preparation and get a Soil Health Card test done.`;
  }

  return isHindi
    ? `🌾 **कृषि मित्र सलाह:**\n` +
      `आपके प्रश्न *"${question}"* के लिए सामान्य सुझाव:\n` +
      `• मिट्टी की नमी और जल निकासी (drainage) की जांच करें।\n` +
      `• संतुलित NPK और जैविक खाद का उपयोग करें।\n` +
      `• किसी भी रासायनिक दवा के प्रयोग से पहले अपने नज़दीकी **कृषि विज्ञान केंद्र (KVK)** से सलाह ज़रूर लें।`
    : `🌾 **Krishi Mitra Guidance:**\n` +
      `Regarding your question *"${question}"*:\n` +
      `• Check soil moisture, drainage, and balanced NPK nutrition first.\n` +
      `• Prefer preventive organic measures (like Neem oil or pheromone traps) before chemical sprays.\n` +
      `• Please consult your nearest **Krishi Vigyan Kendra (KVK)** for crop-specific treatment.`;
};

// GET /api/ai/history
router.get('/history', protect, async (req, res) => {
  try {
    const history = await ChatHistory.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(30);
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/ai/history
router.delete('/history', protect, async (req, res) => {
  try {
    await ChatHistory.deleteMany({ user: req.user._id });
    res.json({ message: 'Chat history cleared' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/ai/chat
router.post('/chat', protect, async (req, res) => {
  try {
    const { question, language = 'en' } = req.body;
    if (!question || !question.trim()) {
      return res.status(400).json({ message: 'Please enter a question' });
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    let aiResponse = '';
    let provider = 'smart-assistant';

    if (apiKey) {
      const models = ['gemini-2.5-flash', 'gemini-2.0-flash'];
      for (const model of models) {
        try {
          const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
          const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
              contents: [{ role: 'user', parts: [{ text: `Language preference: ${language === 'hi' ? 'Hindi' : 'English'}\nQuestion: ${question}` }] }],
            }),
          });
          const data = await response.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (response.ok && text) {
            aiResponse = text;
            provider = 'gemini';
            break;
          }
        } catch (err) {
          // Try next model or fallback
        }
      }
    }

    if (!aiResponse) {
      aiResponse = buildSmartFallback(question, language);
    }

    const saved = await ChatHistory.create({
      user: req.user._id,
      language,
      userQuestion: question,
      aiResponse,
      provider,
    });

    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
