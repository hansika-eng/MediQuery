
import { useState, useEffect } from "react";
import { generateWellnessRecommendations } from "../services/api";

const wellnessContent = {
  English: {
    intro: "YOUR EVERYDAY WELLBEING",
    heading: "Small steps, healthier habits.",
    description:
      "Explore simple educational ideas for nutrition, hydration, movement and sleep. Choose habits that suit your needs and circumstances.",

    planTab: "Your Wellness Plan",
    libraryTab: "Wellness Library",
    planTitle: "Your Personalized Wellness Guide",
    planDescription: "Suggestions generated using your selected medical report.",
    library: "WELLNESS LIBRARY",
    explore: "Explore everyday wellbeing",

    categories: ["All", "Nutrition", "Hydration", "Movement", "Sleep"],

    smallStep: "A small step",
    empty: "No wellness suggestions available in this category yet.",

    reminder: "A GENTLE REMINDER",
    reminderTitle: "Wellness is personal.",
    reminderText:
      "These are general educational suggestions, not a personalised treatment or diet plan. Follow advice from your healthcare professional, especially if you have a medical condition or dietary restrictions.",

    loading: "Analyzing your report and preparing recommendations...",
    error: "Unable to generate wellness recommendations. Please try again.",
    noReport: "Upload or select a medical report to receive personalized wellness recommendations.",

    hydrationTitle: "Daily Water Intake Guide",
    hydrationDescription:
      "General reference amounts for daily fluids. Your actual needs may vary.",
    hydrationNote:
      "These are approximate reference amounts, not compulsory targets. Beverage amounts include water and other drinks. Food also contributes to total water intake.",

    hydrationGroups: [
      {
        title: "Children",
        amount: "1.2 litres",
        detail: "Ages 4–8: approximate daily beverages.",
      },
      {
        title: "Older children",
        amount: "1.6–1.8 litres",
        detail: "Ages 9–13: varies by age and sex.",
      },
      {
        title: "Teenagers",
        amount: "1.8–2.6 litres",
        detail: "Ages 14–18: varies by age and sex.",
      },
      {
        title: "Adults",
        amount: "Around 2 litres",
        detail: "General Indian reference for a healthy adult, including beverages.",
      },
    ],

    lifestyleTitle: "Hydration for different lifestyles",
    lifestyleGroups: [
      {
        icon: "🎓",
        title: "College students",
        detail:
          "Follow the age-appropriate reference. Keep water accessible during classes and study sessions.",
      },
      {
        icon: "💼",
        title: "Working professionals",
        detail:
          "Use the adult reference as a starting point. Drink regularly throughout the workday.",
      },
      {
        icon: "🏃",
        title: "Sports persons",
        detail:
          "Fluid needs depend on exercise duration, intensity, sweating and weather. Individualize your hydration plan.",
      },
      {
        icon: "👵",
        title: "Older adults",
        detail:
          "Drink regularly because thirst may become less noticeable with age. Follow medical advice if fluids are restricted.",
      },
    ],

    hydrationSafety:
      "Important: People with kidney, heart or liver conditions, fluid restrictions, or other medical concerns should follow their healthcare professional's fluid-intake advice. Do not force yourself to drink excessive water.",

    sources: "Reference: ICMR–NIN Dietary Guidelines for Indians and National Academies water-intake reference values.",

    tips: [
      {
        category: "Nutrition",
        icon: "🥗",
        title: "Build a balanced plate",
        description:
          "Include vegetables, a source of protein, whole grains and healthy fats in your meals.",
        action:
          "Try adding one extra serving of vegetables to a meal today.",
      },
      {
        category: "Nutrition",
        icon: "🍎",
        title: "Choose nourishing snacks",
        description:
          "Fruit, nuts and plain yoghurt are examples of simple snack choices.",
        action: "Keep an easy, nutritious snack available.",
      },
      {
        category: "Hydration",
        icon: "💧",
        title: "Make hydration a habit",
        description:
          "Drink water regularly throughout the day. Your needs can vary with activity, climate and health.",
        action: "Keep a water bottle somewhere visible.",
      },
      {
        category: "Movement",
        icon: "🚶",
        title: "Add gentle movement",
        description:
          "Walking, stretching and other activities you enjoy can support everyday wellbeing.",
        action:
          "Try a short walk or movement break if it is comfortable for you.",
      },
      {
        category: "Sleep",
        icon: "🌙",
        title: "Create a calming routine",
        description:
          "A consistent sleep schedule and a relaxing bedtime routine can support better sleep.",
        action: "Try putting away screens before bedtime.",
      },
    ],
  },

  "తెలుగు": {
    intro: "మీ రోజువారీ ఆరోగ్యం",
    heading: "చిన్న అడుగులు, ఆరోగ్యకరమైన అలవాట్లు.",
    description:
      "ఆహారం, నీరు, శారీరక చలనం మరియు నిద్ర గురించి సులభమైన ఆరోగ్య సూచనలను తెలుసుకోండి.",

    planTab: "మీ ఆరోగ్య ప్రణాళిక",
    libraryTab: "ఆరోగ్య సూచనలు",
    planTitle: "మీ వ్యక్తిగత ఆరోగ్య సూచనలు",
    planDescription: "మీరు ఎంచుకున్న వైద్య నివేదిక ఆధారంగా రూపొందించిన సూచనలు.",
    library: "ఆరోగ్య సూచనల విభాగం",
    explore: "రోజువారీ ఆరోగ్యాన్ని తెలుసుకోండి",

    categories: ["అన్నీ", "ఆహారం", "నీరు", "వ్యాయామం", "నిద్ర"],

    smallStep: "చిన్న మార్పు",
    empty: "ఈ విభాగంలో ప్రస్తుతం సూచనలు అందుబాటులో లేవు.",

    reminder: "ఒక చిన్న గుర్తుచూపు",
    reminderTitle: "ప్రతి ఒక్కరి ఆరోగ్యం ప్రత్యేకమైనది.",
    reminderText:
      "ఇవి సాధారణ ఆరోగ్య అవగాహన సూచనలు మాత్రమే. వ్యక్తిగత చికిత్స లేదా ఆహార ప్రణాళిక కాదు. మీకు ఆరోగ్య సమస్యలు లేదా ఆహార పరిమితులు ఉంటే వైద్య నిపుణుల సలహాను పాటించండి.",

    loading: "మీ నివేదికను పరిశీలించి సూచనలు రూపొందిస్తున్నాము...",
    error: "ఆరోగ్య సూచనలను రూపొందించడం సాధ్యం కాలేదు. మళ్లీ ప్రయత్నించండి.",
    noReport: "వ్యక్తిగత ఆరోగ్య సూచనల కోసం వైద్య నివేదికను అప్‌లోడ్ చేయండి లేదా ఎంచుకోండి.",

    hydrationTitle: "రోజువారీ నీటి అవసరాల గైడ్",
    hydrationDescription: "రోజువారీ ద్రవాల కోసం సాధారణ సూచనాత్మక పరిమాణాలు.",
    hydrationNote:
      "ఇవి సుమారు సూచనాత్మక పరిమాణాలు మాత్రమే. పానీయాలలో నీరు మరియు ఇతర పానీయాలు ఉంటాయి. ఆహారం ద్వారా కూడా నీరు లభిస్తుంది.",

    hydrationGroups: [
      {
        title: "పిల్లలు",
        amount: "1.2 లీటర్లు",
        detail: "4–8 సంవత్సరాలు: రోజువారీ పానీయాల అంచనా.",
      },
      {
        title: "పెద్ద పిల్లలు",
        amount: "1.6–1.8 లీటర్లు",
        detail: "9–13 సంవత్సరాలు: వయస్సు మరియు లింగాన్ని బట్టి మారుతుంది.",
      },
      {
        title: "యువత",
        amount: "1.8–2.6 లీటర్లు",
        detail: "14–18 సంవత్సరాలు: వయస్సు మరియు లింగాన్ని బట్టి మారుతుంది.",
      },
      {
        title: "పెద్దలు",
        amount: "సుమారు 2 లీటర్లు",
        detail: "ఆరోగ్యవంతమైన పెద్దలకు భారతదేశంలోని సాధారణ సూచన.",
      },
    ],

    lifestyleTitle: "వివిధ జీవనశైలులకు నీటి అవసరాలు",
    lifestyleGroups: [
      {
        icon: "🎓",
        title: "కళాశాల విద్యార్థులు",
        detail: "వయస్సుకు తగిన సూచనలను పాటించండి. తరగతుల సమయంలో నీరు అందుబాటులో ఉంచుకోండి.",
      },
      {
        icon: "💼",
        title: "ఉద్యోగులు",
        detail: "పెద్దల సూచనను ప్రారంభ మార్గదర్శకంగా తీసుకుని రోజంతా క్రమం తప్పకుండా నీరు తాగండి.",
      },
      {
        icon: "🏃",
        title: "క్రీడాకారులు",
        detail: "వ్యాయామ సమయం, తీవ్రత, చెమట మరియు వాతావరణాన్ని బట్టి నీటి అవసరం మారుతుంది.",
      },
      {
        icon: "👵",
        title: "వృద్ధులు",
        detail: "వయస్సుతో దాహం తక్కువగా అనిపించవచ్చు. క్రమం తప్పకుండా ద్రవాలు తీసుకోండి. వైద్యుల సూచనలను పాటించండి.",
      },
    ],

    hydrationSafety:
      "ముఖ్యం: మూత్రపిండాలు, గుండె లేదా కాలేయ సమస్యలు ఉన్నవారు లేదా ద్రవాల పరిమితి ఉన్నవారు వైద్యుల సూచనలను పాటించాలి. అవసరానికి మించి నీరు తాగకండి.",

    sources: "ఆధారం: ICMR–NIN భారతీయుల ఆహార మార్గదర్శకాలు మరియు National Academies నీటి అవసరాల సూచనలు.",

    tips: [
      {
        category: "ఆహారం",
        icon: "🥗",
        title: "సమతుల్య ఆహారం తీసుకోండి",
        description:
          "మీ భోజనంలో కూరగాయలు, ప్రోటీన్ ఉన్న ఆహారం, సంపూర్ణ ధాన్యాలు మరియు ఆరోగ్యకరమైన కొవ్వులు ఉండేలా చూసుకోండి.",
        action:
          "ఈరోజు మీ భోజనంలో మరొక రకం కూరగాయను చేర్చడానికి ప్రయత్నించండి.",
      },
      {
        category: "ఆహారం",
        icon: "🍎",
        title: "పోషకమైన చిరుతిండిని ఎంచుకోండి",
        description:
          "పండ్లు, గింజలు మరియు చక్కెర కలపని పెరుగు మంచి చిరుతిండి ఎంపికలు.",
        action: "పోషకమైన చిరుతిండిని అందుబాటులో ఉంచుకోండి.",
      },
      {
        category: "నీరు",
        icon: "💧",
        title: "నీరు తాగడం అలవాటు చేసుకోండి",
        description:
          "రోజంతా క్రమం తప్పకుండా నీరు తాగండి. మీ అవసరం వాతావరణం, శారీరక శ్రమ మరియు ఆరోగ్యాన్ని బట్టి మారవచ్చు.",
        action: "కనిపించే చోట నీళ్ల బాటిల్ ఉంచుకోండి.",
      },
      {
        category: "వ్యాయామం",
        icon: "🚶",
        title: "తేలికపాటి శారీరక చలనాన్ని అలవాటు చేసుకోండి",
        description:
          "నడక, స్ట్రెచింగ్ మరియు మీకు నచ్చిన ఇతర శారీరక కార్యకలాపాలు రోజువారీ ఆరోగ్యానికి తోడ్పడతాయి.",
        action:
          "మీకు అనుకూలంగా ఉంటే కొద్దిసేపు నడవండి లేదా మధ్యలో చిన్న విరామం తీసుకోండి.",
      },
      {
        category: "నిద్ర",
        icon: "🌙",
        title: "ప్రశాంతమైన నిద్ర అలవాటును ఏర్పరచుకోండి",
        description:
          "ప్రతిరోజూ ఒకే సమయానికి నిద్రపోవడం మరియు ప్రశాంతమైన నిద్రకు ముందు అలవాట్లు మంచి నిద్రకు తోడ్పడతాయి.",
        action: "నిద్రపోయే ముందు మొబైల్ స్క్రీన్‌లను పక్కన పెట్టండి.",
      },
    ],
  },

  "हिन्दी": {
    intro: "आपकी रोज़मर्रा की सेहत",
    heading: "छोटे कदम, बेहतर स्वास्थ्य की आदतें।",
    description:
      "पोषण, पानी, शारीरिक गतिविधि और नींद के बारे में आसान सुझाव जानें।",

    planTab: "आपकी स्वास्थ्य योजना",
    libraryTab: "स्वास्थ्य सुझाव",
    planTitle: "आपके व्यक्तिगत स्वास्थ्य सुझाव",
    planDescription: "आपकी चुनी हुई मेडिकल रिपोर्ट के आधार पर सुझाव।",
    library: "स्वास्थ्य सुझाव",
    explore: "रोज़मर्रा की सेहत को बेहतर बनाएँ",

    categories: ["सभी", "पोषण", "पानी", "व्यायाम", "नींद"],

    smallStep: "एक छोटा कदम",
    empty: "इस श्रेणी में अभी कोई सुझाव उपलब्ध नहीं है।",

    reminder: "एक ज़रूरी याद दिलाना",
    reminderTitle: "हर व्यक्ति की सेहत अलग होती है।",
    reminderText:
      "ये सामान्य स्वास्थ्य संबंधी शैक्षिक सुझाव हैं, व्यक्तिगत इलाज या डाइट प्लान नहीं। यदि आपको कोई स्वास्थ्य समस्या या खान-पान संबंधी प्रतिबंध हैं, तो अपने स्वास्थ्य विशेषज्ञ की सलाह मानें।",

    loading: "आपकी रिपोर्ट के आधार पर सुझाव तैयार किए जा रहे हैं...",
    error: "स्वास्थ्य सुझाव तैयार नहीं हो सके। कृपया दोबारा कोशिश करें।",
    noReport: "व्यक्तिगत सुझाव पाने के लिए मेडिकल रिपोर्ट अपलोड करें या चुनें।",

    hydrationTitle: "रोज़ाना पानी पीने की मार्गदर्शिका",
    hydrationDescription: "दैनिक तरल पदार्थों के लिए सामान्य संदर्भ मात्रा।",
    hydrationNote:
      "ये अनुमानित संदर्भ मात्राएँ हैं, अनिवार्य लक्ष्य नहीं। पेय पदार्थों में पानी और अन्य पेय शामिल हैं। भोजन से भी पानी मिलता है।",

    hydrationGroups: [
      {
        title: "बच्चे",
        amount: "1.2 लीटर",
        detail: "4–8 वर्ष: दैनिक पेय पदार्थों का अनुमान।",
      },
      {
        title: "बड़े बच्चे",
        amount: "1.6–1.8 लीटर",
        detail: "9–13 वर्ष: उम्र और लिंग के अनुसार बदलता है।",
      },
      {
        title: "किशोर",
        amount: "1.8–2.6 लीटर",
        detail: "14–18 वर्ष: उम्र और लिंग के अनुसार बदलता है।",
      },
      {
        title: "वयस्क",
        amount: "लगभग 2 लीटर",
        detail: "स्वस्थ वयस्कों के लिए भारत में सामान्य संदर्भ।",
      },
    ],

    lifestyleTitle: "अलग-अलग जीवनशैली के लिए पानी",
    lifestyleGroups: [
      {
        icon: "🎓",
        title: "कॉलेज के विद्यार्थी",
        detail: "उम्र के अनुसार मात्रा अपनाएँ। कक्षा और पढ़ाई के दौरान पानी पास रखें।",
      },
      {
        icon: "💼",
        title: "कामकाजी लोग",
        detail: "वयस्कों की मात्रा को शुरुआती संदर्भ मानें और दिनभर नियमित रूप से पानी पिएँ।",
      },
      {
        icon: "🏃",
        title: "खिलाड़ी",
        detail: "पानी की ज़रूरत व्यायाम की अवधि, तीव्रता, पसीने और मौसम पर निर्भर करती है।",
      },
      {
        icon: "👵",
        title: "बुज़ुर्ग",
        detail: "उम्र बढ़ने पर प्यास कम महसूस हो सकती है। नियमित रूप से तरल लें और डॉक्टर की सलाह मानें।",
      },
    ],

    hydrationSafety:
      "महत्वपूर्ण: किडनी, हृदय या लिवर की समस्या अथवा तरल पदार्थों पर प्रतिबंध होने पर डॉक्टर की सलाह मानें। ज़रूरत से ज़्यादा पानी न पिएँ।",

    sources: "संदर्भ: ICMR–NIN भारतीय आहार दिशानिर्देश और National Academies के जल सेवन संदर्भ।",

    tips: [
      {
        category: "पोषण",
        icon: "🥗",
        title: "संतुलित भोजन करें",
        description:
          "अपने भोजन में सब्ज़ियाँ, प्रोटीन, साबुत अनाज और स्वस्थ वसा शामिल करें।",
        action:
          "आज अपने भोजन में एक अतिरिक्त सब्ज़ी शामिल करने की कोशिश करें।",
      },
      {
        category: "पोषण",
        icon: "🍎",
        title: "पौष्टिक नाश्ता चुनें",
        description:
          "फल, मेवे और सादा दही अच्छे नाश्ते के विकल्प हो सकते हैं।",
        action: "अपने पास कोई पौष्टिक नाश्ता रखें।",
      },
      {
        category: "पानी",
        icon: "💧",
        title: "पानी पीने की आदत बनाएँ",
        description:
          "दिनभर नियमित रूप से पानी पिएँ। आपकी ज़रूरत गतिविधि, मौसम और स्वास्थ्य के अनुसार बदल सकती है।",
        action: "पानी की बोतल ऐसी जगह रखें जहाँ वह आसानी से दिखाई दे।",
      },
      {
        category: "व्यायाम",
        icon: "🚶",
        title: "हल्की शारीरिक गतिविधि करें",
        description:
          "टहलना, स्ट्रेचिंग और अपनी पसंद की गतिविधियाँ रोज़मर्रा की सेहत में मदद कर सकती हैं।",
        action:
          "यदि आपके लिए आरामदायक हो, तो थोड़ी देर टहलें या गतिविधि से ब्रेक लें।",
      },
      {
        category: "नींद",
        icon: "🌙",
        title: "शांत दिनचर्या बनाएँ",
        description:
          "नियमित सोने का समय और आरामदायक सोने से पहले की दिनचर्या अच्छी नींद में मदद कर सकती है।",
        action: "सोने से पहले स्क्रीन का इस्तेमाल कम करने की कोशिश करें।",
      },
    ],
  },
};

function Wellness({ language = "English", latestReport }) {
  const content = wellnessContent[language] || wellnessContent.English;

  const reportId =
    latestReport?._id ||
    latestReport?.id ||
    latestReport?.report_id ||
    null;

  const [activeTab, setActiveTab] = useState(
    reportId ? "plan" : "library"
  );

  const [selectedCategory, setSelectedCategory] = useState(
    content.categories[0]
  );

  const [personalizedData, setPersonalizedData] = useState(null);
  const [wellnessLoading, setWellnessLoading] = useState(false);
  const [wellnessError, setWellnessError] = useState("");

  // Choose the appropriate default tab when a report is selected or removed.
  useEffect(() => {
    setActiveTab(reportId ? "plan" : "library");
    setPersonalizedData(null);
    setWellnessError("");
  }, [reportId]);

  // Reset category when language changes.
  useEffect(() => {
    setSelectedCategory(content.categories[0]);
  }, [language]);

  // Generate recommendations only when the Wellness Plan tab is opened.
  useEffect(() => {
    let cancelled = false;

    if (!reportId || activeTab !== "plan") {
      return;
    }

    const fetchRecommendations = async () => {
      setWellnessLoading(true);
      setWellnessError("");
      setPersonalizedData(null);

      try {
        const response = await generateWellnessRecommendations(
          reportId,
          language
        );

        if (!cancelled) {
          setPersonalizedData(response.recommendations);
        }
      } catch (error) {
        if (!cancelled) {
          setWellnessError(
            error.response?.data?.detail || content.error
          );
        }
      } finally {
        if (!cancelled) {
          setWellnessLoading(false);
        }
      }
    };

    fetchRecommendations();

    return () => {
      cancelled = true;
    };
  }, [reportId, language, activeTab]);

  const visibleTips =
    selectedCategory === content.categories[0]
      ? content.tips
      : content.tips.filter(
          (tip) => tip.category === selectedCategory
        );

  const personalizedSections = [
    { key: "nutrition", icon: "🥗" },
    { key: "hydration", icon: "💧" },
    { key: "movement", icon: "🚶" },
    { key: "sleep", icon: "🌙" },
  ];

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

      {/* MAIN TABS */}
      <div className="flex gap-2 mt-8 border-b border-[#E7E1D8]">
        <button
          type="button"
          onClick={() => setActiveTab("plan")}
          disabled={!reportId}
          className={`px-5 py-3 text-sm font-medium border-b-2 transition ${
            activeTab === "plan"
              ? "border-[#536D5A] text-[#536D5A]"
              : "border-transparent text-[#78827B] hover:text-[#536D5A]"
          } ${!reportId ? "opacity-40 cursor-not-allowed" : ""}`}
        >
          {content.planTab}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("library")}
          className={`px-5 py-3 text-sm font-medium border-b-2 transition ${
            activeTab === "library"
              ? "border-[#536D5A] text-[#536D5A]"
              : "border-transparent text-[#78827B] hover:text-[#536D5A]"
          }`}
        >
          {content.libraryTab}
        </button>
      </div>

      {/* PERSONALIZED WELLNESS PLAN */}
      {activeTab === "plan" && (
        <section className="mt-8">
          <p className="text-xs uppercase tracking-[0.16em] text-[#66836A] font-semibold">
            {language === "తెలుగు"
              ? "మీ నివేదిక ఆధారంగా"
              : language === "हिन्दी"
              ? "आपकी रिपोर्ट के आधार पर"
              : "BASED ON YOUR REPORT"}
          </p>

          <h3 className="editorial-heading text-[24px] mt-2">
            {content.planTitle}
          </h3>

          <p className="text-sm text-[#65716B] mt-2">
            {content.planDescription}
          </p>

          {!reportId && (
            <div className="bg-white border border-[#E7E1D8] rounded-2xl p-6 mt-5">
              <p className="text-sm text-[#65716B]">
                {content.noReport}
              </p>
            </div>
          )}

          {wellnessLoading && (
            <div className="bg-white border border-[#E7E1D8] rounded-2xl p-6 mt-5">
              <p className="text-sm text-[#536D5A]">
                {content.loading}
              </p>
            </div>
          )}

          {wellnessError && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mt-5">
              <p className="text-sm text-red-700">
                {wellnessError}
              </p>
            </div>
          )}

          {personalizedData && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                {personalizedSections.map((item) => {
                  const section = personalizedData[item.key];

                  if (!section) return null;

                  return (
                    <article
                      key={item.key}
                      className="bg-white border border-[#E7E1D8] rounded-2xl p-5"
                    >
                      <span className="text-3xl">
                        {item.icon}
                      </span>

                      <h4 className="text-base font-semibold text-[#34443A] mt-4">
                        {section.title}
                      </h4>

                      <p className="text-sm text-[#78827B] mt-2 leading-relaxed">
                        {section.summary}
                      </p>

                      <ul className="mt-4 space-y-3">
                        {(Array.isArray(section.recommendations)
                          ? section.recommendations
                          : []
                        ).map((recommendation, index) => (
                          <li
                            key={index}
                            className="flex gap-2 text-sm text-[#53645B] leading-relaxed"
                          >
                            <span className="text-[#66836A]">•</span>
                            <span>{recommendation}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>

              {personalizedData.medical_note && (
                <div className="bg-[#EDEFE7] rounded-2xl p-5 mt-5">
                  <p className="text-xs uppercase tracking-widest text-[#718675] font-semibold">
                    {language === "తెలుగు"
                      ? "ముఖ్యమైన గమనిక"
                      : language === "हिन्दी"
                      ? "महत्वपूर्ण सूचना"
                      : "IMPORTANT NOTE"}
                  </p>

                  <p className="text-sm text-[#65716B] mt-2 leading-relaxed">
                    {personalizedData.medical_note}
                  </p>
                </div>
              )}
            </>
          )}
        </section>
      )}

      {/* WELLNESS LIBRARY */}
      {activeTab === "library" && (
        <section className="mt-8">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#66836A] font-semibold">
                {content.library}
              </p>

              <h3 className="editorial-heading text-[22px] mt-2">
                {content.explore}
              </h3>
            </div>

            {/* CATEGORY FILTERS */}
            <div className="flex flex-wrap gap-2">
              {content.categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs transition ${
                    selectedCategory === category
                      ? "bg-[#536D5A] text-white"
                      : "bg-white border border-[#E7E1D8] text-[#65716B] hover:border-[#AABBA5]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* DAILY HYDRATION GUIDE */}
          {selectedCategory === content.categories[2] && (
            <section className="mt-7">
              <div className="bg-[#EDF3F2] rounded-2xl p-5 md:p-7">
                <p className="text-xs uppercase tracking-widest text-[#66836A] font-semibold">
                  {language === "తెలుగు"
                    ? "నీటి అవసరాలు"
                    : language === "हिन्दी"
                    ? "पानी की ज़रूरत"
                    : "HYDRATION GUIDE"}
                </p>

                <h3 className="editorial-heading text-[23px] mt-2">
                  {content.hydrationTitle}
                </h3>

                <p className="text-sm text-[#65716B] mt-2">
                  {content.hydrationDescription}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
                  {content.hydrationGroups.map((group) => (
                    <article
                      key={group.title}
                      className="bg-white rounded-xl p-4 border border-[#E1E9E5]"
                    >
                      <p className="text-sm font-semibold text-[#34443A]">
                        {group.title}
                      </p>

                      <p className="text-xl font-semibold text-[#536D5A] mt-2">
                        {group.amount}
                      </p>

                      <p className="text-xs text-[#78827B] mt-2 leading-relaxed">
                        {group.detail}
                      </p>
                    </article>
                  ))}
                </div>

                <p className="text-xs text-[#65716B] mt-5 leading-relaxed">
                  {content.hydrationNote}
                </p>
              </div>

              <h4 className="editorial-heading text-[21px] mt-8">
                {content.lifestyleTitle}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                {content.lifestyleGroups.map((group) => (
                  <article
                    key={group.title}
                    className="bg-white border border-[#E7E1D8] rounded-2xl p-5"
                  >
                    <span className="text-3xl">
                      {group.icon}
                    </span>

                    <h5 className="text-base font-semibold text-[#34443A] mt-3">
                      {group.title}
                    </h5>

                    <p className="text-sm text-[#78827B] mt-2 leading-relaxed">
                      {group.detail}
                    </p>
                  </article>
                ))}
              </div>

              <div className="bg-[#F7F1E8] rounded-xl p-4 mt-5">
                <p className="text-sm text-[#705F4C] leading-relaxed">
                  {content.hydrationSafety}
                </p>
              </div>

              <p className="text-xs text-[#829087] mt-4 leading-relaxed">
                {content.sources}
              </p>
            </section>
          )}

          {/* WELLNESS LIBRARY CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
            {visibleTips.map((tip) => (
              <article
                key={tip.title}
                className="bg-white border border-[#E7E1D8] rounded-2xl p-5"
              >
                <span className="text-3xl">{tip.icon}</span>

                <p className="text-[10px] uppercase tracking-widest text-[#829087] mt-4">
                  {tip.category}
                </p>

                <h4 className="text-base font-semibold text-[#34443A] mt-2">
                  {tip.title}
                </h4>

                <p className="text-sm text-[#78827B] mt-2 leading-relaxed">
                  {tip.description}
                </p>

                <div className="bg-[#F2F4ED] rounded-xl p-3 mt-4">
                  <p className="text-[10px] uppercase tracking-wider text-[#718675] font-semibold">
                    {content.smallStep}
                  </p>

                  <p className="text-xs text-[#53645B] mt-1 leading-relaxed">
                    {tip.action}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {visibleTips.length === 0 && (
            <p className="text-sm text-[#78827B] mt-6">
              {content.empty}
            </p>
          )}

          {/* GENTLE REMINDER */}
          <section className="bg-[#EDEFE7] rounded-2xl p-5 md:p-7 mt-9">
            <p className="text-xs uppercase tracking-widest text-[#718675] font-semibold">
              {content.reminder}
            </p>

            <h3 className="editorial-heading text-[20px] mt-2">
              {content.reminderTitle}
            </h3>

            <p className="text-sm text-[#65716B] mt-2 leading-relaxed max-w-3xl">
              {content.reminderText}
            </p>
          </section>
        </section>
      )}
    </div>
  );
}

export default Wellness;
