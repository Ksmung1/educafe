export const examSources = {
  upsc: "https://www.upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf",
  upscActive: "https://www.upsc.gov.in/active-examinations/",
  ibps: "https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf",
  ssc: "https://ssc.gov.in/for-candidates/examination-calendar",
  chsl: "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_23112026.pdf",
  cgl: "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf",
  jeeMain: "https://nta.ac.in/Download/Notice/Notice_20261127124848.pdf",
  jeeBulletin: "https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/10/202610241890224107.pdf",
  jeeAdvanced: "https://jeeadv.ac.in/documents/JEEAdv2027PressRelease.pdf",
  neet: "https://www.nta.gov.in/exams/neet/",
  aiims: "https://aiimsexams.ac.in/landingpage/key-dates",
  sidbi: "https://www.sidbi.in/en/careers/careerdetails/sidbi-invites-applications-for-recruitment-of-officers-in-grade-a-and-grade-b-general-and-specialist-stream-2026-27",
};

function scheduled(exam, category, application, examDate, source, status = "Tentative") {
  return { exam, category, application, examDate, source, status };
}

function awaitingDates(exam, category, source) {
  return { exam, category, application: "Awaiting notice", examDate: "Awaiting schedule", source };
}

export const chronologies = [
  scheduled("SSC CHSL 2026 (Tier I)", "SSC", "Closed", "Dec 3–31, 2026", examSources.chsl, "Scheduled"),
  scheduled("IBPS RRB Office Assistants (Prelims)", "Banking", "Closed", "Dec 6, 12 & 13, 2026", examSources.ibps),
  scheduled("IBPS RRB Officers (Main / Single Exam)", "Banking", "Closed", "Dec 20, 2026", examSources.ibps),
  scheduled("IBPS Clerk / CSA (Mains)", "Banking", "Closed", "Dec 27, 2026", examSources.ibps),
  scheduled("SIDBI Grade A (Phases I & II)", "SIDBI", "Nov 21 – Dec 11, 2026", "Dec 27, 2026", examSources.sidbi),
  scheduled("SSC CGL 2026 (Tier II)", "SSC", "Closed", "December 2026", examSources.cgl),
  scheduled("SSC GD Constable 2027", "SSC", "Awaiting notice", "January–March 2027", examSources.ssc),
  scheduled("JEE Main 2027 (Session 1)", "Engineering", "Closed", "Jan 20–24 & 28, 2027", examSources.jeeMain, "Scheduled"),
  scheduled("IBPS RRB Office Assistants (Mains)", "Banking", "Closed", "Jan 30, 2027", examSources.ibps),
  scheduled("JEE Main 2027 (Session 2)", "Engineering", "Jan 5 – Feb 3, 2027 (11:50 PM IST)", "Apr 2–7, 2027", examSources.jeeBulletin, "Scheduled"),
  scheduled("AIIMS NORCET 12 (Stage I)", "AIIMS Nursing", "Awaiting notice", "Apr 10, 2027", examSources.aiims),
  scheduled("UPSC NDA & NA (I) 2027", "UPSC", "Dec 2–22, 2026 (6 PM IST)", "Apr 11, 2027", examSources.upscActive, "Scheduled"),
  scheduled("UPSC CDS (I) 2027", "UPSC", "Dec 2–22, 2026 (6 PM IST)", "Apr 11, 2027", examSources.upscActive, "Scheduled"),
  scheduled("AIIMS NORCET 12 (Stage II)", "AIIMS Nursing", "For Stage I qualifiers", "Apr 30, 2027", examSources.aiims),
  scheduled("NEET UG 2027", "Medical", "February–March 2027 (tentative)", "May 2, 2027", examSources.neet),
  scheduled("JEE Advanced 2027", "Engineering", "Awaiting notice", "May 23, 2027", examSources.jeeAdvanced, "Scheduled"),
  scheduled("UPSC Civil Services 2027 (Prelims)", "UPSC", "Jan 13 – Feb 2, 2027", "May 23, 2027", examSources.upsc),
  scheduled("UPSC CAPF (Assistant Commandants) 2027", "UPSC", "Feb 17 – Mar 9, 2027", "Jul 4, 2027", examSources.upsc),
  scheduled("UPSC Civil Services 2027 (Mains)", "UPSC", "For prelims qualifiers", "From Aug 20, 2027 (5 days)", examSources.upsc),
  awaitingDates("SEBI Grade A (Phases I & II)", "SEBI", "https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=3&ssid=9&smid=0"),
  awaitingDates("NEET PG 2027", "Medical", "https://natboard.edu.in/allnotice?NBEMSNOTICE=neet"),
  awaitingDates("RBI Assistant", "RBI", "https://opportunities.rbi.org.in/"),
  awaitingDates("RBI Grade B", "RBI", "https://opportunities.rbi.org.in/"),
  awaitingDates("NIACL AO (Prelims)", "Insurance", "https://www.newindia.co.in/recruitment/list"),
  awaitingDates("OICL AO (Prelims)", "Insurance", "https://orientalinsurance.org.in/Careers"),
  awaitingDates("LIC AAO", "Insurance", "https://licindia.in/en/careers"),
  awaitingDates("SBI Clerk", "Banking", "https://sbi.bank.in/web/careers/junior-associate"),
  awaitingDates("SBI PO", "Banking", "https://sbi.bank.in/web/careers/probationary-officers"),
  awaitingDates("IBPS PO (Next Cycle)", "Banking", "https://www.ibps.in/index.php/management-trainees/"),
  awaitingDates("NABARD Grade A", "NABARD", "https://www.nabard.org/careers-notices1.aspx?cid=693&id=26"),
  awaitingDates("IRDAI Assistant Manager (Phase I)", "IRDAI", "https://irdai.gov.in/"),
  awaitingDates("FCI Manager / JE", "FCI", "https://fci.gov.in/"),
  awaitingDates("UPSC EPFO (Next Recruitment Test)", "UPSC", "https://www.upsc.gov.in/recruitment-tests/notice/"),
  awaitingDates("SSC MTS", "SSC", examSources.ssc),
  awaitingDates("SSC CPO (Next Paper I)", "SSC", examSources.ssc),
  awaitingDates("IFSCA Grade A (Phase I)", "IFSCA", "https://ifsca.gov.in/Home/NewSection"),
  awaitingDates("PFRDA Grade A", "PFRDA", "https://www.pfrda.org.in/careers"),
  awaitingDates("IB ACIO", "IB", "https://www.mha.gov.in/en/notifications/vacancies"),
];

export const tickerItems = chronologies
  .filter(({ exam }) => [
    "SSC CHSL 2026 (Tier I)",
    "IBPS RRB Office Assistants (Prelims)",
    "JEE Main 2027 (Session 1)",
    "UPSC NDA & NA (I) 2027",
    "UPSC CDS (I) 2027",
    "JEE Advanced 2027",
    "UPSC Civil Services 2027 (Prelims)",
  ].includes(exam))
  .map(({ exam, examDate, source, status }) => ({
    text: exam,
    detail: status === "Tentative" ? `${examDate} (tentative)` : examDate,
    href: source,
  }));
