---
name: zotero-library-convention
description: 사용자의 Zotero My Library 정리 규칙(컬렉션 구조, 태그 체계, Inbox 정리 절차, 안전 규칙). Zotero MCP로 아이템을 추가·배치·태그·정리하거나 "Inbox 정리해줘", "읽었어", "논문 저장" 같은 요청을 받을 때 반드시 먼저 읽는다.
---

# Zotero 라이브러리 정리 규칙

적용 범위: **My Library(개인 라이브러리)만**. 그룹 라이브러리(예: 공동연구 그룹)는 공동연구자와 공유되므로 사용자의 명시적 요청 없이는 쓰지 않는다.

## 0. 설정

| 설정 | 현재 값 | 가능한 값 |
|---|---|---|
| 국문 아이템 영문 서지 | `묻기` | `묻기` / `항상 사용` / `사용 안 함` |

- **국문 아이템 영문 서지**: 국문 논문의 Extra 칸에 영문 저자명·제목·학술지명을 채울지 정한다. 영문 논문에서 국문 문헌을 영어로 인용하는 CSL(`american-sociological-association-korean-english`)이 이 값을 쓴다.
  - `묻기`: Inbox 정리 중 국문 아이템이 있을 때마다 이번에 채울지 묻는다(3장 4-1단계).
  - `항상 사용`: 묻지 않고 매번 채운다. 채운 값도 배치안 표에 넣어 승인을 받는다.
  - `사용 안 함`: 묻지도 채우지도 않는다.
  - 사용자가 물음에 "앞으로 계속 채워줘" 또는 "앞으로 묻지 마"라고 답하면 이 표의 값을 `항상 사용` 또는 `사용 안 함`으로 바꾸고 알린다.
  - `~/.claude/skills/zotero-english-metadata/`가 없으면 이 설정은 무시하고 묻지 않는다.

## 1. 컬렉션 구조

```
00_Inbox                 새로 저장한 자료는 전부 여기로 (Zotero Connector 저장 시 선택)
10_Projects/             진행 중인 연구. 끝나면 90_Archive로 이동
20_Courses/              수업 자료
30_Topics/               주제·이론 지식 베이스 (계속 누적)
40_Methods/              방법론 문헌
90_Archive/              끝난 프로젝트·수업
```

현재 트리 (2026-11-04 기준. 공유본에서는 진행 중인 연구 이름을 예시로 바꿈):

```
00_Inbox
10_Projects/
   예시프로젝트/
      LLM 분류(이전 설계)   LLM 직접 분류 방법론(보정·불확실성 등). 연구 설계를 바꾸며 분리
   공동연구: 예시A
   공동연구: 예시B
20_Courses/              학기별 수업: "YY-학기 수업명"
   26-1 사회학이론세미나
   26-1 현대사회의문제들
   26-2 AI시대의사회과학자되기/
      실습_AI시대의사회과학자되기   수업 실습용 자료는 이 하위 컬렉션에
   26-2 질적연구방법/
      마라톤 현장 연구   시카고·JTBC 마라톤 현장연구. 1차는 통과의례·순례, 2차·기말은 구별짓기·진지한 여가·경험 소비 (2026-11-04 생성, 2026-12-21 기말페이퍼 문헌 추가)
30_Topics/
   온라인 상호작용 / 어포던스 / 집합행동 / 사회적 자본 / 감정사회학 / 친밀성 / 사회적 영향·여론
40_Methods/
   계산·LLM 방법 / 질적 방법 / 데이터 수집 / 통계·인과추론
90_Archive
```

- 새 수업은 `20_Courses/` 아래에 `YY-학기 수업명` 형식으로 만든다(예: `27-1 사회연결망분석`). 학기가 끝나도 수업 컬렉션은 그대로 둔다(학기명으로 이미 구분됨).

배치 원칙:
- 컬렉션 = "어디에 쓰는가 / 어떤 분야인가". 태그 = "무엇에 관한 것인가 / 상태".
- 한 아이템은 **프로젝트/수업 컬렉션 1곳 이상 + 30_Topics 또는 40_Methods 1곳 이상**에 함께 넣는 것이 기본. (Zotero 컬렉션은 복사가 아니라 참조라 중복 저장되지 않는다.)
- 프로젝트와 무관하게 받은 자료는 30/40에만 넣어도 된다.
- 하위 컬렉션은 최대 2단계까지. 예외: 수업·프로젝트 컬렉션 아래 3단계는 사용자가 승인한 경우 허용(현재 `실습_AI시대의사회과학자되기`, `LLM 분류(이전 설계)`, `마라톤 현장 연구`). 새 하위 컬렉션은 해당 주제 문헌이 3개 이상 모일 때 만들고, 만들기 전에 사용자에게 제안한다.
- 기존 컬렉션은 삭제 후 재생성하지 말고 **이름 변경·이동으로 재사용**한다(Better BibTeX 자동 내보내기 등 컬렉션 키에 묶인 설정 보호).

## 2. 태그 체계 (3종류만)

| 종류 | 형식 | 값 | 붙이는 주체 |
|---|---|---|---|
| 읽기 상태 | `#` 접두어 | `#읽을것`, `#핵심` | 사용자 (Claude는 요청받을 때만 변경) |
| 문헌 유형 | `유형/` 접두어 | `유형/이론`, `유형/실증`, `유형/방법론`, `유형/리뷰` | Claude |
| 개념 키워드 | 접두어 없음 | 아래 표기 규칙 | Claude |

읽기 상태 규칙:
- 새로 들어온 아이템에는 `#읽을것`을 붙인다.
- `#읽을것`이 없으면 = 읽은 것. `#읽음` 태그는 만들지 않는다.
- 사용자는 색깔 태그 단축키(1 = `#읽을것`, 2 = `#핵심`)로 직접 토글한다.
- Inbox 정리 시 PDF 하이라이트·노트가 생긴 `#읽을것` 아이템을 찾아 "읽음 처리할까요?"라고 **묻기만** 한다. 자동 변경 금지.

개념 키워드 표기 규칙:
- 기본 형식: `한글(영어)` — 한글은 띄어쓰기 없이, 영어는 소문자. 예: `탈억제(disinhibition)`, `사회적자본(social capital)`
- 약어·정착된 번역어가 없는 용어는 영어만: `LLM`, `SIDE`, `CMC`, `API`, `ECE`, `NCE`
- 고유명사는 원어 그대로: `메갈리아`
- 아이템당 3~5개. "나중에 이 개념으로 검색할 일이 있는가"가 기준.
- **새 키워드를 만들기 전에 아래 어휘 목록과 Zotero의 기존 태그를 먼저 확인**하고, 있는 것을 재사용한다. 새로 만든 키워드는 이 파일의 목록에 추가한다.
- arXiv 등에서 자동으로 붙는 태그(`Computer Science - ...` 등)는 정리 시 삭제를 제안한다.
- `zotmoov` 태그는 ZotMoov 플러그인 관련일 수 있으므로 건드리지 않는다.

### 키워드 어휘 목록

온라인 상호작용: `탈억제(disinhibition)`, `탈억제비판(disinhibition critique)` (= 탈억제 효과를 반박하는 이론·연구), `익명성(anonymity)`, `탈개인화(deindividuation)`, `SIDE`, `CMC`, `단서감소(reduced cues)`, `자기개방(self-disclosure)`, `독성(toxicity)`, `문제적인터넷사용(problematic internet use)`, `온라인커뮤니티(online community)`, `정체성(identity)`, `메갈리아`, `무례함(incivility)`, `실명제(real-name policy)`, `가명성(pseudonymity)`, `사회규범(social norms)`, `젠더(gender)`
사회적 영향·여론: `초기댓글효과(early comment effect)`, `사회적영향(social influence)`, `동조(conformity)`, `허딩(herding)`, `침묵의나선(spiral of silence)`, `소수영향(minority influence)`
어포던스: `어포던스(affordance)`
집합행동: `집합행동(collective action)`, `임계치모델(threshold model)`, `선호위장(preference falsification)`, `헤게모니(hegemony)`, `성폭력(sexual violence)`, `기억(memory)` (2026-11-16 추가)
사회적 자본·불평등: `사회적자본(social capital)`, `인적자본(human capital)`, `사회연결망(social network)`, `교육성취(educational achievement)`, `학연(school ties)`, `노동시장(labor market)`, `지역이동(regional mobility)`, `청년(youth)`, `인종(race)`, `계급(social class)`, `사회적구별(social differentiation)`, `유행(fashion)`, `모방(imitation)` (2026-11-22 추가)
감정·친밀성: `감정사회학(sociology of emotions)`, `친밀성(intimacy)`, `연애(romantic relationship)`, `미디어효과(media effects)`, `순수한관계(pure relationship)`, `낭만적사랑(romantic love)`, `섹슈얼리티(sexuality)`, `감정노동(emotional labor)`, `일가정양립(work-family balance)`, `돌봄(care)` (2026-11-16 추가)
페미니즘: `페미니즘(feminism)`, `의식고양(consciousness raising)`, `가사노동(domestic labor)` (2026-11-16 추가)
의례·순례: `통과의례(rites of passage)`, `리미널리티(liminality)`, `코뮤니타스(communitas)`, `순례(pilgrimage)`
여가·스포츠·소비: `진지한여가(serious leisure)`, `마라톤(marathon)`, `사회세계(social world)`, `스포츠관광(sport tourism)`, `고통(suffering)`, `체화(embodiment)`, `경험소비(experiential consumption)`, `소비문화(consumer culture)`, `진정성(authenticity)`, `문화자본(cultural capital)`, `하위문화자본(subcultural capital)` (2026-12-21 추가)
정보·오락 효용: `서스펜스(suspense)`, `놀람(surprise)`, `비도구적정보(noninstrumental information)` (= 행동에 쓰이지 않는 정보에 대한 수요), `정보설계(information design)` (2026-12-22 추가)
미디어: `프레이밍(framing)`, `뉴스이용(news use)`, `뉴스댓글(news comments)` (= 포털·언론사 뉴스 댓글의 이용·인식·운영 정책, 2026-12-15 추가)
질적 방법: `질적내용분석(qualitative content analysis)`, `성찰적주제분석(reflexive thematic analysis)`, `성찰성(reflexivity)`, `에스노그라피(ethnography)`, `글쓰기(writing)`, `신뢰성(reliability)`, `불편한표본(inconvenience sample)`, `사례확장방법(extended case method)`, `참여관찰(participant observation)`, `심층면접(in-depth interview)`, `자문화기술지(autoethnography)` (2026-12-21 추가), `연구윤리(research ethics)`, `IRB`, `인간대상연구(human subjects research)` (2026-11-16 추가)
계산·LLM: `LLM`, `생성형AI(generative AI)`, `보정(calibration)`, `과신(overconfidence)`, `불확실성표현(uncertainty expression)`, `ECE`, `NCE`, `프롬프트(prompting)`, `퓨샷학습(few-shot learning)`, `텍스트분류(text classification)`, `언어다양성(linguistic diversity)`, `사전학습언어모델(pretrained language model)`, `혐오표현(hate speech)`, `인간시뮬레이션(human simulation)` (= LLM으로 인간 피험자·사회적 상호작용을 시뮬레이션), `편향(bias)`, `입장탐지(stance detection)`, `감성분석(sentiment analysis)`, `텍스트주석(text annotation)` (= 사람·LLM이 텍스트에 라벨을 붙이는 작업), `크라우드소싱(crowdsourcing)`, `자동텍스트분석(automated text analysis)`, `타당화(validation)`, `벤치마크(benchmark)` (= 공유 과제·평가용 데이터셋), `루머(rumor)` (2026-11-14 추가)
통계·인과추론: `측정오차(measurement error)`, `인과추론(causal inference)`, `매칭(matching)`
학문·지식 생산: `등재지제도(journal accreditation system)`, `학술평가(research evaluation)`, `노동과정(labor process)`, `지식생산(knowledge production)`, `과학과인문학(science and humanities)`, `객관성(objectivity)` (2026-11-16 추가)
AI와 노동: `AI노동(AI and labor)`, `생산성(productivity)`, `AI에이전트(AI agents)`
데이터 수집: `플랫폼데이터(platform data)`, `API`

## 3. "Inbox 정리해줘" 절차 (`/zotero-inbox`로도 실행)

실행 방식: 자동 예약 실행은 하지 않는다(Zotero가 켜져 있어야 하고 승인 단계가 필요하므로). 사용자가 직접 요청할 때만 실행한다.

1. **사전 점검**: Zotero 실행·쓰기 권한(`zotero_write_capabilities`), semantic search 알림 조건(5장)을 확인한다.
2. `00_Inbox` 아이템을 읽는다(제목·초록·기존 태그, 초록이 없으면 PDF 앞부분). 부모 아이템 없이 **PDF만 있는 첨부 아이템**도 포함한다.
3. **PDF만 있는 아이템 → 메타데이터 작성**:
   - PDF 앞부분(표지·첫 장·서지 정보 페이지)을 읽어 유형(학술지 논문/학위논문/단행본/챕터 등), 제목, 저자, 학술지·학교, 권·호, 쪽수, 연도, 초록, DOI, 언어를 추출한다.
   - PDF에 없는 정보는 KCI·RISS·DOI 페이지에서 보충을 시도하고, 못 찾으면 빈칸으로 두고 알린다. 추측으로 채우지 않는다.
   - 승인 후 `zotero_add_item`으로 부모 아이템을 만들고 `zotero_set_item_parent`로 PDF를 그 아래로 옮긴다.
   - 텍스트가 추출되지 않는 스캔 PDF는 OCR이 필요하다고 알리고 건너뛴다.
4. **한국 논문 점검**: 아래 증상이 보이면 메타데이터 문제로 표시하고 PDF를 읽어 수정안을 만든다.
   - 초록이 RISS 안내 문구("한국교육학술정보원(KERIS)에서 제공하는 학술연구정보서비스(RISS)")
   - URL이 `riss.kr/link?id=...` (RISS 번역기가 작동하지 않는 짧은 링크 → 일반 웹페이지로 저장된 것)
   - 아이템 유형이 `webpage`인데 실제로는 논문·학위논문
   - 한국인 저자 이름이 깨짐(예: 성=`kim`, 이름=`김상준`, 또는 두 저자가 한 칸에 `김가현, 김근태`)
   - 한국인 저자는 **한 칸 형식**(`{"creatorType": "author", "name": "김상준"}`)으로 통일한다.
   - PDF가 없으면 사용자에게 직접 받아 아이템 위로 끌어다 놓도록 안내한다(한국 사이트 번역기는 PDF를 가져오지 못한다).
   - 언어 칸이 `ko`/`ko-KR`인지 확인한다. 국문·영문 CSL 모두 이 값으로 국문 문헌을 구분하므로, 제목이 한글인데 언어 칸이 비어 있거나 `Korean`, `한국어`로 적혀 있으면 `ko`로 고치는 안을 넣는다.

   4-1. **영문 서지** (0장 설정이 `사용 안 함`이 아니고, 이번 Inbox에 국문 아이템이 있을 때):
   - 설정이 `묻기`면 먼저 묻는다: "국문 아이템 N개가 있습니다. 영문 저자명·제목·학술지명도 찾아서 채울까요? (이번만 / 앞으로 계속 / 이번엔 안 함 / 앞으로 묻지 않기)". "앞으로 …"로 답하면 0장 설정값을 바꾼다.
   - 채우기로 했으면 `zotero-english-metadata` 스킬의 2~3단계(찾기·검증·다듬기)를 이 아이템들에 실행한다. 그 스킬의 4~5단계(별도 표, 별도 승인)는 따로 하지 않고, 결과를 6단계 배치안 표에 합쳐 한 번에 승인받는다.
5. 라이브러리 전체에서 **중복 여부**를 확인한다(제목·저자·연도·DOI).
6. 아이템별 배치안을 **표로 먼저 보여준다**: 메타데이터 수정 전→후 / 컬렉션 / 유형 태그 / 키워드 / 중복 여부 / (4-1을 했으면) 추가할 영문 서지와 출처. 읽은 것으로 보이는 `#읽을것` 아이템(2장)도 함께 묻는다.
7. 사용자 승인 후 적용하고, 적용이 끝나면 Inbox에서 뺀다.
8. 새 키워드나 새 하위 컬렉션을 만들었다면 이 파일을 갱신한다.

사용자에게 줄 저장 요령(물어보면 안내): RISS는 짧은 링크가 아니라 상세 페이지(`.../search/detail/DetailView...`)에서 저장, 저장 전 Zotero Connector 아이콘이 회색 웹페이지 모양이 아닌지 확인, 학술지 논문은 KCI·DBpia 상세 페이지에서 저장하면 더 정확함.

## 4. 새 프로젝트 시작 절차

사용자가 "새 프로젝트 시작해", "이 주제로 연구할 건데 관련 논문 모아줘" 등을 요청하면:

1. 프로젝트 이름과 연구 주제·질문을 확인한다.
2. `10_Projects/` 아래에 프로젝트 컬렉션을 만든다(공동연구는 `공동연구: 이름` 형식).
3. 기존 라이브러리에서 관련 문헌을 찾는다. 순서: 개념 키워드 태그 → `30_Topics`·`40_Methods` 컬렉션 → 제목·초록 검색 → 필요하면 PDF 본문. (semantic search가 설치돼 있으면 함께 사용)
4. 후보 목록을 **관련 이유와 함께** 표로 보여준다(예: "이론적 틀", "방법론 참고", "선행연구"). 관련도 높음/중간으로 구분.
5. 승인된 것만 프로젝트 컬렉션에 **추가**한다. 기존 컬렉션에서 빼지 않는다(복사가 아니라 같은 아이템을 한 번 더 넣는 것).
6. 끝난 프로젝트는 사용자 확인 후 `90_Archive/`로 컬렉션째 이동한다.

그룹 라이브러리(공동연구자와 공유)로 옮기는 것은 **복사**이며 원본과 연결되지 않는다는 점을 먼저 알리고, 공동연구자에게 즉시 보이므로 실행 전에 반드시 확인받는다.

## 5. semantic search 도입 알림

현재 semantic search(의미 기반 검색)는 설치되어 있지 않다(2026-10-08 확인, 당시 일반 아이템 약 40개).

- Zotero 작업을 시작할 때 `zotero_get_search_database_status`로 설치 여부를 보고, 미설치이고 My Library의 일반 아이템(첨부·노트 제외)이 **200개 이상**이면 사용자에게 한 번 알린다.
- 알릴 내용: 의미 기반 검색이 가능해진다는 점, 설치 명령 `uv tool install --upgrade 'zotero-mcp-server[semantic]'`, 머신러닝 라이브러리 때문에 용량이 수 GB 수준이라는 점, 설치 후 `zotero_update_search_database`로 색인을 한 번 만들어야 한다는 점.
- 사용자가 "나중에"라고 하면 이 섹션에 날짜와 당시 아이템 수를 기록하고, 아이템이 그보다 100개 이상 늘었을 때 다시 알린다.

## 6. 안전 규칙

- 쓰기 전에는 항상 변경 계획을 보여주고 승인을 받는다.
- 아이템·컬렉션 삭제는 마지막 단계에서만, 매번 별도로 확인받는다. 삭제는 휴지통으로 이동(복구 가능)임을 알린다.
- 중복 병합은 Zotero의 "중복 항목" 화면에서 사용자가 하도록 안내한다(첨부파일·노트·컬렉션·태그가 보존됨). 어느 쪽을 마스터로 할지는 Claude가 추천한다.
- 대규모 정리 전에는 백업을 상기시킨다: Zotero 종료 후 Zotero 데이터 폴더 전체(Windows 기본값 `C:\Users\<사용자이름>\Zotero`, Zotero 설정 → 고급 → 파일 및 폴더에서 확인) + PDF를 따로 보관하는 폴더가 있다면 그 폴더(예: ZotMoov 대상 폴더).
