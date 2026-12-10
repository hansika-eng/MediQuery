import { useEffect, useState } from "react";
import UploadReport from "./components/UploadReport";
import "./App.css";
import Wellness from "./components/Wellness";
import AskMediQuery from "./components/AskMediQuery";
import History from "./components/History";
import { getReports, getReportById } from "./services/api";
import { Leaf } from "lucide-react";

const navigation = [
  "Overview",
  "Analysis",
  "Wellness",
  "Ask MediQuery",
  "History",
];

function FeatureIcon({ type }) {
  const common = {
    width: 34,
    height: 34,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (type === "report") {
    return (
      <svg {...common}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M8 13h8M8 17h8M8 9h2" />
      </svg>
    );
  }

  if (type === "wellness") {
    return (
      <svg {...common}>
        <path d="M12 21v-9" />
        <path d="M12 12C5 12 3 7 3 3c6 0 9 3 9 9Z" />
        <path d="M12 16c0-6 3-10 9-10 0 6-3 10-9 10Z" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
      <path d="M9.8 9a2.2 2.2 0 1 1 3.8 1.5c-1.1 1.1-1.6 1.4-1.6 2.5M12 16h.01" />
    </svg>
  );
}

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [language, setLanguage] = useState("English");
  const [menuOpen, setMenuOpen] = useState(false);

  const [latestReport, setLatestReport] = useState(null);
  const [reports, setReports] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [historyError, setHistoryError] = useState("");
  const [selectedReport, setSelectedReport] = useState(null);
  const [selectedReportLoading, setSelectedReportLoading] = useState(false);
  const [selectedReportError, setSelectedReportError] = useState("");

  // Load saved reports from MongoDB when the app opens.
  useEffect(() => {
    const loadReports = async () => {
      try {
        setHistoryLoading(true);
        setHistoryError("");

        const response = await getReports();
        const savedReports = response.reports || [];

        setReports(savedReports);
        setLatestReport(savedReports[0] || null);
      } catch (error) {
        console.error("Unable to load report history:", error);
        setHistoryError("Unable to load your report history.");
      } finally {
        setHistoryLoading(false);
      }
    };

    loadReports();
  }, []);

  const handleNavigation = (page) => {
    if (page === "Analysis") {
      setSelectedReport(null);
      setSelectedReportError("");
      setSelectedReportLoading(false);
    }
    setActivePage(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Add a newly uploaded report to the current report list.
  const handleReportAnalyzed = (report) => {
    const savedReport = {
      ...report,
      id: report.report_id,
      uploadedAt: report.uploadedAt || new Date().toISOString(),
    };

    setLatestReport(savedReport);

    setReports((previousReports) => [
      savedReport,
      ...previousReports.filter(
        (existingReport) => existingReport.id !== savedReport.id
      ),
    ]);
  };

  // Fetch the selected saved report from MongoDB before opening Analysis.
  const handleOpenSavedReport = async (report) => {
    const reportId = report?.id || report?.report_id;

    if (!reportId) {
      setSelectedReportError("This report does not have a valid ID.");
      setActivePage("Analysis");
      return;
    }

    setSelectedReport(null);
    setSelectedReportError("");
    setSelectedReportLoading(true);
    setActivePage("Analysis");
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });

    try {
      const savedReport = await getReportById(reportId);
      setSelectedReport(savedReport);
      setLatestReport(savedReport);
    } catch (error) {
      console.error("Unable to open saved report:", error);
      setSelectedReportError(
        error.response?.data?.detail ||
          "Unable to open this saved report. Please try again."
      );
    } finally {
      setSelectedReportLoading(false);
    }
  };

  const parameters = latestReport?.medical_parameters || [];

  const withinCount = parameters.filter(
    (item) => item.status === "Within range"
  ).length;

  const outsideCount = parameters.filter(
    (item) => item.status === "Outside range"
  ).length;

  const reviewCount = parameters.filter(
    (item) => item.status === "Unknown"
  ).length;

  const quickActions = [
    {
      number: "01",
      title: "Analyse a report",
      description: "Upload a laboratory PDF and understand your results.",
      action: "Analysis",
      icon: "report",
      color: "bg-[#E8F0DF] text-[#426D43]",
    },
    {
      number: "02",
      title: "Explore wellness",
      description: "Discover everyday nutrition, movement and sleep guidance.",
      action: "Wellness",
      icon: "wellness",
      color: "bg-[#FBECDD] text-[#B77B32]",
    },
    {
      number: "03",
      title: "Ask a question",
      description: "Get simple explanations about medical terminology.",
      action: "Ask MediQuery",
      icon: "question",
      color: "bg-[#EEEAF8] text-[#62529B]",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#26332F]">

      {/* TOP NAVIGATION */}
      <header className="sticky top-0 z-50 bg-[#F8F6F1]/95 backdrop-blur-md border-b border-[#E7E1D8]">
        <div className="max-w-[1600px] mx-auto px-5 md:px-10">
          <div className="h-[76px] flex items-center justify-between gap-4">

            <button
              type="button"
              onClick={() => handleNavigation("Overview")}
              className="shrink-0 text-left"
            >
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
                MediQuery<span className="text-[#8A9B83]">.</span>
              </h1>
              <p className="hidden sm:block text-[10px] tracking-[0.18em] uppercase text-[#829087]">
                Your health journal
              </p>
            </button>

            <nav className="hidden lg:flex items-center gap-7">
              {navigation.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleNavigation(item)}
                  className={`nav-link ${
                    activePage === item ? "nav-link-active" : ""
                  }`}
                >
                  {item}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <select
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
                aria-label="Choose language"
                className="bg-transparent text-sm text-[#53645B] border border-[#DDDCD3] rounded-lg px-2 py-2 outline-none"
              >
                <option value="English">EN</option>
                <option value="తెలుగు">తెలుగు</option>
                <option value="हिन्दी">हिन्दी</option>
              </select>

              <div className="w-9 h-9 rounded-full bg-[#E8EDE4] flex items-center justify-center">
                <Leaf size={19} color="#536D5A" />
              </div>

              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden text-2xl px-2"
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
              >
                {menuOpen ? "×" : "☰"}
              </button>
            </div>
          </div>

          {menuOpen && (
            <nav className="lg:hidden border-t border-[#E7E1D8] py-3">
              {navigation.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleNavigation(item)}
                  className={`block w-full text-left px-3 py-3 rounded-lg text-sm ${
                    activePage === item
                      ? "bg-[#E7ECE3] text-[#456C59] font-semibold"
                      : "text-[#53645B] hover:bg-[#F0EEE8]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </nav>
          )}
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto min-h-[calc(100vh-150px)]">

        {/* OVERVIEW */}
        {activePage === "Overview" && (
          <div className="px-5 md:px-10 pt-8 md:pt-10 pb-12">

            {/* HERO SECTION */}
            <section className="grid grid-cols-1 lg:grid-cols-2 items-center gap-6 lg:gap-4 mb-8">

              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.18em] text-[#66836A] font-semibold">
                  YOUR PERSONAL HEALTH SPACE
                </p>

                <h2 className="editorial-heading text-3xl md:text-4xl xl:text-5xl mt-3">
                  Health, made easier to understand.
                </h2>

                <p className="text-[#65716B] mt-4 max-w-xl leading-relaxed text-sm md:text-base">
                  Understand your laboratory reports, learn what your results
                  mean and keep your health information organised in one place.
                </p>

                <button
                  type="button"
                  onClick={() => handleNavigation("Analysis")}
                  className="mt-6 bg-[#536D5A] text-white rounded-xl px-7 py-4 text-sm font-semibold hover:bg-[#405A48] transition"
                >
                  Analyse a report
                </button>
              </div>

              {/* HERO ILLUSTRATION */}
              <div className="relative min-h-[280px] md:min-h-[350px] lg:min-h-[390px] overflow-hidden rounded-2xl">
                <img
                  src="/overview-illustration.png"
                  alt="A woman reviewing her laboratory report at her desk"
                  className="absolute inset-0 w-full h-full object-cover object-[65%_center]"
                />

                <div className="absolute left-3 top-5 md:left-5 md:top-8 flex flex-col gap-3">
                  <div className="hero-feature-pill">
                    <span className="text-[#426D43] text-xl">▥</span>
                    <span>Read your results</span>
                  </div>

                  <div className="hero-feature-pill">
                    <span className="text-[#426D43] text-xl">▤</span>
                    <span>Learn what they mean</span>
                  </div>

                  <div className="hero-feature-pill">
                    <span className="text-[#426D43] text-xl">♡</span>
                    <span>Keep track over time</span>
                  </div>
                </div>
              </div>
            </section>

            {/* LATEST REPORT */}
            <section className="mb-9">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#66836A] font-semibold">
                    YOUR REPORTS
                  </p>

                  <h3 className="editorial-heading text-[18px] md:text-[20px] mt-1">
                    Latest report
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => handleNavigation("History")}
                  className="text-sm font-medium text-[#536D5A] hover:underline"
                >
                  View history →
                </button>
              </div>

              {historyLoading ? (
                <div className="bg-white border border-[#E7E1D8] rounded-2xl p-6 text-sm text-[#78827B]">
                  Loading your reports...
                </div>
              ) : latestReport ? (
                <div className="bg-white border border-[#E7E1D8] rounded-2xl p-4 md:px-6 md:py-5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <h4 className="font-semibold text-[#34443A]">
                        {latestReport.filename}
                      </h4>
                      <p className="text-xs text-[#89928B] mt-1">
                        {latestReport.page_count} pages · {parameters.length} parameters analysed
                      </p>
                    </div>

                    <span className="inline-flex w-fit rounded-full bg-[#E8F0E6] text-[#527354] px-3 py-1 text-xs font-medium">
                      Analysis complete
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                    <div className="bg-[#F7F7F2] rounded-xl p-3">
                      <p className="text-xl font-semibold">{parameters.length}</p>
                      <p className="text-xs text-[#78827B] mt-1">Total results</p>
                    </div>

                    <div className="bg-[#F7F7F2] rounded-xl p-3">
                      <p className="text-xl font-semibold text-[#66856A]">{withinCount}</p>
                      <p className="text-xs text-[#78827B] mt-1">Within range</p>
                    </div>

                    <div className="bg-[#F7F7F2] rounded-xl p-3">
                      <p className="text-xl font-semibold text-[#B18147]">{outsideCount}</p>
                      <p className="text-xs text-[#78827B] mt-1">Outside range</p>
                    </div>

                    <div className="bg-[#F7F7F2] rounded-xl p-3">
                      <p className="text-xl font-semibold text-[#7B827B]">{reviewCount}</p>
                      <p className="text-xs text-[#78827B] mt-1">Needs review</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleNavigation("Analysis")}
                    className="mt-4 text-sm font-semibold text-[#536D5A] hover:underline"
                  >
                    View full analysis →
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => handleNavigation("Analysis")}
                  className="w-full flex items-center gap-4 bg-white border border-[#E7E1D8] rounded-2xl px-5 py-3 text-left hover:border-[#B8C8B5] transition"
                >
                  <span className="w-11 h-11 shrink-0 rounded-full bg-[#E8EFE2] flex items-center justify-center text-[#426D43] text-2xl">
                    +
                  </span>
                  <span className="editorial-heading text-[16px] md:text-[18px]">
                    Your health journal starts here.
                  </span>
                </button>
              )}

              {historyError && (
                <p className="text-xs text-red-600 mt-2">{historyError}</p>
              )}
            </section>

            {/* QUICK ACCESS CARDS */}
            <section className="mb-9">
              <p className="text-xs uppercase tracking-[0.16em] text-[#66836A] font-semibold">
                EXPLORE MEDIQUERY
              </p>

              <h3 className="editorial-heading text-[20px] md:text-[22px] mt-1 mb-4">
                What would you like to do?
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {quickActions.map((item) => (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() => handleNavigation(item.action)}
                    className="flex items-start gap-4 text-left bg-white border border-[#E7E1D8] rounded-2xl p-5 hover:border-[#B8C8B5] hover:-translate-y-1 transition duration-200"
                  >
                    <span className={`w-16 h-16 shrink-0 rounded-2xl flex items-center justify-center ${item.color}`}>
                      <FeatureIcon type={item.icon} />
                    </span>

                    <span className="min-w-0">
                      <span className="block text-xs text-[#89928B] tracking-widest">
                        {item.number}
                      </span>

                      <span className="block text-[15px] md:text-[16px] font-semibold text-[#34443A] mt-1">
                        {item.title}
                      </span>

                      <span className="block text-xs md:text-sm text-[#78827B] mt-1 leading-relaxed">
                        {item.description}
                      </span>

                      <span className="block text-sm font-semibold text-[#426D43] mt-3">
                        Explore →
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* HEALTH INFORMATION NOTE */}
            <section className="bg-[#EDEFE7] rounded-2xl p-5 md:p-7">
              <p className="text-xs uppercase tracking-[0.16em] text-[#718675] font-semibold">
                A NOTE ABOUT YOUR RESULTS
              </p>

              <h3 className="editorial-heading text-[18px] md:text-[20px] mt-2">
                Understanding is the first step.
              </h3>

              <p className="text-sm text-[#65716B] max-w-3xl mt-2 leading-relaxed">
                Laboratory results are one part of your health information.
                Reference ranges can vary, and a result outside a range does
                not by itself establish a diagnosis. Use MediQuery to learn
                about your report and discuss questions with a qualified
                healthcare professional.
              </p>
            </section>
          </div>
        )}

        {/* ANALYSIS */}
        {activePage === "Analysis" && (
          <div className="px-5 md:px-10 py-9 md:py-12">
            <UploadReport
              onResultsAnalyzed={handleReportAnalyzed}
              initialReport={selectedReport}
              reportLoading={selectedReportLoading}
              reportError={selectedReportError}
              language={language}
            />
          </div>
        )}

        {/* WELLNESS SECTION */}
        {activePage === "Wellness" && (
          <div className="px-5 md:px-10 py-9 md:py-12">
            <Wellness
              latestReport={latestReport}
              language={language}
            />
          </div>
        )}

        {/* ASK MEDIQUERY SECTION */}
        {activePage === "Ask MediQuery" && (
          <div className="px-5 md:px-10 py-9 md:py-12">
            <AskMediQuery
              latestReport={latestReport}
              language={language}
            />
          </div>
        )}

        {/* HISTORY SECTION */}
        {activePage === "History" && (
          <div className="px-5 md:px-10 py-9 md:py-12">
            <History
              reports={reports}
              loading={historyLoading}
              error={historyError}
              onOpenAnalysis={handleOpenSavedReport}
              language={language}
            />
          </div>
        )}
      </main>

      <footer className="border-t border-[#E7E1D8] mt-6">
        <div className="max-w-[1600px] mx-auto px-5 md:px-10 py-6 flex flex-col sm:flex-row justify-between gap-3">
          <p className="text-sm text-[#65716B]">
            MediQuery<span className="text-[#8A9B83]">.</span>
          </p>

          <p className="text-xs text-[#829087]">
            Educational health information, not a medical diagnosis.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;