# 별빛사주 2027 — 무료 웹 배포(Cloudflare Pages) & Google Play 앱 전환 가이드

## 1. Cloudflare Pages 무료 배포 (비용 \$0 · 1분)
이 프로젝트는 100% 정적 파일(빌드 명령 불필요)이라 GitHub 저장소 연결만으로 무료 호스팅됩니다.
1. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. 저장소 선택: `gemi560/saju-tarot-2027` (또는 `wrangler pages deploy . --project-name saju-tarot-2027`)
3. Build command: **비워둠(없음)** / Build output directory: `/`
4. 배포 완료 후 `https://saju-tarot-2027.pages.dev` 즉시 오픈!

## 2. 바로 돈 받기 설정 (`config.js` 1줄 수정 · 비용 \$0)
`config.js` 파일의 `PAYMENT_URL`을 아래 중 하나로 바꾸면 즉시 유료 전환이 가능합니다:
- **가장 빠름 (개인 · 심사 없음):** 크몽/스마트스토어/카카오페이 송금 링크 또는 오픈채팅 링크 연결 → 입금 확인 시 `VALID_UNLOCK_CODES` 중 1개(`SAJU2027-PRO` 등) 또는 `?unlock=SAJU2027-PRO` 링크 전달
- **자동 결제 확장 시:** 토스페이먼츠 / 포트원 / Polar.sh 결제 완료 리다이렉트 URL을 `https://내도메인/?unlock=SAJU2027-PRO`로 연결

## 3. 이미 \$25 결제한 Google Play 계정에 앱 출시 (추가 비용 \$0)
이미 `manifest.webmanifest`, `sw.js`, `icons/icon-192.png`, `icons/icon-512.png`, `privacy-policy.html`이 모두 준비되어 있습니다.
1. Cloudflare Pages 배포 URL을 https://www.pwabuilder.com (무료)에 입력 → **Package for Stores → Android (TWA `.aab`)** 다운로드
2. 다운로드 시 생성되는 `assetlinks.json` 파일을 이 저장소의 `.well-known/assetlinks.json`에 올리면 브라우저 주소창 없이 **네이티브 앱처럼 전체화면 실행**
3. 이미 보유 중인 Google Play Console(\$25 결제 계정)에 `.aab` 업로드 (개인정보처리방침 URL: `https://배포주소/privacy-policy.html`)
4. **주의:** Google Play 신규 개인 개발자 계정은 정식 출시 전 **비공개 테스트 12명 × 14일** 정책이 적용될 수 있으니, **먼저 `pages.dev` 웹으로 12/31~1/2 신년 검색 트래픽을 바로 받으시고**, 병행해서 Play Store 앱 심사를 올리시는 게 가장 빠릅니다.

## 4. 신년 피크(12/31~1/5) 무료 바이럴 홍보 문구 (스레드·인스타·블로그·에브리타임 복붙용)
> 2027년 정미년(붉은 양의 해) 무료 사주 + 2027 타로 + 궁합 볼 수 있는 웹앱 만들었습니다 🔮  
> 한국천문연구원 만세력 기준 + 진태양시 보정까지 들어갔고, 회원가입 없이 3초 만에 결과랑 인스타 스토리 공유 카드까지 바로 저장돼요!  
> 👉 [배포 URL]
