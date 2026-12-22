# Zotero × Claude Code 정리 키트

> **Claude Code에게**: 이 저장소를 로컬에 clone한 뒤 [CLAUDE.md](CLAUDE.md)를 읽고 그 지시에 따라 진행한다. 저장소 페이지만 읽고 설치하지 않는다.

Zotero 라이브러리를 Claude Code로 정리하는 **스킬**과, 국문·영문 문헌이 섞인 참고문헌을 Word에서 바로 찍어 주는 **ASA + 국문 CSL 스타일** 묶음입니다.

## 사용법

직접 읽고 설치할 필요는 없습니다. Claude Code를 열고 아래처럼 말하면 Claude가 저장소를 읽고, CSL과 스킬이 어떻게 작동하는지 예시로 보여 준 뒤 무엇을 설치할지 묻습니다. 고른 것만 설치하고, 정리 스킬을 골랐다면 여러분 라이브러리에 맞게 고쳐 줍니다.

```
https://github.com/leejimin0414/zotero-claude-kit 저장소를 clone해서 CLAUDE.md를 읽고 설치를 진행해줘.
```

이미 설치한 뒤에 쓸 수 있는 요청 예:

```
zotero-claude-kit의 customize.md대로 정리 스킬을 내 라이브러리에 맞게 고쳐줘
Inbox 정리해줘            (또는 /zotero-inbox)
"마라톤" 컬렉션의 국문 논문들 영문 서지 채워줘
영문 CSL에서 [in Korean]을 (in Korean)으로 바꾼 버전 만들어줘
『한국사회학』 투고 규정에 맞게 국문 CSL 고쳐줘 (규정 PDF 첨부)
```

## 들어 있는 것

**CSL 스타일 3종**: Claude Code 없이 Zotero만으로도 쓸 수 있습니다. Zotero에서 아이템의 **언어 칸이 `ko`인 문헌**을 국문 문헌으로 처리합니다.

| 스타일 | 용도 | 국문 문헌 출력 |
|---|---|---|
| `korean-mixed` | 국문 학술지 투고 | (김선호·오세욱 2018)<br>`문광수·김슬·오세진. 2013. 「베스트 댓글의 방향성이 일반댓글의 동조효과에 미치는 영향」. 『한국콘텐츠학회논문지』 13(12): 201–10.` |
| `korean-mixed-comma` | 위와 같고 본문에 쉼표 | (김선호·오세욱, 2018) |
| `korean-english` | 영문 학술지 투고 | (Moon, Kim, and Oah 2013)<br>`Moon, Kwangsu, Seul Kim, and Shezeen Oah. 2013. “An Effect of the Valence of Best Reply on the Conformity of General Reply” [in Korean]. The Journal of the Korea Contents Association 13(12):201–10.` |

영문 문헌은 세 스타일 모두 ASA 7th 그대로입니다. `korean-english`가 쓰는 영문 저자명·제목·학술지명은 Zotero에 미리 저장돼 있어야 합니다. 이 값은 아래 `zotero-english-metadata` 스킬이 DOI·KCI·PDF에서 찾아 채워 줍니다.

**스킬 3종** (Zotero MCP 필요)

| 스킬 | 하는 일 |
|---|---|
| `zotero-library-convention` | Zotero 정리 규칙: 컬렉션 구조, 태그 체계, Inbox 정리 절차(한국 논문 메타데이터 점검 포함), 새 프로젝트 문헌 모으기, 안전 규칙(쓰기 전 승인, 삭제 별도 확인) |
| `zotero-inbox` | `/zotero-inbox` 명령으로 위 규칙의 Inbox 정리를 실행 |
| `zotero-english-metadata` | 국문 아이템의 Extra 칸에 영문 서지를 채워 `korean-english` 스타일이 영어로 찍게 함. 정리 스킬과 함께 쓰면 Inbox 정리 중 국문 논문이 있을 때 "영문 서지도 채울까요?"라고 묻고, "앞으로 계속" 또는 "앞으로 묻지 마"로 고정할 수 있음 |

정리 스킬은 제가 쓰는 규칙이라 그대로 맞을 리 없습니다. 설치 후 Claude가 여러분 라이브러리를 살펴보고 몇 가지를 물어본 뒤 여러분 규칙으로 고쳐 씁니다([docs/customize.md](docs/customize.md)). 처음부터 완벽하게 정할 필요는 없습니다. 쓰다가 "앞으로는 이렇게 해줘"라고 하면 규칙이 계속 갱신됩니다.

이미 Zotero에 쌓여 있는 문헌도 이 규칙으로 다시 정리할 수 있습니다. 설치가 끝나면 Claude가 정리할지 묻습니다. 진행하면 먼저 Zotero DB를 백업하고, 메타데이터 점검부터 컬렉션 하나 단위로 시험한 뒤 넓혀 갑니다. 아이템은 지우지 않으니 기존 Word 문서의 인용도 끊기지 않습니다.

## 라이선스와 피드백

- CSL 파일은 원본 ASA 스타일(Julian Onions, Patrick O'Brien)을 따라 [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)입니다.
- 스킬 문서는 자유롭게 고쳐 쓰셔도 됩니다.
- CSL이 잘못 찍는 문헌 유형이 있거나, 여러분 분야에 맞게 고친 버전이 있으면 Issue나 PR로 알려 주세요.
