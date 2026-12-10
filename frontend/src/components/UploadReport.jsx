
import { useEffect, useRef, useState } from "react";
import { uploadMedicalReport } from "../services/api";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const filterKeys = [
  "all",
  "outside",
  "within",
  "review",
];

const translations = {
  English: {
    eyebrow: "YOUR LABORATORY REPORTS",
    heading: "Understand your numbers.",
    description:
      "Upload your laboratory report to understand your test results, reference ranges and what each parameter means.",
    loadingSaved: "Loading your saved report...",
    uploadReady: "Your report is ready",
    addReport: "Add your medical report",
    dragDrop: "Drag and drop your PDF here, or browse your computer.",
    chooseAnother: "Choose another file",
    browse: "Browse files",
    remove: "Remove",
    cancel: "Cancel",
    fileInfo: "PDF files only · Maximum size 10 MB",
    analysing: "Analysing report...",
    analyse: "Analyse report",
    choosePdf: "Please choose a PDF report first.",
    invalidPdf: "Please select a PDF file.",
    fileTooLarge: "File size must be less than 10 MB.",
    uploadError: "Unable to analyse this report. Please try again.",
    reportAnalysis: "REPORT ANALYSIS",
    resultsHeading: "Your results at a glance.",
    uploadAnother: "+ Upload another report",
    pages: "pages",
    parameters: "parameters",
    total: "Total results",
    within: "Within range",
    outside: "Outside range",
    review: "Needs review",
    laboratoryParameters: "Laboratory parameters",
    searchInstructions:
      "Search for a test or select a category to narrow your results.",
    filters: {
      all: "All results",
      outside: "Outside range",
      within: "Within range",
      review: "Needs review",
    },
    searchPlaceholder:
      "Search a parameter... e.g. Hemoglobin, Vitamin D, TSH",
    searchLabel: "Search laboratory parameters",
    clearSearch: "Clear search",
    matching: "matching result(s)",
    testName: "Test name",
    result: "Result",
    referenceRange: "Reference range",
    status: "Status",
    referenceUnavailable: "Reference unavailable",
    notAvailable: "Not available",
    referenceTitle: "Laboratory reference range",
    statusTitle: "Result status",
    testMeaning: "What does this test mean?",
    explanationUnavailable:
      "An explanation is not available for this parameter yet.",
    noMatching: "No matching parameters found.",
    noCategory: "No parameters found in this category.",
    tryAgain:
      "Try another search term or change the selected filter.",
    disclaimer:
      "MediQuery provides educational information only. Results outside a laboratory's reference range do not establish a medical diagnosis. Reference ranges may vary by laboratory and individual context. Please discuss your report with a qualified healthcare professional.",
  },

  "తెలుగు": {
    eyebrow: "మీ ల్యాబొరేటరీ రిపోర్టులు",
    heading: "మీ పరీక్ష ఫలితాలను అర్థం చేసుకోండి.",
    description:
      "మీ పరీక్ష ఫలితాలు, రిఫరెన్స్ రేంజ్‌లు మరియు ప్రతి పరీక్ష వివరాలను సులభంగా అర్థం చేసుకోవడానికి మీ ల్యాబ్ రిపోర్ట్‌ను అప్‌లోడ్ చేయండి.",
    loadingSaved: "మీ సేవ్ చేసిన రిపోర్ట్ లోడ్ అవుతోంది...",
    uploadReady: "మీ రిపోర్ట్ సిద్ధంగా ఉంది",
    addReport: "మీ మెడికల్ రిపోర్ట్‌ను జోడించండి",
    dragDrop: "మీ PDF ఫైల్‌ను ఇక్కడికి లాగండి లేదా కంప్యూటర్ నుండి ఎంచుకోండి.",
    chooseAnother: "మరొక ఫైల్ ఎంచుకోండి",
    browse: "ఫైల్ ఎంచుకోండి",
    remove: "తొలగించండి",
    cancel: "రద్దు చేయండి",
    fileInfo: "PDF ఫైళ్లు మాత్రమే · గరిష్ఠ పరిమాణం 10 MB",
    analysing: "రిపోర్ట్ విశ్లేషించబడుతోంది...",
    analyse: "రిపోర్ట్‌ను విశ్లేషించండి",
    choosePdf: "ముందుగా PDF రిపోర్ట్‌ను ఎంచుకోండి.",
    invalidPdf: "దయచేసి PDF ఫైల్‌ను ఎంచుకోండి.",
    fileTooLarge: "ఫైల్ పరిమాణం 10 MB కంటే తక్కువగా ఉండాలి.",
    uploadError: "రిపోర్ట్‌ను విశ్లేషించలేకపోయాం. దయచేసి మళ్లీ ప్రయత్నించండి.",
    reportAnalysis: "రిపోర్ట్ విశ్లేషణ",
    resultsHeading: "మీ పరీక్ష ఫలితాల సారాంశం.",
    uploadAnother: "+ మరో రిపోర్ట్ అప్‌లోడ్ చేయండి",
    pages: "పేజీలు",
    parameters: "పరీక్షలు",
    total: "మొత్తం ఫలితాలు",
    within: "సాధారణ పరిధిలో",
    outside: "పరిధికి వెలుపల",
    review: "సమీక్ష అవసరం",
    laboratoryParameters: "ల్యాబొరేటరీ పరీక్షలు",
    searchInstructions:
      "పరీక్ష కోసం వెతకండి లేదా ఫలితాలను తగ్గించడానికి ఒక వర్గాన్ని ఎంచుకోండి.",
    filters: {
      all: "అన్ని ఫలితాలు",
      outside: "పరిధికి వెలుపల",
      within: "సాధారణ పరిధిలో",
      review: "సమీక్ష అవసరం",
    },
    searchPlaceholder:
      "పరీక్ష పేరు వెతకండి... ఉదా: Hemoglobin, Vitamin D, TSH",
    searchLabel: "ల్యాబొరేటరీ పరీక్షలను వెతకండి",
    clearSearch: "వెతుకులాటను తొలగించండి",
    matching: "సరిపోలిన ఫలితాలు",
    testName: "పరీక్ష పేరు",
    result: "ఫలితం",
    referenceRange: "రిఫరెన్స్ పరిధి",
    status: "స్థితి",
    referenceUnavailable: "రిఫరెన్స్ అందుబాటులో లేదు",
    notAvailable: "అందుబాటులో లేదు",
    referenceTitle: "ల్యాబొరేటరీ రిఫరెన్స్ పరిధి",
    statusTitle: "ఫలిత స్థితి",
    testMeaning: "ఈ పరీక్ష అర్థం ఏమిటి?",
    explanationUnavailable:
      "ఈ పరీక్షకు వివరణ ప్రస్తుతం అందుబాటులో లేదు.",
    noMatching: "సరిపోలిన పరీక్షలు కనుగొనబడలేదు.",
    noCategory: "ఈ వర్గంలో పరీక్షలు కనుగొనబడలేదు.",
    tryAgain:
      "మరో పదంతో వెతకండి లేదా వేరే ఫిల్టర్‌ను ఎంచుకోండి.",
    disclaimer:
      "MediQuery విద్యాపరమైన సమాచారాన్ని మాత్రమే అందిస్తుంది. ల్యాబొరేటరీ రిఫరెన్స్ పరిధికి వెలుపల ఉన్న ఫలితం మాత్రమే వైద్య నిర్ధారణ కాదు. రిఫరెన్స్ పరిధులు ల్యాబొరేటరీ మరియు వ్యక్తిగత పరిస్థితులను బట్టి మారవచ్చు. మీ రిపోర్ట్ గురించి అర్హత కలిగిన వైద్య నిపుణుడిని సంప్రదించండి.",
  },

  "हिन्दी": {
    eyebrow: "आपकी लैब रिपोर्ट",
    heading: "अपने टेस्ट परिणामों को समझें।",
    description:
      "अपने टेस्ट परिणाम, संदर्भ सीमाएँ और प्रत्येक जाँच का अर्थ समझने के लिए अपनी लैब रिपोर्ट अपलोड करें।",
    loadingSaved: "आपकी सेव की गई रिपोर्ट लोड हो रही है...",
    uploadReady: "आपकी रिपोर्ट तैयार है",
    addReport: "अपनी मेडिकल रिपोर्ट जोड़ें",
    dragDrop: "अपनी PDF यहाँ खींचकर छोड़ें या कंप्यूटर से चुनें।",
    chooseAnother: "दूसरी फ़ाइल चुनें",
    browse: "फ़ाइल चुनें",
    remove: "हटाएँ",
    cancel: "रद्द करें",
    fileInfo: "केवल PDF फ़ाइलें · अधिकतम आकार 10 MB",
    analysing: "रिपोर्ट का विश्लेषण हो रहा है...",
    analyse: "रिपोर्ट का विश्लेषण करें",
    choosePdf: "कृपया पहले PDF रिपोर्ट चुनें।",
    invalidPdf: "कृपया PDF फ़ाइल चुनें।",
    fileTooLarge: "फ़ाइल का आकार 10 MB से कम होना चाहिए।",
    uploadError: "रिपोर्ट का विश्लेषण नहीं हो पाया। कृपया फिर से प्रयास करें।",
    reportAnalysis: "रिपोर्ट विश्लेषण",
    resultsHeading: "आपके परिणाम एक नज़र में।",
    uploadAnother: "+ दूसरी रिपोर्ट अपलोड करें",
    pages: "पृष्ठ",
    parameters: "जाँच",
    total: "कुल परिणाम",
    within: "सामान्य सीमा में",
    outside: "सीमा से बाहर",
    review: "समीक्षा आवश्यक",
    laboratoryParameters: "लैब जाँच के परिणाम",
    searchInstructions:
      "किसी जाँच को खोजें या परिणाम सीमित करने के लिए एक श्रेणी चुनें।",
    filters: {
      all: "सभी परिणाम",
      outside: "सीमा से बाहर",
      within: "सामान्य सीमा में",
      review: "समीक्षा आवश्यक",
    },
    searchPlaceholder:
      "जाँच खोजें... जैसे Hemoglobin, Vitamin D, TSH",
    searchLabel: "लैब जाँच खोजें",
    clearSearch: "खोज हटाएँ",
    matching: "मिलते-जुलते परिणाम",
    testName: "जाँच का नाम",
    result: "परिणाम",
    referenceRange: "संदर्भ सीमा",
    status: "स्थिति",
    referenceUnavailable: "संदर्भ उपलब्ध नहीं",
    notAvailable: "उपलब्ध नहीं",
    referenceTitle: "लैब की संदर्भ सीमा",
    statusTitle: "परिणाम की स्थिति",
    testMeaning: "इस जाँच का क्या अर्थ है?",
    explanationUnavailable:
      "इस जाँच के लिए विवरण अभी उपलब्ध नहीं है।",
    noMatching: "कोई मिलती-जुलती जाँच नहीं मिली।",
    noCategory: "इस श्रेणी में कोई जाँच नहीं मिली।",
    tryAgain:
      "कोई दूसरा शब्द खोजें या चुना हुआ फ़िल्टर बदलें।",
    disclaimer:
      "MediQuery केवल शैक्षिक जानकारी प्रदान करता है। लैब की संदर्भ सीमा से बाहर परिणाम होना अपने आप में किसी बीमारी का निदान नहीं है। संदर्भ सीमाएँ लैब और व्यक्ति की स्थिति के अनुसार अलग हो सकती हैं। अपनी रिपोर्ट के बारे में किसी योग्य स्वास्थ्य विशेषज्ञ से सलाह लें।",
  },
};

const REPORT_TYPES = [
  { value: "blood_test", labels: { English: "Blood Test Report", తెలుగు: "రక్త పరీక్ష రిపోర్ట్", हिन्दी: "ब्लड टेस्ट रिपोर्ट" } },
  { value: "cardiology", labels: { English: "Cardiology Report", తెలుగు: "కార్డియాలజీ రిపోర్ట్", हिन्दी: "कार्डियोलॉजी रिपोर्ट" } },
  { value: "emergency_medicine", labels: { English: "Emergency Medicine Report", తెలుగు: "ఎమర్జెన్సీ మెడిసిన్ రిపోర్ట్", हिन्दी: "इमरजेंसी मेडिसिन रिपोर्ट" } },
  { value: "neurosurgery", labels: { English: "Neurosurgery Report", తెలుగు: "న్యూరోసర్జరీ రిపోర్ట్", हिन्दी: "न्यूरोसर्जरी रिपोर्ट" } },
  { value: "orthopedic", labels: { English: "Orthopedic Report", తెలుగు: "ఆర్థోపెడిక్ రిపోర్ట్", हिन्दी: "ऑर्थोपेडिक रिपोर्ट" } },
  { value: "orthopedic_surgery", labels: { English: "Orthopedic Surgery Report", తెలుగు: "ఆర్థోపెడిక్ సర్జరీ రిపోర్ట్", हिन्दी: "ऑर्थोपेडिक सर्जरी रिपोर्ट" } },
  { value: "pediatric", labels: { English: "Pediatric Report", తెలుగు: "పిల్లల వైద్య రిపోర్ట్", हिन्दी: "बाल चिकित्सा रिपोर्ट" } },
  { value: "plastic_surgery", labels: { English: "Plastic Surgery Report", తెలుగు: "ప్లాస్టిక్ సర్జరీ రిపోర్ట్", हिन्दी: "प्लास्टिक सर्जरी रिपोर्ट" } },
  { value: "urgent_care", labels: { English: "Urgent Care / PA Supervision Report", తెలుగు: "అర్జెంట్ కేర్ రిపోర్ట్", हिन्दी: "अर्जेंट केयर रिपोर्ट" } },
  { value: "discharge_summary", labels: { English: "Discharge Summary", తెలుగు: "డిశ్చార్జ్ సారాంశం", हिन्दी: "डिस्चार्ज सारांश" } },
  { value: "biopsy_pathology", labels: { English: "Biopsy / Pathology Report", తెలుగు: "బయాప్సీ / పాథాలజీ రిపోర్ట్", हिन्दी: "बायोप्सी / पैथोलॉजी रिपोर्ट" } },
  { value: "radiology", labels: { English: "Radiology Report (Written Text)", తెలుగు: "రేడియాలజీ రిపోర్ట్", हिन्दी: "रेडियोलॉजी रिपोर्ट" } },
  { value: "other", labels: { English: "Other Medical Report", తెలుగు: "ఇతర మెడికల్ రిపోర్ట్", हिन्दी: "अन्य मेडिकल रिपोर्ट" } },
];

const UPLOAD_LABELS = {
  English: {
    selectType: "Select your report type",
    typeDescription: "Choose the type of medical report you want to upload.",
  },
  తెలుగు: {
    selectType: "మీ రిపోర్ట్ రకాన్ని ఎంచుకోండి",
    typeDescription: "మీరు అప్‌లోడ్ చేయాలనుకుంటున్న మెడికల్ రిపోర్ట్ రకాన్ని ఎంచుకోండి.",
  },
  हिन्दी: {
    selectType: "अपनी रिपोर्ट का प्रकार चुनें",
    typeDescription: "अपलोड की जाने वाली मेडिकल रिपोर्ट का प्रकार चुनें।",
  },
};
const DOCUMENT_LABELS = {
  English: {
    overview: "Report overview",
    purpose: "Purpose of the report",
    findings: "Important findings",
    terms: "Medical terms explained",
    observations: "Doctor's observations",
    followUp: "Documented follow-up instructions",
    limitations: "Information not documented",
    noInformation: "No information was provided in this section.",
    term: "Term",
    explanation: "Explanation",
    disclaimer:
      "MediQuery provides educational explanations only. This analysis is not a medical diagnosis or a substitute for professional medical advice.",
  },
  తెలుగు: {
    overview: "రిపోర్ట్ సారాంశం",
    purpose: "రిపోర్ట్ ఉద్దేశ్యం",
    findings: "ముఖ్యమైన అంశాలు",
    terms: "వైద్య పదాల వివరణ",
    observations: "డాక్టర్ పరిశీలనలు",
    followUp: "రిపోర్ట్‌లో పేర్కొన్న తదుపరి సూచనలు",
    limitations: "నివేదికలో నమోదు చేయని సమాచారం",
    noInformation: "ఈ విభాగానికి సమాచారం అందుబాటులో లేదు.",
    term: "వైద్య పదం",
    explanation: "వివరణ",
    disclaimer:
      "MediQuery విద్యాపరమైన వివరణలను మాత్రమే అందిస్తుంది. ఈ విశ్లేషణ వైద్య నిర్ధారణ కాదు. వైద్య నిపుణుల సలహాకు ప్రత్యామ్నాయం కాదు.",
  },
  हिन्दी: {
    overview: "रिपोर्ट का सारांश",
    purpose: "रिपोर्ट का उद्देश्य",
    findings: "महत्वपूर्ण निष्कर्ष",
    terms: "चिकित्सा शब्दों की व्याख्या",
    observations: "डॉक्टर की टिप्पणियाँ",
    followUp: "रिपोर्ट में दिए गए आगे के निर्देश",
    limitations: "रिपोर्ट में दर्ज नहीं की गई जानकारी",
    noInformation: "इस अनुभाग के लिए कोई जानकारी उपलब्ध नहीं है।",
    term: "चिकित्सा शब्द",
    explanation: "व्याख्या",
    disclaimer:
      "MediQuery केवल शैक्षिक जानकारी प्रदान करता है। यह विश्लेषण चिकित्सा निदान या पेशेवर चिकित्सा सलाह का विकल्प नहीं है।",
  },
};

function getStatusStyle(status) {
  if (status === "Within range") {
    return "bg-[#E8F0E6] text-[#527354]";
  }

  if (status === "Outside range") {
    return "bg-[#F8EBDD] text-[#986B35]";
  }

  return "bg-[#ECEDE9] text-[#69736C]";
}

function UploadReport({
  onResultsAnalyzed,
  initialReport = null,
  reportLoading = false,
  reportError = "",
  language = "English",
}) {
  const content = translations[language] || translations.English;

  const fileInputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showUploader, setShowUploader] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedReportType, setSelectedReportType] = useState("blood_test");

  useEffect(() => {
    setError("");
    setFile(null);
    setActiveFilter("all");
    setSearchQuery("");
    setSelectedReportType(
      initialReport?.document_type ||
      initialReport?.report_type ||
      "blood_test"
    );
    if (initialReport) {
      setResults(initialReport);
      setShowUploader(false);
    } else {
      setResults(null);
      setShowUploader(true);
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, [initialReport]);

  const parameters = results?.medical_parameters || [];
  const reportType =
  results?.report_type ||
  results?.document_type ||
  "blood_test";

const isBloodTest = reportType === "blood_test";

const documentAnalysis =
  results?.document_analysis?.[language] ||
  results?.document_analysis?.English ||
  {};

const documentLabels =
  DOCUMENT_LABELS[language] || DOCUMENT_LABELS.English;

  const withinCount = parameters.filter(
    (item) => item.status === "Within range"
  ).length;

  const outsideCount = parameters.filter(
    (item) => item.status === "Outside range"
  ).length;

  const reviewCount = parameters.filter(
    (item) => item.status === "Unknown"
  ).length;

  const totalCount = parameters.length;

  const filteredParameters = parameters.filter((item) => {
    let matchesFilter = true;

    if (activeFilter === "outside") {
      matchesFilter = item.status === "Outside range";
    } else if (activeFilter === "within") {
      matchesFilter = item.status === "Within range";
    } else if (activeFilter === "review") {
      matchesFilter = item.status === "Unknown";
    }

    const query = searchQuery.trim().toLowerCase();

    const searchableText = [
      item.test_name,
      item.value,
      item.unit,
      item.reference_range,
      item.explanation,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const matchesSearch =
      query === "" || searchableText.includes(query);

    return matchesFilter && matchesSearch;
  });

  const handleFile = (selectedFile) => {
    if (!selectedFile) return;

    setError("");

    if (!selectedFile.name.toLowerCase().endsWith(".pdf")) {
      setError(content.invalidPdf);
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError(content.fileTooLarge);
      return;
    }

    setFile(selectedFile);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    handleFile(event.dataTransfer.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      setError(content.choosePdf);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await uploadMedicalReport(
        file,
        selectedReportType
      );

      setResults(response);
      onResultsAnalyzed?.(response);

      setActiveFilter("all");
      setSearchQuery("");
      setShowUploader(false);
      setFile(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (err) {
      setError(
        err.response?.data?.detail || content.uploadError
      );
    } finally {
      setLoading(false);
    }
  };

  const startNewUpload = () => {
    setFile(null);
    setError("");
    setSearchQuery("");
    setShowUploader(true);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const getStatusLabel = (status) => {
    if (status === "Within range") return content.within;
    if (status === "Outside range") return content.outside;
    return content.review;
  };

  return (
    <div className="max-w-[1240px] mx-auto">

      {/* PAGE HEADING */}
      <section className="mb-7">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#789A85]">
          {content.eyebrow}
        </p>

        <h2 className="editorial-heading text-3xl md:text-5xl mt-3">
          {content.heading}
        </h2>

        <p className="text-[#69756D] mt-3 max-w-2xl leading-relaxed text-sm">
          {content.description}
        </p>
      </section>

      {/* SAVED REPORT LOADING / ERROR */}
      {reportLoading && (
        <section className="bg-white border border-[#E7E1D8] rounded-2xl p-8 mb-8 text-center">
          <p className="text-sm text-[#69756D]">
            {content.loadingSaved}
          </p>
        </section>
      )}

      {!reportLoading && reportError && (
        <section className="bg-white border border-red-200 rounded-2xl p-6 mb-8">
          <p className="text-sm text-red-600">{reportError}</p>
        </section>
      )}

      {/* UPLOAD PANEL */}
      {!reportLoading && (!results || showUploader) && (
        <section
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`bg-white border rounded-2xl p-6 md:p-8 mb-8 transition ${
            isDragging
              ? "border-[#789A85] bg-[#F5F8F3]"
              : "border-[#E7E1D8]"
          }`}
        >
          <div className="flex flex-col items-center text-center">
          
            {/* REPORT TYPE SELECTION */}
            <div className="w-full max-w-xl mb-7 text-left">
              <label className="block text-sm font-semibold text-[#34443A] mb-2">
                {UPLOAD_LABELS[language]?.selectType ||
                  UPLOAD_LABELS.English.selectType}
              </label>

              <p className="text-xs text-[#89928B] mb-3">
                {UPLOAD_LABELS[language]?.typeDescription ||
                  UPLOAD_LABELS.English.typeDescription}
              </p>

              <select
                value={selectedReportType}
                onChange={(event) => setSelectedReportType(event.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-[#E4E3DC] bg-[#FCFCFA] text-sm text-[#34443A] outline-none focus:border-[#8A9B83] focus:ring-2 focus:ring-[#8A9B83]/10 transition"
              >
                {REPORT_TYPES.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.labels[language] || type.labels.English}
                  </option>
                ))}
              </select>
            </div>


            <div className="w-11 h-11 rounded-full bg-[#EDF1E9] flex items-center justify-center text-[#617C64] text-2xl">
              ↑
            </div>

            <h3 className="text-lg font-semibold text-[#34443A] mt-3">
              {file ? content.uploadReady : content.addReport}
            </h3>

            <p className="text-sm text-[#78827B] mt-2">
              {file ? file.name : content.dragDrop}
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,application/pdf"
              className="hidden"
              onChange={(event) => handleFile(event.target.files[0])}
            />

            <div className="flex flex-wrap justify-center items-center gap-3 mt-4">

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-5 py-2.5 rounded-lg bg-[#EDF2EA] text-[#536D5A] text-sm font-semibold hover:bg-[#E2EADF] transition"
              >
                {file ? content.chooseAnother : content.browse}
              </button>

              {file && (
                <button
                  type="button"
                  onClick={() => setFile(null)}
                  className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#9B5141] bg-[#FFF1EC] border border-[#EBCFC4] hover:bg-[#FBE4DC] transition"
                >
                  {content.remove}
                </button>
              )}

              {results && (
                <button
                  type="button"
                  onClick={() => setShowUploader(false)}
                  className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#65716B] bg-[#F2F2EE] border border-[#E4E3DC] hover:bg-[#E8E8E1] transition"
                >
                  {content.cancel}
                </button>
              )}
            </div>

            <p className="text-xs text-[#969D96] mt-3">
              {content.fileInfo}
            </p>

            <button
              type="button"
              onClick={handleUpload}
              disabled={!file || loading}
              className="mt-5 px-7 py-3 rounded-lg bg-[#536D5A] text-white text-sm font-semibold hover:bg-[#405A48] disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              {loading ? content.analysing : content.analyse}
            </button>
          </div>

          {error && (
            <p className="mt-4 text-sm text-center text-red-600">
              {error}
            </p>
          )}
        </section>
      )}

      {/* ANALYSIS RESULTS */}
      {!reportLoading && results && !showUploader && (
        <section className="mt-8">

          {/* REPORT TITLE */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#789A85]">
                {content.reportAnalysis}
              </p>

              <h3 className="editorial-heading text-3xl mt-2">
                {isBloodTest
                  ? content.resultsHeading
                  : documentLabels.overview}
              </h3>

              <p className="text-xs text-[#89928B] mt-2">
                {results.filename} · {results.page_count} {content.pages} · {totalCount} {content.parameters}
              </p>
            </div>

            <button
              type="button"
              onClick={startNewUpload}
              className="px-4 py-2.5 rounded-lg border border-[#D9DFD6] text-[#536D5A] text-sm font-semibold hover:bg-[#EDF2EA] transition"
            >
              {content.uploadAnother}
            </button>
          </div>
          {/* NON-BLOOD-TEST DOCUMENT ANALYSIS */}
{!isBloodTest && (
  <div className="space-y-5">

    {/* OVERVIEW */}
    <div className="bg-white border border-[#E7E1D8] rounded-xl p-5">
      <h4 className="font-semibold text-[#34443A] mb-2">
        {documentLabels.overview}
      </h4>
      <p className="text-sm text-[#69756D] leading-relaxed">
        {documentAnalysis.overview || documentLabels.noInformation}
      </p>
    </div>

    {/* PURPOSE */}
    <div className="bg-white border border-[#E7E1D8] rounded-xl p-5">
      <h4 className="font-semibold text-[#34443A] mb-2">
        {documentLabels.purpose}
      </h4>
      <p className="text-sm text-[#69756D] leading-relaxed">
        {documentAnalysis.document_purpose || documentLabels.noInformation}
      </p>
    </div>

    {/* IMPORTANT FINDINGS */}
    <div className="bg-white border border-[#E7E1D8] rounded-xl p-5">
      <h4 className="font-semibold text-[#34443A] mb-3">
        {documentLabels.findings}
      </h4>
      {documentAnalysis.important_findings?.length > 0 ? (
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#69756D]">
          {documentAnalysis.important_findings.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-[#89928B]">
          {documentLabels.noInformation}
        </p>
      )}
    </div>

    {/* MEDICAL TERMS */}
    <div className="bg-white border border-[#E7E1D8] rounded-xl p-5">
      <h4 className="font-semibold text-[#34443A] mb-3">
        {documentLabels.terms}
      </h4>
      {documentAnalysis.medical_terms?.length > 0 ? (
        <div className="space-y-3">
          {documentAnalysis.medical_terms.map((item, index) => (
            <div
              key={index}
              className="bg-[#FAFAF7] rounded-lg p-3"
            >
              <p className="text-sm font-semibold text-[#536D5A]">
                {item.term}
              </p>
              <p className="text-sm text-[#69756D] mt-1 leading-relaxed">
                {item.explanation}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-[#89928B]">
          {documentLabels.noInformation}
        </p>
      )}
    </div>

    {/* DOCTOR OBSERVATIONS */}
    <div className="bg-white border border-[#E7E1D8] rounded-xl p-5">
      <h4 className="font-semibold text-[#34443A] mb-3">
        {documentLabels.observations}
      </h4>
      {documentAnalysis.doctor_observations?.length > 0 ? (
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#69756D]">
          {documentAnalysis.doctor_observations.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-[#89928B]">
          {documentLabels.noInformation}
        </p>
      )}
    </div>

    {/* FOLLOW-UP INSTRUCTIONS */}
    <div className="bg-white border border-[#E7E1D8] rounded-xl p-5">
      <h4 className="font-semibold text-[#34443A] mb-3">
        {documentLabels.followUp}
      </h4>
      {documentAnalysis.documented_follow_up?.length > 0 ? (
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#69756D]">
          {documentAnalysis.documented_follow_up.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-[#89928B]">
          {documentLabels.noInformation}
        </p>
      )}
    </div>

    {/* LIMITATIONS */}
    <div className="bg-[#F8F8F4] border border-[#E7E1D8] rounded-xl p-5">
      <h4 className="font-semibold text-[#34443A] mb-3">
        {documentLabels.limitations}
      </h4>
      {documentAnalysis.limitations?.length > 0 ? (
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#69756D]">
          {documentAnalysis.limitations.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-[#89928B]">
          {documentLabels.noInformation}
        </p>
      )}
    </div>

    <p className="text-xs text-[#858E86] leading-relaxed">
      {documentLabels.disclaimer}
    </p>

  </div>
)}
          {isBloodTest && (
  <>

          {/* SUMMARY CARDS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">

            <div className="bg-white border border-[#E7E1D8] rounded-xl px-4 py-3">
              <p className="text-2xl font-semibold">{totalCount}</p>
              <p className="text-xs text-[#778179] mt-1">
                {content.total}
              </p>
            </div>

            <div className="bg-white border border-[#E7E1D8] rounded-xl px-4 py-3">
              <p className="text-2xl font-semibold text-[#66856A]">
                {withinCount}
              </p>
              <p className="text-xs text-[#778179] mt-1">
                {content.within}
              </p>
            </div>

            <div className="bg-white border border-[#E7E1D8] rounded-xl px-4 py-3">
              <p className="text-2xl font-semibold text-[#B18147]">
                {outsideCount}
              </p>
              <p className="text-xs text-[#778179] mt-1">
                {content.outside}
              </p>
            </div>

            <div className="bg-white border border-[#E7E1D8] rounded-xl px-4 py-3">
              <p className="text-2xl font-semibold text-[#7B827B]">
                {reviewCount}
              </p>
              <p className="text-xs text-[#778179] mt-1">
                {content.review}
              </p>
            </div>

          </div>

          {/* RESULTS TABLE */}
          <div className="bg-white border border-[#E7E1D8] rounded-xl overflow-hidden">

            <div className="p-4 md:px-5 border-b border-[#EEECE6]">

              {/* TABLE TITLE */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

                <div>
                  <h4 className="font-semibold text-[#34443A]">
                    {content.laboratoryParameters}
                  </h4>

                  <p className="text-xs text-[#89928B] mt-1">
                    {content.searchInstructions}
                  </p>
                </div>

                {/* FILTER BUTTONS */}
                <div className="flex flex-wrap gap-1.5">
                  {filterKeys.map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setActiveFilter(filter)}
                      className={`px-3 py-2 rounded-full text-xs border transition ${
                        activeFilter === filter
                          ? "bg-[#536D5A] text-white border-[#536D5A]"
                          : "bg-white text-[#65716B] border-[#E4E3DC] hover:border-[#9EAE9C]"
                      }`}
                    >
                      {content.filters[filter]}
                      {filter === "all" && ` (${totalCount})`}
                      {filter === "outside" && ` (${outsideCount})`}
                      {filter === "within" && ` (${withinCount})`}
                      {filter === "review" && ` (${reviewCount})`}
                    </button>
                  ))}
                </div>
              </div>

              {/* SEARCH BAR */}
              <div className="relative mt-5 max-w-xl">

                <svg
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#89928B]"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>

                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder={content.searchPlaceholder}
                  aria-label={content.searchLabel}
                  className="w-full pl-11 pr-12 py-3 rounded-lg border border-[#E4E3DC] bg-[#FCFCFA] text-sm text-[#34443A] placeholder:text-[#A0A69F] outline-none focus:border-[#8A9B83] focus:ring-2 focus:ring-[#8A9B83]/10 transition"
                />

                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label={content.clearSearch}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#89928B] hover:text-[#34443A] text-lg px-1"
                  >
                    ×
                  </button>
                )}
              </div>

              {searchQuery && (
                <p className="text-xs text-[#89928B] mt-2">
                  {filteredParameters.length} {content.matching}
                </p>
              )}
            </div>

            {/* TABLE HEADER */}
            <div className="hidden md:grid grid-cols-[1.5fr_1fr_1fr_1fr_32px] gap-3 px-5 py-3 bg-[#F8F8F4] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#929A92]">
              <span>{content.testName}</span>
              <span>{content.result}</span>
              <span>{content.referenceRange}</span>
              <span>{content.status}</span>
              <span></span>
            </div>

            {/* RESULT ROWS */}
            <div>
              {filteredParameters.length > 0 ? (
                filteredParameters.map((parameter, index) => (
                  <details
                    key={`${parameter.test_name}-${index}`}
                    className="group border-b last:border-b-0 border-[#EEECE6]"
                  >
                    <summary className="list-none cursor-pointer grid grid-cols-[1.3fr_1fr_24px] md:grid-cols-[1.5fr_1fr_1fr_1fr_32px] gap-2 md:gap-3 items-center px-4 md:px-5 py-3 hover:bg-[#FAFAF7] transition">

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#34443A] truncate">
                          {parameter.test_name}
                        </p>

                        <p className="md:hidden text-xs text-[#929A92] mt-1">
                          {parameter.reference_range || content.referenceUnavailable}
                        </p>
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#34443A]">
                          {parameter.value}{" "}
                          <span className="text-xs font-normal text-[#89928B]">
                            {parameter.unit || ""}
                          </span>
                        </p>
                      </div>

                      <div className="hidden md:block text-sm text-[#69756D]">
                        {parameter.reference_range || content.notAvailable}
                      </div>

                      <div>
                        <span className={`inline-block rounded-full px-2.5 py-1 text-[10px] sm:text-xs font-medium whitespace-nowrap ${getStatusStyle(parameter.status)}`}>
                          {getStatusLabel(parameter.status)}
                        </span>
                      </div>

                      <span className="text-[#829087] text-lg text-center transition-transform group-open:rotate-180">
                        ⌄
                      </span>
                    </summary>

                    {/* EXPANDED DETAILS */}
                    <div className="px-4 md:px-5 pb-4 pt-1 bg-[#FAFAF7]">

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                        <div>
                          <p className="text-[10px] uppercase tracking-[0.12em] text-[#929A92]">
                            {content.referenceTitle}
                          </p>

                          <p className="text-sm text-[#536159] mt-1">
                            {parameter.reference_range || content.notAvailable}
                          </p>
                        </div>

                        <div>
                          <p className="text-[10px] uppercase tracking-[0.12em] text-[#929A92]">
                            {content.statusTitle}
                          </p>

                          <p className="text-sm text-[#536159] mt-1">
                            {getStatusLabel(parameter.status)}
                          </p>
                        </div>

                      </div>

                      <div className="bg-white border border-[#EEECE6] rounded-lg p-3 mt-3">
                        <p className="text-[10px] uppercase tracking-[0.12em] font-semibold text-[#718675]">
                          {content.testMeaning}
                        </p>

                        <p className="text-sm text-[#667169] leading-relaxed mt-1.5">
                          {parameter.explanations?.[language] ||
                            parameter.explanation ||
                            content.explanationUnavailable}
                        </p>
                      </div>
                    </div>
                  </details>
                ))
              ) : (
                <div className="p-8 text-center">
                  <p className="text-sm font-medium text-[#536159]">
                    {searchQuery
                      ? content.noMatching
                      : content.noCategory}
                  </p>

                  <p className="text-xs text-[#89928B] mt-2">
                    {content.tryAgain}
                  </p>

                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="mt-3 text-sm text-[#536D5A] font-semibold hover:underline"
                    >
                      {content.clearSearch}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* DISCLAIMER */}
          <p className="text-xs text-[#858E86] leading-relaxed mt-5">
            {content.disclaimer}
          </p>
            </>
        )}

        </section>
      )}
    </div>
  );
}

export default UploadReport;
