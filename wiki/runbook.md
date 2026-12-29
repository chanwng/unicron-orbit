# 실행과 검사

[위키 홈](README.md) · [검사 범위와 한계](gotchas.md)

## 로컬 실행

저장소 루트에서 처음 실행하거나 잠금 파일이 바뀌면 `npm ci`로 의존성을 맞춘다.

```sh
npm run build
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

[플레이어](http://127.0.0.1:8080/)를 연다. 서버가 이미 실행 중이면 빌드만 다시 하고 페이지를 새로 고친다. 서버를 실행한 터미널에서 Ctrl+C로 종료한다.

[카메라 무빙으로 보기](http://127.0.0.1:8080/?camera=cinema)에서 Play를 누른다. 재생 중이거나 멈춘 상태에서 하단 Cinema 버튼으로 기본 시점과 전환할 수 있다. 좁은 화면에는 비디오카메라 아이콘이 표시된다. 시간은 그대로이고 사용자가 바꾼 회전과 확대는 초기화된다. 드래그와 확대 후 더블클릭하면 해당 프레임의 카메라로 돌아온다.

## 공개 사이트 배포

공개 주소는 [unicron-orbit.pages.dev](https://unicron-orbit.pages.dev/)이고 Cloudflare Pages 프로젝트 `unicron-orbit`에 파일을 직접 올린다. GitHub와 연결되어 있지 않아 푸시해도 갱신되지 않는다. `main` 브랜치로 올리면 바로 공개된다.

Wrangler(Cloudflare 명령줄 도구) 로그인이 필요하다. `npx wrangler whoami`에 로그인되지 않았다고 나오면 사용자가 직접 `npx wrangler login`을 실행해 브라우저에서 승인한다.

`dist/`에는 비교 페이지와 과거 버전도 있으므로 통째로 올리지 않는다. 플레이어 파일 네 개만 임시 폴더에 모아 올린다.

```sh
npm test && npm run build && (
  site=$(mktemp -d) &&
  cp dist/index.html dist/orbit.js dist/orbit.svg dist/start.jpg "$site" &&
  npx wrangler pages deploy "$site" --project-name unicron-orbit --branch main --commit-dirty=true
)
```

배포 후 아래 두 해시가 같은지 본다. 반영에 몇 초 걸릴 수 있다. 페이지에서 버전 번호와 하단 팬 고지도 확인한다.

```sh
shasum dist/orbit.js
curl -s https://unicron-orbit.pages.dev/orbit.js | shasum
```

팬 고지와 저작권 안내 창은 [src/index.html](../src/index.html)의 `fan-notice`와 `fan-about`에 있다. 공개본에서 빠지지 않도록 배포본이 아닌 소스에서 고친다.

## 재현할 화면

재생을 멈추고 타임라인을 선택한다. 방향키로 한 프레임씩 이동하며 왼쪽 위의 F 번호를 확인한다. 한 화면에서 드래그로 회전하고 휠로 확대한다.

| 시간 | 프레임 | 확인 대상 |
|---|---|---|
| 0초 | F261 | [하단 중앙](http://127.0.0.1:8080/compare.html?view=south)과 [측면 적도](http://127.0.0.1:8080/compare.html?view=flank) 끝판 틈을 확인한다. 아래와 뒤에서 행성 외피를 벗어나는 발이나 장갑이 있는지 확인한다. |
| 2.8초 | F331 | 정강이 회색 판 위로 주황색 다이얼과 검은 원판이 비집고 나오는지 본다. |
| 3.20초 | F341 | [측면 판 전개](http://127.0.0.1:8080/compare.html?view=breakout)에서 측면 판 재생을 누른다. 같은 시점으로 V52.22의 왕복과 V52.23의 한 번 벌어지는 동작을 비교한다. |
| 3.36초 | F345 | 중앙을 향해 접힌 팔이 앞쪽으로 빠져나온다. 양팔의 돌기는 팔뚝에 남는다. |
| 5.2초 | F391 | 발바닥과 골반 레일 하단, 받침과 몸체의 연결 상태를 살핀다. |
| 5.6초 | F401 | 손목과 장갑이 함께 회전하고 장갑을 통과하는 봉이 없는지 확인한다. |
| 9.2초 | F491 | 고관절과 중앙으로 말린 복부 셔터의 간격을 본다. |
| 10.24초 | F517 | 접히는 등판 세 조각과 주봉, 보조봉의 접점을 본다. |
| 10.28초 | F518 | 화면에는 10.3초로 반올림된다. 옆에서 두 무릎 핀과 허벅지, 정강이 간격을 본다. |
| 15.92초 | F659 | 어깨 위 두 받침이 레일에 닿고 분사가 끝난다. |
| 16.52초 | F674 | 손목 안쪽의 모터 받침과 양쪽 레일이 맞물린 상태를 본다. |
| 17.52초 | F699 | [허벅지 측면 장갑](http://127.0.0.1:8080/compare.html?view=flankMount)에서 겉판 체결 재생을 누른다. 다섯 장이 허벅지 받침에 결합한다. |
| 18.12~19.08초 | F714~738 | [상완과 소켓](http://127.0.0.1:8080/compare.html?view=glenoid)에서 어깨 체결 재생을 누른다. 안착이 끝날 때 각도계의 중앙 불이 들어온다. |
| 21.9초 | F808~809 | [외곽 원호 받침](http://127.0.0.1:8080/compare.html?view=receiver)과 등판 위쪽 보조봉과 회색 판, 날개 받침, 주봉의 체결면을 각각 대조한다. |
| 25.92초 | F909 | 종아리 뒤판에 겉판 지지대가 좌우 두 곳씩 닿는지 확인한다. |
| 29.44초 | F997 | 정면의 원판과 회전한 허벅지의 각도를 구별한다. |
| 35.72초 | F1154 | 전진한 코어의 잠금쇠와 프레임 지지대를 확인한다. |
| 39.76초 | F1255 | [어깨 각도계](http://127.0.0.1:8080/compare.html?view=elevation)에서 견갑 재생으로 지침을 확인한다. [고관절 외부](http://127.0.0.1:8080/compare.html?view=bearing)와 [내부](http://127.0.0.1:8080/compare.html?view=fork)에서 표식과 포크를 구별한다. |
| 40.76초 | F1280 | [몸통 연결부](http://127.0.0.1:8080/compare.html?view=bridge)에서 상완의 둥근 면과 소켓의 맞물림을 확인한다. [양쪽 정강이](http://127.0.0.1:8080/compare.html?view=lights) 위에는 각 다섯 칸이 파랗게 빛난다. |
| 49.16초 | F1490 | [비행 중 지지대](http://127.0.0.1:8080/compare.html?view=reach)에서 비행 전환 재생을 누른다. [후면](http://127.0.0.1:8080/compare.html?view=rearGuide)에서 레일과 받침이 함께 움직이고 몸통의 소켓이 상완을 따라가는지 확인한다. |

## 자동 검사

`npm run build` 직전에 `prebuild`가 주요 31프레임을 확인한다. 검사에 실패하면 새 번들을 만들지 않는다. 남아 있는 `dist/`는 이전 빌드일 수 있다. 전체 재생 구간은 `npm test`로 확인한다.

```sh
node --check src/orbit.js
npm test
npm run inspect -- 261 366 "Shoulder" "Breastplate"
npm run inspect -- 261 366 "Shoulder" "chest • guided hinge"
npm run inspect -- 391 410 "wrist • guided hinge"
npm run inspect -- 997 997 "Docking frame flank"
npm run inspect -- 655 682 "Wrist drive"
npm run inspect -- 796 848 "Yoke link"
npm run inspect -- 796 848 "Outer yoke"
npm run inspect -- 808 809 "Ring main arm"
npm run inspect -- 808 809 "Strut flange"
npm run inspect -- 808 809 "Wing catch"
npm run inspect -- 808 809 "Ring saddle"
npm run test:shoulders
npm run inspect -- 688 755 "Glenoid support"
npm run inspect -- 1470 1555 "Shoulder T rail"
npm run inspect -- 460 505 "Flank spacer"
npm run inspect -- 261 730 "Thigh plinth"
npm run inspect -- 331 331
npm run inspect -- 261 353 "Greave housing" "Split toe"
npm run inspect -- 380 405 "Hip guide" "Greave housing"
npm run inspect -- 500 565 "back slide" "back • guided hinge"
npm run inspect -- 800 930 "Calf standoff"
npm run inspect -- 261 370 "Wrist tooth saddle"
npm run inspect -- 475 510 "Side rib" "Hip pitch"
npm run inspect -- 455 495 "Hip edge frame"
npm run inspect -- 261 417 "flank • guided hinge"
npm run inspect -- 808 809 "Ring saddle"
npm run inspect -- 808 809 "Arc tube"
npm run inspect -- 1470 1555 "Humeral head"
npm run inspect -- 1470 1555 "Glenoid liner" "Socket rib"
npm run inspect -- 1470 1555 "Captured saddle" "Shoulder T rail"
npm run inspect -- 706 808 "Wrist iris"
npm run inspect -- 840 920 "Sector"
npm run inspect -- 261 351 "shoulder • guided hinge"
npm run inspect -- 1077 1090 "shoulder • guided hinge"
npm run inspect -- 1461 1491 "shoulder • guided hinge"
npm run inspect -- 1280 1280 "Captured saddle"
npm run inspect -- 351 352 "Greave back"
npm run inspect -- 696 714 "Wrist bezel"
npm run inspect -- 796 809 "Fist"
npm run inspect -- 1100 1222 "Waist carriage"
npm run inspect -- 1100 1222 "Chest slide"
npm run inspect -- 1100 1222 "Sliding crest"
git diff --check
```

[검사 코드](../tests/greave.mjs)는 빌드 전 소스에서 자세 계산 코드를 읽는다. 기본 범위는 F261~438이고 두 인수를 주면 시작과 끝을 모두 포함한다. 교차가 있으면 처음 12건의 프레임, 좌우, 부품, 교차 위치를 출력하고 종료 코드 1을 반환한다. 총수는 프레임과 부품별 검출 횟수다. 한 번의 접촉이 여러 프레임 동안 이어지면 여러 건으로 집계된다.

자세 계산 진입점이 바뀌면 검사 코드의 `stop` 위치도 함께 검토한다. 브라우저 렌더링과 음원 재생은 이 검사에 포함되지 않는다.

## 다른 부위 검사

`npm run inspect -- 시작 끝 "검사할 그룹" "비교할 그룹"` 형식이다. [orbit.js](../src/orbit.js)의 `group` 이름과 대소문자까지 일치해야 한다. 양쪽에 같은 이름이 있으면 모두 조사한다. 두 번째 이름을 생략하면 첫 그룹 바깥의 모델 전체와 비교한다. 단일 부품을 확인하려면 해당 부품을 포함하는 가장 작은 그룹부터 고른다. 전체 상위 그룹을 지정하면 체결부까지 검출될 수 있다.

예를 들어 `Hip pitch`는 다리 전체를 포함한다. 원판만 보려면 `Pitch race`를 지정한다. 이름을 지정한 검사는 기본 표면 검사 대상을 바꾸며 관절과 발 궤적 검사는 그대로 실행한다. 잘못된 이름은 오류로 처리한다.

[발 궤적 기준값](../tests/foot-b881a2a.json)은 원본 커밋의 F261~570에서 매 프레임 `rigs` 순서로 두 발의 월드 행렬 16개 성분씩을 나열하고 소수 여섯 자리로 반올림한 값이다. 허용 오차는 성분당 0.00001이다. 실패한 현재 동작으로 기준값을 덮어쓰면 돌출을 감지하지 못한다.
