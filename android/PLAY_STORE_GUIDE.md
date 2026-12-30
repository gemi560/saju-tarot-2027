# 별빛사주 2027 — Google Play 출시 & AdMob 수익화 가이드 (API 36 준수)

## 1. 빌드 산출물 위치
- **Google Play 스토어 업로드용 서명 번들 (`.aab`):**  
  `android/app/build/outputs/bundle/release/app-release.aab`
- **안드로이드 폰 직접 설치 테스트용 (`.apk`):**  
  `android/app/build/outputs/apk/debug/app-debug.apk`
- **스토어 등록 그래픽:**
  - 앱 아이콘 (512×512): `play-store-assets/app-icon-512x512.png`
  - 그래픽 이미지 (1024×500): `play-store-assets/feature-graphic-1024x500.png`
- **업로드 서명 키스토어 (분실 주의 · Git 미포함):**  
  `/home/antigravity/saju-tarot-2027-keys/upload-keystore.jks`

> **정책 준수 체크 완료:**
> - `targetSdk 36` (Android 16 — 2026년 8월 31일 이후 Google Play 필수 기준 충족)
> - 앱 내부에 외부 결제 링크(래피드 등) 완전 제거 → **Google AdMob 보상형 광고 + 하단 적응형 배너** 전용
> - 모든 사주/타로/궁합 계산 엔진 앱 내부 번들링 → 오프라인에서도 동작
> - 개인정보처리방침 URL (`https://gemi560.github.io/saju-tarot-2027/privacy-policy.html`)에 AdMob 광고 ID 고지 완료

---

## 2. 실제 AdMob 수익화 연결 (3줄 교체 · 1분)
현재 빌드에는 Google 공식 테스트 광고 ID가 들어 있어 테스트 시 바로 광고 화면을 확인할 수 있습니다.  
정식 출시 전 [Google AdMob](https://admob.google.com)에서 무료 가입 후 앱을 등록하고 아래 3개 ID를 발급받으세요:
1. **앱 ID** (`ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY`)
2. **배너 광고 단위 ID** (`ca-app-pub-XXXXXXXXXXXXXXXX/AAAAAAAAAA`)
3. **보상형 광고 단위 ID** (`ca-app-pub-XXXXXXXXXXXXXXXX/BBBBBBBBBB`)

발급받은 3개 값을 `android/admob.properties`에 넣고 아래 명령만 실행하면 정식 수익화 `.aab`가 재생성됩니다:
```bash
./android/sync_and_build.sh
```
*(또한 `app-ads.txt` 파일에 AdMob 게시자 ID를 넣어 GitHub Pages 루트에 올려두면 AdMob 광고 단가(eCPM)가 올라갑니다.)*

---

## 3. Google Play Console 복붙 등록 문구

- **앱 이름 (30자 이내):**  
  `별빛사주 2027 - 정미년 신년운세·타로·궁합`
- **간단한 설명 (80자 이내):**  
  `2027 정미년 무료 신년사주, 정밀 만세력, 오늘의 타로, 사주 궁합까지 회원가입 없이 3초 만에 확인하세요.`
- **자세한 설명:**
  ```text
  2027년 정미년(丁未年 · 붉은 양의 해), 나의 1년 흐름을 가장 깔끔하고 정확하게 확인해 보세요!

  [주요 기능]
  ✦ 2027 정미년 신년 사주 & 정밀 만세력
  - 한국천문연구원(KASI) 기준 만세력 및 한국 경도(동경 127°) 진태양시 보정 지원
  - 사주 원국(연주·월주·일주·시주), 십신, 오행 균형 차트, 핵심 용신과 행운의 색·방위·숫자 분석
  - 2027년 총점, 재물운·직장/이직운·연애운·건강운 및 1월~12월 월별 상세 운세 리포트

  ✦ 오늘의 타로 & 2027 상·하반기 3장 심층 타로
  - 22장 메이저 아르카나 정방향/역방향 자동 해석

  ✦ 2027 사주 궁합 분석
  - 나와 상대방의 일간 상생·상극 관계, 궁합 점수, 갈등 해결 가이드 및 2027년 관계 타이밍

  ✦ 결과 카드 공유 & PDF 저장
  - 인스타 스토리·카카오톡 공유용 1080×1350 결과 카드 즉시 생성 및 공유
  - 회원가입 없음 · 생년월일 외부 서버 전송 없음 (기기 내부 100% 오프라인 계산)

  ※ 본 앱의 모든 운세·타로 풀이는 참고 및 엔터테인먼트 목적으로 제공됩니다.
  ```
- **카테고리:** 라이프스타일 (또는 엔터테인먼트)
- **개인정보처리방침 URL:** `https://gemi560.github.io/saju-tarot-2027/privacy-policy.html`
- **광고 포함 여부:** **예, 앱에 광고가 포함됨**
- **데이터 보안(Data Safety) 체크:**
  - 데이터 수집 여부: **예** (AdMob SDK가 기기 또는 기타 ID[광고 ID], 대략적 위치, 앱 상호작용 수집 — 광고·마케팅 목적)
  - 생년월일/이름 수집 여부: **아니요** (기기 내부 로컬 계산만 수행, 서버 미전송)

---

## 4. 개인 개발자 계정 비공개 테스트(12명 × 14일) 빠른 통과 팁
2023년 11월 이후 개설한 개인 계정은 정식 출시 전 **12명 테스터 × 14일 연속 참여**가 필요합니다.
- Play Console → **테스트 → 비공개 테스트** 트랙에 `app-release.aab` 먼저 업로드
- 가족/지인 또는 무료 상호 테스터 품앗이 커뮤니티(인디 개발자 카페·오픈채팅·Reddit `r/AndroidClosedTesting`)에서 테스터 15명 이상(이탈 대비 여유분) 이메일 등록 후 14일 유지 → 프로덕션 액세스 신청!
