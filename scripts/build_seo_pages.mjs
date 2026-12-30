#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import {
    STEMS,
    BRANCHES,
    ELEMENT_INFO,
    analyze2027Fortune,
    getSamjaeStatus2027,
    getTenGod,
} from '../src/sajuEngine.js';

const ROOT_DIR = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SITE_URL = 'https://gemi560.github.io/saju-tarot-2027';
const TODAY_ISO = '2026-12-30';

const ZODIAC_META = [
    { slug: 'rat', branchIdx: 0, ko: '쥐띠', emoji: '🐭', years: [1960, 1972, 1984, 1996, 2008] },
    { slug: 'ox', branchIdx: 1, ko: '소띠', emoji: '🐮', years: [1961, 1973, 1985, 1997, 2009] },
    { slug: 'tiger', branchIdx: 2, ko: '호랑이띠', emoji: '🐯', years: [1962, 1974, 1986, 1998, 2010] },
    { slug: 'rabbit', branchIdx: 3, ko: '토끼띠', emoji: '🐰', years: [1963, 1975, 1987, 1999, 2011] },
    { slug: 'dragon', branchIdx: 4, ko: '용띠', emoji: '🐲', years: [1964, 1976, 1988, 2000, 2012] },
    { slug: 'snake', branchIdx: 5, ko: '뱀띠', emoji: '🐍', years: [1965, 1977, 1989, 2001, 2013] },
    { slug: 'horse', branchIdx: 6, ko: '말띠', emoji: '🐴', years: [1966, 1978, 1990, 2002, 2014] },
    { slug: 'sheep', branchIdx: 7, ko: '양띠', emoji: '🐑', years: [1967, 1979, 1991, 2003, 2015] },
    { slug: 'monkey', branchIdx: 8, ko: '원숭이띠', emoji: '🐵', years: [1968, 1980, 1992, 2004, 2016] },
    { slug: 'rooster', branchIdx: 9, ko: '닭띠', emoji: '🐔', years: [1969, 1981, 1993, 2005, 2017] },
    { slug: 'dog', branchIdx: 10, ko: '개띠', emoji: '🐶', years: [1970, 1982, 1994, 2006, 2018] },
    { slug: 'pig', branchIdx: 11, ko: '돼지띠', emoji: '🐷', years: [1971, 1983, 1995, 2007, 2019] },
];

const STEM_SLUGS = ['gap', 'eul', 'byeong', 'jeong', 'mu', 'gi', 'gyeong', 'sin', 'im', 'gye'];

function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function renderShell({ title, description, canonicalPath, jsonLd, bodyHtml }) {
    const canonical = `${SITE_URL}/${canonicalPath}`;
    return `<!doctype html>
<html lang="ko">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="article" />
    <meta property="og:locale" content="ko_KR" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${SITE_URL}/icons/icon-512.png" />
    <meta name="twitter:card" content="summary" />
    <meta name="theme-color" content="#0b1024" />
    <link rel="stylesheet" href="../styles.css" />
    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
    <div class="stars-bg" aria-hidden="true"></div>
    <header class="topbar">
        <div class="container topbar-inner">
            <a href="../" class="brand" style="text-decoration:none;color:inherit">
                <span class="brand-icon">✦</span>
                <div>
                    <strong class="brand-title">별빛사주 2027</strong>
                    <span class="brand-sub">정미년(丁未年) 만세력 · 타로 · 궁합</span>
                </div>
            </a>
            <div class="topbar-actions">
                <a class="btn-outline" href="../" style="text-decoration:none">🔮 내 사주 무료조회</a>
            </div>
        </div>
    </header>
    <main class="container" style="padding-bottom:24px">
        ${bodyHtml}
        <section class="card seo-hub-card">
            <h3 class="section-title">2027 정미년 띠별 · 삼재 · 일간별 운세 바로가기</h3>
            <div class="zodiac-links">
                <a class="zodiac-chip" href="../fortune/samjae-2027.html">🔥 2027 삼재띠·대박띠</a>
                <a class="zodiac-chip" href="../fortune/sinsal-2027.html">⚡ 천을귀인·신살·대운</a>
                <a class="zodiac-chip" href="../fortune/index.html">📚 12띠 총정리</a>
                ${ZODIAC_META.map((z) => `<a class="zodiac-chip" href="../fortune/${z.slug}-2027.html">${z.emoji} ${z.ko}</a>`).join('')}
            </div>
            <div class="zodiac-links" style="margin-top:8px">
                ${STEMS.map((st, idx) => `<a class="zodiac-chip" href="../daymaster/${STEM_SLUGS[idx]}-2027.html">${st.ko}(${st.hanja}) ${st.element} 일간</a>`).join('')}
            </div>
        </section>
    </main>
    <footer class="footer">
        <div class="container footer-inner">
            <p>별빛사주 2027 · 한국천문연구원(KASI) 기준 만세력·음력 변환 기반 운세 서비스입니다. 모든 풀이 결과는 참고용입니다.</p>
            <div class="footer-links">
                <a href="../">무료 사주·타로 계산기</a>
                <a href="../privacy-policy.html">개인정보처리방침</a>
                <a href="../terms.html">이용약관</a>
            </div>
        </div>
    </footer>
</body>
</html>
`;
}

const fortuneDir = path.join(ROOT_DIR, 'fortune');
const daymasterDir = path.join(ROOT_DIR, 'daymaster');
fs.mkdirSync(fortuneDir, { recursive: true });
fs.mkdirSync(daymasterDir, { recursive: true });

const sitemapUrls = [
    { loc: `${SITE_URL}/`, priority: '1.0', changefreq: 'daily' },
    { loc: `${SITE_URL}/fortune/index.html`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${SITE_URL}/fortune/samjae-2027.html`, priority: '0.95', changefreq: 'weekly' },
    { loc: `${SITE_URL}/fortune/sinsal-2027.html`, priority: '0.85', changefreq: 'weekly' },
];

// 1) 12 Zodiac Pages
for (const z of ZODIAC_META) {
    const branch = BRANCHES[z.branchIdx];
    const samjae = getSamjaeStatus2027(z.branchIdx);
    const yearBreakdowns = z.years.map((yr) => {
        const sample = analyze2027Fortune({ year: yr, month: 6, day: 15, hour: 12 });
        return {
            year: yr,
            yearGanji: `${sample.chart.pillars.year.ko}(${sample.chart.pillars.year.hanja})`,
            score: sample.totalScore,
            tenGod: sample.year2027TenGod,
            headline: sample.headline,
            bestMonths: sample.premium.bestMonths.join(', '),
        };
    });

    const title = `2027년 ${z.ko} 운세 (${z.years.map((y) => `${String(y).slice(2)}년생`).join('·')}) | 정미년 무료 신년사주`;
    const description = `2027 정미년 ${z.ko}(${branch.hanja}) 운세 총정리: ${samjae.label}, 출생연도별 재물운·직장운·연애운·대길 시기 및 KASI 만세력·음력 무료 정밀 사주 조회.`;
    const canonicalPath = `fortune/${z.slug}-2027.html`;

    const faq = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
            {
                '@type': 'Question',
                name: `2027년 정미년에 ${z.ko}는 삼재인가요?`,
                acceptedAnswer: { '@type': 'Answer', text: `${samjae.label}에 해당합니다. ${samjae.advice}` },
            },
            {
                '@type': 'Question',
                name: `2027년 ${z.ko} 운세를 정확히 보려면 무엇이 필요한가요?`,
                acceptedAnswer: { '@type': 'Answer', text: '띠(연주)만으로는 전체의 1/4만 알 수 있습니다. 태어난 월·일·시(양력 또는 음력)와 성별을 입력해 일간(日干)과 10년 대운을 함께 확인해야 정확합니다.' },
            },
        ],
    };

    const bodyHtml = `
        <section class="hero" style="padding:28px 0 18px">
            <span class="hero-tag">${z.emoji} 2027 정미년(丁未年) ${z.ko} 운세 · ${samjae.badge}</span>
            <h1>2027년 <span>${z.ko} 신년운세</span> 총정리</h1>
            <p class="hero-desc">${z.years.map((y) => `${y}년생`).join(' · ')} 출생연도별 핵심 흐름과 2027 삼재·귀인 판정을 한눈에 확인하세요.</p>
        </section>

        <div class="card">
            <h2 class="section-title">${z.emoji} 2027 정미년 ${z.ko}(${branch.ko}·${branch.hanja}) 삼재 · 합충 판정</h2>
            <div class="samjae-strip ${samjae.isSamjae ? 'warn' : ''}">
                <span class="samjae-badge">${samjae.badge} · ${samjae.label}</span>
                <span>${samjae.advice}</span>
            </div>
            <p style="font-size:13.5px;color:#cbd5e1;margin-top:14px;line-height:1.7">
                2027년은 천간 <strong>정화(丁火)</strong>와 지지 <strong>미토(未土)</strong>가 만나는 <strong>정미년(붉은 양의 해)</strong>입니다.
                ${z.ko}의 기본 오행은 <strong>${ELEMENT_INFO[branch.element].label}</strong> 기운이며, 2027년에는 개인 사주의 일간(태어난 날의 천간)과 대운에 따라 재물·이직·연애의 결실 시기가 달라집니다.
            </p>
            <div style="margin-top:16px">
                <a class="btn-gold full" href="../?year=${z.years[3]}&auto=1" style="display:block;text-align:center;text-decoration:none">
                    🔮 내 생년월일(양력/음력)로 ${z.ko} 정밀 사주·대운 무료 보기 →
                </a>
            </div>
        </div>

        <div class="card" style="margin-top:14px">
            <h2 class="section-title">📅 ${z.ko} 출생연도별 2027년 핵심 운세 & 바로 조회</h2>
            <div class="detail-grid" style="margin-top:12px">
                ${yearBreakdowns.map((yb) => `
                    <div class="detail-item">
                        <h4>${yb.year}년생 ${z.ko} · ${yb.yearGanji}년생</h4>
                        <p style="margin-bottom:8px"><strong>${yb.headline}</strong><br />추천 상승 달: ${yb.bestMonths}</p>
                        <a class="zodiac-chip" href="../?year=${yb.year}&auto=1">✦ ${yb.year}년생 정밀 사주 입력 →</a>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    fs.writeFileSync(path.join(fortuneDir, `${z.slug}-2027.html`), renderShell({ title, description, canonicalPath, jsonLd: faq, bodyHtml }));
    sitemapUrls.push({ loc: `${SITE_URL}/${canonicalPath}`, priority: '0.85', changefreq: 'weekly' });
}

// 2) 10 Day-Master (일간) Pages
STEMS.forEach((st, idx) => {
    const slug = STEM_SLUGS[idx];
    const year2027TenGod = getTenGod(idx, 3); // 2027 정미년 천간 丁(3)
    const hasCheoneul2027 = [0, 4, 6].includes(idx);
    const title = `${st.ko}(${st.hanja}) ${st.element}일간 2027년 정미년 운세 (${year2027TenGod}운) | 별빛사주 2027`;
    const description = `${st.ko}목/화/토/금/수(${st.hanja}) 일간의 2027 정미년 신년운세: ${year2027TenGod} 세운 해석, ${hasCheoneul2027 ? '2027 천을귀인 발동, ' : ''}재물운·직장운·연애운 및 12개월 상세 리포트.`;
    const canonicalPath = `daymaster/${slug}-2027.html`;

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description,
        dateModified: TODAY_ISO,
        inLanguage: 'ko-KR',
        author: { '@type': 'Organization', name: '별빛사주 2027' },
    };

    const bodyHtml = `
        <section class="hero" style="padding:28px 0 18px">
            <span class="hero-tag">2027 정미년(丁未年) · ${st.ko}(${st.hanja}) 일간 심층 분석</span>
            <h1><span>${st.ko}(${st.hanja}) · ${ELEMENT_INFO[st.element].label}</span> 일간 2027년 운세</h1>
            <p class="hero-desc">타고난 성향: ${st.trait}</p>
        </section>

        <div class="card">
            <h2 class="section-title">✦ 2027년 세운 핵심: '${year2027TenGod}'의 해</h2>
            ${hasCheoneul2027 ? `
                <div class="samjae-strip">
                    <span class="samjae-badge">2027 천을귀인 세운 발동</span>
                    <span>${st.ko}(${st.hanja}) 일간은 2027년 미토(未)가 최고 길신 <strong>천을귀인(天乙貴人)</strong>으로 작용하는 특별한 해입니다. 결정적 순간에 귀인과 좋은 계약이 따릅니다.</span>
                </div>
            ` : ''}
            <p style="font-size:14px;color:#e2e8f0;margin-top:14px;line-height:1.75">
                2027년 정미년(丁未年)의 천간 정화(丁)는 <strong>${st.ko}(${st.hanja}) 일간</strong>에게 <strong>${year2027TenGod}</strong>으로 들어옵니다.
                같은 ${st.ko} 일간이라도 사주 원국의 신강/신약, 일지(배우자 자리)와의 합충 여부, 그리고 10년 대운에 따라 2027년의 대길 시기와 주의할 달이 완전히 달라집니다.
            </p>
            <div class="detail-grid" style="margin-top:14px">
                <div class="detail-item"><h4>🎨 행운 개운 포인트</h4><p>행운의 색: ${ELEMENT_INFO[st.element].luckyColor}<br />행운의 방위: ${ELEMENT_INFO[st.element].direction}<br />추천 액션: ${ELEMENT_INFO[st.element].remedy}</p></div>
                <div class="detail-item"><h4>🌊 정밀 분석 항목</h4><p>양력·음력(윤달) 자동 변환 · 10년 대운 타임라인 · 천을귀인/도화/역마/화개 신살 · 1월~12월 월별 점수 리포트</p></div>
            </div>
            <div style="margin-top:16px">
                <a class="btn-gold full" href="../" style="display:block;text-align:center;text-decoration:none">
                    🔮 내 생년월일로 ${st.ko}(${st.hanja}) 일간 12개월 상세 운세 무료 조회 →
                </a>
            </div>
        </div>
    `;

    fs.writeFileSync(path.join(daymasterDir, `${slug}-2027.html`), renderShell({ title, description, canonicalPath, jsonLd, bodyHtml }));
    sitemapUrls.push({ loc: `${SITE_URL}/${canonicalPath}`, priority: '0.8', changefreq: 'weekly' });
});

// 3) Special Hub: 2027 Samjae & Daebak Zodiacs
{
    const canonicalPath = 'fortune/samjae-2027.html';
    const title = '2027년 삼재띠(뱀띠·닭띠·소띠 눌삼재) & 대박띠(말띠·토끼띠·돼지띠) 총정리 | 정미년 운세';
    const description = '2027년 정미년 삼재띠는 뱀띠·닭띠·소띠(눌삼재 2년차)입니다. 대박띠(말띠 육합, 토끼·돼지띠 삼합)와 복삼재 전환법, 내 사주 무료 정밀 조회까지 한 번에 확인하세요.';
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
            {
                '@type': 'Question',
                name: '2027년 정미년 삼재띠는 무슨 띠인가요?',
                acceptedAnswer: { '@type': 'Answer', text: '2027년 정미년(丁未年)의 삼재띠는 사유축(巳酉丑)에 해당하는 뱀띠, 닭띠, 소띠이며 삼재 3년 중 2년차인 눌삼재에 해당합니다.' },
            },
            {
                '@type': 'Question',
                name: '2027년 정미년 최고의 대박띠는 누구인가요?',
                acceptedAnswer: { '@type': 'Answer', text: '2027년 미(未)와 오미육합(午未合)을 이루는 말띠와 해묘미(亥卯未) 삼합을 이루는 토끼띠·돼지띠가 대표 상승 대박띠입니다. 일간이 갑·무·경인 분들은 2027년 천을귀인까지 발동합니다.' },
            },
        ],
    };
    const bodyHtml = `
        <section class="hero" style="padding:28px 0 18px">
            <span class="hero-tag">2027 정미년(丁未年) 핵심 총정리</span>
            <h1>2027년 <span>삼재띠 · 대박띠</span> 완벽 정리</h1>
            <p class="hero-desc">정통 삼재 규칙과 육합·삼합·천을귀인 기준으로 2027년 가장 조심할 띠와 가장 크게 터지는 띠를 정리했습니다.</p>
        </section>
        <div class="card">
            <h2 class="section-title">⚠️ 2027년 삼재띠 (눌삼재 2년차): 뱀띠 · 닭띠 · 소띠</h2>
            <div class="samjae-strip warn">
                <span class="samjae-badge">눌삼재(2년차)</span>
                <span>2026 병오년(들삼재) → <strong>2027 정미년(눌삼재)</strong> → 2028 무신년(날삼재). 큰 보증·충동 투자만 피하고 자격·건강·현금 흐름을 지키면 오히려 재물이 붙는 '복삼재'로 바뀝니다.</span>
            </div>
            <div class="zodiac-links" style="margin-top:12px">
                <a class="zodiac-chip" href="./snake-2027.html">🐍 2027 뱀띠 운세 보기</a>
                <a class="zodiac-chip" href="./rooster-2027.html">🐔 2027 닭띠 운세 보기</a>
                <a class="zodiac-chip" href="./ox-2027.html">🐮 2027 소띠 운세 보기</a>
            </div>
        </div>
        <div class="card" style="margin-top:14px">
            <h2 class="section-title">🏆 2027년 대박띠 (육합 · 삼합): 말띠 · 토끼띠 · 돼지띠</h2>
            <div class="samjae-strip">
                <span class="samjae-badge">최상 길운</span>
                <span><strong>말띠(오미육합)</strong>는 귀인·계약·승진·결혼운 최상, <strong>토끼띠·돼지띠(해묘미 삼합)</strong>는 협업·재물·인맥 확장이 탄력을 받는 해입니다.</span>
            </div>
            <div class="zodiac-links" style="margin-top:12px">
                <a class="zodiac-chip" href="./horse-2027.html">🐴 2027 말띠 운세 보기</a>
                <a class="zodiac-chip" href="./rabbit-2027.html">🐰 2027 토끼띠 운세 보기</a>
                <a class="zodiac-chip" href="./pig-2027.html">🐷 2027 돼지띠 운세 보기</a>
            </div>
            <div style="margin-top:16px">
                <a class="btn-gold full" href="../" style="display:block;text-align:center;text-decoration:none">
                    🔮 삼재보다 정확한 내 사주(양력/음력) · 대운 무료 조회하기 →
                </a>
            </div>
        </div>
    `;
    fs.writeFileSync(path.join(fortuneDir, 'samjae-2027.html'), renderShell({ title, description, canonicalPath, jsonLd, bodyHtml }));
}

// 4) Special Hub: 2027 Sinsal & Daeun Guide
{
    const canonicalPath = 'fortune/sinsal-2027.html';
    const title = '2027 정미년 천을귀인 · 도화살 · 역마살 · 화개살 · 10년 대운 무료 조회 | 별빛사주 2027';
    const description = '내 사주에 천을귀인, 도화살, 역마살, 화개살, 홍염살, 백호대살이 있는지와 2027년 현재 10년 대운 흐름을 KASI 만세력·음력 변환으로 무료 확인하세요.';
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description,
        dateModified: TODAY_ISO,
        inLanguage: 'ko-KR',
    };
    const bodyHtml = `
        <section class="hero" style="padding:28px 0 18px">
            <span class="hero-tag">정통 명리학 · 무료 만세력 가이드</span>
            <h1>2027년 <span>천을귀인 · 신살 · 10년 대운</span> 조회</h1>
            <p class="hero-desc">단순 띠별 운세를 넘어, 인생의 10년 큰 물결(대운)과 2027 정미년에 발동하는 귀인·신살을 무료로 확인하세요.</p>
        </section>
        <div class="card">
            <div class="sinsal-grid">
                <div class="sinsal-card"><div class="sinsal-head"><strong>천을귀인(天乙貴人)</strong><span class="sinsal-tag">2027 갑·무·경 발동</span></div><p>사주 최고의 길신. 2027 정미년(未)은 갑목·무토·경금 일간에게 천을귀인이 세운으로 직접 들어오는 대길년입니다.</p></div>
                <div class="sinsal-card"><div class="sinsal-head"><strong>도화살 · 홍염살</strong><span class="sinsal-tag">매력·인기운</span></div><p>현대에는 SNS, 영업, 브랜딩, 팬덤, 연애에서 강력한 호감과 스포트라이트를 부르는 무기입니다.</p></div>
                <div class="sinsal-card"><div class="sinsal-head"><strong>역마살 · 화개살</strong><span class="sinsal-tag">이동·전문성</span></div><p>이직·해외·온라인 확장의 역마와 전문 기술·창작·재회운의 화개살 발동 시기를 정확히 짚어드립니다.</p></div>
            </div>
            <div style="margin-top:16px">
                <a class="btn-gold full" href="../" style="display:block;text-align:center;text-decoration:none">
                    ⚡ 내 사주 신살 & 10년 대운 지금 무료 확인하기 →
                </a>
            </div>
        </div>
    `;
    fs.writeFileSync(path.join(fortuneDir, 'sinsal-2027.html'), renderShell({ title, description, canonicalPath, jsonLd, bodyHtml }));
}

// 5) Main Hub: fortune/index.html
{
    const canonicalPath = 'fortune/index.html';
    const title = '2027 정미년 12띠별 무료 신년운세 총정리 (쥐띠~돼지띠 · 삼재 · 일간별) | 별빛사주 2027';
    const description = '2027년 붉은 양의 해(정미년) 12띠별 운세, 삼재띠·대박띠, 10일간별 세운, 무료 만세력·음력 사주·타로·궁합까지 한 곳에서 확인하세요.';
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: `${SITE_URL}/${canonicalPath}`,
    };
    const bodyHtml = `
        <section class="hero" style="padding:28px 0 18px">
            <span class="hero-tag">2027 정미년(丁未年) 전체 운세 인덱스</span>
            <h1>2027년 <span>12띠별 무료 신년운세</span></h1>
            <p class="hero-desc">본인의 띠를 선택해 2027년 핵심 흐름과 출생연도별 사주 풀이를 바로 확인하세요.</p>
        </section>
        <div class="detail-grid">
            ${ZODIAC_META.map((z) => {
                const samjae = getSamjaeStatus2027(z.branchIdx);
                return `
                    <a class="card" href="./${z.slug}-2027.html" style="text-decoration:none;color:inherit;display:block">
                        <div class="sinsal-head"><strong>${z.emoji} 2027년 ${z.ko} 운세</strong><span class="sinsal-tag">${samjae.badge}</span></div>
                        <p style="font-size:12.5px;color:#cbd5e1;margin-top:6px">${z.years.map((y) => `${String(y).slice(2)}년생`).join(' · ')} — ${samjae.label}</p>
                    </a>
                `;
            }).join('')}
        </div>
    `;
    fs.writeFileSync(path.join(fortuneDir, 'index.html'), renderShell({ title, description, canonicalPath, jsonLd, bodyHtml }));
}

// 6) sitemap.xml & robots.txt
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${TODAY_ISO}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(ROOT_DIR, 'sitemap.xml'), sitemapXml);

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
fs.writeFileSync(path.join(ROOT_DIR, 'robots.txt'), robotsTxt);

console.log(`Generated ${sitemapUrls.length} SEO URLs in sitemap.xml + robots.txt.`);
