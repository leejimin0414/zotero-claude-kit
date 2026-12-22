# 설치 절차 (Claude Code 실행용)

이 문서는 사용자를 대신해 설치를 진행하는 Claude Code를 위한 절차다. 각 단계에서 **점검 → 사용자 확인 → 실행 → 검증** 순서를 지킨다. 사용자가 직접 해야 하는 일(Zotero·Word 화면 조작, Zotero 재시작, 권한 창 승인)은 무엇을 어디서 누르면 되는지 한두 줄로 안내한다.

## 0. 시작 전: 무엇이 있는지 보여 주고, 무엇을 설치할지 묻는다

**전부 설치하지 않는다.** 사용자가 고른 것만 설치한다. 설치 명령을 하나라도 실행하기 전에 아래 1~3을 한다.

### 1. 구성 요소와 작동 방식을 예시로 보여 준다

사용자는 이 저장소를 읽지 않았다고 가정한다. 각 구성 요소가 **실제로 어떻게 작동하는지** 짧은 예시로 보여 준다. 아래 내용을 그대로 쓰거나 줄여서 쓴다.

**CSL 스타일**: Zotero에 추가하면 Word의 Zotero 탭에서 고를 수 있는 인용 스타일이다. 영문 문헌은 셋 다 ASA 형식이다. Zotero 아이템의 언어 칸이 `ko`인 문헌은 이렇게 찍힌다.

```
korean-mixed (국문 학술지 투고용)
  본문:      (문광수·김슬·오세진 2013)
  참고문헌:  문광수·김슬·오세진. 2013. 「베스트 댓글의 방향성이 일반댓글의 동조효과에 미치는 영향」.
            『한국콘텐츠학회논문지』 13(12): 201–10.

korean-mixed-comma (위와 같고 본문에 쉼표)
  본문:      (문광수·김슬·오세진, 2013)

korean-english (영문 학술지 투고용)
  본문:      (Moon, Kim, and Oah 2013)
  참고문헌:  Moon, Kwangsu, Seul Kim, and Shezeen Oah. 2013. "An Effect of the Valence of Best Reply
            on the Conformity of General Reply" [in Korean]. The Journal of the Korea Contents Association 13(12):201–10.
```

`korean-english`는 영문 저자명·제목이 Zotero에 미리 저장돼 있어야 이렇게 나온다. 없으면 그 칸은 한글로 찍힌다. 채우는 일은 영문 서지 스킬이 한다.

**Zotero 정리 스킬** (`zotero-library-convention` + `/zotero-inbox`): Claude Code가 Zotero 라이브러리를 정리할 때 따르는 규칙이다. 예:

```
사용자: Inbox 정리해줘
Claude: Inbox 아이템 5개를 읽었습니다. 배치안입니다.
        | 아이템              | 메타데이터 수정            | 컬렉션                    | 태그                         |
        | 김OO(2021) 「…」    | 저자 두 칸 → 한 칸, 언어 ko | 10_Projects/○○, 30_Topics/○○ | #읽을것, 유형/실증, 진정성(authenticity) |
        | Smith(2019) "…"     | 없음                       | 40_Methods/질적 방법       | #읽을것, 유형/방법론, …        |
        (중복 의심 1건, 읽은 것으로 보이는 #읽을것 아이템 2건도 함께 확인)
        적용할까요?
사용자: 응
Claude: 적용하고 Inbox에서 뺐습니다.
```

쓰기 전에 항상 표를 보여 주고 승인을 받는다. 삭제는 매번 따로 확인한다. 설치 후 사용자의 라이브러리에 맞게 규칙을 고친다(customize.md).

**영문 서지 스킬** (`zotero-english-metadata`): 국문 논문의 영문 저자명·제목·학술지명을 DOI, KCI, PDF 영문 초록에서 찾아 Zotero에 넣는다. 정리 스킬과 함께 설치하면 Inbox 정리 중 국문 논문이 있을 때 "영문 서지도 채울까요?"라고 묻는다. 예:

```
사용자: 마라톤 컬렉션 국문 논문들 영문 서지 채워줘
Claude: | 논문                  | 추가할 영문 서지                                            | 출처        |
        | 문광수 외(2013) 「…」 | Moon, Kwangsu / Kim, Seul / Oah, Shezeen; "An Effect of …" | Crossref    |
        | 임혜빈 외(2019) 「…」 | Im, Hye Bin / Lee, Byung-Kwan; "The Roles of the First …"  | KCI (+DOI)  |
        | ○○재단(2023) 『…』   | 영문판 없음, 한글로 남음                                     | —           |
        적용할까요?
```

### 2. 무엇을 설치할지 묻는다

선택형 질문(AskUserQuestion 등, 여러 개 고를 수 있게)으로 묻는다.

| 선택지 | 설치되는 것 | 추가로 필요한 것 |
|---|---|---|
| CSL 스타일 | 고른 `.csl` (세 가지 중 고르게 한다. 다 골라도 된다) | Zotero, Word 플러그인 |
| Zotero 정리 스킬 | `zotero-library-convention`, `zotero-inbox` (둘은 함께) | Zotero MCP |
| 영문 서지 스킬 | `zotero-english-metadata` | Zotero MCP. 쓸모가 있으려면 `korean-english` CSL도 필요 |

고르는 데 도움이 되게 덧붙인다: Word에서 인용만 하려면 CSL만으로 충분하다. 영문 논문에 국문 문헌을 인용하려면 `korean-english` CSL과 영문 서지 스킬을 함께 설치한다. Claude Code로 라이브러리를 정리하고 싶으면 정리 스킬을 설치한다.

고른 조합에 맞지 않는 부분이 있으면 알려 주고 다시 확인한다. 예: 영문 서지 스킬만 고르고 `korean-english` CSL은 고르지 않았을 때.

### 3. 고른 것만 진행한다

- CSL을 골랐으면 A
- 스킬을 하나라도 골랐으면 B(이미 연결돼 있으면 건너뜀) → C
- 고르지 않은 구성 요소의 절차는 건너뛰고, 설치하지 않았다고 마지막 보고에 적는다. 나중에 "zotero-claude-kit에서 ○○도 설치해줘"라고 하면 추가할 수 있다고 알려 준다.

### 4. 환경을 점검한다

고른 것에 필요한 항목만 점검한다. 읽기만 하는 명령이므로 바로 실행해도 된다.
   - OS (Windows / macOS)
   - Zotero 데이터 폴더: 기본값은 `~/Zotero`(Windows는 `C:\Users\<이름>\Zotero`). `zotero.sqlite`와 `styles/`가 있는지 본다. 없으면 사용자에게 Zotero → 설정 → 고급 → 파일 및 폴더 → "데이터 디렉터리 위치"를 물어본다.
   - Zotero 로컬 API 응답: `curl -s "http://localhost:23119/api/users/0/items?limit=1&format=keys"`. 아이템 키가 오면 Zotero가 켜져 있고 로컬 API가 활성화된 것이다. 응답이 없으면 Zotero가 꺼져 있는 것이고, 오류 메시지가 오면 로컬 API가 꺼져 있는 것이다(→ B-1).
   - 이미 있는 스킬: `ls ~/.claude/skills/`
   - 이미 있는 Zotero MCP: `claude mcp list`

## A. CSL 설치

### A-1. 같은 스타일이 있는지 확인

`<Zotero 데이터 폴더>/styles/`에 같은 파일명이 있는지 본다. 파일명이 달라도 `<id>`가 같으면 같은 스타일로 취급된다. 있으면 `diff`로 비교해 보여 주고 덮어쓸지 묻는다.

### A-2. 설치 (둘 중 하나)

**방법 1. 사용자가 Zotero에서 추가 (권장, 재시작 불필요)**
1. 설치할 `.csl` 파일의 전체 경로를 알려 준다(이 저장소 clone 안의 `csl/`).
2. 사용자 작업: Zotero → 편집 → 설정(macOS: Zotero → 설정) → **인용(Cite)** 탭 → 스타일 목록 아래 `+` → 파일 선택.
3. Zotero가 "검증 경고"를 띄울 수 있다. 이 스타일들은 Zotero 전용 확장 문법(`layout locale`)을 써서 공식 CSL 검증을 통과하지 못하지만 Zotero에서는 정상 작동한다. 그대로 설치하라고 안내한다.

**방법 2. Claude가 styles 폴더에 복사**
1. 사용자 확인을 받고 `.csl`을 `<Zotero 데이터 폴더>/styles/`에 복사한다.
2. Zotero는 시작할 때 이 폴더를 읽는다. **사용자에게 Zotero를 껐다 켜 달라고 부탁한다.**

### A-3. 검증

Zotero가 켜진 상태에서 국문 아이템 하나를 골라 로컬 API로 렌더링해 본다. `style` 값은 스타일 `<id>`의 마지막 부분이다.

```bash
# 국문 아이템 키 찾기 (예: 제목 검색)
curl -s "http://localhost:23119/api/users/0/items?q=<국문 제목 일부>&format=keys&limit=3"
# 렌더링
curl -s "http://localhost:23119/api/users/0/items/<KEY>?format=bib&style=american-sociological-association-korean-mixed"
```

출력에 「」『』가 보이면 국문 레이아웃이 적용된 것이다. 영문 ASA 형식으로 나오면 그 아이템의 언어 칸이 `ko`/`ko-KR`이 아니다. 사용자에게 알리고, 정리 스킬을 설치한다면 Inbox 정리 때 함께 점검된다고 덧붙인다.

`korean-english`는 영문 서지가 Extra에 없으면 한글 값으로 찍힌다. 처음 검증할 때 한글이 보이는 건 정상이다. 그 경우 `zotero-english-metadata` 스킬로 채울 수 있다고 안내한다.

### A-4. Word 연결 (사용자 작업)

Word 상단 **Zotero** 탭 → **Document Preferences(문서 설정)** → 설치한 스타일 선택. 이미 인용이 들어간 문서도 즉시 다시 찍힌다.

## B. Zotero MCP 연결 (스킬을 쓸 때만)

이미 `claude mcp list`에 Zotero 서버가 있고 connected 상태면 B-2와 B-3은 건너뛴다.

### B-1. Zotero 로컬 API 켜기 (사용자 작업)

Zotero → 설정 → **고급** → "이 컴퓨터의 다른 응용 프로그램이 Zotero와 통신하도록 허용"(Allow other applications on this computer to communicate with Zotero)을 체크한다. 그다음 0-4의 curl로 다시 확인한다.

### B-2. 설치

여기서 쓰는 서버는 [zotero-mcp](https://github.com/54yyyu/zotero-mcp)(PyPI: `zotero-mcp-server`)다.

```bash
uv --version || echo "uv 없음"
uv tool install zotero-mcp-server
```

uv가 없으면 사용자에게 설치해도 되는지 묻는다(https://docs.astral.sh/uv/). 또는 `pipx install zotero-mcp-server`를 써도 된다. 설치 방법은 버전마다 바뀔 수 있다. 실패하면 위 저장소 README를 확인한다.

### B-3. Claude Code에 등록

```bash
claude mcp add zotero -s user -e ZOTERO_LOCAL=true -- zotero-mcp
```

`zotero-mcp`가 PATH에 없으면 `uv tool dir` 아래의 실행 파일 전체 경로를 쓴다(Windows 예: `C:\Users\<이름>\.local\bin\zotero-mcp.exe`).

MCP 도구는 **Claude Code를 다시 시작해야** 쓸 수 있다. 사용자에게 알리고, 다시 시작한 뒤 `/mcp`에서 zotero가 connected인지 확인하라고 한다.

### B-4. 쓰기 권한

컬렉션 배치·태그·메타데이터 수정에는 쓰기 권한이 필요하다. Zotero가 켜진 상태에서:

```bash
zotero-mcp authorize-local          # Zotero에 승인 창이 뜬다 → 사용자가 허용
zotero-mcp authorize-local --status # 확인
```

## C. 스킬 설치

### C-1. 복사

**0단계에서 사용자가 고른 스킬만** 복사한다. 스킬마다 `~/.claude/skills/<스킬 이름>/`이 이미 있는지 본다. 있으면 diff를 보여 주고 묻는다. 없으면 사용자 확인 후 복사한다.

```bash
mkdir -p ~/.claude/skills
# 정리 스킬을 골랐을 때 (둘은 함께)
cp -r skills/zotero-library-convention skills/zotero-inbox ~/.claude/skills/
# 영문 서지 스킬을 골랐을 때
cp -r skills/zotero-english-metadata ~/.claude/skills/
```

`zotero-inbox`는 `zotero-library-convention`의 3장을 실행하는 명령이라 둘은 함께 설치한다. `zotero-english-metadata`는 단독으로도 쓸 수 있다.

정리 스킬과 영문 서지 스킬의 관계:
- 둘 다 설치하면, 정리 스킬의 0장 설정 "국문 아이템 영문 서지"가 기본값 `묻기`로 작동한다. Inbox 정리 중 국문 아이템이 있으면 Claude가 영문 서지도 채울지 묻는다. 사용자가 "앞으로 계속" 또는 "앞으로 묻지 마"라고 답하면 설정이 `항상 사용` 또는 `사용 안 함`으로 바뀐다. 설치할 때 이 값을 미리 정하지 않는다.
- 정리 스킬만 설치하면 이 설정은 무시되고 묻지 않는다.

스킬은 Claude Code를 새로 시작하면 인식된다. 각 스킬이 불리는 방식:
- `zotero-library-convention`, `zotero-english-metadata`: Claude가 요청 내용을 보고 알아서 읽는다
- `zotero-inbox`: 사용자가 `/zotero-inbox`를 입력할 때만 실행된다(`disable-model-invocation: true`)

### C-2. 맞춤화로 넘어가기

`zotero-library-convention`을 설치했다면 [customize.md](customize.md)로 넘어가자고 제안한다. 지금 상태로는 원작자의 컬렉션 트리, 키워드 어휘 목록, semantic search 기록이 들어 있다.

### C-3. 기존 라이브러리를 정리할지 묻기

맞춤화가 끝나면(또는 사용자가 맞춤화를 미뤘더라도) **이미 Zotero에 있는 아이템도 이 스킬에 맞게 정리할지** 묻는다. 묻기 전에 아이템 수와 메타데이터 문제 수를 간단히 세어(정리 스킬 7-1, 읽기만) 함께 보여 주면 판단하기 쉽다.

물을 때 함께 알려 줄 것:
- **권장**: 전부 한 번에 하지 말고, 메타데이터 점검(언어 칸, 한국인 저자 한 칸, 아이템 유형)부터 한다. CSL 출력이 바로 정확해지고 사용자 습관을 바꾸지 않는다. 태그·컬렉션 재편은 원하면 그다음에, 컬렉션 하나로 먼저 시험해 본다.
- **백업**: 시작 전에 Zotero를 잠시 꺼 달라고 부탁하고, Claude가 DB를 백업한다(7-4). 배치마다 바뀌기 전 상태도 기록해서 일부만 되돌릴 수도 있다.
- 아이템은 삭제하지 않는다. 기존 Word 문서의 인용은 끊기지 않는다.
- 아이템이 많으면 시간이 걸린다. 배치(20~30개)마다 표를 보고 승인한다.

선택지: 지금 시작 / 메타데이터 점검만 / 나중에 / 안 함. "지금 시작"이나 "메타데이터 점검만"이면 정리 스킬 **7장** 절차를 따른다(7-2 범위 선택에서 A만 고른 것으로 시작).

정리 스킬 없이 영문 서지 스킬만 설치했다면, 대신 "기존 국문 아이템의 영문 서지를 채울까요?"라고 묻는다. 이 경우에도 쓰기 전 백업은 7-4와 같은 방법으로 제안한다(Zotero 종료 → `zotero.sqlite` 복사).

## D. 마무리 보고

사용자에게 짧게 보고한다:
- 설치한 것과 위치, 설치하지 않은 것(나중에 추가할 수 있음)
- 기존 라이브러리 정리를 했다면 백업 위치와 되돌리는 방법, 미뤘다면 나중에 "기존 라이브러리도 정리해줘"라고 하면 된다는 것
- 사용자가 아직 해야 할 일(Zotero 재시작, Word에서 스타일 고르기, Claude Code 재시작, 권한 승인 등)
- 설치한 것에 맞는 사용 예시만 보여 준다:
  - CSL: Word → Zotero 탭 → Add/Edit Citation으로 인용을 넣고 → Document Preferences에서 스타일 선택. 국문 문헌이 국문 형식으로 안 나오면 Zotero 아이템의 언어 칸을 `ko`로.
  - 정리 스킬: "Inbox 정리해줘", `/zotero-inbox`, "○○ 주제로 새 프로젝트 시작할 건데 관련 문헌 모아줘"
  - 영문 서지 스킬: "○○ 컬렉션의 국문 논문 영문 서지 채워줘"
