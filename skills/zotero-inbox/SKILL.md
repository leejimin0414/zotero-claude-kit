---
name: zotero-inbox
description: Zotero My Library의 00_Inbox를 정리한다(메타데이터 작성·한국 논문 점검·컬렉션 배치·태그·중복 확인). 사용자가 /zotero-inbox로 직접 실행한다.
disable-model-invocation: true
---

# Zotero Inbox 정리

1. 먼저 `zotero-library-convention` 스킬(`~/.claude/skills/zotero-library-convention/SKILL.md`)을 읽고, 그 파일의 **3장 "Inbox 정리해줘" 절차**를 처음부터 끝까지 따른다.
2. Zotero가 꺼져 있거나 쓰기 권한이 없으면 작업을 멈추고, Zotero를 켜 달라거나 권한 승인이 필요하다고 알린다.
3. Inbox가 비어 있으면 그렇게 알리고, 대신 `#읽을것` 아이템 중 하이라이트·노트가 생긴 것이 있는지만 확인한다.
4. 쓰기는 반드시 배치안 표를 보여주고 사용자 승인을 받은 뒤에 한다.
