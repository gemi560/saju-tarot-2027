/**
 * KASI(한국천문연구원) 검증 기준일 기반 정밀 만세력 + 2027 정미년(丁未年) 신년운세·궁합 엔진
 * - 앵커 검증: 2026-12-30 = 丙午년 庚子월 戊寅일 (60갑자 index 14)
 * - 교차 검증: 1948-08-15 12:00 = 戊子년 庚申월 壬申일 丙午시
 */

export const STEMS = [
    { ko: '갑', hanja: '甲', element: '목', yinYang: '양', color: '#10b981', trait: '우직한 리더십과 개척 정신, 곧은 추진력' },
    { ko: '을', hanja: '乙', element: '목', yinYang: '음', color: '#34d399', trait: '유연한 적응력과 끈질긴 생명력, 섬세한 외교력' },
    { ko: '병', hanja: '丙', element: '화', yinYang: '양', color: '#f43f5e', trait: '태양 같은 열정과 표현력, 주변을 밝히는 에너지' },
    { ko: '정', hanja: '丁', element: '화', yinYang: '음', color: '#fb7185', trait: '따뜻한 통찰력과 집중력, 은근한 카리스마' },
    { ko: '무', hanja: '戊', element: '토', yinYang: '양', color: '#f59e0b', trait: '큰 산 같은 신뢰감과 포용력, 묵직한 중심축' },
    { ko: '기', hanja: '己', element: '토', yinYang: '음', color: '#fbbf24', trait: '실속 있는 현실 감각과 세심한 관리 능력' },
    { ko: '경', hanja: '庚', element: '금', yinYang: '양', color: '#94a3b8', trait: '단단한 결단력과 실행력, 분명한 원칙주의' },
    { ko: '신', hanja: '辛', element: '금', yinYang: '음', color: '#cbd5e1', trait: '보석 같은 예리함과 심미안, 완벽주의적 기질' },
    { ko: '임', hanja: '壬', element: '수', yinYang: '양', color: '#3b82f6', trait: '넓은 바다 같은 지혜와 스케일, 자유로운 발상' },
    { ko: '계', hanja: '癸', element: '수', yinYang: '음', color: '#60a5fa', trait: '맑은 직관력과 기획력, 조용하지만 깊은 영향력' },
];

export const BRANCHES = [
    { ko: '자', hanja: '子', element: '수', animal: '쥐', color: '#3b82f6' },
    { ko: '축', hanja: '丑', element: '토', animal: '소', color: '#f59e0b' },
    { ko: '인', hanja: '寅', element: '목', animal: '호랑이', color: '#10b981' },
    { ko: '묘', hanja: '卯', element: '목', animal: '토끼', color: '#34d399' },
    { ko: '진', hanja: '辰', element: '토', animal: '용', color: '#f59e0b' },
    { ko: '사', hanja: '巳', element: '화', animal: '뱀', color: '#f43f5e' },
    { ko: '오', hanja: '午', element: '화', animal: '말', color: '#fb7185' },
    { ko: '미', hanja: '未', element: '토', animal: '양', color: '#fbbf24' },
    { ko: '신', hanja: '申', element: '금', animal: '원숭이', color: '#94a3b8' },
    { ko: '유', hanja: '酉', element: '금', animal: '닭', color: '#cbd5e1' },
    { ko: '술', hanja: '戌', element: '토', animal: '개', color: '#f59e0b' },
    { ko: '해', hanja: '亥', element: '수', animal: '돼지', color: '#60a5fa' },
];

export const ELEMENT_INFO = {
    목: { label: '목(木)', color: '#10b981', luckyColor: '에메랄드 그린 · 청록색', direction: '동쪽', numbers: '3, 8', remedy: '새로운 학습·기획·아침 산책으로 성장 에너지를 깨우세요.' },
    화: { label: '화(火)', color: '#f43f5e', luckyColor: '버건디 · 코랄 · 따뜻한 레드', direction: '남쪽', numbers: '2, 7', remedy: '표현·발표·SNS/네트워킹 활동으로 존재감을 드러내세요.' },
    토: { label: '토(土)', color: '#f59e0b', luckyColor: '베이지 · 샴페인 골드 · 브라운', direction: '중앙 · 남서쪽', numbers: '5, 10', remedy: '루틴 정리·저축·부동산/자산 관리로 기반을 다지세요.' },
    금: { label: '금(金)', color: '#94a3b8', luckyColor: '화이트 · 실버 · 아이보리', direction: '서쪽', numbers: '4, 9', remedy: '불필요한 일 정리·명확한 계약과 결단이 성과를 부릅니다.' },
    수: { label: '수(水)', color: '#3b82f6', luckyColor: '딥 네이비 · 블랙 · 사파이어', direction: '북쪽', numbers: '1, 6', remedy: '충분한 수면·데이터 분석·유연한 사고가 돌파구를 엽니다.' },
};

const ELEMENT_ORDER = ['목', '화', '토', '금', '수'];

// 12 절기(월 경계) 대략 양력 일자 (월: 1~12)
// 1월 소한(6일), 2월 입춘(4일), 3월 경칩(6일), 4월 청명(5일), 5월 입하(6일), 6월 망종(6일),
// 7월 소서(7일), 8월 입추(8일), 9월 백로(8일), 10월 한로(8일), 11월 입동(7일), 12월 대설(7일)
const SOLAR_TERM_DAYS = [0, 6, 4, 6, 5, 6, 6, 7, 8, 8, 8, 7, 7];

function mod(n, m) {
    return ((n % m) + m) % m;
}

export function toJulianDayNumber(year, month, day) {
    const a = Math.floor((14 - month) / 12);
    const y = year + 4800 - a;
    const m = month + 12 * a - 3;
    return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}

// KASI 검증 앵커: 2026-12-30 = 戊寅 (60갑자 index 14: stem=4, branch=2)
const ANCHOR_JDN = toJulianDayNumber(2026, 12, 30);
const ANCHOR_SEXAGENARY = 14;

export function getTenGod(dayStemIdx, targetStemIdx) {
    const dayEl = ELEMENT_ORDER.indexOf(STEMS[dayStemIdx].element);
    const tgtEl = ELEMENT_ORDER.indexOf(STEMS[targetStemIdx].element);
    const samePolarity = STEMS[dayStemIdx].yinYang === STEMS[targetStemIdx].yinYang;
    const diff = mod(tgtEl - dayEl, 5);
    if (diff === 0) return samePolarity ? '비견' : '겁재';
    if (diff === 1) return samePolarity ? '식신' : '상관';
    if (diff === 2) return samePolarity ? '편재' : '정재';
    if (diff === 3) return samePolarity ? '편관' : '정관';
    return samePolarity ? '편인' : '정인';
}

export function makePillar(stemIdx, branchIdx, dayStemIdx = null) {
    const s = STEMS[mod(stemIdx, 10)];
    const b = BRANCHES[mod(branchIdx, 12)];
    return {
        stemIdx: mod(stemIdx, 10),
        branchIdx: mod(branchIdx, 12),
        ko: `${s.ko}${b.ko}`,
        hanja: `${s.hanja}${b.hanja}`,
        stem: s,
        branch: b,
        tenGod: dayStemIdx !== null ? getTenGod(dayStemIdx, mod(stemIdx, 10)) : null,
    };
}

export function calculateFourPillars({
    year,
    month,
    day,
    hour = null,
    minute = 0,
    useTrueSolarTime = true,
} = {}) {
    const y = Number(year);
    const m = Number(month);
    const d = Number(day);
    if (!Number.isInteger(y) || y < 1920 || y > 2035) throw new Error('출생 연도는 1920~2035 사이여야 합니다.');
    if (!Number.isInteger(m) || m < 1 || m > 12) throw new Error('출생 월을 확인해 주세요.');
    if (!Number.isInteger(d) || d < 1 || d > 31) throw new Error('출생 일을 확인해 주세요.');

    // 1) 연주: 입춘(2월 4일) 이전 출생은 전년도 간지 적용
    const sajuYear = (m < 2 || (m === 2 && d < SOLAR_TERM_DAYS[2])) ? y - 1 : y;
    const yearStemIdx = mod(sajuYear - 4, 10);
    const yearBranchIdx = mod(sajuYear - 4, 12);

    // 2) 월주: 12절기 기준 (인월=2월 입춘 시작, branchIdx 2)
    let solarMonthIdx; // 0=인월(2월), 1=묘월(3월) ... 10=자월(12월), 11=축월(1월)
    if (d >= SOLAR_TERM_DAYS[m]) {
        solarMonthIdx = mod(m - 2, 12);
    } else {
        solarMonthIdx = mod(m - 3, 12);
    }
    const monthBranchIdx = mod(solarMonthIdx + 2, 12);
    // 오호둔(五虎遁): 갑/기->병인(2), 을/경->무인(4), 병/신->경인(6), 정/임->임인(8), 무/계->갑인(0)
    const firstMonthStem = ((yearStemIdx % 5) * 2 + 2) % 10;
    const monthStemIdx = mod(firstMonthStem + solarMonthIdx, 10);

    // 3) 일주: KASI 검증 JDN 기준
    let jdn = toJulianDayNumber(y, m, d);
    let hourPillar = null;

    if (hour !== null && hour !== '' && Number.isFinite(Number(hour))) {
        let totalMins = Number(hour) * 60 + (Number(minute) || 0);
        if (useTrueSolarTime) totalMins -= 30; // 한국 표준시(135°E) vs 서울(127°E) 보정 약 -30분
        if (totalMins < 0) {
            totalMins += 1440;
            jdn -= 1;
        }
        // 야자시/조자시: 23:00 이후는 다음날 자시(子時)로 처리
        if (totalMins >= 23 * 60) {
            jdn += 1;
            totalMins -= 23 * 60;
        }
        const sexagenaryDay = mod(ANCHOR_SEXAGENARY + (jdn - ANCHOR_JDN), 60);
        const dayStemIdx = sexagenaryDay % 10;
        const hourBranchIdx = Math.floor(((totalMins + 60) % 1440) / 120);
        // 오서둔(五鼠遁): 갑/기->갑자(0), 을/경->병자(2), 병/신->무자(4), 정/임->경자(6), 무/계->임자(8)
        const firstHourStem = (dayStemIdx % 5) * 2;
        const hourStemIdx = mod(firstHourStem + hourBranchIdx, 10);
        hourPillar = makePillar(hourStemIdx, hourBranchIdx, dayStemIdx);
    }

    const sexagenaryDay = mod(ANCHOR_SEXAGENARY + (jdn - ANCHOR_JDN), 60);
    const dayStemIdx = sexagenaryDay % 10;
    const dayBranchIdx = sexagenaryDay % 12;

    const yearPillar = makePillar(yearStemIdx, yearBranchIdx, dayStemIdx);
    const monthPillar = makePillar(monthStemIdx, monthBranchIdx, dayStemIdx);
    const dayPillar = makePillar(dayStemIdx, dayBranchIdx, null);
    dayPillar.tenGod = '일간(나)';

    // 4) 오행 분포 계산
    const counts = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };
    const pillars = [yearPillar, monthPillar, dayPillar, ...(hourPillar ? [hourPillar] : [])];
    for (const p of pillars) {
        counts[p.stem.element] += 1;
        counts[p.branch.element] += 1;
    }

    // 용신(부족하거나 균형을 잡는 핵심 오행)
    const dayEl = dayPillar.stem.element;
    const dayElIdx = ELEMENT_ORDER.indexOf(dayEl);
    const supportEl = ELEMENT_ORDER[mod(dayElIdx - 1, 5)]; // 인성
    const supportScore = counts[dayEl] + counts[supportEl];
    const totalChars = pillars.length * 2;
    const strength = supportScore >= totalChars * 0.5 ? '신강(身強)' : (supportScore <= totalChars * 0.3 ? '신약(身弱)' : '중화(中和)');

    let yongsin;
    if (strength === '신강(身強)') {
        // 설기(식상) 또는 재성 중 부족한 오행 추천
        const outEl = ELEMENT_ORDER[mod(dayElIdx + 1, 5)];
        const wealthEl = ELEMENT_ORDER[mod(dayElIdx + 2, 5)];
        yongsin = counts[wealthEl] <= counts[outEl] ? wealthEl : outEl;
    } else {
        yongsin = counts[supportEl] <= counts[dayEl] ? supportEl : dayEl;
    }

    return {
        pillars: { year: yearPillar, month: monthPillar, day: dayPillar, hour: hourPillar },
        dayMaster: dayPillar.stem,
        zodiac: yearPillar.branch.animal,
        elements: counts,
        totalChars,
        strength,
        yongsin,
        yongsinInfo: ELEMENT_INFO[yongsin],
    };
}

// 2027년 정미년(丁未年: 천간 丁=3 화, 지지 未=7 토) 세운 심층 분석
const TEN_GOD_2027_THEMES = {
    비견: { keywords: ['독립·자립', '경쟁 돌파', '주체적 결단'], scoreBase: 76, headline: '내 힘으로 판을 새로 짜는 자립의 해', wealth: '동업이나 보증보다는 본인 명의·본인 주도의 수입원이 안정적입니다.', career: '직장 내 주도권이 강해지며 독립·프리랜서·사이드 프로젝트에 힘이 실립니다.', love: '자존심을 조금 내려놓고 서로의 영역을 존중할수록 관계가 깊어집니다.' },
    겁재: { keywords: ['대규모 변화', '네트워크 확장', '지출 관리'], scoreBase: 72, headline: '큰 흐름을 타되 현금 흐름을 지켜야 하는 해', wealth: '들어오는 돈도 크지만 충동 지출·투자 유혹도 큽니다. 자동 저축 구조를 먼저 잠그세요.', career: '새로운 팀·업계와의 협업이 기회를 엽니다. 조건을 문서로 명확히 하세요.', love: '매력이 강해져 인연이 늘지만, 감정 기복에 의한 성급한 결정은 피하는 게 좋습니다.' },
    식신: { keywords: ['재능 수익화', '풍요·여유', '콘텐츠·전문성'], scoreBase: 88, headline: '나의 전문성과 콘텐츠가 돈과 명예로 이어지는 황금기', wealth: '꾸준한 실력 축적이 현금 흐름으로 터지는 해입니다. 부수입·창작 수익운이 높습니다.', career: '기획력·실무 평가가 크게 올라 승진·스카우트·신사업 제안이 들어옵니다.', love: '자연스럽고 편안한 매력이 살아나 좋은 인연·안정적 연애 흐름이 이어집니다.' },
    상관: { keywords: ['파격 혁신', '스포트라이트', '이직·전환'], scoreBase: 80, headline: '기존 틀을 깨고 판을 뒤집는 도약의 해', wealth: '아이디어와 마케팅 감각이 돈이 됩니다. 단, 구설이나 성급한 계약 해지는 주의하세요.', career: '기존 조직에 답답함을 느끼기 쉬워 이직·직무 전환·창업 에너지가 강하게 작용합니다.', love: '강렬한 끌림과 로맨스가 생기지만 직설적인 말투만 부드럽게 다듬으면 최상입니다.' },
    편재: { keywords: ['횡재·투자운', '사업 확장', '빠른 순환'], scoreBase: 86, headline: '활동 반경이 넓어지며 큰 재물 기회가 열리는 해', wealth: '영업·사업·투자·부업 등 외부에서 들어오는 변동 수익 기회가 활발합니다.', career: '대외 영업, 해외/신규 시장 개척, 프리랜서 계약 수주에서 성과가 두드러집니다.', love: '활발한 모임과 이동 속에서 매력적인 인연을 만날 확률이 높습니다.' },
    정재: { keywords: ['안정 축적', '승진·연봉협상', '결실'], scoreBase: 90, headline: '노력한 만큼 정확하게 통장에 쌓이는 수확의 해', wealth: '연봉 인상, 안정적 배당·예적금, 실거주/우량 자산 마련에 가장 유리한 흐름입니다.', career: '성실함과 신뢰도가 인정받아 핵심 보직·장기 계약을 따내는 탄탄한 한 해입니다.', love: '현실적이고 진중한 인연, 결혼·동거 등 다음 단계로 발전하기 아주 좋습니다.' },
    편관: { keywords: ['책임·도전', '압박 돌파', '커리어 레벨업'], scoreBase: 75, headline: '무거운 과제를 이겨내며 한 단계 격상되는 해', wealth: '단기 투기보다 자격·직급 상승을 통한 몸값 상승이 훨씬 큰 수익으로 돌아옵니다.', career: '업무 강도나 책임이 커지지만, 이를 돌파하면 연말에 확실한 타이틀을 얻습니다.', love: '바쁜 일정 속에서도 나를 지켜주는 든든한 인연에게 마음이 기울기 쉽습니다.' },
    정관: { keywords: ['승진·합격', '명예 상승', '제도권 인정'], scoreBase: 89, headline: '시험·승진·계약이 정석대로 풀리는 명예의 해', wealth: '신용도와 안정 수입이 상승하며, 공공·대기업·정규 채널을 통한 수익이 탄탄합니다.', career: '승진, 이직 합격, 자격증 취득, 공신력 있는 거래처 확보에 최적의 타이밍입니다.', love: '신뢰할 수 있는 진지한 만남이 들어오며 주변의 축복 속에 관계가 안정됩니다.' },
    편인: { keywords: ['직관·영감', 'AI·신기술', '전략 재정비'], scoreBase: 79, headline: '남들과 다른 시선과 전문 기술로 승부하는 해', wealth: '특수 기술·AI·니치 분야에서 남들이 못 보는 수익 기회를 포착할 수 있습니다.', career: '연구, 기획, IT/AI, 컨설팅 분야에서 독창적 성과가 나며 리브랜딩에 좋습니다.', love: '혼자만의 시간도 필요하지만 속마음을 솔직히 공유할 때 깊은 유대가 생깁니다.' },
    정인: { keywords: ['귀인 도움', '문서·계약운', '마음의 안정'], scoreBase: 87, headline: '귀인의 지원과 좋은 문서·계약이 따르는 축복의 해', wealth: '부동산·계약서·지원사업·장학금 등 문서와 관련된 긍정적 금전 흐름이 강합니다.', career: '상사·멘토·기관의 도움을 받아 막혔던 프로젝트나 자격·학업이 술술 풀립니다.', love: '따뜻하게 감싸주고 존중받는 편안한 사랑, 가족과의 화목운이 깊어집니다.' },
};

const BRANCH_CHUNG = { 0: 6, 6: 0, 1: 7, 7: 1, 2: 8, 8: 2, 3: 9, 9: 3, 4: 10, 10: 4, 5: 11, 11: 5 };
const BRANCH_YUKHAP = { 0: 1, 1: 0, 2: 11, 11: 2, 3: 10, 10: 3, 4: 9, 9: 4, 5: 8, 8: 5, 6: 7, 7: 6 };

export function analyze2027Fortune(input) {
    const chart = calculateFourPillars(input);
    const dayStemIdx = chart.pillars.day.stemIdx;
    const dayBranchIdx = chart.pillars.day.branchIdx;

    // 2027 정미년: 丁(3, 화), 未(7, 토)
    const year2027TenGod = getTenGod(dayStemIdx, 3);
    const theme = TEN_GOD_2027_THEMES[year2027TenGod];

    let score = theme.scoreBase;
    const branchInteractionNotes = [];
    if (BRANCH_YUKHAP[dayBranchIdx] === 7) {
        score += 6;
        branchInteractionNotes.push('일지와 2027년 미토(未)가 오미육합(午未合)을 이루어 귀인·계약·인연의 결속력이 매우 강합니다.');
    } else if (BRANCH_CHUNG[dayBranchIdx] === 7) {
        score -= 5;
        branchInteractionNotes.push('일지와 2027년 미토(未)가 축미충(丑未沖)을 이루어 이사·이직·환경 변화가 크게 일어납니다. 변화를 피하기보다 먼저 주도하면 전화위복이 됩니다.');
    } else if ([3, 11].includes(dayBranchIdx)) {
        score += 4;
        branchInteractionNotes.push('해묘미(亥卯未) 목국 삼합의 기운이 들어와 협업·창작·인맥 확장이 매끄럽게 풀립니다.');
    } else {
        branchInteractionNotes.push('정미년(丁未年)의 따뜻한 화(火)·토(土) 기운이 사주 전반에 안정적인 추진력과 결실 에너지를 더해 줍니다.');
    }

    if (['화', '토'].includes(chart.yongsin)) {
        score += 5;
        branchInteractionNotes.push(`2027년 세운의 화·토 기운이 사주의 핵심 용신(${chart.yongsinInfo.label})을 직접 도와 체감 운세가 크게 상승합니다.`);
    }

    const totalScore = Math.max(62, Math.min(98, score));

    // 2027년 1~12월 월별 상세 운세 (정미년 월건: 1월 신축 -> 2월 임인(입춘) -> 3월 계묘 ... 12월 임자)
    const MONTH_GANJI_2027 = [
        { m: 1, gan: '신축(辛丑)', sIdx: 7, bIdx: 1 },
        { m: 2, gan: '임인(壬寅)', sIdx: 8, bIdx: 2 },
        { m: 3, gan: '계묘(癸卯)', sIdx: 9, bIdx: 3 },
        { m: 4, gan: '갑진(甲辰)', sIdx: 0, bIdx: 4 },
        { m: 5, gan: '을사(乙巳)', sIdx: 1, bIdx: 5 },
        { m: 6, gan: '병오(丙午)', sIdx: 2, bIdx: 6 },
        { m: 7, gan: '정미(丁未)', sIdx: 3, bIdx: 7 },
        { m: 8, gan: '무신(戊申)', sIdx: 4, bIdx: 8 },
        { m: 9, gan: '기유(己酉)', sIdx: 5, bIdx: 9 },
        { m: 10, gan: '경술(庚戌)', sIdx: 6, bIdx: 10 },
        { m: 11, gan: '신해(辛亥)', sIdx: 7, bIdx: 11 },
        { m: 12, gan: '임자(壬子)', sIdx: 8, bIdx: 0 },
    ];

    const monthly = MONTH_GANJI_2027.map((mg) => {
        const tg = getTenGod(dayStemIdx, mg.sIdx);
        const mTheme = TEN_GOD_2027_THEMES[tg];
        let mScore = mTheme.scoreBase - 4 + (BRANCH_YUKHAP[dayBranchIdx] === mg.bIdx ? 8 : 0) - (BRANCH_CHUNG[dayBranchIdx] === mg.bIdx ? 8 : 0);
        mScore = Math.max(58, Math.min(97, mScore));
        const tag = mScore >= 86 ? '대길' : (mScore >= 76 ? '상승' : (mScore >= 68 ? '안정' : '주의'));
        return {
            month: mg.m,
            ganji: mg.gan,
            tenGod: tg,
            score: mScore,
            tag,
            tip: `${tg} 운이 들어오는 달입니다. ${mTheme.keywords[0]}에 집중하세요. ${mTheme.career}`,
        };
    });

    const bestMonths = [...monthly].sort((a, b) => b.score - a.score).slice(0, 3).map((x) => `${x.month}월`);
    const cautionMonth = [...monthly].sort((a, b) => a.score - b.score)[0];

    return {
        yearLabel: '2027 정미년(丁未年 · 붉은 양의 해)',
        chart,
        year2027TenGod,
        totalScore,
        keywords: theme.keywords,
        headline: theme.headline,
        freeSummary: `${chart.dayMaster.ko}(${chart.dayMaster.hanja}, ${ELEMENT_INFO[chart.dayMaster.element].label}) 일간에게 2027년 정미년은 '${year2027TenGod}'의 기운이 강하게 들어오는 해입니다. ${theme.headline}이며, ${branchInteractionNotes[0]}`,
        premium: {
            interactionNotes: branchInteractionNotes,
            wealth: theme.wealth,
            career: theme.career,
            love: theme.love,
            health: `${chart.yongsinInfo.label} 기운을 보충하는 것이 2027년 컨디션의 핵심입니다. ${chart.yongsinInfo.remedy}`,
            bestMonths,
            cautionMonth: `${cautionMonth.month}월 (${cautionMonth.ganji}) — 무리한 계약·감정적 충돌을 피하고 휴식과 점검에 집중하세요.`,
            monthly,
        },
    };
}

export function analyzeCompatibility(personA, personB) {
    const a = calculateFourPillars(personA);
    const b = calculateFourPillars(personB);

    const stemDiff = Math.abs(a.pillars.day.stemIdx - b.pillars.day.stemIdx);
    const isStemHap = stemDiff === 5; // 갑기, 을경, 병신, 정임, 무계 천간합
    const isBranchHap = BRANCH_YUKHAP[a.pillars.day.branchIdx] === b.pillars.day.branchIdx;
    const isBranchChung = BRANCH_CHUNG[a.pillars.day.branchIdx] === b.pillars.day.branchIdx;

    const aToB = getTenGod(a.pillars.day.stemIdx, b.pillars.day.stemIdx);
    const bToA = getTenGod(b.pillars.day.stemIdx, a.pillars.day.stemIdx);

    // 서로 부족한 오행을 채워주는지 확인
    const aHelpsB = a.elements[b.yongsin] >= 2;
    const bHelpsA = b.elements[a.yongsin] >= 2;

    let score = 72;
    const highlights = [];
    if (isStemHap) {
        score += 14;
        highlights.push(`두 사람의 일간(${a.dayMaster.hanja}·${b.dayMaster.hanja})이 천간합을 이루어 처음부터 강하게 끌리는 인연입니다.`);
    }
    if (isBranchHap) {
        score += 10;
        highlights.push('속궁합·생활 리듬을 뜻하는 일지가 육합을 이루어 함께할수록 편안하고 안정감이 커집니다.');
    }
    if (aHelpsB && bHelpsA) {
        score += 8;
        highlights.push('서로에게 부족한 오행(용신)을 쌍방으로 채워주는 최상의 상호 보완 궁합입니다.');
    } else if (aHelpsB || bHelpsA) {
        score += 4;
        highlights.push('한쪽이 상대방에게 꼭 필요한 오행 에너지를 자연스럽게 보충해 주는 관계입니다.');
    }
    if (isBranchChung) {
        score -= 7;
        highlights.push('일지 충이 있어 초반엔 강하게 끌리지만 생활 습관 차이로 부딪힐 수 있어 대화 규칙이 중요합니다.');
    }
    if (highlights.length === 0) {
        highlights.push(`서로에게 '${aToB}'과 '${bToA}'의 역할을 하며 균형 잡힌 파트너십을 만들어 가는 조합입니다.`);
    }

    const finalScore = Math.max(55, Math.min(99, score));
    const grade = finalScore >= 90 ? '천생연분' : (finalScore >= 80 ? '최상 궁합' : (finalScore >= 70 ? '안정 조화' : '노력형 케미'));

    return {
        score: finalScore,
        grade,
        personA: { dayPillar: a.pillars.day.ko, dayHanja: a.pillars.day.hanja, element: a.dayMaster.element, yongsin: a.yongsin },
        personB: { dayPillar: b.pillars.day.ko, dayHanja: b.pillars.day.hanja, element: b.dayMaster.element, yongsin: b.yongsin },
        relationAtoB: aToB,
        relationBtoA: bToA,
        highlights,
        premiumAdvice: {
            conflictTip: isBranchChung
                ? '갈등이 생기면 즉각 결론을 내리기보다 24시간 냉각기를 둔 뒤 텍스트나 차분한 대화로 풀면 오래 갑니다.'
                : '서로의 표현 방식 차이를 인정하고 월 1회 솔직한 감정 점검 시간을 가지면 신뢰가 배가됩니다.',
            timing2027: '2027년 정미년은 두 사람 모두 화·토의 결실 기운을 받아 봄(3~5월)과 초가을(9~10월)에 관계 진전·여행·결혼 논의에 가장 좋은 흐름이 열립니다.',
        },
    };
}
