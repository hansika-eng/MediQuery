
import { useEffect, useState } from "react";
import API from "../services/api";

const translations = {
  English: {
    intro: "YOUR HEALTH QUESTIONS",
    heading: "Questions deserve clear answers.",
    description:
      "Ask questions about medical terminology and laboratory-report concepts. MediQuery explains them in simple language.",
    assistant: "Medical information assistant",
    usingReport: "Using report",
    selectedReport: "Selected report",
    general: "General medical questions",
    clear: "Clear chat",
    welcome:
      "Hello! I'm MediQuery. I can help explain medical terminology and laboratory-report concepts in simple language.",
    reportWelcome:
      " I can also answer questions using your selected laboratory report.",
    generalWelcome:
      " Upload a laboratory report and select it to ask questions about your actual results.",
    ask: "What would you like to know?",
    thinking: "MediQuery is thinking...",
    retry: "↻ Retry",
    dismiss: "Dismiss",
    placeholder: "Type your health-related question...",
    send: "Send",
    disclaimer:
      "Educational information only. This chat cannot diagnose medical conditions or replace professional medical advice.",
    getStarted: "GET STARTED",
    suggestionsTitle: "Suggested questions",
    suggestions: [
      "What is a laboratory reference range?",
      "What does HbA1c measure?",
      "What is the difference between HDL and LDL?",
      "Why can laboratory reference ranges vary?",
    ],
  },

  "తెలుగు": {
    intro: "మీ ఆరోగ్య ప్రశ్నలు",
    heading: "మీ ప్రశ్నలకు స్పష్టమైన సమాధానాలు.",
    description:
      "వైద్య పదాలు మరియు ల్యాబ్ రిపోర్టుల గురించి ప్రశ్నలు అడగండి. MediQuery వాటిని సులభమైన తెలుగులో వివరిస్తుంది.",
    assistant: "వైద్య సమాచార సహాయకుడు",
    usingReport: "మీ రిపోర్ట్",
    selectedReport: "ఎంచుకున్న రిపోర్ట్",
    general: "సాధారణ ఆరోగ్య ప్రశ్నలు",
    clear: "చాట్ తొలగించండి",
    welcome:
      "నమస్కారం! నేను MediQuery. వైద్య పదాలు మరియు ల్యాబ్ రిపోర్టులలోని విషయాలను సులభమైన భాషలో వివరించగలను.",
    reportWelcome:
      " మీరు ఎంచుకున్న ల్యాబ్ రిపోర్ట్ ఆధారంగా కూడా ప్రశ్నలకు సమాధానాలు ఇవ్వగలను.",
    generalWelcome:
      " మీ రిపోర్ట్ ఫలితాల గురించి ప్రశ్నలు అడగడానికి ముందుగా ల్యాబ్ రిపోర్ట్‌ను అప్‌లోడ్ చేసి ఎంచుకోండి.",
    ask: "మీకు ఏమి తెలుసుకోవాలని ఉంది?",
    thinking: "MediQuery సమాధానం సిద్ధం చేస్తోంది...",
    retry: "↻ మళ్లీ ప్రయత్నించండి",
    dismiss: "తొలగించండి",
    placeholder: "మీ ఆరోగ్యానికి సంబంధించిన ప్రశ్నను టైప్ చేయండి...",
    send: "పంపండి",
    disclaimer:
      "ఇక్కడ ఇచ్చే సమాచారం అవగాహన కోసం మాత్రమే. ఈ చాట్ వ్యాధులను నిర్ధారించదు మరియు వైద్యుల సలహాకు ప్రత్యామ్నాయం కాదు.",
    getStarted: "ప్రారంభించండి",
    suggestionsTitle: "సూచించిన ప్రశ్నలు",
    suggestions: [
      "ల్యాబ్ రిపోర్టులో Reference Range అంటే ఏమిటి?",
      "HbA1c పరీక్ష దేనిని కొలుస్తుంది?",
      "HDL మరియు LDL మధ్య తేడా ఏమిటి?",
      "ల్యాబ్ Reference Ranges ఎందుకు మారుతూ ఉంటాయి?",
    ],
  },

  "हिन्दी": {
    intro: "आपके स्वास्थ्य संबंधी सवाल",
    heading: "हर सवाल का आसान जवाब।",
    description:
      "मेडिकल शब्दों और लैब रिपोर्ट से जुड़े सवाल पूछें। MediQuery उन्हें आसान भाषा में समझाता है।",
    assistant: "चिकित्सा जानकारी सहायक",
    usingReport: "आपकी रिपोर्ट",
    selectedReport: "चुनी गई रिपोर्ट",
    general: "सामान्य स्वास्थ्य संबंधी सवाल",
    clear: "चैट साफ़ करें",
    welcome:
      "नमस्ते! मैं MediQuery हूँ। मैं मेडिकल शब्दों और लैब रिपोर्ट की जानकारी आसान भाषा में समझा सकता हूँ।",
    reportWelcome:
      " मैं आपकी चुनी हुई लैब रिपोर्ट के आधार पर भी सवालों के जवाब दे सकता हूँ।",
    generalWelcome:
      " अपनी रिपोर्ट के परिणामों के बारे में सवाल पूछने के लिए पहले लैब रिपोर्ट अपलोड करके चुनें।",
    ask: "आप क्या जानना चाहते हैं?",
    thinking: "MediQuery जवाब तैयार कर रहा है...",
    retry: "↻ दोबारा कोशिश करें",
    dismiss: "हटाएँ",
    placeholder: "अपना स्वास्थ्य संबंधी सवाल लिखें...",
    send: "भेजें",
    disclaimer:
      "यह जानकारी केवल शैक्षिक उद्देश्य के लिए है। यह चैट बीमारी का निदान नहीं करती और डॉक्टर की सलाह का विकल्प नहीं है।",
    getStarted: "शुरू करें",
    suggestionsTitle: "सुझाए गए सवाल",
    suggestions: [
      "लैब रिपोर्ट में Reference Range क्या होता है?",
      "HbA1c टेस्ट क्या मापता है?",
      "HDL और LDL में क्या अंतर है?",
      "लैब Reference Ranges अलग-अलग क्यों होते हैं?",
    ],
  },
};

// Convert Markdown-style bold text into proper formatting.
function renderInlineText(text) {
  const parts = text.split(/(\*\*.*?\*\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }

    return part;
  });
}

// Display headings, bullet points and paragraphs properly.
function renderFormattedMessage(text) {
  const lines = text.split("\n");

  return (
    <div className="space-y-2">
      {lines.map((line, index) => {
        const trimmed = line.trim();

        if (!trimmed) return <div key={index} className="h-1" />;

        // Headings: ## Heading
        if (trimmed.startsWith("#")) {
          const heading = trimmed.replace(/^#+\s*/, "");

          return (
            <h4 key={index} className="font-semibold text-sm mt-3">
              {renderInlineText(heading)}
            </h4>
          );
        }

        // Bullet points: * item or - item
        if (/^[-*]\s+/.test(trimmed)) {
          const bulletText = trimmed.replace(/^[-*]\s+/, "");

          return (
            <div key={index} className="flex gap-2 pl-1">
              <span>•</span>
              <span>{renderInlineText(bulletText)}</span>
            </div>
          );
        }

        // Numbered lists: 1. item
        if (/^\d+\.\s+/.test(trimmed)) {
          return (
            <div key={index} className="pl-1">
              {renderInlineText(trimmed)}
            </div>
          );
        }

        // Normal paragraphs
        return (
          <p key={index}>
            {renderInlineText(trimmed)}
          </p>
        );
      })}
    </div>
  );
}

function AskMediQuery({ latestReport, language = "English" }) {
  const content = translations[language] || translations.English;

  const [question, setQuestion] = useState("");
  const [sessionId, setSessionId] = useState(() => crypto.randomUUID());
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [failedQuestion, setFailedQuestion] = useState("");

  const reportId = latestReport?.id || latestReport?.report_id || null;

  // Start a fresh conversation whenever the language changes.
  useEffect(() => {
    setQuestion("");
    setMessages([]);
    setError("");
    setFailedQuestion("");
    setSessionId(crypto.randomUUID());
  }, [language]);

  // Clear the current conversation.
  const clearChat = () => {
    if (loading) return;

    setMessages([]);
    setQuestion("");
    setError("");
    setFailedQuestion("");
    setSessionId(crypto.randomUUID());
  };

  const sendQuestion = async (text = question, isRetry = false) => {
    const trimmed = text.trim();

    if (!trimmed || loading) return;

    if (!isRetry) {
      setQuestion("");

      setMessages((previous) => [
        ...previous,
        {
          id: `${Date.now()}-user`,
          role: "user",
          text: trimmed,
        },
      ]);
    }

    setError("");
    setFailedQuestion("");
    setLoading(true);

    try {
      const response = await API.post("/chat", {
        question: trimmed,
        session_id: sessionId,
        report_id: reportId,
        language: language,
      });

      const data = response.data;

      setMessages((previous) => [
        ...previous,
        {
          id: `${Date.now()}-assistant`,
          role: "assistant",
          text: data.answer,
        },
      ]);
    } catch (err) {
      console.error("MediQuery chat error:", err);

      setFailedQuestion(trimmed);

      setError(
        err.response?.data?.detail ||
          "Unable to get a response. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-5 md:px-10 py-9 md:py-12">

      {/* PAGE INTRODUCTION */}
      <section className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.18em] text-[#66836A] font-semibold">
          {content.intro}
        </p>

        <h2 className="editorial-heading text-[30px] md:text-[38px] mt-3">
          {content.heading}
        </h2>

        <p className="text-sm text-[#65716B] mt-3 leading-relaxed">
          {content.description}
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-5 mt-8">

        {/* CHAT WINDOW */}
        <section className="bg-white border border-[#E7E1D8] rounded-2xl overflow-hidden">

          {/* CHAT HEADER */}
          <div className="p-5 border-b border-[#E7E1D8] flex items-center justify-between gap-3">

            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 shrink-0 rounded-full bg-[#E8EFE2] text-[#536D5A] flex items-center justify-center text-lg">
                ✦
              </div>

              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-[#34443A]">
                  Ask MediQuery
                </h3>

                <p className="text-xs text-[#89928B]">
                  {content.assistant}
                </p>

                <div className="flex items-center gap-1.5 mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#789A85]"></span>

                  <p className="text-[11px] text-[#66836A] truncate">
                    {reportId
                      ? `${content.usingReport}: ${latestReport.filename || content.selectedReport}`
                      : content.general}
                  </p>
                </div>
              </div>
            </div>

            {/* CLEAR CHAT BUTTON */}
            <button
              type="button"
              onClick={clearChat}
              disabled={loading || messages.length === 0}
              className="shrink-0 text-xs font-medium text-[#9B5141] border border-[#EBCFC4] rounded-lg px-3 py-2 hover:bg-[#FFF1EC] transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {content.clear}
            </button>
          </div>

          {/* CHAT MESSAGES */}
          <div className="p-5 min-h-[320px] max-h-[520px] overflow-y-auto">

            {/* INITIAL WELCOME MESSAGE */}
            {messages.length === 0 && (
              <div className="max-w-xl bg-[#F2F4ED] rounded-2xl rounded-tl-sm p-4">
                <p className="text-sm text-[#53645B] leading-relaxed">
                  {content.welcome}

                  {reportId
                    ? content.reportWelcome
                    : content.generalWelcome}

                  {" "}{content.ask}
                </p>
              </div>
            )}

            {/* CONVERSATION MESSAGES */}
            {messages.map((item) => (
              <div
                key={item.id}
                className={`flex mt-5 ${
                  item.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                    item.role === "user"
                      ? "bg-[#536D5A] text-white rounded-tr-sm"
                      : "bg-[#F2F4ED] text-[#53645B] rounded-tl-sm"
                  }`}
                >
                  <div className="text-sm leading-relaxed whitespace-pre-wrap">
                    {renderFormattedMessage(item.text)}
                  </div>
                </div>
              </div>
            ))}

            {/* LOADING INDICATOR */}
            {loading && (
              <div className="mt-5 flex justify-start">
                <div className="bg-[#F2F4ED] rounded-2xl px-4 py-3 text-sm text-[#65716B]">
                  {content.thinking}
                </div>
              </div>
            )}

            {/* ERROR MESSAGE AND RETRY */}
            {error && (
              <div className="mt-4 bg-[#FFF1EC] border border-[#EBCFC4] rounded-xl p-3">
                <p className="text-sm text-[#9B5141]">
                  {error}
                </p>

                <div className="flex items-center gap-4 mt-3">
                  {failedQuestion && (
                    <button
                      type="button"
                      onClick={() => sendQuestion(failedQuestion, true)}
                      disabled={loading}
                      className="text-xs font-semibold text-[#536D5A] bg-white border border-[#D8DED3] rounded-lg px-3 py-2 hover:bg-[#EDF0E8] disabled:opacity-50 transition"
                    >
                      {content.retry}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setError("");
                      setFailedQuestion("");
                    }}
                    className="text-xs text-[#9B5141] underline"
                  >
                    {content.dismiss}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* MESSAGE INPUT */}
          <div className="border-t border-[#E7E1D8] p-4">
            <div className="flex items-center gap-2">

              <input
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" &&
                    !event.shiftKey
                  ) {
                    event.preventDefault();
                    sendQuestion();
                  }
                }}
                placeholder={content.placeholder}
                disabled={loading}
                className="min-w-0 flex-1 bg-[#F8F6F1] border border-[#E7E1D8] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#8A9B83] disabled:opacity-60"
              />

              <button
                type="button"
                onClick={() => sendQuestion()}
                disabled={!question.trim() || loading}
                className="bg-[#536D5A] text-white rounded-xl px-5 py-3 text-sm disabled:opacity-40 hover:bg-[#405A48] transition"
              >
                {loading ? "..." : content.send}
              </button>
            </div>

            <p className="text-[11px] text-[#89928B] mt-3">
              {content.disclaimer}
            </p>
          </div>
        </section>

        {/* SUGGESTED QUESTIONS */}
        <aside className="bg-white border border-[#E7E1D8] rounded-2xl p-5 h-fit">

          <p className="text-xs uppercase tracking-widest text-[#718675] font-semibold">
            {content.getStarted}
          </p>

          <h3 className="editorial-heading text-[19px] mt-2">
            {content.suggestionsTitle}
          </h3>

          <div className="mt-4 flex flex-col gap-2">
            {content.suggestions.map((item) => (
              <button
                key={item}
                type="button"
                disabled={loading}
                onClick={() => sendQuestion(item)}
                className="text-left text-xs leading-relaxed text-[#53645B] bg-[#F8F6F1] hover:bg-[#EDF0E8] rounded-xl p-3 transition disabled:opacity-50"
              >
                {item} →
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default AskMediQuery;
