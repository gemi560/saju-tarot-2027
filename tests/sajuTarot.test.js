import test from 'node:test';
import assert from 'node:assert/strict';
import { analyze2027Fortune, analyzeCompatibility, calculateFourPillars } from '../src/sajuEngine.js';
import { drawTarotSpread, TAROT_DECK } from '../src/tarotEngine.js';

test('KASI verified date 2026-12-30 matches 병오년 경자월 무인일', () => {
    const res = calculateFourPillars({ year: 2026, month: 12, day: 30, hour: null });
    assert.equal(res.pillars.year.hanja, '丙午');
    assert.equal(res.pillars.month.hanja, '庚子');
    assert.equal(res.pillars.day.hanja, '戊寅');
});

test('KASI verified date 2026-12-31 matches 기묘일', () => {
    const res = calculateFourPillars({ year: 2026, month: 12, day: 31, hour: null });
    assert.equal(res.pillars.day.hanja, '己卯');
});

test('Historical cross-check 1948-08-15 12:00 matches 무자년 경신월 임신일 병오시', () => {
    const res = calculateFourPillars({ year: 1948, month: 8, day: 15, hour: 12, minute: 0, useTrueSolarTime: false });
    assert.equal(res.pillars.year.hanja, '戊子');
    assert.equal(res.pillars.month.hanja, '庚申');
    assert.equal(res.pillars.day.hanja, '壬申');
    assert.equal(res.pillars.hour.hanja, '丙午');
});

test('analyze2027Fortune produces 12-month calendar, score, keywords & yongsin', () => {
    const f = analyze2027Fortune({ year: 1995, month: 5, day: 15, hour: 12 });
    assert.ok(f.totalScore >= 62 && f.totalScore <= 98);
    assert.equal(f.premium.monthly.length, 12);
    assert.equal(f.keywords.length, 3);
    assert.ok(f.chart.yongsinInfo.luckyColor.length > 0);
});

test('analyzeCompatibility and Tarot 1-card / 3-card spreads work cleanly', () => {
    const c = analyzeCompatibility({ year: 1995, month: 5, day: 15 }, { year: 1996, month: 10, day: 22 });
    assert.ok(c.score >= 55 && c.score <= 99);
    assert.ok(c.highlights.length >= 1);

    assert.equal(TAROT_DECK.length, 22);
    const s1 = drawTarotSpread({ count: 1, seed: 42 });
    const s3 = drawTarotSpread({ count: 3, seed: 42 });
    assert.equal(s1.length, 1);
    assert.equal(s3.length, 3);
    assert.equal(new Set(s3.map((x) => x.card.id)).size, 3);
});

test('KASI Lunar-to-Solar conversion matches 2027 Seollal and 2026 Chuseok exactly', () => {
    const seollal2027 = calculateFourPillars({ year: 2027, month: 1, day: 1, calendarType: 'lunar', isLeapMonth: false });
    assert.deepEqual(seollal2027.birthInfo.solar, { year: 2027, month: 2, day: 7 });

    const chuseok2026 = calculateFourPillars({ year: 2026, month: 8, day: 15, calendarType: 'lunar', isLeapMonth: false });
    assert.deepEqual(chuseok2026.birthInfo.solar, { year: 2026, month: 9, day: 25 });
});

test('Daeun timeline calculates 8 cycles with opposite direction for male vs female', () => {
    const male = calculateFourPillars({ year: 1995, month: 5, day: 15, gender: 'male' });
    const female = calculateFourPillars({ year: 1995, month: 5, day: 15, gender: 'female' });
    assert.equal(male.daeun.cycles.length, 8);
    assert.equal(female.daeun.cycles.length, 8);
    assert.notEqual(male.daeun.direction, female.daeun.direction);
    assert.ok(male.daeun.activeCycle);
});

test('2027 Samjae and Sinsal detectors flag snake/rooster/ox as Samjae and horse as Yukhap', () => {
    const ox = calculateFourPillars({ year: 1997, month: 6, day: 10 }); // 정축(소띠)
    assert.equal(ox.samjae2027.isSamjae, true);
    const horse = calculateFourPillars({ year: 1990, month: 6, day: 10 }); // 경오(말띠)
    assert.equal(horse.samjae2027.isSamjae, false);
    assert.match(horse.samjae2027.label, /육합/);
    assert.ok(horse.sinsal.length >= 1);
});
