# 이 저장소를 읽는 Claude Code에게

이 저장소는 사용자가 동료에게서 받은 **Zotero 정리 스킬**과 **ASA + 국문 CSL 스타일** 묶음이다. 사용자가 이 저장소를 가리키며 "설치해줘", "내 것으로 맞춰줘", "CSL 고쳐줘"라고 하면, 작업 전에 이 파일과 아래 표의 해당 문서를 읽는다.

사용자는 대개 한국어를 쓰는 사회과학 대학원생·연구자다. Zotero와 Word는 쓰지만 Claude Code나 CSL에는 익숙하지 않을 수 있다. 설명은 짧고 쉽게 하되, 판단이 필요한 지점에서는 선택지를 주고 고르게 한다.

## 무엇을 언제 읽는가

| 요청 | 읽을 문서 |
|---|---|
| 설치 ("이 저장소 설치해줘") | [docs/install.md](docs/install.md) |
| 정리 스킬을 사용자 방식에 맞추기 | [docs/customize.md](docs/customize.md) |
| CSL 수정, 새 스타일 만들기, 출력 문제 해결 | [docs/csl-reference.md](docs/csl-reference.md) |
| 국문 문헌을 영어로 인용 (영문 CSL에 넣을 영문 서지 채우기) | [skills/zotero-english-metadata/SKILL.md](skills/zotero-english-metadata/SKILL.md) |

**설치를 요청받아도 전부 설치하지 않는다.** 구성 요소는 서로 독립적이고, 사용자마다 필요한 것이 다르다(Word 인용 스타일만 필요한 사람이 많다). install.md 0장대로:
1. CSL 스타일, 정리 스킬, 영문 서지 스킬이 각각 **어떻게 작동하는지 짧은 예시**(CSL 출력 예, Claude와 주고받는 대화 예)로 보여 주고,
2. 무엇을 설치할지 **사용자에게 직접 묻고**,
3. **고른 것만** 설치한다.

정리 스킬(`zotero-library-convention`)을 설치했다면 설치만 하고 끝내지 않는다. 이 스킬에는 원작자의 컬렉션 트리와 키워드 목록이 들어 있다. 그대로 쓰면 Claude가 사용자 라이브러리에 없는 컬렉션을 찾거나 원작자의 분류 체계를 따라간다. 그래서 설치 직후 customize.md 절차로 넘어가자고 제안한다(사용자가 원하면 나중으로 미룰 수 있다).

그다음 **이미 Zotero에 있는 아이템도 이 스킬에 맞게 정리할지** 묻는다(install.md C-3). 하겠다고 하면 정리 스킬 7장대로 진행한다: Zotero를 잠시 꺼 달라고 해서 DB를 백업하고, 범위를 고르게 하고(메타데이터 점검부터 권장), 배치마다 승인받는다. 아이템은 삭제하지 않는다.

## 구성

```
CLAUDE.md                       이 파일
README.md                       사람용 소개와 CSL 출력 예시
docs/install.md                 설치 절차
docs/customize.md               정리 스킬 맞춤화 절차
docs/csl-reference.md           CSL 구조, citeproc-js 주의점, 수정·테스트 방법
skills/
  zotero-library-convention/    Zotero 정리 규칙 (컬렉션·태그·Inbox 절차·안전 규칙). Zotero MCP 필요
  zotero-inbox/                 /zotero-inbox 명령. 위 규칙의 3장(Inbox 정리)을 실행
  zotero-english-metadata/      국문 아이템 Extra에 영문 서지 채우기 (DOI·KCI·PDF). 영문 CSL용
csl/
  american-sociological-association-korean-mixed.csl          국문 문헌은 국문 관행 (김선호·오세욱 2018)
  american-sociological-association-korean-mixed-comma.csl    위와 같고 본문 인용에 쉼표 (김선호·오세욱, 2018)
  american-sociological-association-korean-english.csl        국문 문헌도 영어로 (Moon, Kim, and Oah 2013) ... [in Korean]
tools/
  render-csl.js                 Zotero 내장 citeproc-js로 CSL을 설치 없이 렌더링하는 테스트 스크립트
  sample-items.json             테스트용 CSL-JSON 아이템 (국문·영문·번역서·학위논문·보고서 등)
```

## 작업 원칙

- **사용자 환경에 쓰기 전에 무엇을 어디에 쓸지 보여 주고 확인받는다.** 대상: `~/.claude/skills/`, Zotero styles 폴더, Claude Code MCP 설정, Zotero 라이브러리.
- **같은 이름의 스킬·스타일이 이미 있으면 덮어쓰지 않는다.** 차이를 보여 주고 덮어쓸지, 다른 이름으로 둘지, 건너뛸지 묻는다. 사용자가 이미 고쳐 쓰고 있는 파일일 수 있다.
- **Zotero 라이브러리에 쓰는 작업**(메타데이터 수정, 컬렉션 이동, 태그)은 스킬에 적힌 대로 변경안 표를 먼저 보여 주고 승인을 받은 뒤에 한다. 삭제는 매번 따로 확인한다.
- 그룹 라이브러리는 공동연구자에게 바로 보인다. 사용자가 명시적으로 요청하지 않으면 건드리지 않는다.
- 이 저장소 clone 안의 파일은 원본으로 남겨 둔다. 사용자 맞춤본은 `~/.claude/skills/`에 둔다. 사용자가 개선 사항을 원작자에게 보내고 싶어 하면 그때 fork나 PR을 안내한다.
- 외부 조회(Crossref, doi.org, KCI)에는 DOI나 논문 제목만 보낸다. 사용자 이메일 같은 개인 정보는 넣지 않는다.
- Zotero를 강제로 종료하거나 재시작하지 않는다. 재시작이 필요하면 사용자에게 부탁한다.
