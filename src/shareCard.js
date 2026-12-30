/**
 * 인스타 스토리 / 카카오톡 공유용 1080x1350 결과 카드 PNG 생성기 (HTML5 Canvas)
 */
import { APP_CONFIG } from '../config.js';

export function downloadShareCardPng(fortune, userName = '') {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');

    // Deep midnight navy -> royal indigo gradient
    const bg = ctx.createLinearGradient(0, 0, 1080, 1350);
    bg.addColorStop(0, '#090d1f');
    bg.addColorStop(0.55, '#131b3a');
    bg.addColorStop(1, '#1e1638');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1080, 1350);

    // Subtle gold frame
    ctx.strokeStyle = 'rgba(245, 208, 122, 0.45)';
    ctx.lineWidth = 4;
    ctx.strokeRect(48, 48, 984, 1254);

    // Star dots
    ctx.fillStyle = 'rgba(255, 240, 195, 0.35)';
    for (let i = 0; i < 45; i += 1) {
        const x = (i * 197 + 90) % 980 + 50;
        const y = (i * 263 + 120) % 1200 + 60;
        ctx.beginPath();
        ctx.arc(x, y, (i % 3) + 1.5, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#f5d07a';
    ctx.font = '600 32px -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", sans-serif';
    ctx.fillText('✦ 2027 정미년(丁未年) 신년 사주 리포트 ✦', 540, 145);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 58px -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", sans-serif';
    const titleText = userName ? `${userName}님의 2027년 운세` : '나의 2027년 정미년 운세';
    ctx.fillText(titleText, 540, 235);

    // Score circle
    ctx.beginPath();
    ctx.arc(540, 420, 126, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(245, 208, 122, 0.12)';
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#f5d07a';
    ctx.stroke();

    ctx.fillStyle = '#f5d07a';
    ctx.font = '800 94px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(`${fortune.totalScore}점`, 540, 445);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 28px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(`2027 세운: ${fortune.year2027TenGod}운`, 540, 495);

    // 4 Pillars boxes
    const pList = [
        { label: '시주', p: fortune.chart.pillars.hour },
        { label: '일주(나)', p: fortune.chart.pillars.day },
        { label: '월주', p: fortune.chart.pillars.month },
        { label: '연주', p: fortune.chart.pillars.year },
    ];
    pList.forEach((item, idx) => {
        const bx = 135 + idx * 210;
        const by = 600;
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fillRect(bx, by, 180, 195);
        ctx.strokeStyle = idx === 1 ? '#f5d07a' : 'rgba(255,255,255,0.16)';
        ctx.lineWidth = idx === 1 ? 3 : 2;
        ctx.strokeRect(bx, by, 180, 195);

        ctx.fillStyle = '#94a3b8';
        ctx.font = '600 24px -apple-system, sans-serif';
        ctx.fillText(item.label, bx + 90, by + 40);

        ctx.fillStyle = item.p ? item.p.stem.color : '#64748b';
        ctx.font = '800 54px serif';
        ctx.fillText(item.p ? item.p.hanja : '미상', bx + 90, by + 115);

        ctx.fillStyle = '#e2e8f0';
        ctx.font = '600 28px -apple-system, sans-serif';
        ctx.fillText(item.p ? item.p.ko : '시간모름', bx + 90, by + 165);
    });

    // Headline & Keywords
    ctx.fillStyle = '#fde68a';
    ctx.font = '700 38px -apple-system, sans-serif';
    ctx.fillText(`"${fortune.headline}"`, 540, 890);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 30px -apple-system, sans-serif';
    ctx.fillText(`#${fortune.keywords.join('   #')}`, 540, 965);

    ctx.fillStyle = '#93c5fd';
    ctx.font = '600 28px -apple-system, sans-serif';
    ctx.fillText(`행운의 오행(용신): ${fortune.chart.yongsinInfo.label} · ${fortune.chart.yongsinInfo.luckyColor}`, 540, 1050);
    ctx.fillText(`행운의 달: ${fortune.premium.bestMonths.join(', ')}`, 540, 1105);

    // Watermark URL for viral organic traffic
    ctx.fillStyle = 'rgba(245, 208, 122, 0.9)';
    ctx.font = '700 30px -apple-system, sans-serif';
    ctx.fillText(`${APP_CONFIG.SITE_NAME} · ${APP_CONFIG.SITE_URL.replace(/^https?:\/\//, '')}`, 540, 1235);

    const dataUrl = canvas.toDataURL('image/png');
    const fileName = `byeolbit-saju-2027-${fortune.chart.pillars.day.ko}.png`;
    if (typeof window !== 'undefined' && window.AndroidAdBridge?.shareCardPng) {
        window.AndroidAdBridge.shareCardPng(dataUrl, fileName);
        return;
    }

    const link = document.createElement('a');
    link.download = fileName;
    link.href = dataUrl;
    link.click();
}
