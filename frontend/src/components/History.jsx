
const translations = {
  English: {
    eyebrow: "YOUR HEALTH JOURNAL",
    heading: "Your health journey, over time.",
    description:
      "Find the reports you've analysed and revisit their summaries whenever you need them.",
    archive: "REPORT ARCHIVE",
    uploadedReports: "Your uploaded reports",
    report: "report",
    reports: "reports",
    loading: "Loading your saved reports...",
    emptyHeading: "Your journal starts here.",
    emptyDescription:
      "Once you analyse a laboratory report, its summary will be saved here so you can revisit it later.",
    firstReport: "Analyse your first report",
    laboratoryReport: "Laboratory report",
    pages: "pages",
    parameters: "parameters",
    analysed: "Analysed",
    within: "Within range",
    outside: "Outside range",
    review: "Needs review",
    openAnalysis: "Open analysis section →",
    storageNote:
      "Your analysed report summaries are saved in MediQuery's database and can be revisited from your report archive.",
  },

  "తెలుగు": {
    eyebrow: "మీ ఆరోగ్య జర్నల్",
    heading: "కాలక్రమేణా మీ ఆరోగ్య ప్రయాణం.",
    description:
      "మీరు విశ్లేషించిన రిపోర్టులను ఇక్కడ చూడవచ్చు. అవసరమైనప్పుడు వాటి సారాంశాలను మళ్లీ పరిశీలించవచ్చు.",
    archive: "రిపోర్టుల ఆర్కైవ్",
    uploadedReports: "మీరు అప్‌లోడ్ చేసిన రిపోర్టులు",
    report: "రిపోర్ట్",
    reports: "రిపోర్టులు",
    loading: "మీ సేవ్ చేసిన రిపోర్టులు లోడ్ అవుతున్నాయి...",
    emptyHeading: "మీ జర్నల్ ఇక్కడ ప్రారంభమవుతుంది.",
    emptyDescription:
      "మీరు ల్యాబొరేటరీ రిపోర్ట్‌ను విశ్లేషించిన తర్వాత, దాని సారాంశం ఇక్కడ సేవ్ అవుతుంది. మీరు దాన్ని తర్వాత మళ్లీ చూడవచ్చు.",
    firstReport: "మీ మొదటి రిపోర్ట్‌ను విశ్లేషించండి",
    laboratoryReport: "ల్యాబొరేటరీ రిపోర్ట్",
    pages: "పేజీలు",
    parameters: "పరీక్షలు",
    analysed: "విశ్లేషించబడింది",
    within: "సాధారణ పరిధిలో",
    outside: "పరిధికి వెలుపల",
    review: "సమీక్ష అవసరం",
    openAnalysis: "విశ్లేషణ విభాగాన్ని తెరవండి →",
    storageNote:
      "మీరు విశ్లేషించిన రిపోర్టుల సారాంశాలు MediQuery డేటాబేస్‌లో సేవ్ చేయబడతాయి. వాటిని మీ రిపోర్ట్ ఆర్కైవ్‌లో మళ్లీ చూడవచ్చు.",
  },

  "हिन्दी": {
    eyebrow: "आपकी हेल्थ जर्नल",
    heading: "समय के साथ आपकी स्वास्थ्य यात्रा।",
    description:
      "अपनी विश्लेषित रिपोर्ट यहाँ देखें और ज़रूरत पड़ने पर उनके सारांश दोबारा पढ़ें।",
    archive: "रिपोर्ट संग्रह",
    uploadedReports: "आपकी अपलोड की गई रिपोर्ट",
    report: "रिपोर्ट",
    reports: "रिपोर्टें",
    loading: "आपकी सेव की गई रिपोर्ट लोड हो रही हैं...",
    emptyHeading: "आपकी जर्नल यात्रा यहाँ से शुरू होती है।",
    emptyDescription:
      "जब आप किसी लैब रिपोर्ट का विश्लेषण करेंगे, तो उसका सारांश यहाँ सेव हो जाएगा ताकि आप उसे बाद में फिर से देख सकें।",
    firstReport: "अपनी पहली रिपोर्ट का विश्लेषण करें",
    laboratoryReport: "लैब रिपोर्ट",
    pages: "पृष्ठ",
    parameters: "जाँच",
    analysed: "विश्लेषित",
    within: "सामान्य सीमा में",
    outside: "सीमा से बाहर",
    review: "समीक्षा आवश्यक",
    openAnalysis: "विश्लेषण अनुभाग खोलें →",
    storageNote:
      "आपकी विश्लेषित रिपोर्ट के सारांश MediQuery डेटाबेस में सेव रहते हैं। आप उन्हें अपने रिपोर्ट संग्रह से दोबारा देख सकते हैं।",
  },
};

function History({
  reports = [],
  loading = false,
  error = "",
  onOpenAnalysis,
  language = "English",
}) {
  const content = translations[language] || translations.English;

  const dateLocale =
    language === "తెలుగు"
      ? "te-IN"
      : language === "हिन्दी"
      ? "hi-IN"
      : "en-IN";

  return (
    <div className="px-5 md:px-10 py-9 md:py-12">

      {/* PAGE INTRO */}
      <section>
        <p className="text-xs uppercase tracking-[0.18em] text-[#66836A] font-semibold">
          {content.eyebrow}
        </p>

        <h2 className="editorial-heading text-[30px] md:text-[38px] mt-3">
          {content.heading}
        </h2>

        <p className="text-sm text-[#65716B] mt-3 max-w-2xl leading-relaxed">
          {content.description}
        </p>
      </section>

      {/* REPORT ARCHIVE HEADER */}
      <div className="flex items-center justify-between mt-9 mb-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#718675] font-semibold">
            {content.archive}
          </p>

          <h3 className="editorial-heading text-[22px] mt-2">
            {content.uploadedReports}
          </h3>
        </div>

        <span className="text-xs text-[#89928B]">
          {reports.length}{" "}
          {reports.length === 1 ? content.report : content.reports}
        </span>
      </div>

      {/* LOADING / ERROR / EMPTY STATE */}
      {loading ? (
        <div className="bg-white border border-[#E7E1D8] rounded-2xl p-10 text-center">
          <p className="text-sm text-[#78827B]">
            {content.loading}
          </p>
        </div>
      ) : error ? (
        <div className="bg-white border border-red-200 rounded-2xl p-8 text-center">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      ) : reports.length === 0 ? (
        <div className="bg-white border border-[#E7E1D8] rounded-2xl p-8 md:p-12 text-center">

          <div className="w-14 h-14 rounded-full bg-[#E8EFE2] text-[#536D5A] flex items-center justify-center text-2xl mx-auto">
            +
          </div>

          <h3 className="editorial-heading text-[20px] mt-4">
            {content.emptyHeading}
          </h3>

          <p className="text-sm text-[#78827B] mt-2 max-w-md mx-auto leading-relaxed">
            {content.emptyDescription}
          </p>

          <button
            type="button"
            onClick={() => onOpenAnalysis?.()}
            className="mt-5 bg-[#536D5A] text-white rounded-lg px-5 py-3 text-sm font-medium hover:bg-[#405A48] transition"
          >
            {content.firstReport}
          </button>
        </div>
      ) : (

        /* REPORT CARDS */
        <div className="flex flex-col gap-4">
          {reports.map((report, index) => {
            const parameters = report.medical_parameters || [];

            const within = parameters.filter(
              (item) => item.status === "Within range"
            ).length;

            const outside = parameters.filter(
              (item) => item.status === "Outside range"
            ).length;

            const review = parameters.filter(
              (item) => item.status === "Unknown"
            ).length;

            return (
              <article
                key={
                  report.id ||
                  report.report_id ||
                  `${report.filename}-${index}`
                }
                className="bg-white border border-[#E7E1D8] rounded-2xl p-5 md:p-6"
              >

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-[#829087]">
                      REPORT {String(reports.length - index).padStart(2, "0")}
                    </p>

                    <h4 className="text-base font-semibold text-[#34443A] mt-2">
                      {report.filename || content.laboratoryReport}
                    </h4>

                    <p className="text-xs text-[#89928B] mt-1">
                      {report.page_count ?? "—"} {content.pages} ·{" "}
                      {parameters.length} {content.parameters}
                      {report.uploadedAt &&
                        ` · ${new Date(report.uploadedAt).toLocaleString(dateLocale)}`}
                    </p>
                  </div>

                  <span className="w-fit rounded-full bg-[#E8F0E6] text-[#527354] px-3 py-1 text-xs">
                    {content.analysed}
                  </span>
                </div>

                {/* RESULT COUNTS */}
                <div className="grid grid-cols-3 gap-3 mt-5">

                  <div className="bg-[#F7F7F2] rounded-xl p-3">
                    <p className="text-lg font-semibold text-[#66856A]">
                      {within}
                    </p>
                    <p className="text-[11px] text-[#78827B]">
                      {content.within}
                    </p>
                  </div>

                  <div className="bg-[#F7F7F2] rounded-xl p-3">
                    <p className="text-lg font-semibold text-[#B18147]">
                      {outside}
                    </p>
                    <p className="text-[11px] text-[#78827B]">
                      {content.outside}
                    </p>
                  </div>

                  <div className="bg-[#F7F7F2] rounded-xl p-3">
                    <p className="text-lg font-semibold text-[#7B827B]">
                      {review}
                    </p>
                    <p className="text-[11px] text-[#78827B]">
                      {content.review}
                    </p>
                  </div>

                </div>

                {/* OPEN SELECTED REPORT */}
                <button
                  type="button"
                  onClick={() => onOpenAnalysis?.(report)}
                  className="mt-5 text-sm font-semibold text-[#536D5A] hover:underline"
                >
                  {content.openAnalysis}
                </button>

              </article>
            );
          })}
        </div>
      )}

      {/* STORAGE NOTE */}
      <p className="text-xs text-[#89928B] mt-6 leading-relaxed">
        {content.storageNote}
      </p>

    </div>
  );
}

export default History;
