# Unicron Orbit wiki

행성에서 로봇으로 변형되는 과정을 프레임별로 돌려 볼 수 있는 Three.js 플레이어다.

| 항목 | 값 |
|---|---|
| 경로 | `~/Documents/Arts/Unicron` |
| 저장소 | [chanwng/unicron-orbit](https://github.com/chanwng/unicron-orbit) |
| 로컬 주소 | [http://127.0.0.1:8080/](http://127.0.0.1:8080/) |
| 공개 주소 | [unicron-orbit.pages.dev](https://unicron-orbit.pages.dev/) · [배포 방법](runbook.md) |
| 포트 | 8080, 루프백 전용 |
| 서비스 | Python 정적 서버를 수동 실행한다. 상시 등록된 서비스는 없다. |
| 실행 | `npm ci` → `npm run build` → [로컬 서버 실행](runbook.md) |
| 데이터 | `src/`와 `assets/`에 코드, 로딩 이미지, 아이콘, 동기화 음원이 있다. 별도 DB는 없다. |
| 백업 | Git으로 추적하는 원본을 보존한다. `dist/`는 빌드로 재생성한다. 미커밋 작업은 원격에 없다. |
| 로그 | 서버 터미널, 브라우저 콘솔, 검사 명령의 표준 출력과 오류 출력 |

## 페이지 목록

- [버전 비교](versions.md) — 누적 버전, 동기화 화면, 다음 버전 보존 절차

- [부품과 체결 규칙](mechanics.md) — 축, 가동 범위, 분리 비행과 착지면 검사
- [어깨 소켓 세 안 비교](shoulder-sockets.md) — V52.27에서 상완과 몸통이 맞물리는 과정과 검사 결과
- [구조와 동작](architecture.md) — 재생 시간, 부품 계층, 무릎과 레일
- [실행과 검사](runbook.md) — 빌드, 프레임 재현, 회귀 검사
- [간섭과 관절 검토](gotchas.md) — 겹침, 관통, 관절 가동성 판정과 검사 한계
- [결정 기록](decisions.md) — 변경 이유와 되돌린 시도

## 도구 간 공유

[AGENTS.md](../AGENTS.md)에 공통 작업 기준을 둔다. [CLAUDE.md](../CLAUDE.md)가 같은 파일을 불러온다. 구현 상태와 검사 결과는 위키에서 관리한다. 대화나 실행 중인 프로세스는 이 파일로 공유되지 않는다.
