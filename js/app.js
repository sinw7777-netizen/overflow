const SHEET_API_URL = 'https://script.google.com/macros/s/AKfycbwsD0e-DHLpdI5nix1zTo4h08zPHnKONeXIXQAOLBGPE4nrJChJNVV19aeTsjwqLhs/exec';
const SESSION_KEY = 'transfer_prep_active_session_v3';
const USER_STORAGE_PREFIX = 'transfer_prep_user_';
const UNIFIED_PW = '12345678';

// 기본 내장 데이터베이스 (로컬 실행 폴백용) + data/universities.json 비동기 로드 시 갱신됨
let UNIV_DATA = {
  accounts: {
    'overflow7777': {
      id: 'overflow7777',
      aliases: ['overflow7777', 'overflow', '오버플로우'],
      pw: '12345678',
      name: '오버플로우 님',
      label: '1. 오버플로우 (인하·성균관·한양)',
      initialTargets: [
        {
          id: 101,
          university: '인하대',
          year: '2027',
          type: '일반편입',
          unit: '컴퓨터공학과',
          checks: [true, false, false, false],
          notes: { 0: '전적대 68학점 이수 확인 완료' }
        },
        {
          id: 102,
          university: '성균관대',
          year: '2027',
          type: '일반편입',
          unit: '소프트웨어학과',
          checks: [false, false, false, false],
          notes: {}
        },
        {
          id: 103,
          university: '한양대',
          year: '2027',
          type: '일반편입',
          unit: '컴퓨터소프트웨어학부',
          checks: [true, true, false, false],
          notes: {}
        }
      ]
    },
    'hong7777': {
      id: 'hong7777',
      aliases: ['hong7777', 'hong', '홍길동'],
      pw: '12345678',
      name: '홍길동 님',
      label: '2. 홍길동 (연세·고려·중앙)',
      initialTargets: [
        {
          id: 201,
          university: '연세대(신촌)',
          year: '2027',
          type: '일반편입',
          unit: '경영학과',
          checks: [true, true, true, false],
          notes: { 0: '2학년 수료 학점 충족, 편입논술 기출 분석 중' }
        },
        {
          id: 202,
          university: '고려대(서울)',
          year: '2027',
          type: '일반편입',
          unit: '경제학과',
          checks: [true, false, false, false],
          notes: {}
        },
        {
          id: 203,
          university: '중앙대',
          year: '2027',
          type: '일반편입',
          unit: '미디어커뮤니케이션학부',
          checks: [true, true, false, false],
          notes: {}
        }
      ]
    },
    'transfer7777': {
      id: 'transfer7777',
      aliases: ['transfer7777', 'transfer', '편입생'],
      pw: '12345678',
      name: '편입생 님',
      label: '3. 편입생 (서울·서강·경희)',
      initialTargets: [
        {
          id: 301,
          university: '서울대',
          year: '2027',
          type: '학사편입',
          unit: '컴퓨터공학부',
          checks: [true, true, true, true],
          notes: { 0: '학사학위 취득 예정 및 TEPS 정기시험 성적표 확보 완료' }
        },
        {
          id: 302,
          university: '서강대',
          year: '2027',
          type: '학사편입',
          unit: '인공지능학과',
          checks: [true, false, true, false],
          notes: {}
        },
        {
          id: 303,
          university: '경희대',
          year: '2027',
          type: '일반편입',
          unit: '소프트웨어융합학과',
          checks: [false, false, false, false],
          notes: {}
        }
      ]
    }
  },
  universityList: [
    '서울대', '연세대(신촌)', '고려대(서울)', '서강대', '성균관대', '한양대',
    '중앙대', '이화여대', '경희대', '한국외대', '서울시립대', '건국대',
    '동국대', '홍익대', '숙명여대', '국민대', '숭실대', '세종대',
    '단국대', '광운대', '인하대', '아주대', '서울과기대', '가천대',
    '경기대', '성신여대'
  ],
  sources: {
    '서울대': 'https://admission.snu.ac.kr/transfer/notice?sc=y',
    '연세대(신촌)': 'https://admission.yonsei.ac.kr/seoul/',
    '고려대(서울)': 'https://oku.korea.ac.kr/oku/cms/FR_CON/index.do?MENU_ID=1770',
    '서강대': 'https://admission.sogang.ac.kr/enter/html/transfer/notice.asp',
    '성균관대': 'https://admission.skku.edu/admission/html/transfer/notice.html',
    '한양대': 'https://go.hanyang.ac.kr/',
    '중앙대': 'https://admission.cau.ac.kr/',
    '이화여대': 'https://admission.ewha.ac.kr/',
    '경희대': 'https://iphak.khu.ac.kr/',
    '한국외대': 'https://adms.hufs.ac.kr/',
    '서울시립대': 'https://admission.uos.ac.kr/admissionNew/noticeBoard/list.do?list_id=OB1&menuid=2002004001000000000',
    '건국대': 'https://admission.konkuk.ac.kr/admission/37887/subview.do',
    '동국대': 'https://ipsi.dongguk.edu/admission/html/transfer/notice.asp',
    '홍익대': 'https://admission.hongik.ac.kr/',
    '숙명여대': 'https://admission.sookmyung.ac.kr/',
    '성신여대': 'https://ipsi.sungshin.ac.kr/',
    '국민대': 'https://admission.kookmin.ac.kr/',
    '숭실대': 'https://iphak.ssu.ac.kr/',
    '세종대': 'https://ipsi.sejong.ac.kr/',
    '단국대': 'https://ipsi.dankook.ac.kr/',
    '광운대': 'https://iphak.kw.ac.kr/help/notice_list.php?nPage=1',
    '인하대': 'https://admission.inha.ac.kr/cms/FR_CON/index.do?MENU_ID=210',
    '아주대': 'https://www.iajou.ac.kr/',
    '서울과기대': 'https://admission.seoultech.ac.kr/',
    '가천대': 'https://admission.gachon.ac.kr/admission/html/transfer/notice.asp',
    '경기대': 'https://enter.kyonggi.ac.kr/'
  },
  emblems: {
    '서울대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><path d="M22 68 L50 20 L78 68 Z" stroke="currentColor" stroke-width="3.5" fill="none"/><circle cx="50" cy="46" r="8" fill="none" stroke="currentColor" stroke-width="3"/><path d="M38 74 H62 M42 78 H58" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><text x="50" y="87" font-size="8.5" font-weight="900" text-anchor="middle" fill="currentColor" letter-spacing="1">VERITAS</text></svg>`,
    '연세대(신촌)': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><circle cx="50" cy="36" r="14" stroke="currentColor" stroke-width="4" fill="none"/><polygon points="26,74 74,74 50,48" stroke="currentColor" stroke-width="3.5" fill="none"/><path d="M42 36 H58 M50 28 V44" stroke="currentColor" stroke-width="2.5"/><text x="50" y="88" font-size="8.5" font-weight="900" text-anchor="middle" fill="currentColor">YONSEI</text></svg>`,
    '고려대(서울)': `<svg viewBox="0 0 100 100" fill="currentColor"><polygon points="50,14 82,34 72,82 50,92 28,82 18,34" stroke="currentColor" stroke-width="4" fill="none"/><path d="M36 42 Q50 32 64 42 Q60 56 50 64 Q40 56 36 42 Z" stroke="currentColor" stroke-width="3" fill="none"/><circle cx="43" cy="46" r="2.5"/><circle cx="57" cy="46" r="2.5"/><polygon points="50,52 46,57 54,57"/><text x="50" y="80" font-size="16" font-weight="900" text-anchor="middle" fill="currentColor">KU</text></svg>`,
    '서강대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><polygon points="50,20 80,78 20,78" stroke="currentColor" stroke-width="4.5" fill="none"/><path d="M40 78 L50 48 L60 78" stroke="currentColor" stroke-width="3" fill="none"/><text x="50" y="44" font-size="20" font-weight="900" text-anchor="middle" fill="currentColor">S</text><text x="50" y="90" font-size="8" font-weight="bold" text-anchor="middle" fill="currentColor">SOGANG</text></svg>`,
    '성균관대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><path d="M50 78 C35 60 22 45 32 26 C42 16 58 16 68 26 C78 45 65 60 50 78 Z" stroke="currentColor" stroke-width="3.5" fill="none"/><path d="M50 78 V38" stroke="currentColor" stroke-width="3"/><text x="50" y="89" font-size="8.5" font-weight="900" text-anchor="middle" fill="currentColor">SKKU 1398</text></svg>`,
    '한양대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><path d="M30 46 C25 25 75 25 70 46 C65 62 35 62 30 46 Z" stroke="currentColor" stroke-width="3.5" fill="none"/><text x="50" y="52" font-size="18" font-weight="900" text-anchor="middle" fill="currentColor">HY</text><text x="50" y="82" font-size="9" font-weight="bold" text-anchor="middle" fill="currentColor">HANYANG</text></svg>`,
    '중앙대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><rect x="28" y="28" width="44" height="44" rx="8" stroke="currentColor" stroke-width="4" fill="none"/><circle cx="50" cy="50" r="12" stroke="currentColor" stroke-width="3" fill="none"/><text x="50" y="88" font-size="9" font-weight="900" text-anchor="middle" fill="currentColor">CAU 1918</text></svg>`,
    '이화여대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><path d="M50 20 C54 32 46 32 50 44 C40 40 40 48 28 44 C38 52 38 60 28 66 C40 64 40 72 50 68 C46 80 54 80 50 92 C58 80 58 72 70 76 C62 68 62 60 74 56 C62 50 62 42 70 36 C58 38 58 28 50 20 Z" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="50" y="55" font-size="11" font-weight="bold" text-anchor="middle" fill="currentColor">EWHA</text></svg>`,
    '경희대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><ellipse cx="50" cy="50" rx="28" ry="18" stroke="currentColor" stroke-width="2.5" fill="none"/><ellipse cx="50" cy="50" rx="18" ry="28" stroke="currentColor" stroke-width="2.5" fill="none"/><line x1="22" y1="50" x2="78" y2="50" stroke="currentColor" stroke-width="2.5"/><text x="50" y="88" font-size="8.5" font-weight="900" text-anchor="middle" fill="currentColor">KYUNG HEE</text></svg>`,
    '한국외대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><circle cx="42" cy="40" r="8" stroke="currentColor" stroke-width="3" fill="none"/><circle cx="58" cy="40" r="8" stroke="currentColor" stroke-width="3" fill="none"/><polygon points="50,46 46,54 54,54"/><path d="M30 68 C35 58 65 58 70 68" stroke="currentColor" stroke-width="3.5" fill="none"/><text x="50" y="86" font-size="9" font-weight="900" text-anchor="middle" fill="currentColor">HUFS</text></svg>`,
    '서울시립대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><path d="M26 72 L50 26 L74 72" stroke="currentColor" stroke-width="5" stroke-linecap="round" fill="none"/><line x1="36" y1="56" x2="64" y2="56" stroke="currentColor" stroke-width="4"/><text x="50" y="88" font-size="9" font-weight="900" text-anchor="middle" fill="currentColor">UOS</text></svg>`,
    '건국대': `<svg viewBox="0 0 100 100" fill="currentColor"><polygon points="50,14 84,34 72,82 50,90 28,82 16,34" stroke="currentColor" stroke-width="4" fill="none"/><path d="M32 38 C34 54 66 54 68 38 C76 30 80 44 68 56 C60 64 40 64 32 56 C20 44 24 30 32 38 Z" stroke="currentColor" stroke-width="3" fill="none"/><text x="50" y="78" font-size="11" font-weight="900" text-anchor="middle" fill="currentColor">KONKUK</text></svg>`,
    '동국대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><path d="M36 34 C36 24 64 24 64 34 C64 46 72 52 70 66 C64 68 56 64 54 58 C50 64 40 64 36 54 Z" stroke="currentColor" stroke-width="3" fill="none"/><circle cx="44" cy="38" r="2"/><text x="50" y="86" font-size="9" font-weight="900" text-anchor="middle" fill="currentColor">DONGGUK</text></svg>`,
    '홍익대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><path d="M26 62 Q50 30 74 62 Q50 48 26 62 Z" stroke="currentColor" stroke-width="3.5" fill="none"/><line x1="50" y1="26" x2="50" y2="76" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><text x="50" y="88" font-size="9" font-weight="900" text-anchor="middle" fill="currentColor">HONGIK</text></svg>`,
    '숙명여대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><path d="M50 22 V78 M22 50 H78 M30 30 L70 70 M30 70 L70 30" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="6" fill="currentColor"/><text x="50" y="90" font-size="8.5" font-weight="bold" text-anchor="middle" fill="currentColor">SOOKMYUNG</text></svg>`,
    '국민대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><rect x="28" y="32" width="44" height="36" rx="4" stroke="currentColor" stroke-width="4" fill="none"/><path d="M28 50 H72 M50 32 V68" stroke="currentColor" stroke-width="3"/><text x="50" y="86" font-size="8.5" font-weight="900" text-anchor="middle" fill="currentColor">KOOKMIN</text></svg>`,
    '숭실대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><path d="M34 68 Q38 42 54 36 Q64 32 68 44 Q56 46 54 58 Q66 56 68 68 Z" stroke="currentColor" stroke-width="3" fill="none"/><line x1="50" y1="20" x2="50" y2="34" stroke="currentColor" stroke-width="3"/><line x1="43" y1="25" x2="57" y2="25" stroke="currentColor" stroke-width="3"/><text x="50" y="86" font-size="9" font-weight="900" text-anchor="middle" fill="currentColor">SOONGSIL</text></svg>`,
    '세종대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><circle cx="50" cy="38" r="10" stroke="currentColor" stroke-width="3.5" fill="none"/><line x1="26" y1="62" x2="74" y2="62" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><line x1="50" y1="48" x2="50" y2="76" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><text x="50" y="88" font-size="9" font-weight="900" text-anchor="middle" fill="currentColor">SEJONG</text></svg>`,
    '단국대': `<svg viewBox="0 0 100 100" fill="currentColor"><polygon points="50,14 84,34 72,82 50,90 28,82 16,34" stroke="currentColor" stroke-width="4" fill="none"/><path d="M34 40 C34 30 44 26 50 34 C56 26 66 30 66 40 C66 54 50 66 50 66 C50 66 34 54 34 40 Z" stroke="currentColor" stroke-width="3" fill="none"/><text x="50" y="80" font-size="10" font-weight="900" text-anchor="middle" fill="currentColor">DANKOOK</text></svg>`,
    '광운대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><path d="M30 64 C35 44 48 40 56 32 C62 44 72 40 70 64" stroke="currentColor" stroke-width="3.5" fill="none"/><path d="M42 42 L66 24" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><text x="50" y="84" font-size="9" font-weight="900" text-anchor="middle" fill="currentColor">KWANGWOON</text></svg>`,
    '인하대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><path d="M50 20 L78 74 L62 74 L50 50 L38 74 L22 74 Z" stroke="currentColor" stroke-width="3" fill="none"/><circle cx="50" cy="36" r="5" fill="currentColor"/><text x="50" y="88" font-size="9.5" font-weight="900" text-anchor="middle" fill="currentColor">INHA 1954</text></svg>`,
    '아주대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><polygon points="50,22 72,74 60,74 50,50 40,74 28,74" stroke="currentColor" stroke-width="3.5" fill="none"/><circle cx="50" cy="34" r="5"/><text x="50" y="88" font-size="9.5" font-weight="900" text-anchor="middle" fill="currentColor">AJOU</text></svg>`,
    '서울과기대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><polygon points="50,26 74,38 74,64 50,76 26,64 26,38" stroke="currentColor" stroke-width="3.5" fill="none"/><line x1="50" y1="26" x2="50" y2="76" stroke="currentColor" stroke-width="3"/><line x1="26" y1="38" x2="74" y2="64" stroke="currentColor" stroke-width="2.5"/><text x="50" y="90" font-size="7.5" font-weight="900" text-anchor="middle" fill="currentColor">SEOULTECH</text></svg>`,
    '가천대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><path d="M50 50 C46 36 30 36 32 48 C36 56 46 50 50 50 Z" fill="currentColor"/><path d="M50 50 C64 46 64 30 52 32 C44 36 50 46 50 50 Z" fill="currentColor"/><path d="M50 50 C54 64 70 64 68 52 C64 44 54 50 50 50 Z" fill="currentColor"/><path d="M50 50 C36 54 36 70 48 68 C56 64 50 54 50 50 Z" fill="currentColor"/><text x="50" y="86" font-size="9" font-weight="900" text-anchor="middle" fill="currentColor">GACHON</text></svg>`,
    '경기대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><polygon points="50,24 72,36 72,62 50,74 28,62 28,36" stroke="currentColor" stroke-width="3.5" fill="none"/><text x="50" y="55" font-size="14" font-weight="900" text-anchor="middle" fill="currentColor">京</text><text x="50" y="88" font-size="8.5" font-weight="900" text-anchor="middle" fill="currentColor">KYONGGI</text></svg>`,
    '성신여대': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><polygon points="50,20 54,42 76,46 56,54 52,76 44,56 22,50 42,44" stroke="currentColor" stroke-width="3" fill="none"/><text x="50" y="88" font-size="8.5" font-weight="900" text-anchor="middle" fill="currentColor">SUNGSHIN</text></svg>`,
    'default': `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="44" stroke="currentColor" stroke-width="4" fill="none"/><polygon points="50,22 82,40 50,56 18,40" stroke="currentColor" stroke-width="3.5" fill="none"/><path d="M30 46 V66 C30 76, 70 76, 70 66 V46" stroke="currentColor" stroke-width="3.5" fill="none"/><circle cx="50" cy="50" r="6" fill="currentColor"/></svg>`
  },
  specialCriteria: {
    '서울대': {
      qualification: {
        title: '지원 자격·학점',
        items: [
          { label: '지원 선발 구분', text: '학사편입학 단독 선발 (※ 일반편입학은 미선발)' },
          { label: '학위 요건', text: '국내·외 정규 대학 학사학위 취득(예정)자' },
          { label: '성적 환산 기준', text: '전적대학 전 학년 성적 평점 3.3/4.3 이상 권장' }
        ]
      },
      exam: {
        title: '시험 과목·범위',
        items: [
          { label: '1단계 서류 전형', text: '서류평가 100% 또는 학과별 전공 필답시험 평가' },
          { label: '2단계 심층 면접', text: '전공 구술고사 및 학업계획 심층 질의' }
        ]
      },
      language: {
        title: '어학·자격증',
        items: [
          { label: '공인영어 기준', text: 'TEPS 정기시험 성적표 필수 제출 (학과별 최저 기준 충족)' },
          { label: '토플(TOEFL)', text: '일부 계열에 한해 토플 IBT 성적 인정' }
        ]
      },
      schedule: {
        title: '제출 서류·일정',
        items: [
          { label: '원서 접수 기간', text: '12월 초순 서울대 입학처 온라인 접수' },
          { label: '전공 구술 면접', text: '12월 말~1월 초 학과별 세부 진행' }
        ]
      }
    }
  }
};

function getAccountsMap() {
  return (UNIV_DATA && UNIV_DATA.accounts) ? UNIV_DATA.accounts : {};
}

function getAdmissionCriteria(uni, unit, year, type) {
  if (UNIV_DATA.specialCriteria && UNIV_DATA.specialCriteria[uni]) {
    const spec = UNIV_DATA.specialCriteria[uni];
    return {
      qualification: { title: spec.qualification.title, list: spec.qualification.items },
      exam: { title: spec.exam.title, list: spec.exam.items },
      language: { title: spec.language.title, list: spec.language.items },
      schedule: { title: spec.schedule.title, list: spec.schedule.items },
      source: (UNIV_DATA.sources && UNIV_DATA.sources[uni]) || 'https://admission.snu.ac.kr'
    };
  }

  const isEngineering = /컴퓨터|소프트|인공지능|전자|기계|화학|생명|공학|수학|물리/i.test(unit);
  const examText = isEngineering 
    ? '자연계열: 편입수학(미적분·선형대수) + 편입영어 필답고사' 
    : '인문계열: 편입영어(독해·논리·어휘) 100% 필답고사';

  return {
    qualification: {
      title: '지원 자격·학점',
      list: [
        { label: '지원 구분', text: `${uni} ${type} 기준: 국내 4년제 대학 2학년(4학기) 수료(예정)자` },
        { label: '이수 학점 기준', text: '65~70학점 이상 취득 권장 (전적대학 성적 평점 2.0 이상)' }
      ]
    },
    exam: {
      title: '시험 과목·범위',
      list: [
        { label: '필답고사 구성', text: examText },
        { label: '전형 선발 방식', text: '1단계 필기 100% 선발 후 2단계 서류평가/면접 합산' }
      ]
    },
    language: {
      title: '어학·자격증',
      list: [
        { label: '공인어학 기준', text: '자체 필답고사 실시 (공인영어 제출 여부는 학과별 요강 참조)' },
        { label: '자격증 가산점', text: '기사 자격증 및 대회 수상 실적 학업계획서 반영' }
      ]
    },
    schedule: {
      title: '제출 서류·일정',
      list: [
        { label: '원서 접수 기간', text: '12월 중순 예정 (진학사/유웨이 및 입학처)' },
        { label: '필기 시험일', text: '1월 중 주말 실시 (대학별 일정 중복 확인 요망)' }
      ]
    },
    source: (UNIV_DATA.sources && UNIV_DATA.sources[uni]) || 'https://admission.inha.ac.kr'
  };
}

function getEmblemSvg(uniName) {
  if (UNIV_DATA.emblems && UNIV_DATA.emblems[uniName]) {
    return UNIV_DATA.emblems[uniName];
  }
  return UNIV_DATA.emblems ? UNIV_DATA.emblems['default'] : '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" stroke="currentColor" fill="none"/></svg>';
}

function cloneInitialTargets(accountId) {
  const accounts = getAccountsMap();
  const preset = accounts[accountId] || accounts['overflow7777'];
  return preset && preset.initialTargets ? JSON.parse(JSON.stringify(preset.initialTargets)) : [];
}

function findPresetAccount(inputId) {
  const normalized = String(inputId || '').trim().toLowerCase();
  const accounts = getAccountsMap();
  for (const key of Object.keys(accounts)) {
    const acc = accounts[key];
    const aliases = Array.isArray(acc.aliases) ? acc.aliases : [acc.id];
    if (acc.id.toLowerCase() === normalized || aliases.some(alias => String(alias).toLowerCase() === normalized)) {
      return acc;
    }
  }
  return null;
}

// 로컬 캐시 불러오기 (빠른 초기 렌더링용)
function loadLocalCacheState(accountId, accountName, accountPw) {
  try {
    const raw = localStorage.getItem(USER_STORAGE_PREFIX + accountId);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        user: { isLoggedIn: true, name: accountName, id: accountId, pw: accountPw, agreedTerms: true },
        activeTargetIndex: parsed.activeTargetIndex !== undefined ? parsed.activeTargetIndex : 0,
        targets: Array.isArray(parsed.targets) && parsed.targets.length > 0 ? parsed.targets : cloneInitialTargets(accountId)
      };
    }
  } catch (e) {
    console.warn('로컬 캐시 파싱 실패');
  }
  return {
    user: { isLoggedIn: true, name: accountName, id: accountId, pw: accountPw, agreedTerms: true },
    activeTargetIndex: 0,
    targets: cloneInitialTargets(accountId)
  };
}

let appState = {
  user: null,
  activeTargetIndex: 0,
  targets: []
};

let syncStatusText = 'Google Sheets 실시간 연동됨';
let syncTimer = null;

// Google Sheets API(GET)로 계정 로그인 및 데이터 조회
async function fetchAccountFromSheet(canonicalId, pw) {
  const url = `${SHEET_API_URL}?id=${encodeURIComponent(canonicalId)}&pw=${encodeURIComponent(pw)}&_t=${Date.now()}`;
  const response = await fetch(url, { method: 'GET', redirect: 'follow' });
  if (!response.ok) throw new Error('네트워크 응답 오류');
  return await response.json();
}

// Google Sheets API(POST)로 현재 계정의 목표 대학·체크리스트·메모 실시간 저장
async function pushStateToSheet() {
  if (!isLoggedIn() || !appState.user.id || !appState.user.pw) return;
  syncStatusText = '시트 동기화 중...';
  try {
    const payload = {
      id: appState.user.id,
      pw: appState.user.pw,
      data: {
        activeTargetIndex: appState.activeTargetIndex,
        targets: appState.targets
      }
    };
    const response = await fetch(SHEET_API_URL, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (result && result.ok) {
      syncStatusText = 'Google Sheets 동기화 완료';
    } else {
      syncStatusText = '시트 저장 확인 필요';
    }
  } catch (err) {
    console.warn('Google Sheets 동기화 실패:', err);
    syncStatusText = '오프라인 로컬 저장됨';
  }
}

function scheduleSheetSync() {
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    pushStateToSheet();
  }, 400);
}

// 수동으로 Google Sheets의 최신 데이터를 다시 불러오기
async function refreshFromGoogleSheet() {
  if (!isLoggedIn()) return;
  showToast('구글 시트에서 최신 데이터를 불러오는 중...');
  try {
    const res = await fetchAccountFromSheet(appState.user.id, appState.user.pw);
    if (res && res.ok) {
      if (res.data && Array.isArray(res.data.targets)) {
        appState.targets = res.data.targets;
        appState.activeTargetIndex = res.data.activeTargetIndex !== undefined ? res.data.activeTargetIndex : 0;
      }
      saveLocalOnly();
      syncStatusText = 'Google Sheets 최신 동기화 완료';
      renderScreen();
      showToast('구글 시트 데이터와 동기화되었습니다!');
    } else {
      showToast(res.message || '시트 데이터 조회에 실패했습니다.');
    }
  } catch (e) {
    showToast('네트워크 오류로 시트에 연결하지 못했습니다.');
  }
}

function restoreSessionAfterInit() {
  try {
    const savedSession = JSON.parse(localStorage.getItem(SESSION_KEY) || '{}');
    if (savedSession.currentUserId && savedSession.currentUserPw) {
      const cachedName = savedSession.currentUserName || (findPresetAccount(savedSession.currentUserId)?.name) || (savedSession.currentUserId + ' 님');
      appState = loadLocalCacheState(savedSession.currentUserId, cachedName, savedSession.currentUserPw);
      renderScreen();

      // 백그라운드에서 Google Sheets 최신 데이터로 동기화
      fetchAccountFromSheet(savedSession.currentUserId, savedSession.currentUserPw)
        .then(res => {
          if (res && res.ok && isLoggedIn() && appState.user.id === savedSession.currentUserId) {
            appState.user.name = res.user.name || cachedName;
            if (res.data && Array.isArray(res.data.targets) && res.data.targets.length > 0) {
              appState.targets = res.data.targets;
              appState.activeTargetIndex = res.data.activeTargetIndex !== undefined ? res.data.activeTargetIndex : 0;
            }
            saveLocalOnly();
            syncStatusText = 'Google Sheets 실시간 연동됨';
            renderScreen();
          }
        })
        .catch(() => {
          syncStatusText = '로컬 캐시 모드';
        });
      return;
    }
  } catch (e) {
    console.warn('세션 복원 실패');
  }
  appState = { user: null, activeTargetIndex: 0, targets: cloneInitialTargets('overflow7777') };
}

function renderPresetAccountButtons() {
  const listEl = document.getElementById('presetAccountBtnList');
  if (!listEl) return;
  const accounts = getAccountsMap();
  const keys = Object.keys(accounts);
  if (!keys.length) return;

  listEl.innerHTML = keys.map((key, idx) => {
    const acc = accounts[key];
    const labelText = acc.label || `${idx + 1}. ${acc.name} (${acc.id})`;
    return `<button type="button" class="btn secondary small" onclick="quickDemoLogin('${escapeHtml(acc.id)}')">${escapeHtml(labelText)}</button>`;
  }).join('');
}

let currentPage = 'home';
let activeCategoryKey = 'qualification';
const years = Array.from({ length: 11 }, (_, i) => String(2020 + i));

function isLoggedIn() {
  return Boolean(appState.user && appState.user.isLoggedIn);
}

function saveLocalOnly() {
  if (isLoggedIn() && appState.user.id) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({
      currentUserId: appState.user.id,
      currentUserPw: appState.user.pw,
      currentUserName: appState.user.name
    }));
    localStorage.setItem(USER_STORAGE_PREFIX + appState.user.id, JSON.stringify({
      activeTargetIndex: appState.activeTargetIndex,
      targets: appState.targets
    }));
  } else {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ currentUserId: null }));
  }
}

// 로컬 저장 + Google Sheets 클라우드 동기화
function persist() {
  saveLocalOnly();
  if (isLoggedIn()) {
    scheduleSheetSync();
  }
}

function showToast(msg = '저장되었습니다.') {
  const el = document.getElementById('toastMsg');
  if (!el) return;
  el.style.zIndex = '250';
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2200);
}

function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function getCurrentTarget() {
  if (!isLoggedIn()) return null;
  if (appState.activeTargetIndex === null || appState.activeTargetIndex === undefined) return null;
  if (!appState.targets.length) return null;
  if (appState.activeTargetIndex < 0 || appState.activeTargetIndex >= appState.targets.length) return null;
  return appState.targets[appState.activeTargetIndex];
}

function calcTargetProgress(target) {
  if (!target || !target.checks) return 0;
  return Math.round(target.checks.filter(Boolean).length / 4 * 100);
}

function navigateTo(p) {
  currentPage = p;
  renderScreen();
  document.getElementById('appScreen').scrollTo({ top: 0, behavior: 'smooth' });
}

function createTitlebar(title, step = '', showBack = true) {
  const backBtn = showBack ? `<button class="btn ghost small" style="padding:4px 8px;margin-right:8px;font-size:16px" onclick="handleBackAction()">←</button>` : '';
  const stepBadge = step ? `<span style="font-size:11px;font-weight:700;color:var(--ink-400)">${step}</span>` : '';
  return `<div style="display:flex;align-items:center;margin-bottom:14px;min-height:30px">${backBtn}<h2 style="flex:1;margin:0;font-size:18px">${title}</h2>${stepBadge}</div>`;
}

function handleBackAction() {
  if (currentPage === 'detail') navigateTo('list');
  else if (currentPage === 'list' || currentPage === 'check' || currentPage === 'search') navigateTo('home');
  else navigateTo('home');
}

/* =========================================================
   로그인/인증 인터랙션 함수 (Google Sheets API 실시간 연동)
   ========================================================= */
function renderHeaderAuth() {
  const container = document.getElementById('headerAuthArea');
  if (!container) return;

  if (isLoggedIn()) {
    container.innerHTML = `
      <div class="user-profile-chip" onclick="handleUserLogoutPrompt()" title="클릭하여 로그아웃 또는 계정 전환">
        <span class="user-dot"></span>
        <span>${escapeHtml(appState.user.name)}</span>
      </div>
    `;
  } else {
    container.innerHTML = `
      <button class="btn-login-header" onclick="openLoginModal()">로그인</button>
    `;
  }
}

function openLoginModal() {
  renderPresetAccountButtons();
  document.getElementById('loginOverlay').classList.add('show');
}

function closeLoginModal() {
  document.getElementById('loginOverlay').classList.remove('show');
}

async function processSheetLogin(rawId, pwInput) {
  const preset = findPresetAccount(rawId);
  const queryId = preset ? preset.id : rawId;

  showToast('구글 시트 계정 인증 및 데이터 불러오는 중...');
  try {
    const res = await fetchAccountFromSheet(queryId, pwInput);
    if (!res || !res.ok) {
      if (preset && pwInput === preset.pw) {
        appState = loadLocalCacheState(preset.id, preset.name, pwInput);
        saveLocalOnly();
        syncStatusText = '시트 행 미등록 (로컬 모드)';
        closeLoginModal();
        renderScreen();
        showToast(`${preset.name} 로컬 모드로 로그인됨 (시트 행을 확인하세요)`);
        return;
      }
      showToast((res && res.message) ? res.message : '아이디 또는 비밀번호가 일치하지 않습니다.');
      return;
    }

    const userId = res.user.id;
    const userName = res.user.name || (preset ? preset.name : userId + ' 님');
    let targets = [];
    let activeIdx = 0;
    let isFirstInit = false;

    if (res.data && Array.isArray(res.data.targets) && res.data.targets.length > 0) {
      targets = res.data.targets;
      activeIdx = res.data.activeTargetIndex !== undefined ? res.data.activeTargetIndex : 0;
    } else {
      // 시트의 D열(data_json)이 비어있는 최초 로그인 시 기본 대학 데이터 세팅 후 시트에 저장
      targets = cloneInitialTargets(userId);
      activeIdx = 0;
      isFirstInit = true;
    }

    appState = {
      user: { isLoggedIn: true, name: userName, id: userId, pw: pwInput, agreedTerms: true },
      activeTargetIndex: activeIdx,
      targets: targets
    };

    saveLocalOnly();
    if (isFirstInit) {
      await pushStateToSheet();
    }

    syncStatusText = 'Google Sheets 실시간 연동됨';
    closeLoginModal();
    renderScreen();
    showToast(`${userName} 계정으로 로그인되었습니다!`);
  } catch (err) {
    console.error('Google Sheets 연결 오류:', err);
    if (preset && pwInput === preset.pw) {
      appState = loadLocalCacheState(preset.id, preset.name, pwInput);
      saveLocalOnly();
      syncStatusText = '오프라인 로컬 모드 (시트 권한 확인 필요)';
      closeLoginModal();
      renderScreen();
      showToast(`${preset.name} 로컬 모드로 로그인되었습니다.`);
    } else {
      showToast('구글 시트 연결 실패: 배포 권한(모든 사용자)을 확인해 주세요.');
    }
  }
}

async function executeLogin() {
  const idInput = document.getElementById('loginId').value.trim();
  const pwInput = document.getElementById('loginPw').value.trim();
  const agree = document.getElementById('loginAgree').checked;

  if (!agree) {
    showToast('개인정보 처리약관에 동의해 주세요.');
    return;
  }

  if (!idInput || !pwInput) {
    showToast('아이디와 비밀번호를 모두 입력해 주세요.');
    return;
  }

  await processSheetLogin(idInput, pwInput);
}

async function quickDemoLogin(targetId = 'overflow7777') {
  const agreeEl = document.getElementById('loginAgree');
  if (agreeEl && !agreeEl.checked) {
    agreeEl.checked = true;
  }
  const accounts = getAccountsMap();
  const matchedAccount = findPresetAccount(targetId) || accounts['overflow7777'];
  const loginId = matchedAccount ? matchedAccount.id : targetId;
  const loginPw = (matchedAccount && matchedAccount.pw) ? matchedAccount.pw : UNIFIED_PW;

  document.getElementById('loginId').value = loginId;
  document.getElementById('loginPw').value = loginPw;

  await processSheetLogin(loginId, loginPw);
}

function handleUserLogoutPrompt() {
  if (confirm(`현재 '${appState.user.name}' (${appState.user.id}) 계정으로 로그인되어 있습니다.\n로그아웃하시겠습니까?`)) {
    appState.user = null;
    saveLocalOnly();
    renderScreen();
    showToast('로그아웃되었습니다.');
  }
}

function renderLoginRequiredBox(desc = '로그인 후 나만의 목표 대학과 편입 준비 현황을 확인하실 수 있습니다.') {
  return `
  <div class="login-lock-card">
    <div class="login-lock-icon">🔒</div>
    <h3>로그인이 필요한 서비스입니다</h3>
    <p>${desc}</p>
    <button class="btn" style="max-width:220px;margin:0 auto" onclick="openLoginModal()">로그인하고 내 정보 보기</button>
  </div>`;
}

function renderScreen() {
  renderHeaderAuth();

  document.querySelectorAll('.nav-tab-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.page === (currentPage === 'detail' ? 'list' : currentPage));
  });
  
  const screen = document.getElementById('appScreen');
  if (currentPage === 'home') {
    screen.innerHTML = renderHome();
    if (isLoggedIn()) setupCardDnD();
  }
  if (currentPage === 'search') screen.innerHTML = renderSearch();
  if (currentPage === 'list') screen.innerHTML = renderList();
  if (currentPage === 'detail') screen.innerHTML = renderDetail();
  if (currentPage === 'check') screen.innerHTML = renderCheck();
  if (currentPage === 'profile') screen.innerHTML = renderProfile();
}

/* =========================================================
   1. 홈 화면 (Home)
   ========================================================= */
function renderHome() {
  if (!isLoggedIn()) {
    return `
    <div class="eyebrow">DASHBOARD · TRANSFER ASSISTANT</div>
    <h1>편입 준비,<br>AI 비서와 완벽하게.</h1>
    <p class="sub">로그인하시면 설정한 목표 대학의 전형 조건과 체크리스트를 한눈에 관리할 수 있습니다.</p>
    
    <div class="banner-action">
      <h2>맞춤형 편입 준비 시작하기</h2>
      <p>Google Sheets 클라우드 DB와 실시간 동기화되어 PC와 모바일 어디서나 동일한 데이터를 불러옵니다.</p>
      <button class="btn" onclick="openLoginModal()">로그인하여 내 대학 불러오기 →</button>
    </div>

    ${renderLoginRequiredBox('비로그인 상태에서는 저장된 목표 대학과 우선순위, 퀵메뉴 정보가 표시되지 않습니다.')}`;
  }

  const target = getCurrentTarget();
  const top3 = appState.targets.slice(0, 3);
  const badgesHtml = top3.map((t, idx) => `
    <div class="rank-pill-item ${appState.activeTargetIndex === idx ? 'active' : ''}" onclick="selectTargetByRank(${idx})">
      <span><b>${idx + 1}순위</b> ${escapeHtml(t.university)}</span>
      <small>${appState.activeTargetIndex === idx ? '선택됨 · 진행률 ' : '진행률 '}${calcTargetProgress(t)}%</small>
    </div>
  `).join('');

  const quickMenuSection = target ? `
    <div class="section-title-row">
      <div style="display:flex;align-items:center;gap:8px">
        <div class="mini-emblem-badge">
          ${getEmblemSvg(target.university)}
        </div>
        <h3 style="margin:0">현재 선택: ${escapeHtml(target.university)}</h3>
      </div>
      <span class="section-tag">QUICK MENU</span>
    </div>

    <div class="tile-grid">
      <button class="quick-tile" onclick="openCategoryView('qualification')">
        <div>
          <div class="title">지원 자격·학점</div>
          <div class="desc">수료 학점 요건 확인</div>
        </div>
        <div class="arrow">조회 →</div>
      </button>
      <button class="quick-tile" onclick="openCategoryView('exam')">
        <div>
          <div class="title">시험 과목·범위</div>
          <div class="desc">필기·서류 전형 요소</div>
        </div>
        <div class="arrow">조회 →</div>
      </button>
      <button class="quick-tile" onclick="openCategoryView('language')">
        <div>
          <div class="title">어학·자격증</div>
          <div class="desc">공인영어 및 가산점</div>
        </div>
        <div class="arrow">조회 →</div>
      </button>
      <button class="quick-tile" onclick="openCategoryView('schedule')">
        <div>
          <div class="title">제출 서류·일정</div>
          <div class="desc">원서 접수 및 일정표</div>
        </div>
        <div class="arrow">조회 →</div>
      </button>
    </div>
  ` : '';

  return `
  <div class="eyebrow">WELCOME BACK, ${escapeHtml(appState.user.name)}</div>
  <h1>편입 준비,<br>AI 비서와 완벽하게.</h1>
  <p class="sub">다중 목표 대학의 전형 조건을 한눈에 비교하고 관리하세요.</p>
  
  <div class="banner-action">
    <h2>새로운 목표 대학 추가하기</h2>
    <p>26개 주요 대학 중 목표를 선택하면 AI가 입학처 공지를 탐색해 필요한 준비 요건을 구성합니다.</p>
    <button class="btn" onclick="navigateTo('search')">+ 목표 대학 추가 / 요강 탐색 →</button>
  </div>

  <!-- 가로 전체로 확장된 우선순위 카드 -->
  <div class="priority-full-box">
    <div class="lbl-row">
      <span class="lbl">우선순위 목표 대학</span>
      <span class="hint">대학 탭 시 선택 · 다시 누르면 선택 해제</span>
    </div>
    <div class="rank-pills">
      ${badgesHtml || '<div style="font-size:12px;color:var(--ink-400);padding:6px 0">등록된 목표 대학이 없습니다.</div>'}
    </div>
  </div>

  ${quickMenuSection}

  <div class="section-title-row" style="margin-top:24px">
    <div>
      <h3 style="margin-bottom:2px">나의 목표 대학 (${appState.targets.length}곳)</h3>
      <span style="font-size:11px;color:var(--ink-500)">우측 핸들(≡)을 눌러 순위를 위아래로 변경하세요.</span>
    </div>
    <button class="btn small secondary" onclick="navigateTo('search')">+ 추가</button>
  </div>

  <div id="targetListWrapper">
    ${appState.targets.map((t, idx) => `
      <div class="target-card ${appState.activeTargetIndex === idx ? 'active-card' : ''}" data-index="${idx}">
        <div class="target-card-header">
          <div style="display:flex;align-items:center;gap:6px">
            <span class="priority-tag p${idx + 1}">${idx + 1}순위</span>
            <span style="font-size:12px;font-weight:700;color:var(--primary)">진행률 ${calcTargetProgress(t)}%</span>
            ${Object.values(t.notes || {}).filter(v => String(v || '').trim()).length > 0 ? `<span style="font-size:11px;font-weight:600;color:var(--ink-500);background:var(--soft);padding:2px 6px;border-radius:4px">메모 ${Object.values(t.notes || {}).filter(v => String(v || '').trim()).length}건</span>` : ''}
          </div>
          <div class="drag-handle" title="순서 변경">≡</div>
        </div>
        <b style="font-size:15.5px;color:var(--ink-900)">${escapeHtml(t.university)} · ${escapeHtml(t.unit)}</b>
        <p class="sub" style="margin:4px 0 10px">${escapeHtml(t.year)}학년도 · ${escapeHtml(t.type)}</p>
        <div class="card-actions">
          <button class="btn small ${appState.activeTargetIndex === idx ? 'ghost' : 'secondary'}" onclick="selectTargetByRank(${idx})">
            ${appState.activeTargetIndex === idx ? '✓ 현재 선택됨 (해제)' : '이 대학 선택'}
          </button>
          <button class="btn small secondary" onclick="jumpToChecklist(${idx})">체크리스트</button>
          <button class="btn small danger btn-del-compact" onclick="deleteTargetItem(${idx})">삭제</button>
        </div>
      </div>
    `).join('')}
  </div>`;
}

function selectTargetByRank(idx) {
  if (appState.activeTargetIndex === idx) {
    appState.activeTargetIndex = null;
    persist();
    renderScreen();
    showToast('대학 선택이 해제되었습니다.');
  } else {
    appState.activeTargetIndex = idx;
    persist();
    renderScreen();
    showToast(`${idx + 1}순위 대학(${appState.targets[idx].university})이 선택되었습니다.`);
  }
}

function jumpToChecklist(idx) {
  appState.activeTargetIndex = idx;
  persist();
  navigateTo('check');
}

function deleteTargetItem(idx) {
  if (confirm(`'${appState.targets[idx].university}' 목표를 삭제하시겠습니까?`)) {
    const wasSelected = appState.activeTargetIndex === idx;
    appState.targets.splice(idx, 1);
    if (wasSelected || appState.activeTargetIndex >= appState.targets.length) {
      appState.activeTargetIndex = null;
    }
    persist();
    renderScreen();
    showToast('목표 대학이 삭제되었습니다.');
  }
}

function openCategoryView(key) {
  activeCategoryKey = key;
  navigateTo('detail');
}

/* =========================================================
   드래그 앤 드롭 순서 변경
   ========================================================= */
function setupCardDnD() {
  const container = document.getElementById('targetListWrapper');
  if (!container) return;

  const cards = container.querySelectorAll('.target-card');
  let draggedCard = null;
  let sourceIdx = -1;

  cards.forEach(card => {
    const handle = card.querySelector('.drag-handle');
    if (!handle) return;

    handle.addEventListener('mousedown', () => { card.setAttribute('draggable', 'true'); });
    card.addEventListener('dragstart', (e) => {
      draggedCard = card;
      sourceIdx = parseInt(card.dataset.index, 10);
      card.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    });
    card.addEventListener('dragend', () => {
      card.classList.remove('dragging');
      card.setAttribute('draggable', 'false');
      cards.forEach(c => c.classList.remove('drag-over'));
    });
    card.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      if (card !== draggedCard) {
        cards.forEach(c => c.classList.remove('drag-over'));
        card.classList.add('drag-over');
      }
    });
    card.addEventListener('drop', (e) => {
      e.preventDefault();
      const targetIdx = parseInt(card.dataset.index, 10);
      if (draggedCard && sourceIdx !== targetIdx) {
        swapTargetPriority(sourceIdx, targetIdx);
      }
    });

    let isTouchActive = false;
    handle.addEventListener('touchstart', (e) => {
      isTouchActive = true;
      draggedCard = card;
      sourceIdx = parseInt(card.dataset.index, 10);
      card.classList.add('dragging');
    }, { passive: true });

    handle.addEventListener('touchmove', (e) => {
      if (!isTouchActive) return;
      const touchY = e.touches[0].clientY;
      const elBelow = document.elementFromPoint(e.touches[0].clientX, touchY);
      const cardBelow = elBelow ? elBelow.closest('.target-card') : null;
      cards.forEach(c => c.classList.remove('drag-over'));
      if (cardBelow && cardBelow !== draggedCard) {
        cardBelow.classList.add('drag-over');
      }
    }, { passive: true });

    handle.addEventListener('touchend', (e) => {
      if (!isTouchActive) return;
      isTouchActive = false;
      card.classList.remove('dragging');
      const touch = e.changedTouches[0];
      const elBelow = document.elementFromPoint(touch.clientX, touch.clientY);
      const cardBelow = elBelow ? elBelow.closest('.target-card') : null;
      cards.forEach(c => c.classList.remove('drag-over'));
      if (cardBelow && cardBelow !== draggedCard) {
        const targetIdx = parseInt(cardBelow.dataset.index, 10);
        swapTargetPriority(sourceIdx, targetIdx);
      }
    });
  });
}

function swapTargetPriority(from, to) {
  const currentActiveId = appState.activeTargetIndex !== null ? appState.targets[appState.activeTargetIndex]?.id : null;
  const item = appState.targets.splice(from, 1)[0];
  appState.targets.splice(to, 0, item);

  if (currentActiveId) {
    const newIdx = appState.targets.findIndex(t => t.id === currentActiveId);
    appState.activeTargetIndex = newIdx !== -1 ? newIdx : null;
  }

  persist();
  renderScreen();
  showToast(`목표 순위가 재설정되었습니다. (1순위: ${appState.targets[0].university})`);
}

/* =========================================================
   2. 대학 추가 및 서울대 전용 UX (Search)
   ========================================================= */
function renderSearch() {
  if (!isLoggedIn()) {
    return `${createTitlebar('목표 대학 추가 / AI 탐색', '', true)}${renderLoginRequiredBox('목표 대학을 추가하고 AI 요강 분석을 이용하려면 먼저 로그인해 주세요.')}`;
  }

  const uList = UNIV_DATA.universityList || [];
  return `
  ${createTitlebar('목표 대학 추가 / AI 탐색', '1 / 4', true)}
  <div class="progress-track" style="margin-bottom:16px"><div class="progress-fill" style="width:25%"></div></div>
  
  <h1 style="font-size:21px">목표 대학을 선택하면<br>AI가 최신 요강을 분석합니다.</h1>
  <p class="sub">26개 주요 대학 입학처 공지를 스캔해 전형 조건을 자동 추출합니다.</p>
  
  <label for="selUni">목표 대학 (수도권 주요 26개교)</label>
  <select id="selUni" onchange="handleUniSelection(this.value)">
    <option value="">대학을 선택하세요</option>
    ${uList.map(u => `<option value="${u}">${u}</option>`).join('')}
  </select>

  <div class="notice-banner" id="bannerSnu">
    ⚠️ <strong>서울대학교 지원 안내:</strong> 서울대학교는 <strong>일반편입학을 선발하지 않으며</strong>, 학사편입학만 선발합니다. 편입 전형이 '학사편입'으로 자동 고정되었습니다.
  </div>

  <label for="selYear">모집연도</label>
  <select id="selYear">
    ${years.map(y => `<option ${y === '2027' ? 'selected' : ''}>${y}학년도</option>`).join('')}
  </select>

  <label for="selType">편입 전형</label>
  <select id="selType">
    <option value="일반편입" id="optGeneral">일반편입</option>
    <option value="학사편입" id="optBachelor">학사편입</option>
    <option value="특별전형" id="optSpecial">특별전형 (재직자/농어촌 등)</option>
  </select>

  <label for="inputUnit">목표 모집단위(학과)</label>
  <input id="inputUnit" type="text" placeholder="예: 컴퓨터공학과 / 인공지능소프트웨어학과">

  <div class="tip-box" style="margin-top:16px">
    🤖 <strong>AI 비서 요강 탐색:</strong> 공식 입학처 편입학 공지사항과 모집요강 PDF를 가상 스캔하여 자격·시험·어학·서류 일정을 정형 데이터로 생성합니다.
  </div>

  <div class="card-actions" style="margin-top:20px">
    <button class="btn secondary" onclick="navigateTo('home')">취소</button>
    <button class="btn" onclick="executeAiScan()">🤖 AI 요강 탐색 & 추가 →</button>
  </div>`;
}

function handleUniSelection(val) {
  const banner = document.getElementById('bannerSnu');
  const typeSelect = document.getElementById('selType');
  const optGeneral = document.getElementById('optGeneral');

  if (val === '서울대') {
    banner.classList.add('show');
    optGeneral.disabled = true;
    optGeneral.textContent = '일반편입 (서울대 미선발)';
    typeSelect.value = '학사편입';
  } else {
    banner.classList.remove('show');
    optGeneral.disabled = false;
    optGeneral.textContent = '일반편입';
  }
}

function executeAiScan() {
  const uni = document.getElementById('selUni').value;
  const year = document.getElementById('selYear').value.replace('학년도', '');
  const type = document.getElementById('selType').value;
  const unit = document.getElementById('inputUnit').value.trim();

  if (!uni || !year || !type || !unit) {
    showToast('대학, 연도, 전형, 학과를 모두 입력해주세요.');
    return;
  }

  const overlay = document.getElementById('aiOverlay');
  const bar = document.getElementById('aiModalBar');
  const heading = document.getElementById('aiModalHeading');
  const detail = document.getElementById('aiModalDetail');

  overlay.classList.add('show');
  bar.style.width = '30%';
  heading.textContent = `[${uni}] 입학처 공지 스캔 중...`;
  detail.textContent = `최신 편입학 모집요강 문서를 탐색하고 있습니다.`;

  setTimeout(() => {
    bar.style.width = '70%';
    heading.textContent = `전형 조건 테이블 파싱 중...`;
    detail.textContent = `${unit} (${type}) 지원 자격 및 시험 과목을 추출합니다.`;
  }, 750);

  setTimeout(() => {
    bar.style.width = '100%';
    heading.textContent = `분석 완료!`;
    detail.textContent = `성공적으로 목표 대학 준비 목록에 추가되었습니다.`;
  }, 1450);

  setTimeout(() => {
    overlay.classList.remove('show');
    bar.style.width = '0%';

    appState.targets.push({
      id: Date.now(),
      university: uni,
      year: year,
      type: type,
      unit: unit,
      checks: [false, false, false, false],
      notes: {}
    });
    appState.activeTargetIndex = appState.targets.length - 1;
    persist();
    navigateTo('list');
    showToast(`'${uni}' 요강이 등록되었습니다.`);
  }, 1950);
}

/* =========================================================
   3. 요강안내 요약 목록 (List)
   ========================================================= */
function renderList() {
  if (!isLoggedIn()) {
    return `${createTitlebar('편입 요강안내', '', true)}${renderLoginRequiredBox('등록한 목표 대학의 전형 요강과 세부 기준을 열람하려면 로그인해 주세요.')}`;
  }

  if (!appState.targets.length) {
    return `${createTitlebar('편입 요강안내', '2 / 4', true)}<div class="guide-card"><p>등록된 목표 대학이 없습니다.</p><button class="btn" style="margin-top:12px" onclick="navigateTo('search')">+ 목표 대학 추가</button></div>`;
  }

  const target = getCurrentTarget() || appState.targets[0];
  const activeIdx = getCurrentTarget() ? appState.activeTargetIndex : 0;
  const data = getAdmissionCriteria(target.university, target.unit, target.year, target.type);

  return `
  ${createTitlebar('편입 요강안내', '2 / 4', true)}
  <div class="progress-track" style="margin-bottom:14px"><div class="progress-fill" style="width:50%"></div></div>

  <div class="tab-scroll-wrap">
    ${appState.targets.map((t, idx) => `
      <button class="pill-tab ${activeIdx === idx ? 'active' : ''}" onclick="selectTargetForSubPage(${idx})">
        ${idx + 1}순위: ${escapeHtml(t.university)}
      </button>
    `).join('')}
  </div>

  <div class="guide-card" style="background:#ffffff">
    <b style="font-size:16px;color:var(--ink-900)">${escapeHtml(target.university)} · ${escapeHtml(target.unit)}</b>
    <p class="sub" style="margin:4px 0 6px">${escapeHtml(target.year)}학년도 · ${escapeHtml(target.type)}</p>
    <div style="font-size:11.5px;color:var(--primary);word-break:break-all">
      🔗 입학처 공식 링크: <a href="${data.source}" target="_blank" style="color:var(--primary);font-weight:700;text-decoration:underline">${data.source}</a>
    </div>
  </div>

  <p class="sub" style="margin-top:16px">AI 비서가 추출한 세부 기준을 영역별로 확인하세요.</p>

  <div class="tile-grid" style="grid-template-columns:1fr;gap:10px">
    <button class="quick-tile" style="min-height:76px" onclick="openCategoryViewForIdx(${activeIdx}, 'qualification')">
      <div>
        <div class="title">지원 자격·학점</div>
        <div class="desc">수료 학점 요건 및 전적대 성적 평점 기준</div>
      </div>
      <div class="arrow">상세 보기 →</div>
    </button>
    <button class="quick-tile" style="min-height:76px" onclick="openCategoryViewForIdx(${activeIdx}, 'exam')">
      <div>
        <div class="title">시험 과목·범위</div>
        <div class="desc">필답고사 과목, 배점 및 전형 방식</div>
      </div>
      <div class="arrow">상세 보기 →</div>
    </button>
    <button class="quick-tile" style="min-height:76px" onclick="openCategoryViewForIdx(${activeIdx}, 'language')">
      <div>
        <div class="title">어학·자격증</div>
        <div class="desc">공인어학성적 요건 및 가산점 인정 기준</div>
      </div>
      <div class="arrow">상세 보기 →</div>
    </button>
    <button class="quick-tile" style="min-height:76px" onclick="openCategoryViewForIdx(${activeIdx}, 'schedule')">
      <div>
        <div class="title">제출 서류·일정</div>
        <div class="desc">원서 접수 기간 및 필수 서류 제출 일정</div>
      </div>
      <div class="arrow">상세 보기 →</div>
    </button>
  </div>

  <div class="card-actions" style="margin-top:20px">
    <button class="btn secondary" onclick="navigateTo('search')">+ 목표 추가</button>
    <button class="btn" onclick="jumpToChecklist(${activeIdx})">체크리스트 확인 →</button>
  </div>`;
}

function selectTargetForSubPage(idx) {
  appState.activeTargetIndex = idx;
  persist();
  renderScreen();
}

function openCategoryViewForIdx(idx, key) {
  appState.activeTargetIndex = idx;
  activeCategoryKey = key;
  persist();
  navigateTo('detail');
}

/* =========================================================
   4. 세부 기준 상세 화면 (Detail)
   ========================================================= */
function renderDetail() {
  if (!isLoggedIn()) return navigateTo('home');
  const target = getCurrentTarget() || appState.targets[0];
  if (!target) return navigateTo('home');

  const data = getAdmissionCriteria(target.university, target.unit, target.year, target.type);
  const cat = data[activeCategoryKey];
  const catMap = { 'qualification': 0, 'exam': 1, 'language': 2, 'schedule': 3 };
  const currentIdx = catMap[activeCategoryKey];
  const userNote = target.notes[currentIdx] || '';

  return `
  ${createTitlebar(cat.title, '3 / 4', true)}
  <div class="progress-track" style="margin-bottom:14px"><div class="progress-fill" style="width:75%"></div></div>
  
  <p class="sub">${escapeHtml(target.university)} · ${escapeHtml(target.unit)} (${escapeHtml(target.type)})</p>
  <span class="brand-pill" style="display:inline-block;margin-bottom:8px">AI EXTRACTED CRITERIA</span>
  <h2>${cat.title}</h2>

  <div class="guide-card">
    ${cat.list.map(item => `
      <div class="guide-item">
        <strong>• ${escapeHtml(item.label)}</strong>
        <p>${escapeHtml(item.text)}</p>
      </div>
    `).join('')}
  </div>

  <div class="tip-box">
    💡 입학처 공식 공지를 토대로 추출된 기준입니다. 특이 변동 사항은 입학처 원문 공지를 확인하세요.
  </div>

  <label for="memoBox">나만의 확인 메모</label>
  <input type="text" id="memoBox" placeholder="예: 전적대 68학점 충족 완료 / 서류 발급 신청" value="${escapeHtml(userNote)}">
  
  <div class="card-actions" style="margin-top:14px">
    <button class="btn secondary" onclick="navigateTo('list')">요강안내 목록</button>
    <button class="btn" onclick="saveActiveCategoryMemo(${currentIdx})">메모 저장</button>
  </div>

  <div class="section-title-row" style="margin-top:16px">
    <button class="btn secondary small" onclick="shiftCategory(-1)">← 이전 항목</button>
    <button class="btn secondary small" onclick="shiftCategory(1)">다음 항목 →</button>
  </div>
  <button class="btn ghost" style="margin-top:10px" onclick="navigateTo('check')">체크리스트로 이동 →</button>`;
}

function shiftCategory(dir) {
  const keys = ['qualification', 'exam', 'language', 'schedule'];
  let idx = keys.indexOf(activeCategoryKey);
  idx = (idx + dir + keys.length) % keys.length;
  activeCategoryKey = keys[idx];
  renderScreen();
}

function saveActiveCategoryMemo(catIdx) {
  const target = getCurrentTarget() || appState.targets[0];
  if (target) {
    target.notes[catIdx] = document.getElementById('memoBox').value.trim();
    persist();
    showToast('메모가 저장 및 시트에 동기화됩니다.');
  }
}

/* =========================================================
   5. 대학별 독립 체크리스트 (Checklist)
   ========================================================= */
function renderCheck() {
  if (!isLoggedIn()) {
    return `${createTitlebar('내 준비 체크리스트', '', true)}${renderLoginRequiredBox('대학별 편입 준비 체크리스트를 관리하려면 로그인해 주세요.')}`;
  }

  if (!appState.targets.length) {
    return `${createTitlebar('내 준비 체크리스트', '4 / 4', true)}<div class="guide-card"><p>등록된 목표 대학이 없습니다.</p><button class="btn" onclick="navigateTo('search')">+ 목표 대학 추가</button></div>`;
  }

  const target = getCurrentTarget() || appState.targets[0];
  const targetIdx = getCurrentTarget() ? appState.activeTargetIndex : 0;
  const completed = target.checks.filter(Boolean).length;

  return `
  ${createTitlebar('내 준비 체크리스트', '4 / 4', true)}
  <div class="progress-track" style="margin-bottom:14px"><div class="progress-fill" style="width:100%"></div></div>

  <div class="tab-scroll-wrap">
    ${appState.targets.map((t, idx) => `
      <button class="pill-tab ${targetIdx === idx ? 'active' : ''}" onclick="selectTargetForSubPage(${idx})">
        ${idx + 1}순위: ${escapeHtml(t.university)}
      </button>
    `).join('')}
  </div>

  <div class="guide-card" style="background:#ffffff">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:16px;color:var(--ink-900)">${targetIdx + 1}순위: ${escapeHtml(target.university)}</b>
      <span style="font-size:12px;font-weight:700;color:var(--primary)">${completed} / 4 완료</span>
    </div>
    <div style="font-size:26px;font-weight:800;color:var(--primary);margin:6px 0">${Math.round(completed / 4 * 100)}%</div>
    <div class="progress-track"><div class="progress-fill" style="width:${completed / 4 * 100}%"></div></div>
  </div>

  ${[
    '지원 자격 및 이수 학점 요건 확인 완료',
    '필답고사 출제 범위 및 배점 비율 숙지',
    '공인영어성적 기준 및 가산점 충족 확인',
    '필수 제출 서류 발급 및 원서 접수 일정 점검'
  ].map((text, i) => `
    <label class="check-item">
      <input type="checkbox" ${target.checks[i] ? 'checked' : ''} onchange="toggleCheckState(${targetIdx}, ${i}, this.checked)">
      <div>
        ${text}
        <small>${target.checks[i] ? '✓ 확인 완료' : '미확인 (터치하여 체크)'}</small>
      </div>
    </label>
  `).join('')}

  <div class="tip-box">
    💡 체크리스트 상태는 Google Sheets 계정에 실시간 동기화되어 다른 기기에서도 그대로 이어서 확인할 수 있습니다.
  </div>

  <div class="card-actions" style="margin-top:16px">
    <button class="btn secondary" onclick="navigateTo('list')">요강안내 보기</button>
    <button class="btn" onclick="navigateTo('home')">홈으로</button>
  </div>
  <button class="btn ghost" style="margin-top:8px" onclick="resetChecklistForTarget(${targetIdx})">이 대학 체크 초기화</button>`;
}

function toggleCheckState(targetIdx, checkIdx, checked) {
  appState.targets[targetIdx].checks[checkIdx] = checked;
  persist();
  renderScreen();
  showToast('체크 상태가 저장되었습니다.');
}

function resetChecklistForTarget(targetIdx) {
  if (confirm(`'${appState.targets[targetIdx].university}' 체크 상태를 초기화하시겠습니까?`)) {
    appState.targets[targetIdx].checks = [false, false, false, false];
    persist();
    renderScreen();
    showToast('체크가 초기화되었습니다.');
  }
}

/* =========================================================
   6. 설정 및 1순위 대표 엠블럼 워터마크 (Profile)
   ========================================================= */
function renderProfile() {
  const loggedIn = isLoggedIn();
  const top1Target = loggedIn ? (appState.targets[0] || null) : null;
  const uniName = top1Target ? top1Target.university : '로그인 필요';
  const emblemSvg = loggedIn && top1Target ? getEmblemSvg(uniName) : getEmblemSvg('default');

  const topShowcaseHtml = loggedIn ? `
    <div class="emblem-showcase-card">
      <div class="emblem-watermark">${emblemSvg}</div>
      <div class="emblem-content">
        <span class="priority-tag p1" style="display:inline-block;margin-bottom:8px">🥇 1순위 대표 목표 대학교</span>
        <h2 style="font-size:22px;margin:2px 0 6px;color:var(--ink-900)">${escapeHtml(uniName)}</h2>
        <p style="font-size:13px;color:var(--ink-700)">
          ${top1Target ? `${escapeHtml(top1Target.year)}학년도 · ${escapeHtml(top1Target.type)}<br><b>${escapeHtml(top1Target.unit)}</b>` : '홈에서 1순위 목표 대학을 설정하세요.'}
        </p>
      </div>
    </div>
  ` : `
    <div class="emblem-showcase-card">
      <div class="emblem-watermark">${emblemSvg}</div>
      <div class="emblem-content">
        <span class="priority-tag p3" style="display:inline-block;margin-bottom:8px">🔒 비로그인 상태</span>
        <h2 style="font-size:20px;margin:2px 0 6px;color:var(--ink-900)">대표 목표 대학 미표시</h2>
        <p style="font-size:13px;color:var(--ink-500)">로그인하시면 계정별 1순위 대표 목표 대학교와 맞춤 엠블럼이 표시됩니다.</p>
      </div>
    </div>
  `;

  return `
  ${createTitlebar('설정 및 계정 관리', '', false)}
  <h1 style="font-size:21px">내 정보와 클라우드 동기화</h1>
  <p class="sub">등록한 목표 대학과 개인 메모는 Google Sheets DB에 실시간 동기화됩니다.</p>
  
  ${topShowcaseHtml}

  <div class="section-title-row" style="margin-top:24px"><h3>계정 상태 및 동기화</h3></div>
  <div class="guide-card" style="margin:0 0 14px">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
      <div>
        <b style="font-size:14px;color:var(--ink-900)">${loggedIn ? escapeHtml(appState.user.name) : '비로그인 사용자'}</b>
        <p style="font-size:12px;color:var(--ink-500);margin-top:2px">${loggedIn ? `ID: ${escapeHtml(appState.user.id)} · ${escapeHtml(syncStatusText)}` : '로그인하고 Google Sheets 계정 데이터를 불러오세요.'}</p>
      </div>
      <div style="display:flex;gap:6px;flex-shrink:0">
        <button class="btn small secondary" onclick="openLoginModal()">계정 전환</button>
        ${loggedIn ? `<button class="btn small danger" onclick="handleUserLogoutPrompt()">로그아웃</button>` : ''}
      </div>
    </div>
    ${loggedIn ? `
      <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--line)">
        <button class="btn secondary small" style="width:100%" onclick="refreshFromGoogleSheet()">🔄 구글 시트에서 최신 데이터 불러오기</button>
      </div>
    ` : ''}
  </div>

  ${loggedIn ? `
    <div class="section-title-row" style="margin-top:20px"><h3>데이터 백업 및 복원</h3></div>
    <button class="btn secondary" onclick="exportAppData()">현재 계정 데이터 백업하기 (JSON)</button>
    
    <label for="fileBackup" style="margin-top:14px">백업 파일 불러오기</label>
    <input type="file" id="fileBackup" accept=".json,application/json">
    <button class="btn secondary" style="margin-top:10px" onclick="importAppData()">백업 데이터 복원</button>
    <button class="btn ghost danger" style="margin-top:16px" onclick="resetAllAppData()">현재 계정 초기화 (기본 대학으로 복구)</button>
  ` : ''}

  <div class="tip-box" style="margin-top:16px">
    💡 <strong>프로토타입 v0.7 (모듈 분리본):</strong> Google Sheets API 실시간 동기화, 3개 계정 독립 저장, '요강안내' 탭 개편, 비로그인 보호 모드가 모두 포함되어 있습니다.
  </div>

  <!-- 설정 화면 하단 개인정보 처리약관 안내 -->
  <div class="privacy-terms-card">
    <h4>개인정보 처리방침 안내</h4>
    <p>1. <strong>수집 항목</strong>: 목표 대학 설정 내역, 전형별 체크리스트 상태, 사용자 입력 메모, 계정 식별자(아이디)</p>
    <p>2. <strong>이용 목적</strong>: AI 비서 기반 편입 요강 맞춤 추천 및 클라우드 학습 진도 동기화, 다중 목표 대학 우선순위 관리</p>
    <p>3. <strong>보유 및 이용 기간</strong>: 설정 메뉴 내 '현재 계정 초기화' 또는 연결된 시트 데이터 삭제 시 즉시 영구 파기</p>
    <p style="margin-top:6px;color:var(--ink-400)">본 서비스는 수험생의 학습 보조를 목적으로 하며, 사전 동의 없이 개인정보를 제3자에게 제공하거나 상업적 용도로 활용하지 않습니다.</p>
  </div>`;
}

function exportAppData() {
  if (!isLoggedIn()) return;
  const exportObj = {
    user: { id: appState.user.id, name: appState.user.name },
    activeTargetIndex: appState.activeTargetIndex,
    targets: appState.targets
  };
  const blob = new Blob([JSON.stringify(exportObj, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `편입준비_백업_${appState.user.id}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  showToast('백업 파일이 생성되었습니다.');
}

function importAppData() {
  if (!isLoggedIn()) return;
  const input = document.getElementById('fileBackup');
  const file = input.files[0];
  if (!file) { showToast('백업 파일을 먼저 선택해주세요.'); return; }
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (Array.isArray(data.targets)) {
        appState.targets = data.targets;
        appState.activeTargetIndex = data.activeTargetIndex ?? 0;
        persist();
        navigateTo('home');
        showToast('현재 계정에 데이터가 복원 및 시트에 동기화되었습니다.');
      } else {
        showToast('올바른 백업 파일 형식이 아닙니다.');
      }
    } catch (e) {
      showToast('올바른 백업 파일 형식이 아닙니다.');
    }
  };
  reader.readAsText(file);
}

function resetAllAppData() {
  if (!isLoggedIn()) return;
  if (confirm(`현재 '${appState.user.name}' 계정의 목표 대학과 체크 상태를 초기 상태로 되돌리시겠습니까?`)) {
    const uid = appState.user.id;
    appState.targets = cloneInitialTargets(uid);
    appState.activeTargetIndex = 0;
    persist();
    navigateTo('home');
    showToast('현재 계정 데이터가 초기 상태로 복구되었습니다.');
  }
}

document.querySelectorAll('.nav-tab-btn').forEach(btn => {
  btn.addEventListener('click', () => navigateTo(btn.dataset.page));
});

// 앱 최초 실행 시 data/universities.json을 비동기 로드한 후 세션 복원 및 Google Sheets 동기화 실행
async function fetchUniversityData() {
  try {
    const response = await fetch('./data/universities.json');
    if (response.ok) {
      UNIV_DATA = await response.json();
    }
  } catch (err) {
    console.warn('로컬 환경 실행: 내장 대학 데이터를 사용합니다.');
  } finally {
    restoreSessionAfterInit();
    renderPresetAccountButtons();
    renderScreen();
  }
}

fetchUniversityData();
