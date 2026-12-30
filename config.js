/**
 * 별빛사주 2027 — 수익화 및 운영 설정 파일
 * 결제 링크(카카오페이 송금 / 크몽 / 스마트스토어 / 오픈채팅 / Polar 등)만 교체하면 바로 판매 가능합니다.
 */
export const APP_CONFIG = {
    SITE_NAME: '별빛사주 2027',
    SITE_URL: 'https://gemi560.github.io/saju-tarot-2027/',
    CONTACT_EMAIL: 'bong47pp@gmail.com',

    // === 1) 유료 프리미엄 리포트 설정 ===
    PRO_ORIGINAL_PRICE: '9,900원',
    PRO_SALE_PRICE: '3,900원',
    PRO_BADGE_TEXT: '2027 정미년 신년특가 60% OFF',

    // 실제 결제/신청 링크로 교체하세요 (예: 래피드, 크몽, 오픈채팅, 스마트스토어 URL)
    PAYMENT_URL: 'https://www.latpeed.com/products/3dQXP',
    PAYMENT_CTA_LABEL: '✨ 3,900원 결제 · 즉시 잠금해제',

    // 잠금해제 코드 SHA-256 해시 (소스코드/개발자도구에서 원문 코드 비노출)
    VALID_UNLOCK_HASHES: [
        'f6a6bb5d016adc165d60e92abea03d344af263036ef792c9870c2bc2a0008ba6',
        'ddaa7959edf96aac996f6c2bf32e938b8e95b74d96cefbf03f3a0392022ddca9',
        '30256f06438d9ea7c0225a940d87a7b0d9e0387978486122a321401f5a2f9fb0',
    ],

    // === 2) 광고 슬롯 설정 (커스텀 도메인 + AdSense 승인 후 활성화) ===
    ENABLE_AD_SLOTS: false,
    ADSENSE_CLIENT_ID: '',
    ADSENSE_SLOT_TOP: '',
    ADSENSE_SLOT_BOTTOM: '',
};
