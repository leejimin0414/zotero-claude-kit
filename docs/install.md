# 설치 절차 (Claude Code 실행용)

이 문서는 사용자를 대신해 설치를 진행하는 Claude Code를 위한 절차다. 각 단계에서 **점검 → 사용자 확인 → 실행 → 검증** 순서를 지킨다. 사용자가 직접 해야 하는 일(Zotero·Word 화면 조작, Zotero 재시작, 권한 창 승인)은 무엇을 어디서 누르면 되는지 한두 줄로 안내한다.

## 0. 시작 전 확인

1. **무엇을 설치할지 묻는다.** 아래 표를 보여 주고 고르게 한다.

   | 구성 | 필요한 것 | 누구에게 |
   |---|---|---|
   | CSL만 | Zotero, Word 플러그인 | Word에서 국문·영문 문헌을 인용하는 사람 모두 |
   | CSL + 영문 서지 스킬 | + Zotero MCP | 영문 논문에서 국문 문헌을 영어로 인용하는 사람 |
   | 전부 (CSL + 정리 스킬 3개) | + Zotero MCP | Claude Code로 Zotero 라이브러리를 정리하려는 사람 |

   CSL은 세 가지가 있다. README의 출력 예시를 보여 주고 고르게 한다. 셋 다 설치해 두고 문서마다 골라 써도 된다.
   - `korean-mixed`: 국문 학술지 투고용. 국문 문헌을 (김선호·오세욱 2018), 「제목」, 『학술지』 형식으로
   - `korean-mixed-comma`: 위와 같고 본문 인용에 쉼표 (김선호·오세욱, 2018)
   - `korean-english`: 영문 학술지 투고용. 국문 문헌도 영어로, 제목 뒤에 [in Korean]

2. **환경을 점검한다.** 읽기만 하는 명령이므로 바로 실행해도 된다.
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

Zotero → 설정 → **고급** → "이 컴퓨터의 다른 응용 프로그램이 Zotero와 통신하도록 허용"(Allow other applications on this computer to communicate with Zotero)을 체크한다. 그다음 0-2의 curl로 다시 확인한다.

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

설치할 스킬마다 `~/.claude/skills/<스킬 이름>/`이 이미 있는지 본다. 있으면 diff를 보여 주고 묻는다. 없으면 사용자 확인 후 복사한다.

```bash
mkdir -p ~/.claude/skills
cp -r skills/zotero-library-convention skills/zotero-inbox skills/zotero-english-metadata ~/.claude/skills/
```

`zotero-inbox`는 `zotero-library-convention`의 3장을 실행하는 명령이라 둘은 함께 설치한다. `zotero-english-metadata`는 따로 설치해도 된다.

스킬은 Claude Code를 새로 시작하면 인식된다. 각 스킬이 불리는 방식:
- `zotero-library-convention`, `zotero-english-metadata`: Claude가 요청 내용을 보고 알아서 읽는다
- `zotero-inbox`: 사용자가 `/zotero-inbox`를 입력할 때만 실행된다(`disable-model-invocation: true`)

### C-2. 맞춤화로 넘어가기

`zotero-library-convention`을 설치했다면 [customize.md](customize.md)로 넘어가자고 제안한다. 지금 상태로는 원작자의 컬렉션 트리, 키워드 어휘 목록, semantic search 기록이 들어 있다.

## D. 마무리 보고

사용자에게 짧게 보고한다:
- 설치한 것과 위치
- 사용자가 아직 해야 할 일(Zotero 재시작, Word에서 스타일 고르기, Claude Code 재시작, 권한 승인 등)
- 바로 써 볼 수 있는 요청 예시: "Inbox 정리해줘", `/zotero-inbox`, "○○ 컬렉션의 국문 논문 영문 서지 채워줘"
