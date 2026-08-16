# 신재생에너지센터 ESG 웹사이트 리디자인 시안

실무 프로젝트 1 · ESG 기업 웹사이트 리디자인 및 기업 홍보영상 제작 과제의 웹 구현 결과물입니다.
한국에너지공단 신재생에너지센터(<https://www.knrec.or.kr/biz/main/main.do>)의 ESG 관련 정보 구조를
4개 페이지로 다시 설계했습니다.

> 본 저장소의 페이지는 교육 과정의 리디자인 실습 결과물이며, 한국에너지공단 신재생에너지센터가 운영하는
> 공식 사이트가 아닙니다. 지표·목록·연락처 등 화면에 표시된 값은 화면 구성을 확인하기 위한 예시입니다.

## 공개 URL

<https://qwerewqwerew.github.io/knrec-esg-redesign/>

## 페이지 구성

| 파일 | 페이지 | 주요 내용 |
|---|---|---|
| `index.html` | 홈 | 핵심 메시지, 성과 지표 4종, ESG 요약 3종, 최신 소식 |
| `esg.html` | ESG 소개 | 환경(E)·사회(S)·지배구조(G) 활동 각 3건과 데이터 근거 표, FAQ |
| `reports.html` | 보고서 모음 | 2021–2025 지속가능경영보고서 목록과 원문 링크 |
| `contact.html` | 문의 | 담당 부서 안내 표, 5개 항목 문의 양식 |

## 디자인 시스템

- 주색 `#1B6B4A`, 보조색 `#F2A900`, 배경 `#F7F9F7`, 본문 `#16241E`
- 본문 16px / 행간 1.7, H1 40 · H2 28 · H3 20
- 간격 8px 배수(8·16·24·40·80), 카드 모서리 12px · 버튼 8px
- 컴포넌트: 지표 카드, 콘텐츠 카드, 아코디언, 버튼 2종

## 접근성 기준

- 모든 폼 입력에 `label` 연결, 필수 항목 표시
- 본문 대비 4.5:1 이상, 키보드 포커스 표시(`:focus-visible`)
- 본문 바로가기 링크, 랜드마크(`header`/`main`/`footer`)와 `aria-label` 지정
- 표에 `caption`과 `scope` 지정

## 기술 구성

정적 HTML · CSS · 바닐라 JavaScript로 작성했고 빌드 도구 없이 GitHub Pages로 배포합니다.
외부 폰트·스크립트를 불러오지 않아 첫 화면 로딩에 필요한 요청 수를 줄였습니다.

## 로컬에서 확인하기

```bash
git clone https://github.com/qwerewqwerew/knrec-esg-redesign.git
cd knrec-esg-redesign
python -m http.server 8000
# 브라우저에서 http://localhost:8000 접속
```
