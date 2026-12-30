import { APP_CONFIG } from './config.js';
import { analyze2027Fortune, analyzeCompatibility, ELEMENT_INFO } from './src/sajuEngine.js';
import { drawTarotSpread } from './src/tarotEngine.js';
import { downloadShareCardPng } from './src/shareCard.js';

const STORAGE_PRO_KEY = 'byeolbit_saju_2027_pro';
const isAndroidApp = typeof window !== 'undefined' && Boolean(window.AndroidAdBridge);
let isPro = localStorage.getItem(STORAGE_PRO_KEY) === 'true';
let lastFortune = null;
let lastCompat = null;
let lastUserName = '';

const $ = (id) => document.getElementById(id);

function showAppToast(message) {
    if (isAndroidApp && window.AndroidAdBridge.showToast) {
        window.AndroidAdBridge.showToast(message);
        return;
    }
    alert(message);
}

function requestAndroidRewardedUnlock() {
    if (!isAndroidApp || !window.AndroidAdBridge.showRewardedAd) return;
    window.AndroidAdBridge.showRewardedAd();
}

window.__onAndroidAdRewarded = () => {
    isPro = true;
    localStorage.setItem(STORAGE_PRO_KEY, 'true');
    syncProUi();
    const banner = $('proWelcomeBanner');
    if (banner) {
        banner.innerHTML = '🎬 <strong>광고 시청 완료!</strong> 2027년 12개월 상세 운세·3장 심층 타로·궁합 풀이가 모두 무료로 해제되었습니다.';
        banner.classList.remove('hidden');
    }
};

window.__onAndroidAdStatus = (msg) => {
    if (msg) showAppToast(msg);
};

window.__handleAndroidBack = () => {
    const modal = $('unlockModal');
    if (modal && !modal.classList.contains('hidden')) {
        closeUnlockModal();
        return 'handled';
    }
    const activeTab = document.querySelector('.tab.active');
    if (activeTab && activeTab.dataset.tab !== 'saju') {
        const sajuTab = document.querySelector('.tab[data-tab="saju"]');
        if (sajuTab) sajuTab.click();
        return 'handled';
    }
    return 'exit';
};

function syncProUi() {
    const pill = $('proStatusPill');
    pill.textContent = isPro ? 'PRO 해제됨' : 'FREE';
    pill.className = `pill ${isPro ? 'pro' : 'free'}`;
    const openBtn = $('openUnlockBtn');
    if (openBtn && isAndroidApp) {
        openBtn.textContent = '🎬 광고 보고 해제';
        openBtn.classList.toggle('hidden', isPro);
    }
    if (lastFortune) renderSajuResult(lastFortune);
    if (lastCompat) renderCompatResult(lastCompat);
}

async function sha256Hex(str) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function tryUnlockWithCode(rawCode) {
    const code = String(rawCode || '').trim().toUpperCase();
    if (!code) return false;
    const digest = await sha256Hex(code);
    if (APP_CONFIG.VALID_UNLOCK_HASHES.includes(digest)) {
        isPro = true;
        localStorage.setItem(STORAGE_PRO_KEY, 'true');
        syncProUi();
        return true;
    }
    return false;
}

function openUnlockModal() {
    if (isAndroidApp) {
        requestAndroidRewardedUnlock();
        return;
    }
    $('modalBadge').textContent = APP_CONFIG.PRO_BADGE_TEXT;
    $('modalOrigPrice').textContent = APP_CONFIG.PRO_ORIGINAL_PRICE;
    $('modalSalePrice').textContent = APP_CONFIG.PRO_SALE_PRICE;
    $('paymentLinkBtn').href = APP_CONFIG.PAYMENT_URL;
    $('paymentLinkBtn').textContent = APP_CONFIG.PAYMENT_CTA_LABEL;
    $('unlockFeedback').textContent = '';
    $('unlockModal').classList.remove('hidden');
}

function closeUnlockModal() {
    $('unlockModal').classList.add('hidden');
}

function renderSajuResult(f) {
    const el = $('sajuResult');
    el.classList.remove('hidden');
    const c = f.chart;
    const pList = [
        { label: '시주(말년)', p: c.pillars.hour, isMe: false },
        { label: '일주(나)', p: c.pillars.day, isMe: true },
        { label: '월주(사회)', p: c.pillars.month, isMe: false },
        { label: '연주(초년)', p: c.pillars.year, isMe: false },
    ];

    const pillarsHtml = pList.map(({ label, p, isMe }) => `
        <div class="pillar-box ${isMe ? 'me' : ''}">
            <div class="pillar-label">${label}</div>
            <div class="pillar-hanja" style="color:${p ? p.stem.color : '#64748b'}">${p ? p.hanja : '미상'}</div>
            <div class="pillar-ko">${p ? p.ko : '시간모름'}</div>
            <div class="pillar-god">${p ? p.tenGod : '-'}</div>
        </div>
    `).join('');

    const barsHtml = Object.entries(c.elements).map(([k, count]) => {
        const pct = Math.round((count / c.totalChars) * 100);
        const info = ELEMENT_INFO[k];
        return `
            <div class="el-row">
                <span>${info.label}</span>
                <div class="bar-track"><div class="bar-fill" style="width:${Math.max(6, pct)}%;background:${info.color}"></div></div>
                <strong>${count}</strong>
            </div>
        `;
    }).join('');

    const monthlyHtml = f.premium.monthly.map((m) => `
        <div class="month-card">
            <div class="month-head">
                <span>${m.month}월 · ${m.ganji} (${m.tenGod})</span>
                <span class="m-tag">${m.tag} ${m.score}점</span>
            </div>
            <p>${m.tip}</p>
        </div>
    `).join('');

    const bInfo = c.birthInfo;
    const lunarTxt = bInfo
        ? `양력 ${bInfo.solar.year}.${bInfo.solar.month}.${bInfo.solar.day} · 음력 ${bInfo.lunar.year}.${bInfo.lunar.isLeapMonth ? '윤' : ''}${bInfo.lunar.month}.${bInfo.lunar.day}`
        : '';
    const sinsalHtml = (c.sinsal || []).map((s) => `
        <div class="sinsal-card">
            <div class="sinsal-head"><strong>${s.name}</strong><span class="sinsal-tag">${s.tag}</span></div>
            <p>${s.desc}</p>
        </div>
    `).join('');
    const daeunHtml = (c.daeun?.cycles || []).map((d) => `
        <div class="daeun-item ${d.isCurrent2027 ? 'active' : ''}">
            <div class="daeun-age">${d.ageStart}~${d.ageEnd}세</div>
            <div class="daeun-ganji" style="color:${d.color}">${d.hanja}</div>
            <div class="daeun-meta">${d.ko} · ${d.tenGod}</div>
            ${d.isCurrent2027 ? '<span class="daeun-now">2027 현재 대운</span>' : ''}
        </div>
    `).join('');

    el.innerHTML = `
        <div class="card score-banner">
            <div style="flex:1;min-width:220px">
                <div style="font-size:12px;color:var(--gold);font-weight:700">${f.yearLabel} · ${c.zodiac}띠 · ${c.pillars.day.ko}(${c.pillars.day.hanja}) 일주</div>
                <h2 style="font-size:21px;margin:4px 0 6px">${f.headline}</h2>
                <p style="font-size:13px;color:#e2e8f0">${f.freeSummary}</p>
                <div class="kw-row">${f.keywords.map((k) => `<span class="kw">#${k}</span>`).join('')}</div>
            </div>
            <div class="score-badge">
                <strong>${f.totalScore}</strong>
                <span>2027 총점</span>
            </div>
        </div>

        <div class="card">
            <h3 class="section-title">정밀 만세력 사주 명식 & 오행 분석</h3>
            <p class="section-sub">${lunarTxt ? `${lunarTxt}<br />` : ''}일간: <strong>${c.dayMaster.ko}(${c.dayMaster.hanja})</strong> · ${c.dayMaster.trait} · 신강/신약: <strong>${c.strength}</strong> · 핵심 용신: <strong>${c.yongsinInfo.label}</strong></p>
            <div class="pillars-grid">${pillarsHtml}</div>
            <div class="el-bars">${barsHtml}</div>
            ${c.samjae2027 ? `
                <div class="samjae-strip ${c.samjae2027.isSamjae ? 'warn' : ''}">
                    <span class="samjae-badge">${c.samjae2027.badge} · ${c.samjae2027.label}</span>
                    <span>${c.samjae2027.advice}</span>
                </div>
            ` : ''}
            <p style="font-size:12px;color:#93c5fd;margin-top:12px">
                ✦ 행운의 색: ${c.yongsinInfo.luckyColor} · 행운의 방위: ${c.yongsinInfo.direction} · 행운의 숫자: ${c.yongsinInfo.numbers}
            </p>
            <div class="share-bar">
                <button id="downloadCardBtn" class="btn-outline" type="button">📸 인스타·카톡 공유 카드 저장</button>
                <button id="copyLinkBtn" class="btn-outline" type="button">🔗 친구에게 링크 공유</button>
                ${isPro ? '<button id="printPdfBtn" class="btn-primary" type="button">🖨️ 리포트 PDF 저장</button>' : ''}
            </div>
        </div>

        <div class="card">
            <h3 class="section-title">⚡ 핵심 신살(神殺) & 2027 세운 발동 분석</h3>
            <p class="section-sub">사주 원국과 2027 정미년(丁未年)에서 활성화되는 주요 귀인·신살 기운입니다.</p>
            <div class="sinsal-grid">${sinsalHtml}</div>
        </div>

        <div class="card paywall-wrap">
            <h3 class="section-title">💎 2027 정미년 프리미엄 심층 리포트 (10년 대운 · 재물·직장·연애 · 12개월)</h3>
            <div class="${isPro ? '' : 'blurred'}">
                <div class="detail-item" style="margin-bottom:10px">
                    <h4>🌊 10년 대운(大運) 타임라인 — ${c.daeun.direction} · 입운 ${c.daeun.startAge}세 (2027년 현재 ${c.daeun.activeCycle.ko}(${c.daeun.activeCycle.hanja}) · ${c.daeun.activeCycle.tenGod} 대운)</h4>
                    <div class="daeun-grid">${daeunHtml}</div>
                </div>
                <div class="detail-grid">
                    <div class="detail-item"><h4>💰 재물·투자운</h4><p>${f.premium.wealth}</p></div>
                    <div class="detail-item"><h4>💼 직장·이직·사업운</h4><p>${f.premium.career}</p></div>
                    <div class="detail-item"><h4>💞 연애·결혼·귀인운</h4><p>${f.premium.love}</p></div>
                    <div class="detail-item"><h4>🌿 건강·개운 처방</h4><p>${f.premium.health}</p></div>
                </div>
                <div class="detail-item" style="margin-top:10px">
                    <h4>📅 2027 핵심 타이밍</h4>
                    <p><strong>대길 추천 달:</strong> ${f.premium.bestMonths.join(', ')}<br /><strong>주의해야 할 달:</strong> ${f.premium.cautionMonth}</p>
                </div>
                <div class="month-grid">${monthlyHtml}</div>
            </div>
            ${isPro ? '' : `
                <div class="paywall-overlay">
                    <h3>🔒 10년 대운 타임라인 · 2027년 12개월 상세 운세 & 재물·이직·연애 풀이</h3>
                    <p>${isAndroidApp
                        ? `짧은 광고 1편만 시청하면 10년 대운 흐름과 가장 돈이 들어오는 달(${f.premium.bestMonths[0]} 등)을 포함한 전체 리포트를 무료로 바로 열 수 있습니다.`
                        : `10년 대운 타임라인과 가장 돈이 들어오는 달(${f.premium.bestMonths[0]} 등)을 포함한 전체 리포트를 ${APP_CONFIG.PRO_SALE_PRICE}에 평생 소장하세요.`}</p>
                    <button id="unlockFromSajuBtn" class="btn-gold" type="button">${isAndroidApp ? '🎬 광고 1편 보고 무료 잠금해제' : `✨ ${APP_CONFIG.PRO_SALE_PRICE}으로 전체 잠금해제`}</button>
                </div>
            `}
        </div>
    `;

    $('downloadCardBtn')?.addEventListener('click', () => downloadShareCardPng(f, lastUserName));
    $('copyLinkBtn')?.addEventListener('click', async () => {
        if (isAndroidApp && window.AndroidAdBridge.shareText) {
            window.AndroidAdBridge.shareText(
                '별빛사주 2027 신년운세',
                `2027 정미년 내 사주 점수는 ${f.totalScore}점! (${f.headline})\n별빛사주 2027에서 무료로 확인해보세요 👉 ${APP_CONFIG.SITE_URL}`,
            );
            return;
        }
        try {
            await navigator.clipboard.writeText(window.location.href);
            $('copyLinkBtn').textContent = '✓ 링크 복사 완료!';
            setTimeout(() => { $('copyLinkBtn').textContent = '🔗 친구에게 링크 공유'; }, 1800);
        } catch {
            alert('주소창 링크를 복사해 공유해 주세요.');
        }
    });
    $('printPdfBtn')?.addEventListener('click', () => {
        if (isAndroidApp && window.AndroidAdBridge.printPage) {
            window.AndroidAdBridge.printPage();
            return;
        }
        window.print();
    });
    $('unlockFromSajuBtn')?.addEventListener('click', openUnlockModal);
}

function renderTarot(spread) {
    const el = $('tarotResult');
    el.classList.remove('hidden');
    el.innerHTML = `
        <div class="tarot-cards-grid">
            ${spread.map((s) => `
                <article class="tarot-card">
                    <div class="tarot-pos">${s.position}</div>
                    <div class="tarot-sym ${s.reversed ? 'rev' : ''}">${s.card.symbol}</div>
                    <div class="tarot-name">${s.card.num}. ${s.card.ko} (${s.card.name})</div>
                    <div class="tarot-orient">${s.orientationLabel} · ${s.keyword}</div>
                    <p class="tarot-reading">${s.reading}</p>
                </article>
            `).join('')}
        </div>
    `;
}

function renderCompatResult(c) {
    const el = $('compatResult');
    el.classList.remove('hidden');
    el.innerHTML = `
        <div class="card score-banner">
            <div style="flex:1;min-width:220px">
                <div style="font-size:12px;color:var(--gold);font-weight:700">
                    나 ${c.personA.dayPillar}(${c.personA.dayHanja}) × 상대 ${c.personB.dayPillar}(${c.personB.dayHanja})
                </div>
                <h2 style="font-size:22px;margin:4px 0 8px">${c.grade} · 서로에게 ${c.relationAtoB} / ${c.relationBtoA}</h2>
                <ul style="padding-left:18px;font-size:13px;color:#e2e8f0">
                    ${c.highlights.map((h) => `<li>${h}</li>`).join('')}
                </ul>
            </div>
            <div class="score-badge">
                <strong>${c.score}</strong>
                <span>궁합 점수</span>
            </div>
        </div>
        <div class="card paywall-wrap">
            <h3 class="section-title">💞 2027 궁합 심층 처방 & 관계 진전 타이밍</h3>
            <div class="detail-grid ${isPro ? '' : 'blurred'}">
                <div class="detail-item"><h4>💬 갈등 해결 가이드</h4><p>${c.premiumAdvice.conflictTip}</p></div>
                <div class="detail-item"><h4>📅 2027 관계·결혼 타이밍</h4><p>${c.premiumAdvice.timing2027}</p></div>
            </div>
            ${isPro ? '' : `
                <div class="paywall-overlay">
                    <h3>🔒 갈등 해결법 & 2027년 관계 진전 타이밍</h3>
                    <p>${isAndroidApp
                        ? '짧은 광고 1편을 시청하면 사주·타로·궁합 심층 리포트를 모두 무료로 열 수 있습니다.'
                        : '프리미엄 잠금해제로 사주·타로·궁합 심층 리포트를 모두 열 수 있습니다.'}</p>
                    <button id="unlockFromCompatBtn" class="btn-gold" type="button">${isAndroidApp ? '🎬 광고 1편 보고 무료 해제' : `✨ ${APP_CONFIG.PRO_SALE_PRICE}으로 잠금해제`}</button>
                </div>
            `}
        </div>
    `;
    $('unlockFromCompatBtn')?.addEventListener('click', openUnlockModal);
}

// 탭 전환
document.querySelectorAll('.tab').forEach((btn) => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        $(`panel-${btn.dataset.tab}`).classList.add('active');
    });
});

// 사주 폼
function runSajuCalculation() {
    const calVal = $('sajuCalendar')?.value || 'solar';
    const calendarType = calVal === 'solar' ? 'solar' : 'lunar';
    const isLeapMonth = calVal === 'lunar-leap';
    const gender = $('sajuGender')?.value || 'female';

    lastUserName = $('sajuName').value.trim();
    lastFortune = analyze2027Fortune({
        year: Number($('sajuYear').value),
        month: Number($('sajuMonth').value),
        day: Number($('sajuDay').value),
        hour: $('sajuHour').value === '' ? null : Number($('sajuHour').value),
        calendarType,
        isLeapMonth,
        gender,
        useTrueSolarTime: $('sajuTrueSolar').checked,
    });
    renderSajuResult(lastFortune);
}

$('sajuForm').addEventListener('submit', (e) => {
    e.preventDefault();
    try {
        runSajuCalculation();
    } catch (err) {
        alert(err.message);
    }
});

// 타로 버튼
$('drawOneBtn').addEventListener('click', () => renderTarot(drawTarotSpread({ count: 1 })));
$('drawThreeBtn').addEventListener('click', () => {
    if (!isPro) { openUnlockModal(); return; }
    renderTarot(drawTarotSpread({ count: 3 }));
});

// 궁합 폼
$('compatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    try {
        lastCompat = analyzeCompatibility(
            { year: Number($('p1Year').value), month: Number($('p1Month').value), day: Number($('p1Day').value) },
            { year: Number($('p2Year').value), month: Number($('p2Month').value), day: Number($('p2Day').value) },
        );
        renderCompatResult(lastCompat);
    } catch (err) {
        alert(err.message);
    }
});

// 모달 & 코드 적용
$('openUnlockBtn').addEventListener('click', openUnlockModal);
$('closeModalBtn').addEventListener('click', closeUnlockModal);
$('unlockModal').addEventListener('click', (e) => { if (e.target.id === 'unlockModal') closeUnlockModal(); });
$('applyCodeBtn').addEventListener('click', async () => {
    if (await tryUnlockWithCode($('unlockCodeInput').value)) {
        $('unlockFeedback').style.color = '#86efac';
        $('unlockFeedback').textContent = '✓ 프리미엄 리포트가 해제되었습니다!';
        setTimeout(closeUnlockModal, 900);
    } else {
        $('unlockFeedback').style.color = '#fda4af';
        $('unlockFeedback').textContent = '유효하지 않은 코드입니다. 결제 후 받은 코드를 확인해 주세요.';
    }
});

// URL 파라미터 ?unlock=CODE 자동 해제 지원 (해제 후 주소창에서 코드 자동 숨김)
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('unlock')) {
    tryUnlockWithCode(urlParams.get('unlock')).then((ok) => {
        if (ok) {
            const banner = $('proWelcomeBanner');
            if (banner) banner.classList.remove('hidden');
            try {
                window.history.replaceState({}, '', window.location.pathname + window.location.hash);
            } catch { /* ignore history API restrictions */ }
        }
    });
}

// SEO 랜딩 페이지에서 넘어온 ?year=YYYY&auto=1 프리필 자동 실행 지원
if (urlParams.get('year')) {
    const qYear = Number(urlParams.get('year'));
    if (Number.isInteger(qYear) && qYear >= 1920 && qYear <= 2035) {
        $('sajuYear').value = String(qYear);
        if (urlParams.get('month')) $('sajuMonth').value = String(Number(urlParams.get('month')));
        if (urlParams.get('day')) $('sajuDay').value = String(Number(urlParams.get('day')));
        if (urlParams.get('auto') === '1') {
            try { runSajuCalculation(); } catch { /* ignore invalid deep link */ }
        }
    }
}

// 광고 슬롯 초기화 (커스텀 도메인 + AdSense 승인 후 활성화)
if (APP_CONFIG.ENABLE_AD_SLOTS && APP_CONFIG.ADSENSE_CLIENT_ID) {
    $('adSlotTop').classList.remove('hidden');
    $('adSlotBottom').classList.remove('hidden');
}
if (isAndroidApp && $('seoHubSection')) {
    $('seoHubSection').classList.add('hidden');
}
$('footerContact').href = `mailto:${APP_CONFIG.CONTACT_EMAIL}`;
syncProUi();

// PWA Service Worker 등록
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
}
