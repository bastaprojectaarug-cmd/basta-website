/* The only file to edit when real information arrives.
   Text is ["English", "Hindi"]. Set sample to false once every figure below is real.
   To attach a proof: upload the scan and put its path in "file", for example "proofs/p1.pdf". */
window.EVIDENCE = {
  sample: true,
  report: {
    number: "BASTA-SAMPLE-01",
    period: ["April to December 2026", "अप्रैल से दिसंबर 2026"],
    updated: ["30 December 2026", "30 दिसंबर 2026"],
    place: ["One urban school, classes 8 to 12", "एक शहरी स्कूल, कक्षा 8 से 12"]
  },
  summary: [
    ["Basta works on menstrual health education in Bilaspur schools, with girls and boys.", "बस्ता बिलासपुर के स्कूलों में लड़कियों और लड़कों के साथ माहवारी स्वास्थ्य शिक्षा पर काम करता है।"],
    ["The sample survey shows missed school, teasing and broken pad machines.", "नमूना सर्वे में स्कूल छूटना, चिढ़ाना और खराब पैड मशीनें दिखती हैं।"],
    ["Tax and funding approvals are still to be confirmed.", "कर और फंडिंग मंज़ूरियों की पुष्टि बाकी है।"]
  ],
  respondents: { girls: 118, boys: 104, other: 18 },
  girls: [
    [["Missed school in the last period", "पिछली माहवारी में स्कूल छूटा"], 38],
    [["Machine or incinerator not working", "मशीन या इंसिनरेटर खराब"], 57],
    [["Itching, burning or rashes", "खुजली, जलन या दाने"], 31],
    [["Buying pads is sometimes or very difficult", "पैड ख़रीदना कभी या बहुत मुश्किल"], 46],
    [["Severe pain disrupting daily life", "तेज़ दर्द से दिनचर्या प्रभावित"], 35]
  ],
  boys: [
    [["Boys should be taught about periods", "लड़कों को भी पढ़ाया जाए"], 76],
    [["Agree girls should be kept from kitchen and puja", "रसोई-पूजा से दूर रखने से सहमत"], 39],
    [["Heard teasing about periods", "माहवारी पर चिढ़ाते सुना"], 29],
    [["Embarrassed to talk about periods", "बात करने में झिझक"], 33]
  ],
  registration: [
    [["Registration number", "पंजीकरण संख्या"], ["122202262175", "122202262175"], "P1"],
    [["Date of registration", "पंजीकरण तिथि"], ["3 March 2022", "3 मार्च 2022"], "P1"],
    [["NGO Darpan", "NGO दर्पण"], ["CG/2025/0652499", "CG/2025/0652499"], "P2"],
    [["12A, 80G, CSR-1, FCRA", "12A, 80G, CSR-1, FCRA"], ["Status to be confirmed", "स्थिति की पुष्टि बाकी"], "P3"]
  ],
  totals: { schools: 48, students: 12600 },
  schools: [
    ["Govt. Sample HS School A", "Bilha", 312, "12 Aug"],
    ["Sample Girls School B", "Bilha", 285, "26 Aug"],
    ["Govt. Sample School C", "Kota", 198, "09 Sep"],
    ["Sample HS School D", "Takhatpur", 341, "23 Sep"],
    ["Sample Middle School E", "Masturi", 176, "14 Oct"],
    ["Govt. Sample School F", "Bilha", 260, "05 Nov"],
    ["Sample HS School G", "Kota", 224, "19 Nov"],
    ["Sample School H", "Takhatpur", 207, "10 Dec"]
  ],
  money: [
    [["Donations received", "प्राप्त दान"], 485000],
    [["Programme spending", "कार्यक्रम ख़र्च"], 342000],
    [["Material", "सामग्री"], 86000],
    [["Administration", "प्रशासन"], 41000]
  ],
  proofs: [
    { id: "P1", title: ["Registration certificate", "पंजीकरण प्रमाणपत्र"], shows: ["The foundation is registered.", "संस्था पंजीकृत है।"], from: ["Registering authority", "पंजीकरण प्राधिकरण"], file: "" },
    { id: "P2", title: ["NGO Darpan record", "NGO दर्पण रिकॉर्ड"], shows: ["The Darpan ID belongs to the foundation.", "दर्पण ID इसी संस्था की है।"], from: ["NITI Aayog portal", "नीति आयोग पोर्टल"], file: "" },
    { id: "P3", title: ["Tax and funding approvals", "कर और फंडिंग मंज़ूरियाँ"], shows: ["Which approvals are held.", "कौन-सी मंज़ूरियाँ मिली हैं।"], from: ["Income Tax Department, MCA, MHA", "आयकर विभाग, MCA, गृह मंत्रालय"], file: "" },
    { id: "P4", title: ["School permission letter", "स्कूल का अनुमति पत्र"], shows: ["The school allowed the survey and sessions.", "स्कूल ने सर्वे और सत्र की अनुमति दी।"], from: ["School head, name covered", "स्कूल प्रमुख, नाम ढका हुआ"], file: "" },
    { id: "P5", title: ["Blank questionnaire and tally", "खाली प्रश्नावली और गिनती"], shows: ["How the survey percentages were counted.", "सर्वे प्रतिशत कैसे गिने गए।"], from: ["Basta survey team", "बस्ता सर्वे टीम"], file: "" },
    { id: "P6", title: ["Audited accounts", "ऑडिट किया लेखा"], shows: ["How money was received and spent.", "पैसा कैसे आया और ख़र्च हुआ।"], from: ["Chartered accountant", "चार्टर्ड अकाउंटेंट"], file: "" }
  ]
};
