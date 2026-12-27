import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  User, 
} from 'lucide-react';
import { StationData } from '../../types';
import { useTranslation } from '../../i18n/LanguageContext';

interface AiAssistantViewProps {
  stations: StationData[];
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export const AiAssistantView: React.FC<AiAssistantViewProps> = () => {
  const { t, language } = useTranslation();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize/Update default assistant greeting based on language
  useEffect(() => {
    setMessages([
      {
        id: 'msg-0',
        sender: 'assistant',
        text: t.aiAssistant.welcomeMsg,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  }, [language]);

  const promptChips = [
    t.aiAssistant.promptChip1,
    t.aiAssistant.promptChip2,
    t.aiAssistant.promptChip3,
    t.aiAssistant.promptChip4,
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isAnalyzing]);

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsAnalyzing(true);

    // Dynamic hydrological intelligence response generator
    setTimeout(() => {
      let reply = '';
      const q = query.toLowerCase();

      if (language === 'mr') {
        if (q.includes('गंभीर') || q.includes('critical') || q.includes('स्थानके') || q.includes('stations')) {
          reply = `येथे **DWLR निरीक्षण सारांश** आहे:\n\n* **सक्रिय स्थानके:** १४२ ऑनलाइन नोड्स\n* **गंभीर इशारे:** ४ स्थानकांना त्वरित लक्ष देण्याची आवश्यकता आहे:\n  - **MH-144 (जळगाव):** १५.४ मी bgl (तापी गाळाचा भूजल स्तर खालावला)\n  - **MH-512 (सोलापूर):** १६.२ मी bgl (पंढरपूर परिसर)\n  - **GJ-124 (भूज, कच्छ):** १८.६ मी bgl\n  - **RJ-456 (जयपूर):** २१.२ मी bgl\n\n**कृती सल्ला:** अटल भूजल योजना समुदाय जल अंदाजपत्रक सक्रिय करा आणि गंभीर भागात अनियंत्रित उपशावर मर्यादा आणा.`;
        } else if (q.includes('पुणे') || q.includes('pune') || q.includes('पुनर्भरण') || q.includes('recharge')) {
          reply = `**पुणे जिल्हा भूजल व पुनर्भरण मूल्यांकन:**\n\n* **सध्याची सरासरी पातळी:** ९.४ मी bgl (सुरक्षित क्षेत्र)\n* **एकूण ३० दिवसांचा पाऊस:** २८.६ मिमी\n* **अंदाजे पाझर दर:** ३.४ मिमी/तास (बेसाल्ट खडक)\n\n**पुनर्भरण शिफारसी:**\n१. **बंधारे व नाला बांध:** हवेली आणि आंबेगाव तालुक्यांत सलग समपातळी चर काढा.\n२. **छतावरील पर्जन्य जलसंधारण (RWH):** PCMC आणि PMC हद्दीत पुनर्भरण शाफ्ट अनिवार्य करा.\n३. **गाळ काढणे:** बारामती आणि शिरूर खोऱ्यातील पाझर तलावांतील गाळ प्राधान्याने काढा.`;
        } else {
          reply = `नमस्कार! **महाराष्ट्र भूजल सर्वेक्षण आणि विकास यंत्रणा (GSDA)** टेलिमेट्रीनुसार:\n\n* राज्यभरात सरासरी भूजल पातळी **१०.८ मी bgl** आहे.\n* पश्चिम घाट (पुणे, सातारा, कोल्हापूर) मध्ये सकारात्मक पुनर्भरण (+०.४ मी) दिसून येत आहे.\n* खान्देश आणि मराठवाडा (जळगाव, लातूर, सोलापूर) निम-गंभीर ते गंभीर क्षेत्रात आहेत.\n\nआपण कोणत्याही जिल्ह्याचे पुनर्भरण मूल्यांकन, AI अंदाज किंवा स्थानक स्थिती विचारू शकता.`;
        }
      } else if (language === 'hi') {
        if (q.includes('गंभीर') || q.includes('critical') || q.includes('स्टेशन') || q.includes('stations')) {
          reply = `यहाँ वास्तविक समय **DWLR निगरानी सारांश** है:\n\n* **सक्रिय स्टेशन:** 142 ऑनलाइन नोड्स\n* **गंभीर चेतावनी:** 4 स्टेशनों पर तत्काल ध्यान देने की आवश्यकता है:\n  - **MH-144 (जलगांव):** 15.4m bgl (तापी जलोढ़ भूजल स्तर में गिरावट)\n  - **MH-512 (सोलापुर):** 16.2m bgl (पंढरपुर क्षेत्र)\n  - **GJ-124 (भुज, कच्छ):** 18.6m bgl\n  - **RJ-456 (जयपुर):** 21.2m bgl\n\n**कार्रवाई योग्य सलाह:** अटल भूजल योजना सामुदायिक जल बजट सक्रिय करें और गंभीर ब्लॉकों में अनियंत्रित पंपिंग को नियंत्रित करें।`;
        } else if (q.includes('पुणे') || q.includes('pune') || q.includes('रिचार्ज') || q.includes('recharge')) {
          reply = `**पुणे जिला भूजल और पुनर्भरण मूल्यांकन:**\n\n* **वर्तमान औसत जल स्तर:** 9.4m bgl (सुरक्षित क्षेत्र)\n* **30 दिनों की कुल वर्षा:** 28.6 mm\n* **अनुमानित रिसाव दर:** 3.4 mm/hr (बेसाल्ट शैल)\n\n**पुनर्भरण सिफारिशें:**\n1. **चेक डैम और नाला बांध:** हवेली और आंबेगांव तालुकों में कंटूर ट्रेंच का निर्माण करें।\n2. **रूफटॉप वर्षा जल संचयन (RWH):** PCMC और पुणे नगर निगम में अनिवार्य रिचार्ज शाफ्ट लागू करें।\n3. **गाद निकालना:** बारामती और शिरूर बेसिन के परकोलेशन तालाबों से गाद निकालने को प्राथमिकता दें।`;
        } else {
          reply = `नमस्ते! **महाराष्ट्र भूजल सर्वेक्षण और विकास एजेंसी (GSDA)** टेलीमेट्री के अनुसार:\n\n* राज्यव्यापी औसत भूजल स्तर **10.8m bgl** है।\n* पश्चिमी घाट (पुणे, सतारा, कोल्हापुर) में सकारात्मक पुनर्भरण (+0.4m) दर्ज है।\n* खानदेश और मराठवाड़ा (जलगांव, लातूर, सोलापुर) अर्ध-गंभीर से गंभीर क्षेत्रों में बने हुए हैं।\n\nआप जिला पुनर्भरण मूल्यांकन, AI पूर्वानुमान या स्टेशन टेलीमेट्री की जानकारी ले सकते हैं।`;
        }
      } else {
        if (q.includes('critical') || q.includes('stations')) {
          reply = `Here is the real-time **DWLR Monitoring Summary**:\n\n* **Active Stations:** 142 online nodes\n* **Critical Alerts:** 4 stations require immediate attention:\n  - **GJ-124 (Bhuj, Kutch):** 18.6m bgl (Critical drop due to low rainfall)\n  - **MH-144 (Jalgaon):** 15.4m bgl (Tapi alluvium aquifer depletion)\n  - **RJ-456 (Jaipur):** 21.2m bgl (Deep confined over-extraction)\n  - **MH-512 (Solapur):** 16.2m bgl (Pandharpur plain)\n\n**Actionable Advice:** Trigger Atal Bhujal Yojana community water budgeting and restrict unmetered agricultural pumps in critical blocks.`;
        } else if (q.includes('pune') || q.includes('recharge')) {
          reply = `**Pune District Aquifer & Recharge Assessment:**\n\n* **Current Average Water Level:** 9.4m bgl (Safe Zone)\n* **Cumulative 30-Day Rainfall:** 28.6 mm\n* **Estimated Infiltration Rate:** 3.4 mm/hr (Weathered Basalt)\n\n**Recharge Recommendations:**\n1. **Check Dams & Nala Bunds:** Implement continuous contour trenches in Haveli and Ambegaon talukas.\n2. **Rooftop Rainwater Harvesting (RWH):** Enforce mandatory urban infiltration recharge shafts in PCMC and Pune municipal corporation limits.\n3. **De-silting:** Prioritize de-silting of percolation tanks in Baramati and Shirur basins.`;
        } else if (q.includes('kutch') || q.includes('forecast')) {
          reply = `**7-Day Groundwater Forecast for Kutch Inter-State Basin:**\n\n* **Current Reading:** 18.6m bgl\n* **7-Day Predicted Horizon:** 19.4m bgl (Expected +0.8m depletion)\n* **Monsoon Inflow Probability:** 12% (Arid Zone)\n* **Recommended Measure:** Dispatch mobile telemetry calibration team and activate supplemental canal distribution to mitigate borehole drawdowns.`;
        } else if (q.includes('saline') || q.includes('coastal')) {
          reply = `**Saline Ingestion & Coastal Aquifer Management:**\n\n1. **Hydraulic Fresh-Water Barriers:** Construct artificial recharge injection wells along Konkan coast (Thane, Raigad, Ratnagiri) to sustain hydraulic head.\n2. **Tidal Sluice Gate Automation:** Prevent backwater intrusion during spring high tides.\n3. **Piezometer Conductivity Monitoring:** Continuous EC & TDS sensor logging on all coastal DWLR arrays.`;
        } else {
          reply = `Namaste! Based on current **Maharashtra Groundwater Survey and Development Agency (GSDA)** telemetry streams:\n\n* Statewide average level is **10.8m bgl**.\n* Western Ghats (Pune, Satara, Kolhapur) indicate positive recharge trends (+0.4m).\n* Khandesh and Marathwada (Jalgaon, Latur, Solapur) remain in semi-critical to critical zones.\n\nYou can request district recharge evaluations, ML forecast predictions, or station telemetry diagnostics.`;
        }
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsAnalyzing(false);
    }, 1100);
  };

  return (
    <div className="space-y-4 pb-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-portal-primary text-white">
            <Bot className="h-4 w-4" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-portal-text">{t.aiAssistant.title}</h2>
        </div>
        <p className="text-xs text-portal-secondary mt-0.5">
          {t.aiAssistant.subtitle}
        </p>
      </div>

      {/* Suggested Prompt Chips */}
      <div className="flex flex-wrap gap-2 pt-1">
        {promptChips.map((chip) => (
          <button
            key={chip}
            onClick={() => handleSend(chip)}
            className="flex items-center gap-1.5 rounded-full border border-portal bg-portal-card px-3 py-1.5 text-xs text-portal-text hover:border-portal-primary hover:bg-portal-hover transition-all text-left shadow-2xs cursor-pointer active:scale-[0.98]"
          >
            <Sparkles className="h-3 w-3 text-portal-primary shrink-0" />
            <span>{chip}</span>
          </button>
        ))}
      </div>

      {/* Chat Conversation Card */}
      <div className="rounded-xl border border-portal bg-portal-card shadow-xs flex flex-col h-[520px]">
        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-portal-primary text-white text-xs font-bold shadow-xs">
                    JD
                  </div>
                )}

                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs leading-relaxed ${
                    isUser
                      ? 'bg-portal-primary text-white rounded-br-xs'
                      : 'bg-portal-card-subtle text-portal-text border border-portal rounded-bl-xs'
                  }`}
                >
                  <div className="whitespace-pre-wrap font-sans">
                    {msg.text.split('\n').map((line, idx) => {
                      if (line.startsWith('* **') || line.startsWith('- **')) {
                        return (
                          <div key={idx} className="my-1 pl-2">
                            • <span className="font-semibold">{line.replace(/^(\*|-)\s+\*\*/, '').split('**')[0]}</span>: {line.split('**')[2] || ''}
                          </div>
                        );
                      }
                      return <p key={idx} className="my-0.5">{line}</p>;
                    })}
                  </div>
                  <span
                    className={`block mt-2 text-[10px] font-mono text-right ${
                      isUser ? 'text-white/70' : 'text-portal-secondary'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>

                {isUser && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-portal-accent/30 text-portal-primary text-xs font-bold">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </div>
            );
          })}

          {/* Analyzing indicator */}
          {isAnalyzing && (
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-portal-primary text-white text-xs font-bold animate-pulse">
                JD
              </div>
              <div className="rounded-full border border-portal bg-portal-card-subtle px-4 py-2 text-xs text-portal-secondary flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-portal-primary animate-ping" />
                <span>{t.aiAssistant.analyzingMsg}</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 border-t border-portal bg-portal-card flex items-center gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSend();
            }}
            placeholder={t.aiAssistant.inputPlaceholder}
            className="flex-1 rounded-lg border border-portal-input bg-portal-input px-4 py-2.5 text-xs text-portal-text placeholder:text-portal-secondary/70 focus:outline-none focus:ring-1 focus:ring-portal-primary"
          />
          <button
            onClick={() => handleSend()}
            disabled={!inputText.trim() || isAnalyzing}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-portal-primary text-white hover:opacity-95 disabled:opacity-40 transition-all shadow-xs active:scale-95"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

