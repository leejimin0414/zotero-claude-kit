---
name: zotero-english-metadata
description: 국문 Zotero 아이템의 Extra 칸에 영문 서지(영문 저자명·제목·학술지명·출판사)를 DOI·KCI·PDF에서 찾아 채운다. 영문 논문에서 국문 문헌을 영어로 인용하는 CSL(american-sociological-association-korean-english)이 이 값을 쓴다. "국문 논문 영문 서지 채워줘", "영문 참고문헌으로 바꿔야 해", "한국 논문 영어로 인용" 같은 요청이나, 영문 CSL 출력에 한글이 남아 있을 때 읽는다.
---

# 국문 아이템에 영문 서지 채우기

## 왜 필요한가

`american-sociological-association-korean-english.csl`은 언어 칸이 `ko`인 아이템을 영어로 찍는다. 그런데 CSL은 Zotero에 저장된 값만 찍을 수 있고 DOI를 조회하지 못한다. 그래서 영문 값을 미리 아이템의 **Extra 칸**에 넣어 둬야 한다. 영문 값이 없는 칸은 한글 그대로 찍힌다.

국문 값(제목·저자·학술지 칸)은 그대로 둔다. 국문 CSL(`...-korean-mixed.csl`)이 그 값을 쓴다. 영문 값은 Extra에만 추가한다.

## Extra 칸 형식

한 줄에 하나, `키: 값`. 키는 소문자로 쓴다. Zotero는 Extra를 citeproc에 넘기고, citeproc은 이런 줄을 CSL 변수로 읽는다. 단, 아이템에 같은 변수가 이미 있으면 그 줄은 무시된다.

```
original-author: Moon || Kwangsu
original-author: Kim || Seul
original-author: Oah || Shezeen
original-title: An Effect of the Valence of Best Reply on the Conformity of General Reply
original-container-title: The Journal of the Korea Contents Association
```

| 키 | 내용 | 쓰는 유형 |
|---|---|---|
| `original-author` | 영문 저자. `성 \|\| 이름` 형식, 저자마다 한 줄, **국문 저자와 같은 순서** | 전부 |
| `original-title` | 영문 제목, **Title Case** | 전부 |
| `original-container-title` | 영문 학술지·신문·편저 이름 | 논문, 챕터, 신문 |
| `original-publisher` | 영문 출판사·대학·기관 이름 | 단행본, 학위논문, 보고서 |
| `original-publisher-place` | 영문 지명 (서울 → Seoul) | 단행본, 학위논문, 보고서 |
| `original-genre` | `MA thesis`, `PhD dissertation`, `Research report` 등 | 학위논문, 보고서 |

지켜야 할 것:

- **`original-author`는 전부 넣거나 아예 넣지 않는다.** CSL은 `original-author`가 하나라도 있으면 저자 목록 전체를 그것으로 바꾼다. 세 명 중 두 명만 영문명을 찾았다면 세 줄 모두 넣지 않는다. 그러면 한글 저자명이 그대로 찍힌다. 그리고 그렇게 됐다고 보고한다.
- 단체 저자(기관)는 `original-author: Ministry of Culture, Sports and Tourism`처럼 `||` 없이 쓴다.
- Extra의 **다른 줄은 지우지 않는다.** 기존 내용 뒤에 덧붙인다.
- 이미 있는 영문 제목 줄은 형식을 통일한다. `Original title:`, `Original Title:`, `English title:`, `영문 제목:`, `영문제목:`은 모두 `original-title:` 한 줄로 바꾼다. (`Original title:`은 Zotero가 알아서 변환해 주지만 `English title:`, `영문 제목:`은 CSL에서 읽히지 않는다.)
- 단행본(`book`, `bookSection`)에는 Zotero 기본 칸 "원 출판사(Original Publisher)", "원 출판지(Original Place)"가 있다. 이 칸에 값이 있으면 Extra 줄은 무시된다. 비어 있으면 Extra에 써도 되고 기본 칸에 써도 된다.

## 건너뛰는 아이템

- **번역서**(translator가 있는 국문 아이템): CSL이 이런 아이템은 일부러 국문 값으로 찍는다. Zotero의 원 출판사·`original-title` 칸에 외국 원서 정보가 들어 있는 경우가 많기 때문이다. 영문 원서를 인용할지는 사용자가 정할 일이라 표에 "번역서, 건너뜀"으로만 적는다.
- 언어 칸이 `ko`/`ko-KR`이 아닌 아이템: 영문 CSL이 국문 처리를 하지 않는다. 실제로 국문 문헌인데 언어 칸이 비어 있거나 `Korean`, `한국어`로 적혀 있으면 `ko`로 고치자고 제안한다.

## 절차

### 1. 대상 정하기

사용자에게 범위를 확인한다. 예: 특정 컬렉션, 특정 원고에 인용한 문헌, `language=ko` 아이템 전체. 범위가 크면 컬렉션 단위로 나눈다. 아이템마다 다음을 읽는다: 유형, 국문 제목, 저자(순서), 학술지, DOI, URL, Extra, 언어 칸, PDF 유무.

### 2. 영문 서지 찾기 (이 순서로)

**a. DOI가 있으면**

```bash
# 1) Crossref
curl -s "https://api.crossref.org/works/<DOI>"
# 2) Crossref에 없으면(404 등) 등록기관 확인 후 doi.org에서 CSL-JSON
curl -s "https://doi.org/ra/<DOI>"          # 국내 학술지는 KISTI인 경우가 많다
curl -sL -H "Accept: application/vnd.citationstyles.csl+json" "https://doi.org/<DOI>"
```

요청에는 DOI만 넣는다. 사용자 이메일 같은 개인 정보는 넣지 않는다.

Crossref 응답(`message`)에서 무엇을 쓰는지:

- `title`: 보통 영문 제목이다. 한글이면 `original-title` 배열에 영문이 있는지 본다(두 값이 뒤바뀌어 등록된 경우가 있다). 둘 다 한글이면 DOI로는 영문 제목을 얻을 수 없다.
- `container-title`: 영문 학술지명. 소문자 약칭(`economyandsociety` 등)만 있으면 쓰지 않는다.
- `author`: 로마자 이름만 쓴다. 한글 이름이거나 비어 있으면 b로 간다.

등록 데이터에서 실제로 본 문제들:

- 저자가 `{"family": "Jung-Yoon Yum", "given": ""}`처럼 한 칸에 몰려 있음 → 마지막 단어를 성으로: `Yum || Jung-Yoon`
- `{"family": "Jeong, Se-Hoon"}`처럼 쉼표가 들어 있음 → 쉼표 앞이 성: `Jeong || Se-Hoon`
- 저자가 한글(`박경태`)이거나 아예 없음
- 저자 수가 국문 저자 수와 다름 → 순서를 믿을 수 없으므로 쓰지 않는다

**b. KCI 논문 상세 페이지**

웹 조회 도구가 있으면 KCI(kci.go.kr)에서 국문 제목으로 논문을 찾는다. 상세 페이지에 영문 제목, 영문 저자명, 영문 학술지명이 함께 나오는 경우가 많다. DOI 결과에서 빠진 저자명은 여기서 보충한다.

**c. PDF**

`zotero_get_item_fulltext` 등으로 PDF 텍스트를 읽는다. 국내 학술지 논문은 대개 끝부분의 영문 초록(Abstract)에 영문 제목과 로마자 저자명이 있다. 첫 페이지 각주에 학술지 영문명이 있기도 하다.

**d. 그래도 없으면**

비워 둔다. **한글 이름을 직접 로마자로 옮기지 않는다.** 김/Kim/Gim, 이/Lee/Yi/Rhee처럼 본인이 쓰는 표기가 따로 있다. 영문 제목도 직접 번역해서 채우지 않는다. 대신 표에 "영문 정보 없음"으로 적고, 사용자에게 직접 번역할지 묻는다. 사용자가 번역을 원하면 그 값에 "(번역)"이라고 표시해서 보여 준다.

단행본·학위논문:

- 지명은 옮겨도 된다(서울 → Seoul, 세종 → Sejong, 파주 → Paju).
- 대학은 공식 영문명을 쓴다(연세대학교 → Yonsei University, 서울대학교 → Seoul National University).
- 학위 종류: 석사학위논문 → `MA thesis`, 박사학위논문 → `PhD dissertation`.
- 출판사 영문명은 판권면이나 출판사 사이트에서 확인되는 것만 쓴다. 확인되지 않으면 비워 둔다. 그러면 CSL이 한글 출판사명을 찍는다.

### 3. 영문 제목 다듬기

citeproc은 언어가 `ko`인 아이템에 Title Case를 적용하지 않는다. 그래서 **저장할 때 Title Case로 바꿔서** 저장한다. ASA 규칙:

- 첫 단어, 콜론 뒤 첫 단어, 주요 단어(명사·동사·형용사·부사·대명사)는 대문자로 시작한다.
- 관사(a, an, the), 등위접속사(and, but, or, nor, for), 전치사(of, in, on, to, for, with, at, by 등)는 첫 단어가 아니면 소문자로 쓴다.
- 약어·고유명사(LLM, COVID-19, KCI, Seoul)는 원래 표기를 지킨다. 하이픈 복합어는 양쪽 모두 대문자로 시작한다(Meta-Analysis, Long-Term).
- 원문이 이미 Title Case면 손대지 않는다.

### 4. 변경안을 표로 보여주고 승인받기

아이템마다 한 행: 국문 제목(짧게) / 추가·수정할 Extra 줄 / 출처(Crossref, doi.org, KCI, PDF) / 빠진 항목. 번역서와 건너뛴 아이템도 표에 넣는다. **승인 전에는 쓰지 않는다.**

### 5. 쓰기

승인된 아이템만 Extra를 고친다(Zotero MCP `zotero_update_item` 등). 기존 Extra 줄은 그대로 두고, 영문 줄은 위 표의 순서로 덧붙인다. 바꾼 제목 줄(`영문 제목:` → `original-title:`)은 원래 줄을 지우고 새 줄로 바꾼다.

### 6. 확인

영문 CSL이 Zotero에 설치돼 있으면 Zotero 로컬 API로 실제 출력을 확인한다. Zotero가 켜져 있어야 하고, 설정 → 고급의 "다른 응용 프로그램과 통신 허용"이 켜져 있어야 한다.

```bash
curl -s "http://localhost:23119/api/users/0/items/<ITEM_KEY>?format=bib&style=american-sociological-association-korean-english"
```

출력에 한글이 남아 있으면 그 칸의 영문 값이 비어 있다는 뜻이다. `[in Korean]` 표시는 정상이다. 결과를 사용자에게 보여 주며 끝낸다.

## CSL이 영문으로 바꿔 주지 못하는 것 (알려 줄 것)

- 국문 편저의 **편집자 이름**: Zotero에 editor 칸이 이미 있으면 Extra로 덮어쓸 수 없어서 한글로 남는다. 영문 원고에서 꼭 필요하면 사용자가 Word에서 최종 수정할 때 손으로 고친다.
- 총서명(collection-title): 국문 그대로 찍힌다.
- 국문 문헌이 4명 이상 공저면 본문 인용은 `(Yum et al. 2020)`이 된다(ASA 규칙).
