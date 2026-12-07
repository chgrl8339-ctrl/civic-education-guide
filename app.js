(function () {
  var LANGS = [
    { code: "mn", label: "🇲🇳 Монгол" },
    { code: "en", label: "🇺🇸 English" },
    { code: "ko", label: "🇰🇷 한국어" },
    { code: "vi", label: "🇻🇳 Tiếng Việt" },
    { code: "ru", label: "🇷🇺 Русский" },
    { code: "my", label: "🇲🇲 မြန်မာ" },
    { code: "bn", label: "🇧🇩 বাংলা" }
  ];

  var CENTERS = [
    ["서울출입국·외국인청", "Seoul", "02-2650-6217", "kiipseoul@korea.kr", "(08013) 서울특별시 양천구 목동동로 151, 3층"],
    ["부산출입국·외국인청", "Busan", "051-461-3084", "kiipbusan@korea.kr", "(48940) 부산광역시 중구 충장대로 22-1"],
    ["인천출입국·외국인청", "Incheon", "032-890-6409", "kiipincheon@korea.kr", "(22306) 인천광역시 중구 서해대로 393, 3층"],
    ["수원출입국·외국인청", "Suwon", "031-695-3821", "suwonimmigration@korea.kr", "(16705) 경기도 수원시 영통구 반달로 39"],
    ["제주출입국·외국인청", "Jeju", "064-741-5410", "jejuimmigration@korea.kr", "(63150) 제주특별자치도 제주시 용담로 3"],
    ["서울남부출입국·외국인사무소", "Seoul South", "02-6980-4802", "kiipseoulsouth@korea.kr", "(07799) 서울특별시 강서구 마곡서1로 48, 3층"],
    ["안산출입국·외국인사무소", "Ansan", "031-364-5767", "kiipansan@korea.kr", "(15458) 경기도 안산시 단원구 광덕4로 88, 5층"],
    ["대구출입국·외국인사무소", "Daegu", "053-980-3558", "kiipdaegu@korea.kr", "(41069) 대구광역시 동구 이노밸리로 345"],
    ["대전출입국·외국인사무소", "Daejeon", "042-220-2190", "kiipdaejeon@korea.kr", "(34812) 대전광역시 중구 목중로 26번길 7"],
    ["여수출입국·외국인사무소", "Yeosu", "061-689-5516", "kiipyeosu@korea.kr", "(59638) 전남 여수시 무선로 265"],
    ["양주출입국·외국인사무소", "Yangju", "031-828-9487", "kiipyangju@korea.kr", "(11443) 경기도 양주시 평화로 1475번길 23, 3층"],
    ["울산출입국·외국인사무소", "Ulsan", "052-279-8029", "ulsankiip@korea.kr", "(44691) 울산광역시 중구 종가로 405-1"],
    ["광주출입국·외국인사무소", "Gwangju", "062-605-5210", "kiipgwangju@korea.kr", "(61969) 광주광역시 서구 상무대로 911번길 22"],
    ["창원출입국·외국인사무소", "Changwon", "055-981-6027", "kiipchangwon@korea.kr", "(51716) 경남 창원시 마산합포구 제2부두로 30"],
    ["전주출입국·외국인사무소", "Jeonju", "063-249-8603", "kiipjeonju@korea.kr", "(54903) 전북 전주시 덕진구 동부대로 857"],
    ["춘천출입국·외국인사무소", "Chuncheon", "033-269-3215", "kiipchuncheon@korea.kr", "(24408) 강원특별자치도 춘천시 동내면 사암길 12"],
    ["청주출입국·외국인사무소", "Cheongju", "043-235-4905", "kiipcheongju@korea.kr", "(28365) 충북 청주시 흥덕구 비하로 12번길 52"]
  ];

  var T = {
    mn: {
      badge: "📘 Солонгос улсын хууль дүрэм",
      badgeUrl: "https://www.facebook.com/MonKoreaLaw",
      title: "Байнгын оршин суугч · Иргэншил авах иргэний боловсрол",
      sub: "Хууль зүйн яамны (법무부) F-2 · F-5 виз эзэмшигч (өргөдөл гаргагч), иргэншил хүсэгчийн цогц сургалтын гарын авлага",
      tabs: ["1. 10 сек шалгалт", "2. 4 сургалт", "3. Бүртгэл ба 17 төв"],
      diagTitle: "🔍 Хууль сахих иргэний боловсрол (준법시민교육) хамрагдах эсэхээ шалгах",
      diagNote: "※ Зөрчил тооцох эхлэх өдөр: Хэрэг эцэслэн шийдвэрлэгдсэн өдөр (불기소처분일, торгууль/төлбөр төлсөн өдөр, чөлөөлөгдсөн өдөр).",
      qType: "1) Таны мэдүүлж буй визний төрөл:",
      optChange: "F-2 эсвэл F-5 виз рүү солих (자격변경 · 10 жил дотор шалгана)",
      optExtend: "F-2 виз сунгуулах (체류기간 연장 · 5 жил дотор шалгана)",
      qCount: "2) Тухайн хугацаанд (10 жил / 5 жил) хууль зөрчсөн тоо:",
      c0: "0 удаа (зөрчилгүй)",
      c1: "1 удаа",
      c2: "2 буюу түүнээс олон удаа",
      qAmt: "3) 1 удаагийн зөрчлийн шийдвэр / торгуулийн дүн:",
      aLow: "Яллахгүй шийдвэр (불기소) эсвэл 100 мань вон хүртэлх торгууль (чөлөөлөгдсөн ороод)",
      aHigh: "100 мань воноос дээш торгууль / бусад хүнд шийтгэл",
      resNo: "✅ Та 준법시민교육-д хамрагдах ШААРДЛАГАГҮЙ",
      resNoDesc0: "Хугацаан дотор хууль зөрчсөн бүртгэлгүй тул сургалт шаардахгүй.",
      resNoDesc1: "Зөрчлийн тоо 1 удаа бөгөөд 100 мань вон хүртэлх торгууль / яллахгүй шийдвэр тул чөлөөлөгдөнө (제외대상).",
      resYes: "⚠️ Та 준법시민교육 (3 цаг) заавал хамрагдах ХЭРЭГТЭЙ",
      resYesDesc2: "Хугацаан дотор 2 буюу түүнээс олон удаа зөрчил гаргасан тул нийгмийн нэгдлийн систем (www.socinet.go.kr)-ээр бүртгүүлж сургалтаа дүүргэнэ.",
      resYesDescHigh: "1 удаа боловч 100 мань воноос дээш торгуультай тул чөлөөлөгдөх нөхцөлд орохгүй. Сургалт дүүргэх шаардлагатай.",
      exTitle: "📌 Албан ёсны 3 жишээ (리플릿 사례)",
      exList: [
        "Жишээ ①: 2025.10.20-нд F-2 сунгахад 2019.5.2-нд 50 мань вон торгуулсан → 5 жил өнгөрсөн тул ХАМРАГДАХГҮЙ.",
        "Жишээ ②: 2025.11.10-нд F-2 сунгахад 2021.12.12 (20 мань), 2022.11.31 (70 мань) → 5 жил дотор 2 удаа тул ЗААВАЛ ХАМРАГДАНА.",
        "Жишээ ③: 2025.11.13-нд F-5 солиход 2017.8.1-нд 80 мань вон торгуулсан → 10 жил дотор ч 1 удаа, 100 мань вон дотор тул ХАМРАГДАХГҮЙ."
      ],
      progTitle: "📚 4 төрлийн иргэний боловсрол (세부교육과정)",
      progs: [
        {
          t: "1. 준법시민교육 (3 цаг)",
          who: "F-2, F-5 эзэмшигч болон өргөдөл гаргагч дундаас хөнгөн хууль зөрчсөн этгээд",
          body: "• Нийтлэг хичээл (2 цаг): Эрх үүрэг, амьдрал·бүс нутгийн мэдээлэл\n• Тусгай хичээл (1 цаг): Замын хөдөлгөөн, залилан, бэлгийн гэмт хэрэг, хар тамхи, гэр бүлийн хүчирхийлэл, хүүхдийн эсрэг хүчирхийлэл, мөрийтэй тоглоомоос урьдчилан сэргийлэх"
        },
        {
          t: "2. 귀화면접대비 시민교육 (3 цаг)",
          who: "Солонгос улсын иргэншил (귀화) хүсэгчдээс суух хүсэлтэй хүн",
          body: "• Иргэншил авах 8 шат: ①Өргөдөл → ②Үнэлгээ·ярилцлага → ③Шалгалтын дүгнэлт → ④Шийдвэр (Хууль зүйн яам) → ⑤Гэрчилгээ гардуулах → ⑥Зарлал → ⑦Гадаад иргэншлээс татгалзах → ⑧Иргэний бүртгэл (주민등록)\n• Ярилцлагын 6 шалгуур: Солонгос хэл, БНСУ-ын иргэний хандлага, ардчилсан дэг журмын итгэл үнэмшил, суурь мэдлэг, Төрийн дуулал дуулах, ёс зүй·биеэ авч явах байдал"
        },
        {
          t: "3. 국적취득 예정자 시민교육 (1 цаг)",
          who: "Иргэншлийн гэрчилгээ гардуулах ёслолд оролцогчид (тусдаа бүртгүүлэх шаардлагагүй)",
          body: "• Ёслолын өмнө явагдана (비대면 буюу цахим оролцооноос бусад)\n• Зарчим: Иргэншил авсан өдрөөс хойш 1 жилийн дотор гадаад иргэншлээсээ татгалзах (외국국적 포기)\n• Онцгой тохиолдол: Зарим ангилал гадаад иргэншил хэрэглэхгүй байх баталгаа (외국국적 불행사 서약서) өгнө\n• Оршин суугаа дүүргийн 주민센터-т оршин суугчийн бүртгэл (주민등록) хийлгэнэ"
        },
        {
          t: "4. (찾아가는) 우수인재 시민교육 (2 цаг)",
          who: "Шинжлэх ухаан·инженерийн их сургууль, судалгааны хүрээлэнгийн судлаач, оюутан (тусдаа бүртгүүлэх шаардлагагүй)",
          body: "• Боловсон хүчний визний шат: D-4/D-2 → Мэргэжлийн (E-1~E-7) / Ажил хайх (D-10) / Хөрөнгө оруулалт (D-8) / Худалдаа (D-9-5) → F-2-7 → F-5 → Иргэншил\n• Цагийн ажил, аюулгүй байдал, халамж болон анхаарах хууль дүрэм"
        }
      ],
      applyTitle: "🖥️ Бүртгүүлэх арга ба 17 төвийн хаяг утас",
      applyDesc: "• Байршил: Орон нутгийн Цагаачлалын алба, их сургууль г.м\n• Бүртгэл: Солонгосын нийгмийн нэгдлийн мэдээллийн сүлжээ (www.socinet.go.kr) сайтаар онлайн бүртгүүлнэ.\n※ 국적취득예정자 ба 우수인재 시민교육 нь тусдаа бүртгүүлэх шаардлагагүй.",
      searchPh: "Төвийн нэрээр хайх (жишээ: 서울, 안산, 부산...)",
      footerTitle: "다온행정사 · Виз ба Хуулийн Зөвлөгөө",
      footerDesc: "F-2, F-5, иргэншлийн бүрдүүлэлт болон хууль зөрчлийн асуудлаар ганцаарчилсан зөвлөгөө авч болно.",
      footerPhones: "📞 Зөвлөгөө: 010-7501-1345 / 010-8676-3388 (7212-0021 / 7255-1345)",
      footerBtn: "📘 Солонгос улсын хууль дүрэм хуудас руу орох →"
    },
    en: {
      badge: "📘 DAON Visa & Immigration Korea",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      title: "Civic Education Guide (F-2 · F-5 · Naturalization)",
      sub: "Ministry of Justice tailored civic education for F-2/F-5 holders & applicants, naturalization applicants, and STEM researchers",
      tabs: ["1. 10-Sec Check", "2. 4 Programs", "3. Apply & 17 Centers"],
      diagTitle: "🔍 Law-Abiding Civic Education (준법시민교육) 10-Sec Self-Check",
      diagNote: "※ Starting point of violation period: Case closing date (non-prosecution date, fine/penalty payment date, or exemption date).",
      qType: "1) Your immigration application type:",
      optChange: "Change of status to F-2 or F-5 (checks within 10 years)",
      optExtend: "Extension of stay for F-2 (checks within 5 years)",
      qCount: "2) Number of minor law violations within that period:",
      c0: "0 times (None)",
      c1: "1 time",
      c2: "2 or more times",
      qAmt: "3) Disposition / fine amount for that 1 violation:",
      aLow: "Non-prosecution (불기소) OR fine/penalty of 1,000,000 KRW or less (incl. exemption)",
      aHigh: "Over 1,000,000 KRW fine or heavier penalty",
      resNo: "✅ NOT Required to take Law-Abiding Education",
      resNoDesc0: "No law violation within the lookback period.",
      resNoDesc1: "Exempt (제외대상): Only 1 violation with non-prosecution or fine ≤ 1,000,000 KRW.",
      resYes: "⚠️ REQUIRED to complete Law-Abiding Education (3 hours)",
      resYesDesc2: "2 or more violations within the lookback period require completing the 3-hour course via SOCINET (www.socinet.go.kr).",
      resYesDescHigh: "Even 1 violation over 1,000,000 KRW is not exempt. You must complete the 3-hour course.",
      exTitle: "📌 Official 3 Examples",
      exList: [
        "Case ①: F-2 extension on '25.10.20 + 500k KRW fine on '19.5.2 → Over 5 years ago → NOT required.",
        "Case ②: F-2 extension on '25.11.10 + 200k ('21.12.12) & 700k ('22.11.31) → 2 violations within 5 yrs → REQUIRED.",
        "Case ③: F-5 change on '25.11.13 + 800k KRW fine on '17.8.1 → Within 10 yrs, but 1st time & ≤ 1M KRW → NOT required."
      ],
      progTitle: "📚 4 Tailored Civic Education Programs",
      progs: [
        {
          t: "1. Law-Abiding Civic Education (3 hrs)",
          who: "F-2 / F-5 holders and applicants with minor law violations",
          body: "• Common (2 hrs): Rights & duties, local living info\n• Specialized (1 hr): Traffic laws, fraud, sex crimes, drugs, domestic violence, child abuse, gambling prevention"
        },
        {
          t: "2. Naturalization Interview Prep (3 hrs)",
          who: "Naturalization applicants wishing to attend",
          body: "• 8 Steps: ①Apply → ②Eval & Interview → ③Review → ④Decision → ⑤Ceremony → ⑥Notice → ⑦Renounce foreign nationality → ⑧Resident registration\n• 6 Interview Criteria: Korean ability, attitude as citizen, democratic belief, basic knowledge, National Anthem, manners"
        },
        {
          t: "3. Pre-Naturalization Education (1 hr)",
          who: "Participants of Nationality Certificate Ceremony (no separate registration needed)",
          body: "• Held before ceremony (excluding online ceremony)\n• Rule: Renounce foreign nationality within 1 year (or submit pledge of non-exercise if eligible)\n• Register residence at local Community Center (주민센터)"
        },
        {
          t: "4. Visiting STEM Talent Education (2 hrs)",
          who: "STEM university / research institute researchers & students (no separate registration needed)",
          body: "• Talent Path: D-4/D-2 → E-1~E-7 / D-10 / D-8 / D-9-5 → F-2-7 → F-5 → Citizenship\n• Part-time work rules, safety/welfare, essential laws"
        }
      ],
      applyTitle: "🖥️ How to Apply & 17 Immigration Support Centers",
      applyDesc: "• Venue: Local Immigration Offices, universities, etc.\n• Apply online at SOCINET (www.socinet.go.kr).\n※ Pre-Naturalization & STEM Talent courses require no separate application.",
      searchPh: "Search center by city/name (e.g. Seoul, Ansan, Busan...)",
      footerTitle: "DAON Administrative Office · Visa & Legal Consulting",
      footerDesc: "Need personalized help with F-2, F-5, naturalization, or minor violation records? Contact us.",
      footerPhones: "📞 Contact: 010-7501-1345 / 010-8676-3388 (7212-0021 / 7255-1345)",
      footerBtn: "📘 Visit DAON Visa & Immigration Korea →"
    },
    ko: {
      badge: "📘 다온행정사 · DAON Visa & Immigration",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      title: "영주·귀화자 맞춤형 통합시민교육 안내",
      sub: "법무부 거주(F-2)·영주(F-5) 자격자(신청자 포함), 귀화신청자, 국적취득 예정자 및 이공계 연구원·유학생 대상",
      tabs: ["1. 10초 자가진단", "2. 4개 교육과정", "3. 신청·전국 17개 센터"],
      diagTitle: "🔍 준법시민교육 대상 여부 10초 자가진단",
      diagNote: "※ 법 위반사실 기산점: 사건종결일(불기소처분일, 벌금·범칙금·과태료 납부일, 면제처분일 등)",
      qType: "1) 신청하려는 민원 구분:",
      optChange: "거주(F-2) · 영주(F-5) 체류자격 변경 (신청일 기준 10년 이내 확인)",
      optExtend: "거주(F-2) 체류기간 연장 (신청일 기준 5년 이내 확인)",
      qCount: "2) 해당 기간(10년 또는 5년) 내 법 위반 횟수:",
      c0: "0회 (위반 없음)",
      c1: "1회",
      c2: "2회 이상",
      qAmt: "3) 1회 위반의 처분·금액:",
      aLow: "불기소처분 또는 100만 원 이하의 벌금·범칙금·과태료 (처분·부과면제 포함)",
      aHigh: "100만 원 초과 벌금 등",
      resNo: "✅ 준법시민교육 대상이 아닙니다",
      resNoDesc0: "확인 기간 내 법 위반 사실이 없어 교육 대상이 아닙니다.",
      resNoDesc1: "법 위반 횟수가 1회이고 불기소처분 또는 100만 원 이하 벌금·범칙금·과태료에 해당해 제외대상입니다.",
      resYes: "⚠️ 준법시민교육(3시간) 이수 대상입니다",
      resYesDesc2: "확인 기간 내 법 위반이 2회 이상이므로 사회통합정보망(www.socinet.go.kr)에서 신청 후 이수해야 합니다.",
      resYesDescHigh: "1회라도 100만 원을 초과해 제외대상에 해당하지 않습니다. 3시간 교육 이수가 필요합니다.",
      exTitle: "📌 리플릿 공식 사례 3가지",
      exList: [
        "사례 ①: '25.10.20. F-2 연장 신청, '19.5.2. 과태료 50만 원 → 5년이 지났으므로 교육대상 아님.",
        "사례 ②: '25.11.10. F-2 연장 신청, '21.12.12. 과태료 20만 원 + '22.11.31. 벌금 70만 원 → 5년 내 2회이므로 교육대상임.",
        "사례 ③: '25.11.13. F-5 변경 신청, '17.8.1. 벌금 80만 원 → 10년 내이나 1회이고 100만 원 이하이므로 교육대상 아님."
      ],
      progTitle: "📚 세부교육과정 4종",
      progs: [
        {
          t: "1. 준법시민교육 (총 3시간)",
          who: "F-2·F-5 체류자격자(신청자 포함) 중 경미한 법 위반사항이 있는 자",
          body: "• 공통교육(2시간): 영주·귀화자의 권리와 의무, 생활·지역 정보\n• 특화교육(1시간): 교통법규 위반, 사기, 성범죄, 마약범죄, 가정폭력, 아동학대, 도박 등 위반사례 및 예방법"
        },
        {
          t: "2. 귀화면접대비 시민교육 (총 3시간)",
          who: "귀화허가 신청자 중 수강 희망자",
          body: "• 국적 취득 절차(8단계): ①신청·접수 → ②종합평가·면접심사 → ③심사의견작성 → ④심사결정 → ⑤국적증서 수여식 → ⑥고시·통보 → ⑦외국국적포기 등 → ⑧주민등록\n• 면접 평가 6항목: 한국어 능력, 대한민국 국민의 자세, 자유민주적 기본질서 신념, 기본소양, 애국가 가창, 예의·태도"
        },
        {
          t: "3. 국적취득 예정자 시민교육 (총 1시간)",
          who: "국적증서 수여식 참여자 (비대면 제외 · 별도 신청 불필요)",
          body: "• 수여식 시작 전 실시\n• 원칙: 국적 취득일로부터 1년 내 외국국적 포기 / 예외: 일부 대상자 외국국적 불행사 서약서 제출\n• 거주지 관할 주민센터에 주민등록 신고 필수"
        },
        {
          t: "4. (찾아가는) 우수인재 시민교육 (총 2시간)",
          who: "이공계 특성화대학·연구기관 연구원 및 유학생 (별도 신청 불필요)",
          body: "• 우수인재 체류 경로: 연수(D-4)·유학(D-2) → 전문인력(E-1~E-7)/구직(D-10)/투자·창업(D-8)/무역(D-9-5) → F-2-7 → F-5 → 국적취득\n• 지원사업, 안전·복지, 아르바이트·취업 및 법·질서 안내"
        }
      ],
      applyTitle: "🖥️ 신청방법 및 전국 17개 이민통합지원센터",
      applyDesc: "• 교육장소: 지방 출입국·외국인청(사무소), 대학교 등\n• 신청방법: 사회통합정보망(www.socinet.go.kr) 온라인 신청\n※ 국적취득예정자 및 우수인재 시민교육은 별도 신청이 필요 없습니다.",
      searchPh: "지역명 검색 (예: 서울, 안산, 수원, 부산...)",
      footerTitle: "다온행정사 · Виз ба Хуулийн Зөвлөгөө",
      footerDesc: "F-2·F-5, 귀화 및 법 위반 이력 관련 맞춤형 상담을 도와드립니다.",
      footerPhones: "📞 상담 문의: 010-7501-1345 / 010-8676-3388 (7212-0021 / 7255-1345)",
      footerBtn: "📘 DAON Visa & Immigration Korea 페이지 보기 →"
    },
    vi: {
      badge: "📘 DAON Visa & Immigration Korea",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      title: "Hướng dẫn Giáo dục Công dân (F-2 · F-5 · Nhập tịch)",
      sub: "Chương trình giáo dục công dân của Bộ Tư pháp cho người có/đăng ký F-2, F-5, người xin nhập tịch & nghiên cứu sinh STEM",
      tabs: ["1. Kiểm tra 10 giây", "2. 4 Chương trình", "3. Đăng ký & 17 Trung tâm"],
      diagTitle: "🔍 Tự kiểm tra đối tượng học Tuân thủ pháp luật (준법시민교육)",
      diagNote: "※ Mốc tính thời gian: Ngày kết thúc vụ việc (ngày không truy tố, ngày nộp phạt, hoặc ngày miễn phạt).",
      qType: "1) Loại hồ sơ bạn đang nộp:",
      optChange: "Chuyển đổi sang F-2 hoặc F-5 (xét trong 10 năm)",
      optExtend: "Gia hạn visa F-2 (xét trong 5 năm)",
      qCount: "2) Số lần vi phạm pháp luật trong thời gian trên:",
      c0: "0 lần (Không vi phạm)",
      c1: "1 lần",
      c2: "Từ 2 lần trở lên",
      qAmt: "3) Mức xử lý / tiền phạt của 1 lần vi phạm đó:",
      aLow: "Không truy tố (불기소) hoặc phạt ≤ 1.000.000 KRW (gồm cả miễn phạt)",
      aHigh: "Phạt trên 1.000.000 KRW",
      resNo: "✅ KHÔNG phải học lớp Tuân thủ pháp luật",
      resNoDesc0: "Không có vi phạm trong thời gian xét duyệt.",
      resNoDesc1: "Được miễn (제외대상) vì chỉ vi phạm 1 lần và không truy tố hoặc phạt ≤ 1.000.000 KRW.",
      resYes: "⚠️ BẮT BUỘC phải học lớp Tuân thủ pháp luật (3 giờ)",
      resYesDesc2: "Vi phạm từ 2 lần trở lên trong thời gian xét duyệt phải đăng ký học tại www.socinet.go.kr.",
      resYesDescHigh: "Dù 1 lần nhưng mức phạt trên 1.000.000 KRW nên không được miễn.",
      exTitle: "📌 3 Ví dụ chính thức",
      exList: [
        "Ví dụ ①: Gia hạn F-2 ngày 20/10/25, phạt 500k ngày 2/5/19 → Quá 5 năm → KHÔNG phải học.",
        "Ví dụ ②: Gia hạn F-2 ngày 10/11/25, phạt 200k (12/12/21) & 700k (31/11/22) → 2 lần trong 5 năm → PHẢI HỌC.",
        "Ví dụ ③: Đổi F-5 ngày 13/11/25, phạt 800k ngày 1/8/17 → Trong 10 năm nhưng 1 lần & ≤ 1 triệu → KHÔNG phải học."
      ],
      progTitle: "📚 4 Chương trình giáo dục công dân",
      progs: [
        { t: "1. Giáo dục Tuân thủ pháp luật (3 giờ)", who: "Người giữ/xin F-2, F-5 có vi phạm nhẹ", body: "• Chung (2 giờ): Quyền & nghĩa vụ, thông tin đời sống\n• Chuyên đề (1 giờ): Giao thông, lừa đảo, tội phạm tình dục, ma túy, bạo lực gia đình/trẻ em, cờ bạc" },
        { t: "2. Ôn phỏng vấn nhập tịch (3 giờ)", who: "Người xin nhập quốc tịch có nguyện vọng", body: "• 8 bước nhập tịch & 6 tiêu chí phỏng vấn (tiếng Hàn, thái độ công dân, Quốc ca, lễ nghi...)" },
        { t: "3. Giáo dục trước khi nhận quốc tịch (1 giờ)", who: "Người dự lễ trao giấy chứng nhận quốc tịch (không cần đăng ký riêng)", body: "• Nguyên tắc từ bỏ quốc tịch nước ngoài trong 1 năm (hoặc cam kết không sử dụng nếu thuộc diện ngoại lệ) & đăng ký thường trú tại 주민센터" },
        { t: "4. Giáo dục nhân tài STEM (2 giờ)", who: "Nghiên cứu sinh & du học sinh khối STEM (không cần đăng ký riêng)", body: "• Lộ trình: D-4/D-2 → E-1~E-7/D-10/D-8 → F-2-7 → F-5 → Quốc tịch" }
      ],
      applyTitle: "🖥️ Cách đăng ký & 17 Trung tâm hỗ trợ",
      applyDesc: "• Đăng ký trực tuyến qua SOCINET (www.socinet.go.kr).\n※ Khóa trước nhận quốc tịch & nhân tài STEM không cần đăng ký riêng.",
      searchPh: "Tìm theo khu vực (vd: Seoul, Ansan, Busan...)",
      footerTitle: "Văn phòng Hành chính DAON · Tư vấn Visa & Pháp lý",
      footerDesc: "Liên hệ để được tư vấn hồ sơ F-2, F-5, nhập tịch và xử lý lịch sử vi phạm.",
      footerPhones: "📞 Liên hệ: 010-7501-1345 / 010-8676-3388 (7212-0021 / 7255-1345)",
      footerBtn: "📘 Xem trang DAON Visa & Immigration Korea →"
    },
    ru: {
      badge: "📘 DAON Visa & Immigration Korea",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      title: "Гражданское образование (F-2 · F-5 · Гражданство)",
      sub: "Программа Минюста Кореи для владельцев/заявителей F-2 и F-5, соискателей гражданства и исследователей STEM",
      tabs: ["1. Тест за 10 сек", "2. 4 программы", "3. Запись и 17 центров"],
      diagTitle: "🔍 Проверка обязательности курса законопослушания (준법시민교육)",
      diagNote: "※ Точка отсчёта: дата закрытия дела (отказ от преследования, дата оплаты штрафа или освобождения).",
      qType: "1) Тип вашего заявления:",
      optChange: "Смена статуса на F-2 или F-5 (проверка за 10 лет)",
      optExtend: "Продление визы F-2 (проверка за 5 лет)",
      qCount: "2) Количество нарушений закона за этот период:",
      c0: "0 раз (нет нарушений)",
      c1: "1 раз",
      c2: "2 и более раз",
      qAmt: "3) Решение / сумма штрафа за 1 нарушение:",
      aLow: "Отказ от преследования (불기소) или штраф до 1 000 000 вон (вкл. освобождение)",
      aHigh: "Штраф более 1 000 000 вон",
      resNo: "✅ Курс 준법시민교육 НЕ требуется",
      resNoDesc0: "Нарушений за проверяемый период нет.",
      resNoDesc1: "Исключение: 1 нарушение и штраф ≤ 1 000 000 вон (или отказ от преследования).",
      resYes: "⚠️ Курс 준법시민교육 (3 часа) ОБЯЗАТЕЛЕН",
      resYesDesc2: "2 и более нарушений за период требуют прохождения курса через www.socinet.go.kr.",
      resYesDescHigh: "Штраф свыше 1 000 000 вон не попадает под исключение. Необходимо пройти курс.",
      exTitle: "📌 3 официальных примера",
      exList: [
        "Пример ①: Продление F-2 20.10.25, штраф 500 тыс. вон 02.05.19 → прошло >5 лет → НЕ требуется.",
        "Пример ②: Продление F-2 10.11.25, штрафы 200 тыс. (12.12.21) и 700 тыс. (31.11.22) → 2 раза за 5 лет → ОБЯЗАТЕЛЕН.",
        "Пример ③: Смена на F-5 13.11.25, штраф 800 тыс. 01.08.17 → в пределах 10 лет, но 1 раз и ≤ 1 млн → НЕ требуется."
      ],
      progTitle: "📚 4 программы гражданского образования",
      progs: [
        { t: "1. Курс законопослушания (3 ч)", who: "Владельцы/заявители F-2, F-5 с мелкими нарушениями", body: "• Общий (2 ч): права, обязанности, жизнь в Корее\n• Спецкурс (1 ч): ПДД, мошенничество, наркотики, насилие, азартные игры" },
        { t: "2. Подготовка к собеседованию на гражданство (3 ч)", who: "Заявители на натурализацию по желанию", body: "• 8 этапов получения гражданства и 6 критериев собеседования (корейский язык, Гимн, этикет и др.)" },
        { t: "3. Курс перед вручением гражданства (1 ч)", who: "Участники церемонии вручения (отдельная запись не нужна)", body: "• Отказ от прежнего гражданства в течение 1 года (или подписка о неиспользовании при исключении) + регистрация в 주민센터" },
        { t: "4. Выездной курс для талантов STEM (2 ч)", who: "Исследователи и студенты вузов STEM (отдельная запись не нужна)", body: "• Маршрут: D-4/D-2 → E-1~E-7/D-10/D-8 → F-2-7 → F-5 → Гражданство" }
      ],
      applyTitle: "🖥️ Запись и 17 центров поддержки",
      applyDesc: "• Онлайн-запись через SOCINET (www.socinet.go.kr).\n※ Для курсов №3 и №4 отдельная запись не требуется.",
      searchPh: "Поиск центра (напр.: Seoul, Ansan, Busan...)",
      footerTitle: "Агентство DAON · Визовая и юридическая помощь",
      footerDesc: "Индивидуальные консультации по F-2, F-5, гражданству и нарушениям.",
      footerPhones: "📞 Контакты: 010-7501-1345 / 010-8676-3388 (7212-0021 / 7255-1345)",
      footerBtn: "📘 Страница DAON Visa & Immigration Korea →"
    },
    my: {
      badge: "📘 DAON Visa & Immigration Korea",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      title: "F-2 · F-5 · နိုင်ငံသားပညာပေး လမ်းညွှန်",
      sub: "တရားရေးဝန်ကြီးဌာန၏ F-2/F-5 ကိုင်ဆောင်သူများ၊ နိုင်ငံသားလျှောက်ထားသူများနှင့် STEM သုတေသီများအတွက် သင်တန်း",
      tabs: ["1. ၁၀ စက္ကန့် စစ်ဆေး", "2. သင်တန်း ၄ မျိုး", "3. လျှောက်ထားနည်း & ၁၇ ဌာန"],
      diagTitle: "🔍 ဥပဒေလိုက်နာမှုသင်တန်း (준법시민교육) တက်ရန် လို/မလို စစ်ဆေးရန်",
      diagNote: "※ စတင်ရေတွက်သည့်နေ့ - အမှုပြီးဆုံးသည့်နေ့ (တရားမစွဲဆိုသည့်နေ့ / ဒဏ်ငွေပေးဆောင်သည့်နေ့)။",
      qType: "1) လျှောက်ထားမည့် ဗီဇာအမျိုးအစား -",
      optChange: "F-2 သို့မဟုတ် F-5 သို့ ပြောင်းလဲခြင်း (၁၀ နှစ်အတွင်း စစ်ဆေး)",
      optExtend: "F-2 သက်တမ်းတိုးခြင်း (၅ နှစ်အတွင်း စစ်ဆေး)",
      qCount: "2) သတ်မှတ်ကာလအတွင်း ဥပဒေချိုးဖောက်မှု အကြိမ်ရေ -",
      c0: "0 ကြိမ် (မရှိ)",
      c1: "1 ကြိမ်",
      c2: "2 ကြိမ်နှင့်အထက်",
      qAmt: "3) 1 ကြိမ်ချိုးဖောက်မှု၏ ဒဏ်ငွေပမာဏ -",
      aLow: "တရားမစွဲဆိုခြင်း သို့မဟုတ် ဒဏ်ငွေ ဝမ် ၁၀ သိန်းအောက်",
      aHigh: "ဒဏ်ငွေ ဝမ် ၁၀ သိန်းအထက်",
      resNo: "✅ ဥပဒေလိုက်နာမှုသင်တန်း တက်ရန် မလိုပါ",
      resNoDesc0: "သတ်မှတ်ကာလအတွင်း ချိုးဖောက်မှု မရှိပါ။",
      resNoDesc1: "၁ ကြိမ်သာဖြစ်ပြီး ဒဏ်ငွေ ဝမ် ၁၀ သိန်းအောက်ဖြစ်၍ ကင်းလွတ်ခွင့်ရပါသည်။",
      resYes: "⚠️ ဥပဒေလိုက်နာမှုသင်တန်း (၃ နာရီ) မဖြစ်မနေ တက်ရပါမည်",
      resYesDesc2: "၂ ကြိမ်နှင့်အထက် ချိုးဖောက်ထားသဖြင့် www.socinet.go.kr တွင် စာရင်းသွင်းတက်ရောက်ရမည်။",
      resYesDescHigh: "ဒဏ်ငွေ ဝမ် ၁၀ သိန်းကျော်သဖြင့် သင်တန်းတက်ရန် လိုအပ်ပါသည်။",
      exTitle: "📌 တရားဝင် ဥပမာ ၃ ခု",
      exList: [
        "ဥပမာ ①: 25.10.20 F-2 သက်တမ်းတိုး၊ 19.5.2 ဒဏ်ငွေ ၅ သိန်း → ၅ နှစ်ကျော်၍ မလိုပါ။",
        "ဥပမာ ②: 25.11.10 F-2 သက်တမ်းတိုး၊ 5 နှစ်အတွင်း 2 ကြိမ် → တက်ရန်လိုအပ်သည်။",
        "ဥပမာ ③: 25.11.13 F-5 ပြောင်း، 17.8.1 ဒဏ်ငွေ ၈ သိန်း → ၁ ကြိမ်နှင့် ၁၀ သိန်းအောက်ဖြစ်၍ မလိုပါ။"
      ],
      progTitle: "📚 သင်တန်း ၄ မျိုး",
      progs: [
        { t: "1. ဥပဒေလိုက်နာမှုသင်တန်း (၃ နာရီ)", who: "အသေးစားချိုးဖောက်မှုရှိသော F-2/F-5", body: "• အခြေခံ (၂ နာရီ) + ယာဉ်စည်းကမ်း၊ လိမ်လည်မှု၊ မူးယစ်၊ လောင်းကစား ကာကွယ်ရေး (၁ နာရီ)" },
        { t: "2. နိုင်ငံသားအင်တာဗျူး ပြင်ဆင်မှု (၃ နာရီ)", who: "နိုင်ငံသားလျှောက်ထားသူများ", body: "• နိုင်ငံသားရယူမှု အဆင့် ၈ ဆင့်နှင့် အင်တာဗျူး အချက် ၆ ချက်" },
        { t: "3. နိုင်ငံသားလက်မှတ်မယူမီ သင်တန်း (၁ နာရီ)", who: "အခမ်းအနားတက်ရောက်သူ (သီးသန့်လျှောက်ရန်မလို)", body: "• ၁ နှစ်အတွင်း မူရင်းနိုင်ငံသားစွန့်လွှတ်ခြင်းနှင့် 주민센터 တွင် မှတ်ပုံတင်ခြင်း" },
        { t: "4. STEM ထူးချွန်သူ သင်တန်း (၂ နာရီ)", who: "STEM သုတေသီနှင့် ကျောင်းသားများ (သီးသန့်လျှောက်ရန်မလို)", body: "• D-4/D-2 → E-1~E-7/D-10/D-8 → F-2-7 → F-5 → နိုင်ငံသား" }
      ],
      applyTitle: "🖥️ လျှောက်ထားနည်း & ဌာန ၁၇ ခု",
      applyDesc: "• www.socinet.go.kr တွင် အွန်လိုင်းမှ လျှောက်ထားပါ။",
      searchPh: "မြို့အမည်ဖြင့် ရှာရန် (ဥပမာ: Seoul, Ansan...)",
      footerTitle: "DAON 행정사 · ဗီဇာနှင့် ဥပဒေအကြံပေး",
      footerDesc: "F-2, F-5 နှင့် နိုင်ငံသားလျှောက်ထားမှုအတွက် ဆက်သွယ်နိုင်ပါသည်။",
      footerPhones: "📞 ဆက်သွယ်ရန်: 010-7501-1345 / 010-8676-3388 (7212-0021 / 7255-1345)",
      footerBtn: "📘 DAON Visa & Immigration Korea →"
    },
    bn: {
      badge: "📘 DAON Visa & Immigration Korea",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      title: "সিভিক এডুকেশন গাইড (F-2 · F-5 · নাগরিকত্ব)",
      sub: "বিচার মন্ত্রণালয়ের F-2/F-5 ধারক ও আবেদনকারী, নাগরিকত্ব আবেদনকারী এবং STEM গবেষকদের জন্য নির্দেশিকা",
      tabs: ["1. ১০ সেকেন্ড চেক", "2. ৪টি প্রোগ্রাম", "3. আবেদন ও ১৭টি কেন্দ্র"],
      diagTitle: "🔍 আইন মেনে চলা শিক্ষা (준법시민교육) ১০ সেকেন্ড যাচাই",
      diagNote: "※ গণনার শুরু: মামলা নিষ্পত্তির তারিখ (অভিযোগমুক্তি, জরিমানা প্রদান বা মওকুফের তারিখ)।",
      qType: "1) আপনার আবেদনের ধরন:",
      optChange: "F-2 বা F-5 স্ট্যাটাস পরিবর্তন (১০ বছরের মধ্যে যাচাই)",
      optExtend: "F-2 ভিসার মেয়াদ বৃদ্ধি (৫ বছরের মধ্যে যাচাই)",
      qCount: "2) উক্ত সময়ে আইন ভঙ্গের সংখ্যা:",
      c0: "০ বার (কোনো ভঙ্গ নেই)",
      c1: "১ বার",
      c2: "২ বার বা তার বেশি",
      qAmt: "3) ১ বারের জরিমানার পরিমাণ:",
      aLow: "অভিযোগমুক্তি (불기소) অথবা ১০ লক্ষ ওন বা তার কম জরিমানা",
      aHigh: "১০ লক্ষ ওনের বেশি জরিমানা",
      resNo: "✅ এই প্রশিক্ষণ নেওয়ার প্রয়োজন নেই",
      resNoDesc0: "নির্ধারিত সময়ে কোনো আইন ভঙ্গের রেকর্ড নেই।",
      resNoDesc1: "১ বার ভঙ্গ এবং জরিমানা ১০ লক্ষ ওনের কম হওয়ায় অব্যাহতি পাবেন।",
      resYes: "⚠️ ৩ ঘণ্টার প্রশিক্ষণ অবশ্যই নিতে হবে",
      resYesDesc2: "২ বার বা তার বেশি ভঙ্গ থাকায় www.socinet.go.kr-এ নিবন্ধন করে কোর্স সম্পন্ন করতে হবে।",
      resYesDescHigh: "১০ লক্ষ ওনের বেশি জরিমানা হওয়ায় অব্যাহতি প্রযোজ্য নয়।",
      exTitle: "📌 ৩টি অফিসিয়াল উদাহরণ",
      exList: [
        "উদাহরণ ①: '২৫.১০.২০ F-2 মেয়াদ বৃদ্ধি, '১৯.৫.২ জরিমানা ৫০ লক্ষ? না ৫ লক্ষ → ৫ বছর পার হওয়ায় প্রয়োজন নেই।",
        "উদাহরণ ②: '২৫.১১.১০ F-2 মেয়াদ বৃদ্ধি, ৫ বছরে ২ বার জরিমানা → অবশ্যই নিতে হবে।",
        "উদাহরণ ③: '২৫.১১.১৩ F-5 পরিবর্তন, '১৭.৮.১ জরিমানা ৮ লক্ষ ওন → ১ বার ও ১০ লক্ষের কম হওয়ায় প্রয়োজন নেই।"
      ],
      progTitle: "📚 ৪টি সিভিক এডুকেশন প্রোগ্রাম",
      progs: [
        { t: "1. আইন মেনে চলা শিক্ষা (৩ ঘণ্টা)", who: "ছোট আইন ভঙ্গ থাকা F-2/F-5", body: "• সাধারণ (২ ঘণ্টা) + ট্রাফিক, প্রতারণা, মাদক, জুয়া প্রতিরোধ (১ ঘণ্টা)" },
        { t: "2. নাগরিকত্ব সাক্ষাৎকার প্রস্তুতি (৩ ঘণ্টা)", who: "নাগরিকত্ব আবেদনকারী", body: "• নাগরিকত্বের ৮ ধাপ ও সাক্ষাৎকারের ৬টি মূল্যায়ন বিষয়" },
        { t: "3. নাগরিকত্ব সনদ-পূর্ব শিক্ষা (১ ঘণ্টা)", who: "সনদ অনুষ্ঠানে অংশগ্রহণকারী (আলাদা আবেদন লাগে না)", body: "• ১ বছরের মধ্যে পূর্বের নাগরিকত্ব ত্যাগ ও 주민센터-এ নিবন্ধন" },
        { t: "4. STEM মেধাবী শিক্ষা (২ ঘণ্টা)", who: "STEM গবেষক ও শিক্ষার্থী (আলাদা আবেদন লাগে না)", body: "• D-4/D-2 → E-1~E-7/D-10/D-8 → F-2-7 → F-5 → নাগরিকত্ব" }
      ],
      applyTitle: "🖥️ আবেদন পদ্ধতি ও ১৭টি কেন্দ্র",
      applyDesc: "• www.socinet.go.kr-এ অনলাইনে আবেদন করুন।",
      searchPh: "শহর দিয়ে খুঁজুন (যেমন: Seoul, Ansan...)",
      footerTitle: "DAON 행정사 · ভিসা ও আইনি পরামর্শ",
      footerDesc: "F-2, F-5 এবং নাগরিকত্ব সংক্রান্ত পরামর্শের জন্য যোগাযোগ করুন।",
      footerPhones: "📞 যোগাযোগ: 010-7501-1345 / 010-8676-3388 (7212-0021 / 7255-1345)",
      footerBtn: "📘 DAON Visa & Immigration Korea →"
    }
  };

  var state = {
    lang: (window.DEFAULT_LANG && T[window.DEFAULT_LANG]) ? window.DEFAULT_LANG : "mn",
    tab: 0,
    appType: "change",
    count: 0,
    amt: "low",
    query: ""
  };

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function render() {
    var t = T[state.lang] || T.mn;
    var root = document.getElementById("app");
    var html = "";

    html += '<div class="topbar">';
    html += '<a class="fb-badge" href="' + esc(t.badgeUrl) + '" target="_blank" rel="noopener">' + esc(t.badge) + '</a>';
    html += '<div class="lang-switch">';
    LANGS.forEach(function (l) {
      html += '<button class="lang-btn' + (l.code === state.lang ? ' active' : '') + '" data-lang="' + l.code + '">' + l.label + '</button>';
    });
    html += '</div></div>';

    html += '<div class="hero"><h1>' + esc(t.title) + '</h1><p>' + esc(t.sub) + '</p></div>';

    html += '<div class="tabs">';
    t.tabs.forEach(function (lbl, idx) {
      html += '<button class="tab-btn' + (state.tab === idx ? ' active' : '') + '" data-tab="' + idx + '">' + esc(lbl) + '</button>';
    });
    html += '</div>';

    if (state.tab === 0) {
      html += '<div class="card"><h2>' + esc(t.diagTitle) + '</h2>';
      html += '<p style="font-size:13px;color:#526580;margin-top:0;">' + esc(t.diagNote) + '</p>';

      html += '<div class="q-group"><div class="q-label">' + esc(t.qType) + '</div><div class="opt-row">';
      html += '<button class="opt-btn' + (state.appType === 'change' ? ' active' : '') + '" data-type="change">' + esc(t.optChange) + '</button>';
      html += '<button class="opt-btn' + (state.appType === 'extend' ? ' active' : '') + '" data-type="extend">' + esc(t.optExtend) + '</button>';
      html += '</div></div>';

      html += '<div class="q-group"><div class="q-label">' + esc(t.qCount) + '</div><div class="opt-row">';
      html += '<button class="opt-btn' + (state.count === 0 ? ' active' : '') + '" data-count="0">' + esc(t.c0) + '</button>';
      html += '<button class="opt-btn' + (state.count === 1 ? ' active' : '') + '" data-count="1">' + esc(t.c1) + '</button>';
      html += '<button class="opt-btn' + (state.count === 2 ? ' active' : '') + '" data-count="2">' + esc(t.c2) + '</button>';
      html += '</div></div>';

      if (state.count === 1) {
        html += '<div class="q-group"><div class="q-label">' + esc(t.qAmt) + '</div><div class="opt-row">';
        html += '<button class="opt-btn' + (state.amt === 'low' ? ' active' : '') + '" data-amt="low">' + esc(t.aLow) + '</button>';
        html += '<button class="opt-btn' + (state.amt === 'high' ? ' active' : '') + '" data-amt="high">' + esc(t.aHigh) + '</button>';
        html += '</div></div>';
      }

      var required = (state.count >= 2) || (state.count === 1 && state.amt === 'high');
      var resTitle = required ? t.resYes : t.resNo;
      var resDesc = state.count === 0 ? t.resNoDesc0 : (state.count === 1 ? (state.amt === 'low' ? t.resNoDesc1 : t.resYesDescHigh) : t.resYesDesc2);

      html += '<div class="result-box ' + (required ? 'warn' : 'ok') + '">';
      html += '<div style="font-weight:800;font-size:16px;margin-bottom:6px;">' + esc(resTitle) + '</div>';
      html += '<div style="font-size:14px;">' + esc(resDesc) + '</div>';
      html += '</div></div>';

      html += '<div class="card"><h3>' + esc(t.exTitle) + '</h3><ul style="padding-left:18px;margin:0;font-size:14px;">';
      t.exList.forEach(function (ex) { html += '<li style="margin-bottom:8px;">' + esc(ex) + '</li>'; });
      html += '</ul></div>';
    }

    if (state.tab === 1) {
      html += '<div class="card"><h2>' + esc(t.progTitle) + '</h2>';
      t.progs.forEach(function (p) {
        html += '<div style="border:1px solid #dce6f5;border-radius:12px;padding:12px;margin-bottom:10px;background:#fbfdff;">';
        html += '<div style="font-weight:800;font-size:15px;color:#0b57d0;margin-bottom:4px;">' + esc(p.t) + '</div>';
        html += '<div style="font-size:13px;font-weight:700;color:#2c3e55;margin-bottom:6px;">' + esc(p.who) + '</div>';
        html += '<div style="font-size:13.5px;white-space:pre-line;color:#334760;">' + esc(p.body) + '</div>';
        html += '</div>';
      });
      html += '</div>';
    }

    if (state.tab === 2) {
      html += '<div class="card"><h2>' + esc(t.applyTitle) + '</h2>';
      html += '<div style="font-size:14px;white-space:pre-line;margin-bottom:12px;">' + esc(t.applyDesc) + '</div>';
      html += '<input id="centerSearch" type="text" value="' + esc(state.query) + '" placeholder="' + esc(t.searchPh) + '" style="width:100%;padding:10px 12px;border:1px solid #c9d7ec;border-radius:10px;font-size:14px;margin-bottom:12px;" />';

      var q = state.query.trim().toLowerCase();
      var filtered = CENTERS.filter(function (c) {
        if (!q) return true;
        return c.join(" ").toLowerCase().indexOf(q) !== -1;
      });
      filtered.forEach(function (c) {
        html += '<div style="border-bottom:1px solid #e9eff8;padding:10px 0;font-size:13.5px;">';
        html += '<div style="font-weight:800;color:#162235;">' + esc(c[0]) + ' <span style="color:#5c7290;font-weight:600;">(' + esc(c[1]) + ')</span></div>';
        html += '<div style="color:#0b57d0;font-weight:700;margin:2px 0;">📞 ' + esc(c[2]) + ' · ✉️ ' + esc(c[3]) + '</div>';
        html += '<div style="color:#4a5d75;font-size:12.5px;">' + esc(c[4]) + '</div>';
        html += '</div>';
      });
      html += '</div>';
    }

    html += '<div class="card" style="background:#162235;color:#fff;margin-top:14px;">';
    html += '<div style="font-weight:800;font-size:16px;margin-bottom:6px;">' + esc(t.footerTitle) + '</div>';
    html += '<div style="font-size:13.5px;opacity:0.9;margin-bottom:8px;">' + esc(t.footerDesc) + '</div>';
    html += '<div style="font-size:13.5px;font-weight:700;color:#9cc2ff;margin-bottom:10px;">' + esc(t.footerPhones) + '</div>';
    html += '<a href="' + esc(t.badgeUrl) + '" target="_blank" rel="noopener" style="display:inline-block;background:#2575fc;color:#fff;text-decoration:none;padding:9px 14px;border-radius:10px;font-weight:700;font-size:13px;">' + esc(t.footerBtn) + '</a>';
    html += '</div>';

    root.innerHTML = html;

    root.querySelectorAll("[data-lang]").forEach(function (b) {
      b.onclick = function () { state.lang = b.getAttribute("data-lang"); render(); };
    });
    root.querySelectorAll("[data-tab]").forEach(function (b) {
      b.onclick = function () { state.tab = parseInt(b.getAttribute("data-tab"), 10); render(); };
    });
    root.querySelectorAll("[data-type]").forEach(function (b) {
      b.onclick = function () { state.appType = b.getAttribute("data-type"); render(); };
    });
    root.querySelectorAll("[data-count]").forEach(function (b) {
      b.onclick = function () { state.count = parseInt(b.getAttribute("data-count"), 10); render(); };
    });
    root.querySelectorAll("[data-amt]").forEach(function (b) {
      b.onclick = function () { state.amt = b.getAttribute("data-amt"); render(); };
    });
    var inp = document.getElementById("centerSearch");
    if (inp) {
      inp.oninput = function () {
        state.query = inp.value;
        var pos = inp.selectionStart;
        render();
        var ni = document.getElementById("centerSearch");
        if (ni) { ni.focus(); ni.setSelectionRange(pos, pos); }
      };
    }
  }

  render();
})();
