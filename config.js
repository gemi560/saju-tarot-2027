/**
 * 별빛사주 2027 — 수익화 및 운영 설정 파일
 * 결제 링크(카카오페이 송금 / 크몽 / 스마트스토어 / 오픈채팅 / Polar 등)만 넣으면 바로 유료 판매가 가능합니다.
 */
export const APP_CONFIG = {
    SITE_NAME: '별빛사주 2027',
    SITE_URL: 'https://saju-tarot-2027.pages.dev',
    CONTACT_EMAIL: 'bong47pp@gmail.com',

    // === 1) 유료 프리미엄 리포트 설정 ===
    PRO_ORIGINAL_PRICE: '9,900원',
    PRO_SALE_PRICE: '3,900원',
    PRO_BADGE_TEXT: '2027 정미년 신년특가 60% OFF',

    // 실제 결제/신청 링크로 교체하세요 (예: 크몽 상품 URL, 카카오페이 송금 링크, 오픈채팅 URL, 스마트스토어 URL)
    PAYMENT_URL: 'mailto:bong47pp@gmail.com?subject=%5B%EB%B3%84%EB%B9%9B%EC%82%AC%EC%A3%BC%202027%5D%20%ED%94%84%EB%A6%AC%EB%AF%B8%EC%97%84%20%EB%A6%AC%ED%8F%AC%ED%8A%B8%20%EC%9E%A0%EA%B8%88%ED%95%B4%EC%A0%9C%20%EC%8B%A0%EC%B2%AD',
    PAYMENT_CTA_LABEL: '3,900원 결제 · 코드 받기',

    // 결제 완료 고객에게 안내할 잠금해제 코드 (대소문자 구분 없음, 원할 때 자유롭게 교체/추가 가능)
    VALID_UNLOCK_CODES: [
        'SAJU2027-PRO',
        'JEONGMI-2027',
        'STAR2027-VIP',
    ],

    // === 2) 광고 슬롯 설정 (커스텀 도메인 연결 후 입력 시 자동 활성화) ===
    ENABLE_AD_SLOTS: false,
    ADSENSE_CLIENT_ID: '', // 예: 'ca-pub-xxxxxxxxxxxxxxxx'
    ADSENSE_SLOT_TOP: '',
    ADSENSE_SLOT_BOTTOM: '',
};
