/**
 * 2027 신년 & 데일리 타로 엔진 — 메이저 아르카나 22장 전체 (정방향/역방향 상세 한국어 풀이)
 */

export const TAROT_DECK = [
    { id: 0, num: '0', name: 'The Fool', ko: '바보', symbol: '🃏', keywordUp: '새로운 시작 · 순수한 도전', keywordRev: '준비 부족 · 성급한 선택', up: '두려움 없이 새 판을 열기 최고의 타이밍입니다. 계산보다 실행이 예상 밖의 행운을 부릅니다.', rev: '의욕은 좋지만 세부 조건을 놓치기 쉽습니다. 계약서·예산·일정을 한 번만 더 점검하세요.' },
    { id: 1, num: 'I', name: 'The Magician', ko: '마법사', symbol: '✨', keywordUp: '실현력 · 주도권 · 재능 폭발', keywordRev: '분산된 집중 · 과장 주의', up: '이미 필요한 도구가 모두 손안에 있습니다. 지금 구상 중인 일을 현실로 옮기면 빠르게 성과가 납니다.', rev: '할 일이 너무 많아 에너지가 흩어지고 있습니다. 가장 돈이 되는 1가지에만 집중하세요.' },
    { id: 2, num: 'II', name: 'The High Priestess', ko: '여사제', symbol: '🌙', keywordUp: '직관 · 숨은 정보 · 지혜', keywordRev: '망설임 · 속마음 숨김', up: '겉으로 드러난 말보다 내면의 직감이 정확합니다. 서두르지 말고 상황을 조금 더 지켜보면 본질이 보입니다.', rev: '생각만 길어져 타이밍을 놓칠 수 있습니다. 믿을 만한 조언자와 솔직히 상의해 보세요.' },
    { id: 3, num: 'III', name: 'The Empress', ko: '여황제', symbol: '👑', keywordUp: '풍요 · 창작 · 매력과 결실', keywordRev: '과소비 · 에너지 소진', up: '물질적 풍요와 따뜻한 인복이 동시에 들어오는 카드입니다. 꾸미고 표현할수록 좋은 제안이 따라옵니다.', rev: '남을 챙기느라 정작 본인이 지쳐 있습니다. 지출을 정리하고 나를 위한 휴식을 먼저 챙기세요.' },
    { id: 4, num: 'IV', name: 'The Emperor', ko: '황제', symbol: '🏛️', keywordUp: '안정 · 권위 · 구조와 승진', keywordRev: '고집 · 과도한 통제', up: '체계적인 계획과 단단한 원칙이 큰 신뢰를 얻습니다. 리더 자리, 승진, 장기 계약에 강한 카드입니다.', rev: '내 방식만 고집하면 주변과 마찰이 생깁니다. 유연하게 타협점을 찾으면 오히려 판이 커집니다.' },
    { id: 5, num: 'V', name: 'The Hierophant', ko: '교황', symbol: '📜', keywordUp: '멘토 · 정석 · 자격과 신뢰', keywordRev: '관습 탈피 · 새로운 방식', up: '정석대로 밀고 나가거나 검증된 전문가·귀인의 조언을 따를 때 가장 안전하고 빠르게 성공합니다.', rev: '남들이 다 하는 방식으론 차별화가 어렵습니다. 나만의 색깔 있는 루트를 시도해 볼 때입니다.' },
    { id: 6, num: 'VI', name: 'The Lovers', ko: '연인', symbol: '💞', keywordUp: '조화 · 설레는 인연 · 핵심 선택', keywordRev: '우유부단 · 가치관 충돌', up: '마음이 통하는 인연·파트너십이 열리며, 가슴이 뛰는 선택을 했을 때 결과도 가장 좋습니다.', rev: '두 갈래 길에서 눈치를 보느라 결정이 늦어집니다. 타인의 시선보다 내 기준을 우선하세요.' },
    { id: 7, num: 'VII', name: 'The Chariot', ko: '전차', symbol: '⚡', keywordUp: '초고속 돌파 · 승리 · 추진력', keywordRev: '방향 점검 · 과속 주의', up: '망설임을 끊고 직진하면 경쟁자를 압도하는 승리를 거둡니다. 이동·출장·이직 운도 강합니다.', rev: '속도는 빠른데 방향이 맞는지 점검이 필요합니다. 브레이크를 잠깐 밟고 목표를 재정렬하세요.' },
    { id: 8, num: 'VIII', name: 'Strength', ko: '힘', symbol: '🦁', keywordUp: '부드러운 카리스마 · 끈기', keywordRev: '자신감 저하 · 감정 소모', up: '강압보다 여유와 끈기로 상대를 설득하는 내공이 빛납니다. 어려운 협상도 결국 내 편으로 돌아옵니다.', rev: '스스로를 과소평가하고 있습니다. 지금까지 해낸 성과들을 떠올리며 페이스를 회복하세요.' },
    { id: 9, num: 'IX', name: 'The Hermit', ko: '은둔자', symbol: '🏮', keywordUp: '깊은 통찰 · 집중 · 실력 축적', keywordRev: '고립 · 지나친 신중함', up: '소음에서 한 발 물러나 핵심 전략을 다듬을 때 진짜 답이 보입니다. 혼자 집중하는 시간이 돈이 됩니다.', rev: '혼자 고민을 너무 오래 끌고 있습니다. 세상 밖으로 꺼내 테스트해 봐야 돌파구가 열립니다.' },
    { id: 10, num: 'X', name: 'Wheel of Fortune', ko: '운명의 수레바퀴', symbol: '🎡', keywordUp: '대반전 · 행운의 타이밍 · 호재', keywordRev: '일시적 지연 · 흐름 전환', up: '운의 흐름이 확실히 상승 곡선으로 돌아섭니다. 예상치 못한 좋은 연락이나 우연한 기회를 꼭 잡으세요.', rev: '잠시 정체기가 와도 영원하지 않습니다. 억지로 밀기보다 다음 파도를 탈 준비를 할 시기입니다.' },
    { id: 11, num: 'XI', name: 'Justice', ko: '정의', symbol: '⚖️', keywordUp: '공정한 보상 · 계약 성사 · 균형', keywordRev: '조건 불균형 · 서류 재확인', up: '뿌린 만큼 정확히 돌려받는 카드입니다. 계약, 시험, 법적·행정 절차가 깔끔하게 유리하게 풀립니다.', rev: '한쪽에 치우친 조건일 수 있습니다. 사인하기 전에 숫자·약관·역할 분담을 꼼꼼히 따지세요.' },
    { id: 12, num: 'XII', name: 'The Hanged Man', ko: '매달린 사람', symbol: '🔮', keywordUp: '관점 전환 · 전략적 기다림', keywordRev: '불필요한 희생 · 정체 탈출', up: '지금의 멈춤은 손해가 아니라 완전히 새로운 각도를 발견하기 위한 숨 고르기입니다.', rev: '더 이상 맞지 않는 일이나 관계에 에너지를 쏟고 있을 수 있습니다. 이제는 가볍게 내려놓을 때입니다.' },
    { id: 13, num: 'XIII', name: 'Death', ko: '죽음(변화)', symbol: '🦋', keywordUp: '구습 종료 · 완전한 리셋과 부활', keywordRev: '변화 거부 · 미련 정리', up: '낡은 방식이 끝나고 훨씬 나은 새 챕터가 열립니다. 과감히 정리할수록 새 운이 빠르게 들어옵니다.', rev: '이미 끝난 흐름을 붙잡고 있으면 새 기회가 못 들어옵니다. 작은 것부터 비워내세요.' },
    { id: 14, num: 'XIV', name: 'Temperance', ko: '절제', symbol: '🏺', keywordUp: '완벽한 균형 · 치유 · 시너지', keywordRev: '과열 · 밸런스 조정 필요', up: '서로 다른 두 요소(일과 삶, 두 기술, 두 사람)가 절묘하게 섞여 최고의 결과를 만듭니다.', rev: '너무 극단적으로 몰아붙이고 있습니다. 수면·식사·업무 강도의 균형을 되찾으면 운이 바로 살아납니다.' },
    { id: 15, num: 'XV', name: 'The Devil', ko: '악마', symbol: '🔥', keywordUp: '강렬한 욕망 · 큰 돈의 유혹', keywordRev: '속박 해방 · 나쁜 습관 청산', up: '강한 야망과 물질적 성취욕이 폭발합니다. 욕망을 건강하게 통제하면 큰 돈을 벌지만 과욕·집착은 경계하세요.', rev: '나를 옭아매던 습관, 불리한 계약, 소모적 관계에서 드디어 자유로워지는 반전의 시점입니다.' },
    { id: 16, num: 'XVI', name: 'The Tower', ko: '탑', symbol: '🌩️', keywordUp: '갑작스러운 각성 · 허상 붕괴', keywordRev: '충격 완화 · 사전 리스크 방어', up: '예상치 못한 변화가 오지만, 애초에 불안정했던 기반을 걷어내고 탄탄한 새 집을 짓는 계기가 됩니다.', rev: '큰 위기를 미리 감지해 피할 수 있습니다. 백업·비상금·일정 여유를 확보해 두면 안전합니다.' },
    { id: 17, num: 'XVII', name: 'The Star', ko: '별', symbol: '⭐', keywordUp: '희망 · 회복 · 반짝이는 인기운', keywordRev: '지친 마음 · 기대치 재조정', up: '어두운 터널이 끝나고 맑은 빛이 비칩니다. 브랜드 인지도, 평판, 연애운 모두 밝게 살아나는 길조입니다.', rev: '결과가 바로 안 보여 지쳤을 뿐, 방향은 맞습니다. 작은 성취부터 스스로 칭찬해 주세요.' },
    { id: 18, num: 'XVIII', name: 'The Moon', ko: '달', symbol: '🌔', keywordUp: '감수성 · 무의식 · 신중한 확인', keywordRev: '오해 해소 · 진실이 드러남', up: '불확실함 속에서 상상력이 풍부해집니다. 밤에 불안한 결정을 내리지 말고 낮에 팩트를 확인하세요.', rev: '안개가 걷히며 그동안 헷갈렸던 상대의 속마음이나 일의 실체가 명확히 드러납니다.' },
    { id: 19, num: 'XIX', name: 'The Sun', ko: '태양', symbol: '☀️', keywordUp: '최고의 길운 · 성공 · 환한 기쁨', keywordRev: '잠깐의 구름 · 지나친 낙관 주의', up: '타로 78장 중 가장 밝은 대길 카드! 노력한 일이 환하게 빛을 보고 재물·건강·사랑 모두 활짝 열립니다.', rev: '좋은 결과는 이미 다가오고 있으나 마무리 디테일만 조금 더 챙기면 완벽한 성공이 됩니다.' },
    { id: 20, num: 'XX', name: 'Judgement', ko: '심판', symbol: '🎺', keywordUp: '부름 · 재도약 · 과거 노력의 보상', keywordRev: '자기검열 · 결단 지연', up: '과거에 쌓아 둔 인연이나 실력이 결정적 순간에 큰 기회로 돌아옵니다. 망설이지 말고 응답하세요.', rev: '실수할까 봐 스스로 발목을 잡고 있습니다. 완벽을 기다리기보다 지금 바로 호출에 응하세요.' },
    { id: 21, num: 'XXI', name: 'The World', ko: '세계', symbol: '🌍', keywordUp: '완성 · 글로벌 확장 · 대성취', keywordRev: '마지막 5% 마무리 필요', up: '하나의 큰 목표가 완벽하게 완성되고, 더 넓은 무대(해외·대형 프로젝트)로 도약하는 최고의 피날레입니다.', rev: '95%까지 다 왔습니다! 마지막 정리와 마무리를 끝내야 다음 보상이 온전히 들어옵니다.' },
];

export function drawTarotSpread({ count = 1, seed = null } = {}) {
    const n = Math.max(1, Math.min(3, Number(count) || 1));
    const pool = [...TAROT_DECK];
    let s = seed !== null ? Number(seed) : Date.now() ^ Math.floor(Math.random() * 1e9);
    const nextRand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
    };

    const labels = n === 1
        ? ['오늘의 핵심 메시지']
        : ['2027 상반기 흐름', '핵심 기회와 과제', '2027 하반기 결실'];

    const drawn = [];
    for (let i = 0; i < n; i += 1) {
        const idx = Math.floor(nextRand() * pool.length);
        const card = pool.splice(idx, 1)[0];
        const reversed = nextRand() < 0.32;
        drawn.push({
            position: labels[i],
            card,
            reversed,
            orientationLabel: reversed ? '역방향 (조언·주의)' : '정방향 (순흐름)',
            keyword: reversed ? card.keywordRev : card.keywordUp,
            reading: reversed ? card.rev : card.up,
        });
    }
    return drawn;
}
