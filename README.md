# 대구운전면허시험장 영문 운전면허증 안내 웹페이지

## 구성
- 모바일 우선 반응형 웹페이지
- 영문 운전면허증 인정국가 지역별 아코디언
- 적성검사·면허 갱신 안내
- Web Share API 기반 '공유하기'
- 링크 복사 기능
- 하단 한국도로교통공단 CI
- QR코드는 배포 후 생성된 고정 URL을 사용

## 가장 중요한 업데이트 방법
국가 변동이 있을 때 `data.js` 파일만 수정하면 됩니다.

1. `updatedAt` 수정
2. `totalCountries`, `totalRegions` 수정
3. 변경된 지역의 `countriesCount`, `regionsCount`, `countries` 수정
4. 저장 후 Vercel에 재배포

웹 디자인 파일(index.html / styles.css / script.js)은 건드리지 않아도 됩니다.

## Vercel 배포 - GitHub 연동 권장
1. GitHub에서 새 저장소(repository)를 만듭니다.
2. 이 폴더 안의 파일 전체를 저장소에 업로드합니다.
3. Vercel에서 `Add New > Project`를 누릅니다.
4. 방금 만든 GitHub 저장소를 선택합니다.
5. Framework Preset은 `Other` 또는 자동 감지를 사용합니다.
6. 별도 Build Command 없이 Deploy 합니다.
7. 생성된 `https://...vercel.app` 주소로 접속해 확인합니다.
8. 최종 주소가 정해진 뒤 그 주소로 QR코드를 제작합니다.

## 이후 국가 목록 수정
GitHub에서 `data.js`를 열고 연필 아이콘(Edit)을 눌러 국가와 기준일만 수정한 뒤 Commit하면,
Vercel이 자동으로 다시 배포합니다.

## 공유 기능 참고
스마트폰에서 `공유하기` 버튼을 누르면 기기의 기본 공유 창이 열립니다.
브라우저가 Web Share API를 지원하지 않는 경우 자동으로 링크 복사를 시도합니다.

## 출처·운영 주의
현재 초기 데이터는 2026. 6. 15. 기준 첨부 안내문을 반영한 것입니다.
인정국가 변경 시 공식 안전운전 통합민원 자료를 확인한 뒤 직접 수정해 주세요.
