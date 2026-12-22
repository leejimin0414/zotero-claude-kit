# CSL 참고 문서 (Claude Code용)

사용자가 CSL을 고쳐 달라고 하거나, 새 변형(다른 학회 스타일 + 국문 등)을 만들어 달라고 하거나, 출력이 이상하다고 할 때 읽는다.

## 세 스타일의 구조

세 스타일 모두 Zotero의 ASA 6th/7th 스타일(`american-sociological-association`)을 바탕으로 한다. 영문 아이템 부분은 ASA 원본과 같다. 국문 아이템 처리만 다르다.

| 파일 | 국문 아이템 처리 | 정렬 |
|---|---|---|
| `...-korean-mixed.csl` | `<layout locale="ko">`로 국문 관행: `김선호·오세욱. 2018. 「제목」. 『학술지』 4(5): 1–12.` 본문 (김선호·오세욱 2018), 4명 이상이면 (홍길동 외 2020) | 국문 먼저, 그다음 영문 (`lang-sort` 매크로) |
| `...-korean-mixed-comma.csl` | 위와 같음. 본문 인용에서 저자와 연도 사이에 쉼표(citation layout의 group delimiter `", "`) | 같음 |
| `...-korean-english.csl` | `<layout locale="ko">`로 영문 표기: Extra의 `original-*` 값을 쓰고 제목 뒤에 `[in Korean]`. 값이 없으면 국문 값 | 국문·영문 섞어서 저자 알파벳순 (`sort-author` 매크로: `original-author`, 없으면 `author`) |

국문 아이템인지는 Zotero 아이템의 **언어(Language) 칸**으로 정한다. `ko`, `ko-KR` 모두 `locale="ko"`에 걸린다. 언어 칸이 비어 있거나 `Korean`, `한국어`로 적혀 있으면 영문 아이템으로 처리된다.

국문 레이아웃은 한국인 저자가 **한 칸 형식**(`{"name": "김선호"}`, CSL-JSON에서는 `literal`)이라고 가정한다. 성/이름 두 칸이면 `김, 선호`처럼 이상하게 나올 수 있다.

### korean-english의 영문 값

| CSL 변수 (Extra 줄 키) | 대신하는 것 | 매크로 |
|---|---|---|
| `original-author` | author | `author-koen`, `author-short-koen`, `sort-author` |
| `original-title` | title | `title-text-koen` |
| `original-container-title` | container-title | `container-koen` |
| `original-publisher` | publisher | `publisher-text-koen` |
| `original-publisher-place` | publisher-place | `place-text-koen` |
| `original-genre` | genre | `genre-koen` |

- 번역서(`translator`가 있는 국문 아이템)는 `original-*` 대신 국문 값을 쓴다. Zotero는 번역서의 원서 정보를 원 출판사 칸이나 `original-title`에 담는 경우가 많아서, 이 값을 그대로 쓰면 국문 번역서가 외국 출판사명으로 찍힌다.
- 편집자(editor)와 총서명(collection-title)은 영문 대체값이 없어서 국문 그대로 찍힌다.
- `[in Korean]` 표시는 `ko-marker` 매크로 하나에 들어 있다. `(in Korean)` 등으로 바꾸려면 그것만 고치면 된다.
- 영문 값을 채우는 절차는 `skills/zotero-english-metadata/SKILL.md`에 있다.

## Zotero·citeproc-js 동작 (스타일을 고칠 때 알아야 할 것)

`korean-english`를 만들면서 Zotero 7 내장 citeproc-js로 실제로 확인한 내용이다.

1. **Extra 칸 → CSL 변수.** Zotero는 Extra를 CSL-JSON `note`로 넘긴다. `Original Title:`처럼 알려진 필드명은 `original-title:`로 정규화해서 넘긴다. citeproc-js는 note의 `소문자-키: 값` 줄을 CSL 변수로 읽는다. 표준 변수가 아닌 `original-container-title`, `original-genre`도 읽힌다. 이름 변수(`original-author`)는 `성 || 이름` 형식이다. **아이템에 그 변수가 이미 있으면 Extra 줄은 무시된다.** 그래서 editor처럼 이미 채워진 칸은 Extra로 대체할 수 없다.
2. **매크로 안의 `<if locale="ko">`는 쓰지 않는다.** 한 아이템에서 이 조건이 걸리면 언어 상태가 다른 아이템으로 번진다. 실제로 영문 아이템에 `편집자：`가 찍히고, `Pp.`의 마침표가 빠지고, Title Case가 깨졌다. 국문 처리는 `<layout locale="ko">`로 레이아웃 전체를 나눈다. 정렬 키 매크로에서 locale 조건으로 1/2를 반환하는 정도(`korean-mixed`의 `lang-sort`)는 문제가 없었다.
3. **`<layout locale="ko">` 안에서는 ko-KR 용어가 쓰인다.** `and` → "와/과", `et-al` → "외", editor verb → "편집자", 월 이름 → "3월" 등. 국문 관행 스타일에서는 `<locale xml:lang="ko">`로 필요한 용어만 바꾼다(`and others` → " 외"). 영문 표기 스타일에서는 레이아웃에서 쓰는 용어·서수·월·날짜 형식을 모두 영어로 덮어쓴다(`korean-english.csl`의 ko locale 블록 참고).
4. **비(非)로마자 et-al 용어 앞 공백이 지워진다.** 그래서 `korean-mixed`는 공백을 용어 안에 넣는다: `<term name="and others"> 외</term>` → (김선기 외 2023).
5. **언어가 `ko`인 아이템에는 `text-case="title"`이 적용되지 않는다.** 영문 제목은 Extra에 처음부터 Title Case로 저장해야 한다. 또 `<text macro=... text-case="title">`처럼 매크로 호출에 붙인 text-case는 영문 아이템에도 적용되지 않았다. Title Case가 필요하면 `<text variable=... text-case="title">`에 직접 붙인다.
6. **Zotero 설치 시 검증 경고.** `layout locale`, `if locale`은 citeproc-js 확장(CSL-M)이고 `original-container-title`, `original-genre`는 CSL 1.0.2 표준 변수가 아니다. Zotero가 경고를 띄울 수 있지만 설치하면 정상 작동한다. Mendeley 등 다른 프로그램에서는 국문 처리가 작동하지 않는다.

## 고칠 때 규칙

- **새 스타일을 만들면 `<title>`과 `<id>`를 원본과 다르게 바꾼다.** `<id>`가 같으면 Zotero가 기존 스타일을 덮어쓴다. 파일명도 `<id>` 마지막 부분과 맞춘다.
- `<summary>`에 무엇이 다른지 한두 문장으로 적는다. `<updated>`도 갱신한다.
- 라이선스는 CC BY-SA 3.0이다(ASA 원본 승계). `<rights>` 줄을 유지한다.
- 영문 부분을 고치지 않는 변형이라면 ASA 원본 매크로는 건드리지 않는다. 국문 매크로(`*-ko`, `*-koen`)와 `layout locale="ko"`만 고친다.
- 다른 학회 스타일(APA, Chicago 등)에 국문 처리를 붙이려면: 그 스타일 원본(Zotero styles 폴더 또는 https://github.com/citation-style-language/styles)을 가져온다. 그다음 위 2·3번 원칙에 따라 `<locale xml:lang="ko">`, 국문 매크로, citation과 bibliography의 `<layout locale="ko">`를 기본 레이아웃 **앞에** 추가한다.

자주 받을 요청과 고칠 곳:

| 요청 | 고칠 곳 |
|---|---|
| 국문 공저자 구분을 가운뎃점 대신 쉼표로 | `korean-mixed`의 `author-ko`, `author-short-ko`의 `delimiter="·"` |
| 국문 4명 이상 → 3명 이상일 때 "외" | `author-short-ko`의 `et-al-min`, `et-al-subsequent-min` |
| 국문·영문 구분 없이 정렬 | bibliography/citation `<sort>`에서 `lang-sort` 키 제거 |
| 영문이 먼저, 국문이 나중 | `lang-sort`의 1과 2를 맞바꾼다 |
| 국문 학술지명 괄호 『』 → 없음 | `korean-mixed` 국문 레이아웃의 `prefix="『" suffix="』"` |
| `[in Korean]` → `(in Korean)` 또는 위치 변경 | `korean-english`의 `ko-marker`. 위치는 `title-koen` 매크로 |
| 특정 학술지 투고 규정에 맞추기 | 사용자에게 규정(PDF·링크)을 받아 국문·영문 예시를 하나씩 대조하고, 다른 부분만 고친다 |

## 테스트

**1. 설치 없이 바로 렌더링 (권장, 고칠 때마다)**

[tools/render-csl.js](../tools/render-csl.js)는 Zotero에 들어 있는 citeproc-js를 그대로 써서 CSL을 렌더링한다. 사용법은 파일 머리 주석에 있다. 요약하면:

```bash
# Zotero의 omni.ja를 임시 폴더에 푼다 (Windows: C:\Program Files\Zotero\app\omni.ja)
unzip -q "<omni.ja>" -d "<임시폴더>"
node tools/render-csl.js "<임시폴더>/chrome/content/zotero/xpcom/citeproc.js" \
  "<임시폴더>/chrome/content/zotero/locale/csl" csl/<스타일>.csl tools/sample-items.json
```

node가 없으면 VS Code의 Electron을 쓸 수 있다: `ELECTRON_RUN_AS_NODE=1 "<VS Code>/Code.exe" tools/render-csl.js ...`

[tools/sample-items.json](../tools/sample-items.json)에는 국문 논문(영문 서지 있음/일부만/4인 공저), 국문 학위논문, 국문 번역서, 국문 단행본, 국문 챕터·신문·보고서, 영문 논문·챕터가 들어 있다. 고친 뒤에는 **영문 아이템 출력이 ASA 원본과 같은지도** 확인한다. 같은 명령에 원본 `american-sociological-association.csl`을 넣어 비교하면 된다.

**2. 설치 후 실제 아이템으로**

```bash
curl -s "http://localhost:23119/api/users/0/items/<KEY>?format=bib&style=<스타일 id 마지막 부분>"
```

**3. Zotero 스타일 편집기**

Zotero → 설정 → 인용 → 스타일 편집기(Style Editor)에 CSL을 붙여 넣으면, Zotero에서 선택한 아이템으로 미리 보기가 된다. 사용자가 직접 확인하고 싶어 할 때 안내한다.
