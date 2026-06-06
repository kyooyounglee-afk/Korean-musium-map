// 대한민국 주요 미술관 & 박물관 데이터
const museums = [
  {
    id: 1,
    name: "국립중앙박물관",
    nameEn: "National Museum of Korea",
    category: "박물관",
    address: "서울특별시 용산구 서빙고로 137",
    lat: 37.5239,
    lng: 126.9805,
    region: "서울",
    phone: "02-2077-9000",
    website: "https://www.museum.go.kr",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 19:00",
      holiday: "매주 월요일 휴관",
      note: "토요일·공휴일 19시까지 연장"
    },
    admission: "무료 (특별전시 별도)",
    description: "한국 최대의 국립박물관으로 선사시대부터 현대까지 방대한 유물을 소장·전시하고 있습니다. 총 6개의 상설전시관과 다양한 기획전시, 야외전시 등이 마련되어 있습니다.",
    exhibitions: [
      { name: "선사·고대관", description: "구석기시대부터 남북국시대까지의 유물 전시" },
      { name: "중세·근세관", description: "고려시대부터 조선시대까지의 역사와 문화" },
      { name: "서화관", description: "한국 전통 회화와 서예 작품" },
      { name: "조각·공예관", description: "불교 조각, 금속공예, 도자기 등" },
      { name: "기증관", description: "개인 기증 유물 특별 전시" }
    ],
    highlights: [
      "국보 제78호 금관 (경주 금관)",
      "국보 제287호 백자 달항아리",
      "국보 제83호 반가사유상",
      "금동미륵보살반가사유상"
    ],
    image: "https://www.museum.go.kr/upload/board/2023/05/241456329890.jpg",
    popular: true
  },
  {
    id: 2,
    name: "국립현대미술관 서울관",
    nameEn: "MMCA Seoul",
    category: "미술관",
    address: "서울특별시 종로구 삼청로 30",
    lat: 37.5797,
    lng: 126.9780,
    region: "서울",
    phone: "02-3701-9500",
    website: "https://www.mmca.go.kr",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 21:00",
      holiday: "매주 월요일 휴관",
      note: "수·토요일 21시까지 연장 (야간개관)"
    },
    admission: "무료 (특별전시 별도)",
    description: "한국 현대미술의 중심지로, 국내외 현대미술 작품을 전시하는 국립미술관입니다. 삼청동과 인사동 인근에 위치해 있으며, 다양한 현대미술 전시와 교육 프로그램을 제공합니다.",
    exhibitions: [
      { name: "한국현대미술전", description: "한국 현대미술 거장 및 신진 작가 작품" },
      { name: "국제현대미술전", description: "해외 유명 작가 초청 기획전시" },
      { name: "미디어아트전", description: "디지털 기술을 활용한 현대미술" },
      { name: "건축·디자인전", description: "한국 건축과 디자인 특별전" }
    ],
    highlights: [
      "백남준 비디오 아트 컬렉션",
      "이우환 작품",
      "김환기 작품",
      "미디어아트 상설전시"
    ],
    image: "https://www.mmca.go.kr/upload/board/2022/04/281434389990.jpg",
    popular: true
  },
  {
    id: 3,
    name: "국립현대미술관 과천관",
    nameEn: "MMCA Gwacheon",
    category: "미술관",
    address: "경기도 과천시 광명로 313",
    lat: 37.4324,
    lng: 127.0106,
    region: "경기",
    phone: "02-2188-6000",
    website: "https://www.mmca.go.kr",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 19:00",
      holiday: "매주 월요일 휴관",
      note: "주말 19시까지 연장"
    },
    admission: "무료 (특별전시 별도)",
    description: "서울대공원 인근에 위치한 대규모 국립현대미술관으로, 넓은 야외 조각공원과 다양한 전시관을 갖추고 있습니다. 자연 속에서 예술을 감상할 수 있는 특별한 공간입니다.",
    exhibitions: [
      { name: "야외조각전", description: "한국 대표 조각가들의 야외 설치 작품" },
      { name: "현대미술기획전", description: "다양한 주제의 현대미술 기획전" },
      { name: "어린이미술관", description: "어린이를 위한 체험형 미술 전시" }
    ],
    highlights: [
      "야외 조각공원 200여 점",
      "대규모 설치미술 작품",
      "어린이미술관 체험 프로그램",
      "자연과 어우러진 전시 공간"
    ],
    image: "https://www.mmca.go.kr/upload/board/2022/04/281434389990.jpg",
    popular: true
  },
  {
    id: 4,
    name: "리움미술관",
    nameEn: "Leeum Museum of Art",
    category: "미술관",
    address: "서울특별시 용산구 이태원로55길 60-16",
    lat: 37.5395,
    lng: 126.9982,
    region: "서울",
    phone: "02-2014-6900",
    website: "https://www.leeum.org",
    hours: {
      weekday: "10:30 - 18:00",
      weekend: "10:30 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "명절 당일 휴관"
    },
    admission: "성인 18,000원 / 청소년 12,000원",
    description: "삼성이 설립한 한국 대표 사립미술관으로, 고미술과 현대미술을 아우르는 세계적 수준의 컬렉션을 보유하고 있습니다. 마리오 보타, 장 누벨, 렘 콜하스 등 세계적 건축가들이 설계한 건물로도 유명합니다.",
    exhibitions: [
      { name: "고미술관", description: "한국 전통 회화, 도자기, 불교 미술 등" },
      { name: "현대미술관", description: "국내외 현대미술 대표 작품" },
      { name: "기획전시", description: "국제적인 수준의 특별 기획전" },
      { name: "프로젝트 전시", description: "신진 작가 초대전" }
    ],
    highlights: [
      "마리오 보타 설계 고미술관",
      "장 누벨 설계 현대미술관",
      "렘 콜하스 설계 삼성어린이교육문화센터",
      "국보·보물급 고미술 컬렉션",
      "국제적인 현대미술 기획전"
    ],
    image: "https://www.leeum.org/images/leeum_about.jpg",
    popular: true
  },
  {
    id: 5,
    name: "예술의전당",
    nameEn: "Seoul Arts Center",
    category: "공연/전시",
    address: "서울특별시 서초구 남부순환로 2406",
    lat: 37.4816,
    lng: 127.0125,
    region: "서울",
    phone: "02-580-1300",
    website: "https://www.sac.or.kr",
    hours: {
      weekday: "11:00 - 20:00",
      weekend: "11:00 - 20:00",
      holiday: "공연·전시 일정에 따라 변동",
      note: "전시별로 운영시간 상이"
    },
    admission: "전시별 요금 상이",
    description: "대한민국을 대표하는 종합문화예술공간으로, 오페라하우스, 음악당, 미술관(한가람미술관), 서예관 등이 위치해 있습니다. 세계적 수준의 공연과 전시가 열리는 복합문화공간입니다.",
    exhibitions: [
      { name: "한가람미술관 전시", description: "국내외 유명 작가 기획전" },
      { name: "서예관 전시", description: "한국 전통 서예 및 문인화" },
      { name: "디자인미술관", description: "현대 디자인 전시" }
    ],
    highlights: [
      "오페라하우스 - 국내 최대 규모",
      "한가람미술관 - 세계적 수준의 기획전",
      "야외 조각공원",
      "문화예술교육 프로그램"
    ],
    image: "https://www.sac.or.kr/images/sac_main.jpg",
    popular: true
  },
  {
    id: 6,
    name: "부산시립미술관",
    nameEn: "Busan Museum of Art",
    category: "미술관",
    address: "부산광역시 해운대구 APEC로 58",
    lat: 35.1671,
    lng: 129.1316,
    region: "부산",
    phone: "051-744-2600",
    website: "https://art.busan.go.kr",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "매월 마지막 수요일 문화가 있는 날 21시까지"
    },
    admission: "무료 (특별전시 별도)",
    description: "부산 해운대에 위치한 현대적인 미술관으로, 지역과 국제 현대미술을 아우르는 다양한 전시를 개최합니다. 부산비엔날레의 주요 개최지이기도 합니다.",
    exhibitions: [
      { name: "현대미술 기획전", description: "국내외 현대미술 기획전시" },
      { name: "부산비엔날레", description: "격년으로 열리는 국제 현대미술 행사" },
      { name: "지역작가전", description: "부산 지역 작가 초대전" }
    ],
    highlights: [
      "부산비엔날레 개최지",
      "해운대 인근 위치",
      "현대적인 건축미",
      "다양한 교육 프로그램"
    ],
    image: "https://art.busan.go.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 7,
    name: "경주국립박물관",
    nameEn: "Gyeongju National Museum",
    category: "박물관",
    address: "경상북도 경주시 일정로 186",
    lat: 35.8282,
    lng: 129.2253,
    region: "경북",
    phone: "054-740-7500",
    website: "https://gyeongju.museum.go.kr",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "3월~10월 토요일 21시까지 연장"
    },
    admission: "무료",
    description: "신라 천년의 역사와 문화를 한눈에 볼 수 있는 경주 대표 박물관. 불국사 인근에 위치하며, 신라시대의 방대한 유물을 소장·전시하고 있습니다. 특히 에밀레종(성덕대왕신종)과 금관 등 국보급 유물이 많습니다.",
    exhibitions: [
      { name: "고고관", description: "신라시대 출토 유물 전시" },
      { name: "미술관", description: "신라 불교미술, 금속공예 등" },
      { name: "옥외전시장", description: "석탑, 석불, 비석 등 석조 유물" },
      { name: "안압지관", description: "임해전지 출토 유물" }
    ],
    highlights: [
      "국보 제29호 성덕대왕신종 (에밀레종)",
      "국보 제188호 천마총 금관",
      "국보 제38호 경주 불국사 삼층석탑",
      "신라시대 금속공예 컬렉션"
    ],
    image: "https://gyeongju.museum.go.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 8,
    name: "국립중앙과학관",
    nameEn: "National Science Museum",
    category: "과학관",
    address: "대전광역시 유성구 대덕대로 481",
    lat: 36.3786,
    lng: 127.3727,
    region: "대전",
    phone: "042-601-6114",
    website: "https://www.science.go.kr",
    hours: {
      weekday: "09:30 - 17:30",
      weekend: "09:30 - 17:30",
      holiday: "매주 월요일 휴관",
      note: "주말·공휴일 18시까지 연장"
    },
    admission: "무료 (일부 시설 유료)",
    description: "대전 대덕연구단지에 위치한 국내 최대 규모의 종합과학관. 과학기술의 발전과 역사를 체험할 수 있는 다양한 전시관과 체험시설을 갖추고 있습니다.",
    exhibitions: [
      { name: "상설전시관", description: "기초과학, 첨단기술, 자연사 등" },
      { name: "천체관", description: "국내 최대 돔 스크린 천체투영" },
      { name: "자연사관", description: "공룡 화석 등 자연사 유물" },
      { name: "야외전시장", description: "실물 크기 우주발사체, 비행기 등" }
    ],
    highlights: [
      "나로호 실물 전시",
      "돔 스크린 천체관",
      "공룡 화석 전시",
      "과학체험학습 프로그램"
    ],
    image: "https://www.science.go.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 9,
    name: "전쟁기념관",
    nameEn: "War Memorial of Korea",
    category: "박물관",
    address: "서울특별시 용산구 이태원로 29",
    lat: 37.5346,
    lng: 126.9763,
    region: "서울",
    phone: "02-709-3139",
    website: "https://www.warmemo.go.kr",
    hours: {
      weekday: "09:00 - 18:00",
      weekend: "09:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "입장 마감 17:00"
    },
    admission: "무료",
    description: "대한민국 전쟁사와 특히 6·25 한국전쟁을 기념하는 대규모 박물관입니다. 실물 크기의 전쟁 장비와 무기, 역사 자료를 전시하며, 호국 영령을 추모하는 공간입니다.",
    exhibitions: [
      { name: "한국전쟁실", description: "6·25 한국전쟁 관련 역사 자료" },
      { name: "국군발전실", description: "대한민국 국군의 발전사" },
      { name: "대외항쟁실", description: "한국 독립운동과 해외 파병 역사" },
      { name: "야외전시장", description: "전투기, 탱크, 미사일 등 실물 장비" }
    ],
    highlights: [
      "실물 전투기·탱크 야외 전시",
      "6·25 전쟁 디오라마",
      "호국추모관",
      "전쟁기록물 유네스코 기록유산 등재"
    ],
    image: "https://www.warmemo.go.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 10,
    name: "국립고궁박물관",
    nameEn: "National Palace Museum of Korea",
    category: "박물관",
    address: "서울특별시 종로구 효자로 12",
    lat: 37.5754,
    lng: 126.9768,
    region: "서울",
    phone: "02-3701-7500",
    website: "https://www.gogung.go.kr",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "수·토요일 21시까지 연장"
    },
    admission: "무료",
    description: "경복궁 인근에 위치한 조선왕실의 유물을 전문으로 전시하는 박물관. 조선시대 왕실 문화와 유산을 체계적으로 보존·전시하고 있습니다.",
    exhibitions: [
      { name: "조선왕실실", description: "왕실 의례, 생활, 교육 관련 유물" },
      { name: "왕실회화실", description: "어진(초상화), 궁중기록화 등" },
      { name: "과학문화실", description: "조선시대 과학기기와 문화" },
      { name: "대외교류실", description: "조선과 외국 왕실 간 교류 유물" }
    ],
    highlights: [
      "국보 제149호 동궐도",
      "조선왕조 어보·어책",
      "조선왕실 의복·장신구",
      "대동여지도(보물)"
    ],
    image: "https://www.gogung.go.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 11,
    name: "국립민속박물관",
    nameEn: "National Folk Museum of Korea",
    category: "박물관",
    address: "서울특별시 종로구 삼청로 37",
    lat: 37.5813,
    lng: 126.9789,
    region: "서울",
    phone: "02-3704-3114",
    website: "https://www.nfm.go.kr",
    hours: {
      weekday: "09:00 - 18:00",
      weekend: "09:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "수·토요일 21시까지 연장"
    },
    admission: "무료",
    description: "경복궁 내에 위치한 한국 전통 민속문화 종합 박물관. 선사시대부터 현대까지 한국인의 삶과 문화를 생생하게 전시하고 있습니다.",
    exhibitions: [
      { name: "한국인의 일상", description: "전통 생활문화와 주거 공간" },
      { name: "한국인의 삶", description: "생업, 의식주, 통과의례" },
      { name: "한국인의 세계", description: "민간신앙, 세시풍속, 놀이문화" },
      { name: "야외전시장", description: "전통 가옥, 방앗간 등 이전 복원" }
    ],
    highlights: [
      "전통 한옥 체험",
      "한국 민속문화 종합 전시",
      "계절별 세시풍속 재현",
      "전통놀이 체험 프로그램"
    ],
    image: "https://www.nfm.go.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 12,
    name: "국립부산과학관",
    nameEn: "Busan National Science Museum",
    category: "과학관",
    address: "부산광역시 기장군 기장읍 동부산관광로 6",
    lat: 35.2044,
    lng: 129.2056,
    region: "부산",
    phone: "051-750-2300",
    website: "https://www.sciport.or.kr",
    hours: {
      weekday: "09:30 - 17:30",
      weekend: "09:30 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "입장 마감 16:30"
    },
    admission: "성인 4,000원 / 청소년 3,000원 / 어린이 2,000원",
    description: "부산 기장군에 위치한 최첨단 과학관. 과학기술을 체험하고 학습할 수 있는 다양한 전시시설을 갖추고 있으며, 특히 해양과학 관련 전시가 특징입니다.",
    exhibitions: [
      { name: "해양과학관", description: "해양 탐사, 해양 생태계 전시" },
      { name: "첨단과학관", description: "로봇, AI, VR 체험 전시" },
      { name: "기초과학관", description: "물리, 화학, 생물 기초과학 체험" },
      { name: "천체관", description: "돔 영상관 및 천체 관측" }
    ],
    highlights: [
      "해양과학 특화 전시",
      "VR·AR 체험 공간",
      "로봇 전시 및 체험",
      "돔 영상관(4D)"
    ],
    image: "https://www.sciport.or.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 13,
    name: "국립광주박물관",
    nameEn: "Gwangju National Museum",
    category: "박물관",
    address: "광주광역시 북구 하서로 110",
    lat: 35.1883,
    lng: 126.8832,
    region: "광주",
    phone: "062-570-7000",
    website: "https://gwangju.museum.go.kr",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "토요일 21시까지 연장 (3월~12월)"
    },
    admission: "무료",
    description: "호남지역의 역사와 문화를 보여주는 국립박물관. 선사시대부터 근대까지의 유물을 전시하며, 특히 영산강 유역의 고대문화와 도자기가 유명합니다.",
    exhibitions: [
      { name: "선사·고대관", description: "호남지역 선사문화와 고대 유물" },
      { name: "중세·근세관", description: "고려·조선시대 호남 문화" },
      { name: "도자기관", description: "분청사기, 백자 등 호남 도자기" },
      { name: "옥외전시장", description: "석탑, 석비 등 석조 문화재" }
    ],
    highlights: [
      "호남지역 고대문화 유물",
      "분청사기 컬렉션",
      "영산강 유역 출토 유물",
      "5·18민주화운동 관련 자료"
    ],
    image: "https://gwangju.museum.go.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 14,
    name: "국립대구박물관",
    nameEn: "Daegu National Museum",
    category: "박물관",
    address: "대구광역시 수성구 청호로 321",
    lat: 35.8423,
    lng: 128.6867,
    region: "대구",
    phone: "053-760-8500",
    website: "https://daegu.museum.go.kr",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "토요일 21시까지 연장 (3월~12월)"
    },
    admission: "무료",
    description: "대구·경북지역의 역사와 문화를 종합적으로 전시하는 국립박물관. 선사시대부터 근대까지의 유물과 함께 지역 특색을 보여주는 다양한 전시를 제공합니다.",
    exhibitions: [
      { name: "고고관", description: "팔달동 유적 등 지역 출토 유물" },
      { name: "미술관", description: "불교미술, 도자기, 서화 등" },
      { name: "민속관", description: "대구·경북 지역 민속 문화" },
      { name: "어린이박물관", description: "어린이 체험형 전시" }
    ],
    highlights: [
      "팔달동 유적 출토품",
      "지역 민속문화 전시",
      "어린이 체험 전시관",
      "약령시 한방문화 관련 전시"
    ],
    image: "https://daegu.museum.go.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 15,
    name: "국립현대미술관 덕수궁관",
    nameEn: "MMCA Deoksugung",
    category: "미술관",
    address: "서울특별시 중구 세종대로 99",
    lat: 37.5661,
    lng: 126.9748,
    region: "서울",
    phone: "02-2022-0600",
    website: "https://www.mmca.go.kr/deoksugung",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "토요일 21시까지 연장"
    },
    admission: "무료 (특별전시 별도)",
    description: "덕수궁 내 석조전과 함께 어우러진 현대미술관. 한국 근대미술과 현대미술을 연결하는 특별한 전시공간으로, 덕수궁의 역사적 건축과 현대미술의 조화가 돋보입니다.",
    exhibitions: [
      { name: "한국근대미술전", description: "한국 근대미술 거장 작품" },
      { name: "현대미술기획전", description: "덕수궁과 어우러진 현대미술" },
      { name: "석조전 특별전", description: "석조전 역사와 복원 관련 전시" }
    ],
    highlights: [
      "덕수궁 석조전과의 조화",
      "한국 근대미술 대표작",
      "덕수궁 야외 조각전",
      "도심 속 문화예술 공간"
    ],
    image: "https://www.mmca.go.kr/upload/board/2022/04/281434389990.jpg",
    popular: true
  },
  {
    id: 16,
    name: "국립항공박물관",
    nameEn: "National Aviation Museum of Korea",
    category: "박물관",
    address: "서울특별시 강서구 하늘길 124",
    lat: 37.5576,
    lng: 126.7923,
    region: "서울",
    phone: "02-6949-3700",
    website: "https://www.aviation.or.kr",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "주말·공휴일 19시까지 연장"
    },
    admission: "성인 10,000원 / 청소년 8,000원 / 어린이 6,000원",
    description: "김포국제공항 인근에 위치한 국내 최초 국립항공전문박물관. 항공의 역사와 발전, 미래 항공기술을 체험할 수 있는 복합문화공간입니다.",
    exhibitions: [
      { name: "항공역사관", description: "세계 항공 역사와 한국 항공 발전사" },
      { name: "항공산업관", description: "항공기 제작 기술과 항공 산업" },
      { name: "체험관", description: "비행 시뮬레이터, VR 체험" },
      { name: "야외전시장", description: "실물 항공기 전시" }
    ],
    highlights: [
      "실물 항공기 전시 (B-52, F-5 등)",
      "비행 시뮬레이터 체험",
      "항공우주과학 교육 프로그램",
      "김포공항 활주로 조망"
    ],
    image: "https://www.aviation.or.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 17,
    name: "국립해양박물관",
    nameEn: "National Maritime Museum",
    category: "박물관",
    address: "부산광역시 영도구 해양로301번길 45",
    lat: 35.0758,
    lng: 129.0767,
    region: "부산",
    phone: "051-309-1900",
    website: "https://www.knmm.or.kr",
    hours: {
      weekday: "09:00 - 18:00",
      weekend: "09:00 - 19:00",
      holiday: "매주 월요일 휴관",
      note: "주말 19시까지 연장"
    },
    admission: "무료",
    description: "부산 영도구에 위치한 국내 최대 해양종합박물관. 해양의 역사와 문화, 해양과학, 해양산업 등 해양에 관한 모든 것을 전시·체험할 수 있습니다.",
    exhibitions: [
      { name: "해양역사관", description: "한국 해양사와 해양 교류사" },
      { name: "해양문화관", description: "해양 신앙, 민속, 예술" },
      { name: "해양과학관", description: "해양 생태계, 해양 자원" },
      { name: "해양산업관", description: "조선, 수산, 항만 산업" }
    ],
    highlights: [
      "거대 고래 골격 전시",
      "해양 문화유산 컬렉션",
      "해양 생태계 체험관",
      "부산항 야경 조망"
    ],
    image: "https://www.knmm.or.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 18,
    name: "국립진주박물관",
    nameEn: "Jinju National Museum",
    category: "박물관",
    address: "경상남도 진주시 남강로 626",
    lat: 35.1883,
    lng: 128.0808,
    region: "경남",
    phone: "055-740-0600",
    website: "https://jinju.museum.go.kr",
    hours: {
      weekday: "09:00 - 18:00",
      weekend: "09:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "토요일 21시까지 연장 (3월~10월)"
    },
    admission: "무료",
    description: "임진왜란을 주제로 한 전문 박물관. 진주성 내에 위치하며, 임진왜란의 역사와 진주대첩의 의미를 다양한 유물과 전시를 통해 보여줍니다.",
    exhibitions: [
      { name: "임진왜란실", description: "임진왜란 역사와 진주대첩" },
      { name: "고고·미술실", description: "지역 출토 유물과 불교미술" },
      { name: "의병·민속실", description: "의병 활동과 지역 민속 문화" }
    ],
    highlights: [
      "임진왜란 관련 유물 집중 전시",
      "의기(義妓) 논개 관련 유물",
      "진주성 내 위치",
      "진주대첩 기념 전시"
    ],
    image: "https://jinju.museum.go.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 19,
    name: "호암미술관",
    nameEn: "Ho-Am Art Museum",
    category: "미술관",
    address: "경기도 용인시 처인구 포곡읍 에버랜드로 562",
    lat: 37.2755,
    lng: 127.1990,
    region: "경기",
    phone: "031-320-1801",
    website: "https://hoam.samsungfoundation.org",
    hours: {
      weekday: "10:30 - 18:00",
      weekend: "10:30 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "에버랜드 내 위치, 계절별 운영시간 변동"
    },
    admission: "성인 12,000원 / 청소년 8,000원",
    description: "삼성그룹 창업자 이병철 회장의 호를 따서 설립된 한국 전통미술 전문 미술관. 에버랜드 인근에 위치하며, 한국 전통 회화, 도자기, 불교 미술 등 뛰어난 컬렉션을 보유하고 있습니다.",
    exhibitions: [
      { name: "상설전시관", description: "한국 전통 회화·도자기·불교미술" },
      { name: "기획전시실", description: "국내외 특별 기획전" },
      { name: "야외전시장", description: "전통 조각과 정원" }
    ],
    highlights: [
      "국보·보물급 한국미술 컬렉션",
      "전통 정원 '희원'",
      "삼성 컬렉션 대표작",
      "한국 도자기 명품 컬렉션"
    ],
    image: "https://hoam.samsungfoundation.org/images/main_visual.jpg",
    popular: true
  },
  {
    id: 20,
    name: "광주시립미술관",
    nameEn: "Gwangju Museum of Art",
    category: "미술관",
    address: "광주광역시 북구 하서로 52",
    lat: 35.1881,
    lng: 126.8805,
    region: "광주",
    phone: "062-613-7100",
    website: "https://artmuse.gwangju.go.kr",
    hours: {
      weekday: "10:00 - 19:00",
      weekend: "10:00 - 19:00",
      holiday: "매주 월요일 휴관",
      note: "주말·공휴일 동일 운영"
    },
    admission: "무료 (특별전시 별도)",
    description: "광주를 대표하는 시립미술관으로, 광주비엔날레와 함께 광주를 국제적인 문화예술 도시로 만드는 데 기여하고 있습니다. 광주정신과 현대미술을 조명하는 전시를 개최합니다.",
    exhibitions: [
      { name: "광주현대미술전", description: "광주 지역 현대미술 작품" },
      { name: "국제기획전", description: "광주비엔날레 연계 기획전" },
      { name: "미디어아트전", description: "디지털 미디어 아트 전시" }
    ],
    highlights: [
      "광주비엔날레 연계 전시",
      "5·18 광주정신 현대미술",
      "지역 작가 발굴·지원",
      "국제 교류 전시"
    ],
    image: "https://artmuse.gwangju.go.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 21,
    name: "국립전주박물관",
    nameEn: "Jeonju National Museum",
    category: "박물관",
    address: "전라북도 전주시 완산구 쑥고개로 249",
    lat: 35.8089,
    lng: 127.0885,
    region: "전북",
    phone: "063-220-1000",
    website: "https://jeonju.museum.go.kr",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "토요일 21시까지 연장 (3월~12월)"
    },
    admission: "무료",
    description: "전라북도의 역사와 문화를 종합적으로 전시하는 국립박물관. 특히 백제문화와 고려청자, 조선백자 등 도자기 관련 유물이 풍부합니다.",
    exhibitions: [
      { name: "선사·고대관", description: "호남지역 선사문화와 마한·백제 유물" },
      { name: "중세·근세관", description: "고려·조선시대 전라도 역사문화" },
      { name: "도자기관", description: "고려청자·조선백자 등 명품 도자기" },
      { name: "어린이박물관", description: "어린이 체험형 전시" }
    ],
    highlights: [
      "고려청자 명품 컬렉션",
      "백제문화 유물",
      "전주 전통문화 연계 전시",
      "한지(韓紙) 문화 전시"
    ],
    image: "https://jeonju.museum.go.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 22,
    name: "서울시립미술관",
    nameEn: "Seoul Museum of Art",
    category: "미술관",
    address: "서울특별시 중구 덕수궁길 61",
    lat: 37.5649,
    lng: 126.9749,
    region: "서울",
    phone: "02-2124-8800",
    website: "https://sema.seoul.go.kr",
    hours: {
      weekday: "10:00 - 20:00",
      weekend: "10:00 - 19:00",
      holiday: "매주 월요일 휴관",
      note: "화~금 20시까지 연장 운영"
    },
    admission: "무료 (특별전시 별도)",
    description: "서울을 대표하는 시립미술관으로 정동 덕수궁 옆에 위치. 현대미술과 대중문화를 연결하는 다양한 기획전시와 교육 프로그램을 운영합니다. 본관 외에 북서울미술관, 낙원·경희궁 분관도 운영 중입니다.",
    exhibitions: [
      { name: "서울현대미술전", description: "서울과 현대미술의 관계 탐구" },
      { name: "국제교류전", description: "해외 유명 미술관 협력 전시" },
      { name: "신진작가전", description: "유망 신진 작가 발굴 전시" },
      { name: "공공미술프로젝트", description: "도시 공간과 연계한 공공미술" }
    ],
    highlights: [
      "덕수궁과 어우러진 위치",
      "SeMA 금고 - 벙커 형태의 특별전시공간",
      "북서울미술관 분관 (노원구)",
      "대중 친화적 기획전시"
    ],
    image: "https://sema.seoul.go.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 23,
    name: "국립청주박물관",
    nameEn: "Cheongju National Museum",
    category: "박물관",
    address: "충청북도 청주시 상당구 명암로 143",
    lat: 36.6676,
    lng: 127.4939,
    region: "충북",
    phone: "043-229-6300",
    website: "https://cheongju.museum.go.kr",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "토요일 21시까지 연장 (3월~12월)"
    },
    admission: "무료",
    description: "충청북도의 역사와 문화를 보여주는 국립박물관. 특히 청주가 세계 금속활자의 발상지임을 기념하는 직지(直指) 관련 전시가 핵심입니다.",
    exhibitions: [
      { name: "선사·고대관", description: "충북지역 선사문화와 고대 유물" },
      { name: "중세·근세관", description: "고려·조선시대 충북 역사문화" },
      { name: "직지관", description: "직지심체요절과 금속활자 관련 전시" },
      { name: "어린이박물관", description: "어린이 체험형 전시" }
    ],
    highlights: [
      "직지심체요절(세계기록유산) 관련 전시",
      "금속활자 인쇄 체험",
      "청주 고인쇄문화",
      "충북지역 불교문화 유물"
    ],
    image: "https://cheongju.museum.go.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 24,
    name: "국립제주박물관",
    nameEn: "Jeju National Museum",
    category: "박물관",
    address: "제주특별자치도 제주시 일주동로 17",
    lat: 33.5107,
    lng: 126.5459,
    region: "제주",
    phone: "064-720-8000",
    website: "https://jeju.museum.go.kr",
    hours: {
      weekday: "09:00 - 18:00",
      weekend: "09:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "토요일 21시까지 연장 (3월~10월)"
    },
    admission: "무료",
    description: "제주도의 독특한 역사와 문화를 전시하는 국립박물관. 탐라국의 역사, 제주의 민속문화, 해양문화 등 제주만의 정체성을 보여주는 다양한 유물을 소장하고 있습니다.",
    exhibitions: [
      { name: "탐라역사관", description: "탐라국의 역사와 문화" },
      { name: "민속·생활관", description: "제주 전통 생활문화" },
      { name: "해양문화관", description: "제주 해양문화와 교류사" },
      { name: "옥외전시장", description: "제주 돌문화와 석조 유물" }
    ],
    highlights: [
      "탐라국 유물",
      "제주 해녀 문화 전시",
      "제주 돌하르방·돌문화",
      "4·3 관련 역사 자료"
    ],
    image: "https://jeju.museum.go.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 25,
    name: "백남준아트센터",
    nameEn: "Nam June Paik Art Center",
    category: "미술관",
    address: "경기도 용인시 기흥구 백남준로 10",
    lat: 37.2847,
    lng: 127.1021,
    region: "경기",
    phone: "031-201-8500",
    website: "https://www.njpartcenter.kr",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "추석·설날 당일 휴관"
    },
    admission: "무료",
    description: "세계적인 비디오 아티스트 백남준을 기리는 아트센터. 백남준의 방대한 작품과 아카이브를 보존·전시하며, 현대미술과 미디어아트를 선도하는 공간입니다.",
    exhibitions: [
      { name: "백남준 상설전", description: "백남준의 대표 비디오 아트 작품" },
      { name: "미디어아트 기획전", description: "현대 미디어아트 특별전" },
      { name: "연구·아카이브전", description: "백남준 연구 자료와 아카이브 전시" }
    ],
    highlights: [
      "백남준 비디오 아트 대표작",
      "로봇 시리즈 작품",
      "TV 부처 등 아이코닉 작품",
      "미디어아트 체험 프로그램"
    ],
    image: "https://www.njpartcenter.kr/images/main_visual.jpg",
    popular: true
  },
  // === 추가된 박물관 (지역별 최소 2곳 이상) ===
  {
    id: 26,
    name: "국립공주박물관",
    nameEn: "Gongju National Museum",
    category: "박물관",
    address: "충청남도 공주시 관광단지길 34",
    lat: 36.4558,
    lng: 127.1164,
    region: "충남",
    phone: "041-850-6300",
    website: "https://gongju.museum.go.kr",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "토요일 21시까지 연장 (3월~12월)"
    },
    admission: "무료",
    description: "무령왕릉에서 출토된 다양한 백제 유물을 소장·전시하는 박물관. 백제 금동관, 왕과 왕비의 장신구 등 국보급 유물이 많으며, 웅진백제의 찬란한 문화를 체험할 수 있습니다.",
    exhibitions: [
      { name: "백제실", description: "무령왕릉 출토 유물 및 백제 문화" },
      { name: "선사·고대실", description: "충남지역 선사문화와 고대 유물" },
      { name: "기획전시실", description: "다양한 테마의 기획 전시" },
      { name: "야외전시장", description: "석탑, 석불 등 석조 문화재" }
    ],
    highlights: [
      "국보 제154호 무령왕 금제관식",
      "국보 제155호 무령왕비 금제관식",
      "무령왕릉 출토 유물 120점",
      "백제 금속공예 명품"
    ],
    image: "https://gongju.museum.go.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 27,
    name: "국립부여박물관",
    nameEn: "Buyeo National Museum",
    category: "박물관",
    address: "충청남도 부여군 부여읍 금성로 5",
    lat: 36.2764,
    lng: 126.9205,
    region: "충남",
    phone: "041-830-6300",
    website: "https://buyeo.museum.go.kr",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "토요일 21시까지 연장 (3월~12월)"
    },
    admission: "무료",
    description: "사비백제의 찬란한 문화유산을 전시하는 국립박물관. 부여지역에서 출토된 다양한 백제 유물을 소장하고 있으며, 백제금동대향로로 유명합니다.",
    exhibitions: [
      { name: "백제문화실", description: "사비백제 시대 유물 전시" },
      { name: "부여고고실", description: "부여지역 출토 고고 유물" },
      { name: "어린이박물관", description: "어린이 체험형 전시" },
      { name: "야외전시장", description: "부소산성 출토 석조 유물" }
    ],
    highlights: [
      "국보 제287호 백제금동대향로",
      "국보 제288호 백제창왕명석조사리감",
      "사비백제 문화유산",
      "부소산성과 낙화암 역사"
    ],
    image: "https://buyeo.museum.go.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 28,
    name: "국립춘천박물관",
    nameEn: "Chuncheon National Museum",
    category: "박물관",
    address: "강원특별자치도 춘천시 하중도길 73",
    lat: 37.8457,
    lng: 127.6304,
    region: "강원",
    phone: "033-260-1500",
    website: "https://chuncheon.museum.go.kr",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "토요일 21시까지 연장 (3월~12월)"
    },
    admission: "무료",
    description: "강원지역의 역사와 문화를 종합적으로 보여주는 국립박물관. 선사시대 유적부터 근대까지 강원도의 문화유산을 체계적으로 전시하고 있습니다.",
    exhibitions: [
      { name: "선사·고대실", description: "강원지역 선사문화와 고대 유물" },
      { name: "중세·근세실", description: "고려·조선시대 강원 역사문화" },
      { name: "어린이박물관", description: "어린이 체험형 전시" }
    ],
    highlights: [
      "춘천 중도유적 출토품",
      "강원지역 불교문화 유물",
      "설악산·오대산 역사문화",
      "어린이 체험 전시관"
    ],
    image: "https://chuncheon.museum.go.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 29,
    name: "강원도립미술관",
    nameEn: "Gangwon Provincial Art Museum",
    category: "미술관",
    address: "강원특별자치도 춘천시 강원대학길 62",
    lat: 37.8701,
    lng: 127.7445,
    region: "강원",
    phone: "033-258-6500",
    website: "https://www.gwam.or.kr",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "주말·공휴일 동일 운영"
    },
    admission: "무료 (특별전시 별도)",
    description: "강원도를 대표하는 도립미술관으로, 강원지역 작가들의 작품과 국내외 현대미술을 전시합니다. 청정 자연을 닮은 아름다운 건축물로도 유명합니다.",
    exhibitions: [
      { name: "강원현대미술전", description: "강원 지역 작가 창작 작품" },
      { name: "국내외 기획전", description: "한국 및 해외 현대미술 기획전" },
      { name: "미디어아트전", description: "자연과 기술의 융합 미디어아트" }
    ],
    highlights: [
      "강원 대표 작가 작품 컬렉션",
      "자연친화적 건축 디자인",
      "지역 예술인 발굴·지원",
      "교육·체험 프로그램"
    ],
    image: "https://www.gwam.or.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 30,
    name: "인천시립미술관",
    nameEn: "Incheon Museum of Art",
    category: "미술관",
    address: "인천광역시 중구 제물량로 232번길 27",
    lat: 37.4760,
    lng: 126.6210,
    region: "인천",
    phone: "032-440-6400",
    website: "https://www.incheon.go.kr/art",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "매월 마지막 수요일 21시까지 연장"
    },
    admission: "무료 (특별전시 별도)",
    description: "개항도시 인천의 역사적 배경을 바탕으로 한 현대미술 전문 미술관. 인천과 해외, 과거와 현재를 연결하는 다양한 전시 프로그램을 운영합니다.",
    exhibitions: [
      { name: "개항문화전", description: "인천 개항기 역사와 문화 전시" },
      { name: "현대미술기획전", description: "국내외 현대미술 특별전" },
      { name: "인천작가전", description: "인천 지역 작가 초대전" },
      { name: "국제교류전", description: "해외 미술관과의 교류 전시" }
    ],
    highlights: [
      "개항장 역사와 현대미술의 융합",
      "인천국제아트쇼 연계 전시",
      "송도 센트럴파크 인근 위치",
      "도시재생 연계 문화프로그램"
    ],
    image: "https://www.incheon.go.kr/art/images/main_visual.jpg",
    popular: true
  },
  {
    id: 31,
    name: "인천시립박물관",
    nameEn: "Incheon Metropolitan Museum",
    category: "박물관",
    address: "인천광역시 연수구 청량로 24",
    lat: 37.4185,
    lng: 126.6626,
    region: "인천",
    phone: "032-440-6500",
    website: "https://www.incheon.go.kr/museum",
    hours: {
      weekday: "09:00 - 18:00",
      weekend: "09:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "주말·공휴일 동일 운영"
    },
    admission: "무료",
    description: "인천의 역사와 문화를 종합적으로 보여주는 시립박물관. 선사시대부터 근현대까지 인천의 발전상을 다양한 유물과 자료를 통해 보여줍니다.",
    exhibitions: [
      { name: "인천역사실", description: "인천의 선사시대부터 근대까지 역사" },
      { name: "개항·근대실", description: "인천 개항과 근대화 과정" },
      { name: "민속생활실", description: "인천 지역 전통 생활문화" }
    ],
    highlights: [
      "인천 개항 관련 역사 자료",
      "강화도 역사문화 유물",
      "인천 상공업 발전사 전시",
      "어린이 역사 체험 프로그램"
    ],
    image: "https://www.incheon.go.kr/museum/images/main_visual.jpg",
    popular: true
  },
  {
    id: 32,
    name: "울산박물관",
    nameEn: "Ulsan Museum",
    category: "박물관",
    address: "울산광역시 남구 두왕로 277",
    lat: 35.5338,
    lng: 129.3109,
    region: "울산",
    phone: "052-229-4700",
    website: "https://www.ulsan.go.kr/museum",
    hours: {
      weekday: "09:00 - 18:00",
      weekend: "09:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "주말·공휴일 동일 운영"
    },
    admission: "무료",
    description: "울산의 역사와 문화, 산업을 아우르는 종합 박물관. 선사시대 대곡리 공룡발자국에서부터 현대 산업수도까지 울산의 모든 것을 보여줍니다.",
    exhibitions: [
      { name: "울산역사실", description: "선사시대부터 근대까지 울산 역사" },
      { name: "산업·경제실", description: "울산 산업화와 경제 발전사" },
      { name: "민속생활실", description: "울산 전통 생활문화와 민속" },
      { name: "어린이체험실", description: "어린이 대상 체험형 전시" }
    ],
    highlights: [
      "대곡리 공룡발자국 화석",
      "반구대 암각화(천전리 각석) 관련 전시",
      "울산 산업화 역사 자료",
      "고래 문화 전시"
    ],
    image: "https://www.ulsan.go.kr/museum/images/main_visual.jpg",
    popular: true
  },
  {
    id: 33,
    name: "울산시립미술관",
    nameEn: "Ulsan Museum of Art",
    category: "미술관",
    address: "울산광역시 남구 번영로 280",
    lat: 35.5513,
    lng: 129.3336,
    region: "울산",
    phone: "052-226-6000",
    website: "https://uma.ulsan.go.kr",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "매월 마지막 수요일 21시까지 연장"
    },
    admission: "무료 (특별전시 별도)",
    description: "울산의 젊은 에너지를 담은 현대미술관. 산업도시 울산의 이미지를 현대미술로 재해석하며, 지역 작가와 국제 작가의 작품을 아우르는 전시를 개최합니다.",
    exhibitions: [
      { name: "울산현대미술전", description: "울산 지역 작가 현대미술 작품" },
      { name: "국제기획전", description: "해외 작가 초청 기획 전시" },
      { name: "산업문화전", description: "산업도시의 문화적 가치 재발견" }
    ],
    highlights: [
      "산업도시 울산의 문화예술 공간",
      "신진 작가 발굴 프로그램",
      "독특한 산업유산 연계 전시",
      "야외 조각 공원"
    ],
    image: "https://uma.ulsan.go.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 34,
    name: "국립익산박물관",
    nameEn: "Iksan National Museum",
    category: "박물관",
    address: "전라북도 익산시 금마면 고도길 152",
    lat: 36.0203,
    lng: 127.0642,
    region: "전북",
    phone: "063-290-6300",
    website: "https://iksan.museum.go.kr",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "토요일 21시까지 연장 (3월~12월)"
    },
    admission: "무료",
    description: "백제 후기 사비시대의 문화를 보여주는 국립박물관. 익산 미륵사지와 왕궁리 유적 등에서 출토된 다양한 백제 유물을 소장·전시하고 있습니다.",
    exhibitions: [
      { name: "백제문화실", description: "익산 백제 문화유산 전시" },
      { name: "미륵사지실", description: "미륵사지 발굴 성과와 유물" },
      { name: "고고실", description: "전북지역 선사·고대 유물" }
    ],
    highlights: [
      "미륵사지 출토 국보급 유물",
      "익산 왕궁리 유적 출토품",
      "백제 불교문화 유산",
      "미륵사지 석탑 관련 전시"
    ],
    image: "https://iksan.museum.go.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 35,
    name: "국립나주박물관",
    nameEn: "Naju National Museum",
    category: "박물관",
    address: "전라남도 나주시 반남면 고분로 747",
    lat: 34.9859,
    lng: 126.6980,
    region: "전남",
    phone: "061-330-7800",
    website: "https://naju.museum.go.kr",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "토요일 21시까지 연장 (3월~12월)"
    },
    admission: "무료",
    description: "영산강 유역의 고대문화와 마한·백제 역사를 조명하는 국립박물관. 나주지역 고분군에서 출토된 다양한 유물을 전시하며, 호남 고대사의 중심지 역할을 합니다.",
    exhibitions: [
      { name: "고대영산강실", description: "영산강 유역 고대문화 유물" },
      { name: "마한·백제실", description: "마한에서 백제로 이어지는 역사" },
      { name: "고고실", description: "나주지역 선사문화와 출토 유물" }
    ],
    highlights: [
      "나주 신촌리 고분 출토 금동관",
      "영산강 유역 고대문화",
      "마한 역사 재조명",
      "반남 고분군 출토 유물"
    ],
    image: "https://naju.museum.go.kr/images/main_visual.jpg",
    popular: true
  },
  {
    id: 36,
    name: "목포자연사박물관",
    nameEn: "Mokpo Natural History Museum",
    category: "과학관",
    address: "전라남도 목포시 남농로 135",
    lat: 34.7828,
    lng: 126.3847,
    region: "전남",
    phone: "061-270-8700",
    website: "https://www.mokpo.go.kr/nature",
    hours: {
      weekday: "09:00 - 18:00",
      weekend: "09:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "주말·공휴일 동일 운영"
    },
    admission: "성인 3,000원 / 청소년 2,000원",
    description: "전라남도 목포에 위치한 국내 최대 규모의 자연사박물관. 공룡 화석, 광물, 동식물 표본 등 지구의 역사와 자연을 한눈에 볼 수 있는 다양한 전시물을 갖추고 있습니다.",
    exhibitions: [
      { name: "지구환경관", description: "지구의 탄생과 진화 과정" },
      { name: "공룡관", description: "공룡 화석과 생태 재현" },
      { name: "해양생물관", description: "서해안 해양 생태계와 생물" },
      { name: "곤충·식물관", description: "다양한 곤충과 식물 표본" }
    ],
    highlights: [
      "초대형 공룡 화석 전시",
      "다양한 광물·보석 컬렉션",
      "서해안 해양생물 특별전",
      "어린이 체험 학습 프로그램"
    ],
    image: "https://www.mokpo.go.kr/nature/images/main_visual.jpg",
    popular: true
  },
  {
    id: 37,
    name: "대전시립미술관",
    nameEn: "Daejeon Museum of Art",
    category: "미술관",
    address: "대전광역시 서구 둔산대로 155",
    lat: 36.3519,
    lng: 127.3831,
    region: "대전",
    phone: "042-270-7300",
    website: "https://www.daejeon.go.kr/art",
    hours: {
      weekday: "10:00 - 19:00",
      weekend: "10:00 - 19:00",
      holiday: "매주 월요일 휴관",
      note: "매월 마지막 수요일 21시까지 연장"
    },
    admission: "무료 (특별전시 별도)",
    description: "대전을 대표하는 시립미술관으로 과학도시 대전의 이미지를 예술로 승화한 다양한 전시를 개최합니다. 대전비엔날레의 주요 개최지이기도 합니다.",
    exhibitions: [
      { name: "대전현대미술전", description: "대전 지역 작가 현대미술" },
      { name: "과학예술융합전", description: "과학과 예술의 융합 전시" },
      { name: "국제기획전", description: "해외 작가 초청 대규모 기획전" }
    ],
    highlights: [
      "대전비엔날레 개최지",
      "과학도시 예술융합 전시",
      "엑스포공원 내 위치",
      "지역 작가 활발한 지원"
    ],
    image: "https://www.daejeon.go.kr/art/images/main_visual.jpg",
    popular: true
  },
  {
    id: 38,
    name: "경남도립미술관",
    nameEn: "Gyeongnam Provincial Museum of Art",
    category: "미술관",
    address: "경상남도 창원시 의창구 용지로 371",
    lat: 35.2458,
    lng: 128.6420,
    region: "경남",
    phone: "055-254-4600",
    website: "https://www.gyeongnam.go.kr/art",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "주말·공휴일 동일 운영"
    },
    admission: "무료 (특별전시 별도)",
    description: "경상남도를 대표하는 도립미술관. 경남 지역의 자연과 문화에서 영감을 받은 현대미술 작품을 전시하며, 지역 작가 발굴과 국제 교류 전시에 주력합니다.",
    exhibitions: [
      { name: "경남현대미술전", description: "경남 지역 작가 창작 작품" },
      { name: "국제교류전", description: "해외 작가 및 미술관 교류 전시" },
      { name: "청년작가전", description: "경남 지역 신진 작가 발굴 전시" }
    ],
    highlights: [
      "경남 지역 미술의 중심지",
      "창원 용지공원 내 위치",
      "아름다운 건축 디자인",
      "지역 예술인 네트워크"
    ],
    image: "https://www.gyeongnam.go.kr/art/images/main_visual.jpg",
    popular: true
  },
  {
    id: 39,
    name: "충북도립미술관",
    nameEn: "Chungbuk Provincial Art Museum",
    category: "미술관",
    address: "충청북도 청주시 서원구 사직대로 331",
    lat: 36.6388,
    lng: 127.4801,
    region: "충북",
    phone: "043-220-1600",
    website: "https://www.chungbuk.go.kr/art",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "토요일 21시까지 연장"
    },
    admission: "무료 (특별전시 별도)",
    description: "충청북도를 대표하는 도립미술관. 충북의 자연과 전통문화를 현대미술로 재해석한 다양한 전시를 개최하며, 지역 예술 창작 활성화에 기여하고 있습니다.",
    exhibitions: [
      { name: "충북현대미술전", description: "충북 지역 작가 작품 전시" },
      { name: "전통현대융합전", description: "전통문화와 현대미술의 융합" },
      { name: "기획초대전", description: "국내외 유명 작가 초대전" }
    ],
    highlights: [
      "청주 예술의전당 인근 위치",
      "지역 작가 집중 육성",
      "전통문화 연계 전시",
      "다양한 교육 프로그램"
    ],
    image: "https://www.chungbuk.go.kr/art/images/main_visual.jpg",
    popular: true
  },
  {
    id: 40,
    name: "제주현대미술관",
    nameEn: "Jeju Museum of Contemporary Art",
    category: "미술관",
    address: "제주특별자치도 제주시 한림읍 금악로 51",
    lat: 33.3816,
    lng: 126.2658,
    region: "제주",
    phone: "064-710-7800",
    website: "https://www.jeju.go.kr/museum/contemporary",
    hours: {
      weekday: "10:00 - 18:00",
      weekend: "10:00 - 18:00",
      holiday: "매주 월요일 휴관",
      note: "동계(11~2월) 17시 마감"
    },
    admission: "무료 (특별전시 별도)",
    description: "제주의 자연과 문화를 현대미술로 승화한 미술관. 제주의 독특한 풍광에서 영감을 받은 작품들과 국내외 현대미술 작품을 전시하며, 자연과 예술이 어우러진 공간입니다.",
    exhibitions: [
      { name: "제주자연미술전", description: "제주 자연에서 영감받은 작품" },
      { name: "현대미술기획전", description: "국내외 현대미술 특별전" },
      { name: "제주작가초대전", description: "제주 활동 작가 초대 전시" }
    ],
    highlights: [
      "제주 자연과 예술의 조화",
      "한라산 조망 가능한 위치",
      "야외 조각·설치 작품",
      "제주 돌문화 연계 전시"
    ],
    image: "https://www.jeju.go.kr/museum/contemporary/images/main_visual.jpg",
    popular: true
  }
];

// 카테고리별 필터링
const categories = [...new Set(museums.map(m => m.category))];

// 지역별 그룹
const regions = [...new Set(museums.map(m => m.region))].sort();

// 인기순 정렬
const popularMuseums = museums.filter(m => m.popular);