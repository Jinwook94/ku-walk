# 고려대 산책 상태 전이

상태와 전이 조건은 기능을 소유한 모듈에서 관리합니다. `main.ts`는 입력과 비동기 결과를 전달하고 DOM, Three.js 장면, 오디오를 동기화합니다. 브라우저가 관리하는 상태는 `HTMLDialogElement.open`, `document.hidden`, `AudioContext.state`에서 직접 읽습니다.

| 기능 | 상태와 전이 | 코드 |
| --- | --- | --- |
| 첫 로딩 | 지도 요청과 월드 작업자의 완료 단계로 오프닝 진행률을 표시합니다. 준비된 지역이 처음 렌더링되면 게임 조작이 열립니다. 그래픽 컨텍스트 복구 안내는 로딩 진행 단계와 별도로 표시합니다. | [startup.ts](../src/startup.ts), [main.ts](../src/main.ts) |
| 지역 | 대기 → 로딩 → 완료 또는 실패. 다음 요청이 이전 요청을 취소합니다. 실패하면 마지막으로 열린 지역을 표시하고, 재시도할 때 요청했던 목적지를 복원합니다. | [ride-session.ts](../src/ride-session.ts), [world.ts](../src/world.ts) |
| 그래픽 | 시작 → 준비 또는 사용 불가. 컨텍스트 손실 시 복구 대기로 전이하고, 복구 이벤트가 오면 지역 상태에 해당하는 화면을 다시 표시합니다. | [ride-session.ts](../src/ride-session.ts), [main.ts](../src/main.ts) |
| 시뮬레이션 일시정지 | 그래픽 복구, 배경 탭, 전체 지도 열림 순으로 평가합니다. 플레이 가능 상태에서만 이동, 환경 애니메이션, 프레임 렌더를 진행합니다. | [main.ts](../src/main.ts) |
| 이동·카메라 | 장면 바로가기는 목적지의 도보 시점을 사용합니다. 운전으로 전환할 때 반경 3m 안에 차를 놓을 수 없거나 중앙광장 지하 출입구 계단에 있으면 가까운 차도에서 출발할 수 있는 자리를 찾습니다. 카메라는 이동 직후 재배치한 뒤 추적합니다. | [main.ts](../src/main.ts), [street-motion.ts](../src/street-motion.ts), [geo.ts](../src/geo.ts) |
| 시간대 | 낮 → 노을 → 밤 → 낮으로 순환하며 조명과 반사 캐시를 갱신합니다. | [main.ts](../src/main.ts) |
| 지하철 위치 | 지상 → 층 또는 엘리베이터 → 새 층 또는 지상. 층 이동과 엘리베이터 탑승 중 지상 복귀 좌표 하나를 공유합니다. 낙성대 계단을 걸어서 넘는 경우에는 지상과 실내 좌표계를 변환합니다. | [metro-navigation.ts](../src/metro-navigation.ts), [naks-access-layout.ts](../src/naks-access-layout.ts) |
| 통로 요청 | 대기 → 입장, 계단 또는 엘리베이터 준비 → 성공, 취소 또는 실패. 지상·지역 전환이나 그래픽 손실로 취소된 요청은 뒤늦게 완료되어도 현재 위치와 버튼 상태를 바꿀 수 없습니다. | [metro-navigation.ts](../src/metro-navigation.ts), [main.ts](../src/main.ts) |
| 이용 가능한 이동 | 현재 위치에서 선택할 수 있는 입장·출구 및 계단·엘리베이터를 각각 하나의 동작으로 결정합니다. | [main.ts](../src/main.ts) |
| 설정 패널과 지도 | 장소·조작법·성능·소리 중 한 패널을 엽니다. 전체 지도에서는 대기·이동·핀치를 구분하고, 닫을 때 포인터 캡처를 해제합니다. | [main.ts](../src/main.ts), [minimap.ts](../src/minimap.ts) |
| 조작 레이아웃 | 자동, 터치, 키보드 설정과 실제 적용된 레이아웃을 보관합니다. 자동은 화면 조건과 첫 터치 입력을 사용합니다. | [main.ts](../src/main.ts) |
| 카메라 포인터 | 대기 → 드래그 준비 → 드래그. 두 손가락은 핀치, 한 손가락이 남으면 핀치 종료 대기입니다. 마지막 손가락을 놓거나 포인터가 취소되면 대기로 돌아갑니다. | [camera-controls.ts](../src/camera-controls.ts) |
| 터치 페달·스틱 | 스틱과 페달은 포인터 캡처마다 눌림과 해제를 확인합니다. 브레이크의 제동·후진 의도는 각각의 누름에서 한 번 결정합니다. | [touch-controls.ts](../src/touch-controls.ts) |
| 오디오 | 잠김 → 재개 중 → 준비 또는 사용 불가. 브라우저 오디오 상태, 음소거, 일시정지 여부로 재생을 결정합니다. 배경음 예약은 재생 시작·정지에 따라 타이머를 열고 닫습니다. | [ride-audio.ts](../src/ride-audio.ts), [ride-score.ts](../src/ride-score.ts) |
| 번역 | 현재 번역을 유지하면서 다음 카탈로그를 로드합니다. 가장 최근 요청만 언어와 서식을 바꾸고, 불러오지 못한 카탈로그는 영어로 돌아갑니다. | [i18n/index.ts](../src/i18n/index.ts) |
| 자산 | 지형, 텍스처, 차량, 보행자, 가로수의 로딩·준비·실패 상태를 추적합니다. 자산을 요청한 지역이 이미 바뀌었다면 늦게 도착한 결과를 폐기합니다. | [main.ts](../src/main.ts), [vehicle.ts](../src/vehicle.ts), [pedestrian-models.ts](../src/pedestrian-models.ts) |
| 모바일 뷰포트 | 크기 동기화 예약과 회전 후 최종 크기 확인을 각각 관리합니다. 브라우저 확대 중에는 마지막 크기를 사용합니다. | [game-viewport.ts](../src/game-viewport.ts) |
| 길거리 장면 | 팸플릿 전시대는 인물의 대기, 로딩, 준비, 실패, 해제를 관리합니다. 붕어빵 노점은 가시성과 굽는 단계를, 따릉이 거치대는 거리에 따른 표시 단계를 구분합니다. | [naks-literature-cart.ts](../src/naks-literature-cart.ts), [naks-bungeoppang.ts](../src/naks-bungeoppang.ts), [bike-stations.ts](../src/bike-stations.ts) |
| 렌더링 품질 | 고정 품질 또는 자동을 선택합니다. 자동은 FPS와 프레임 지연 표본을 누적해 해상도를 높이거나 낮춥니다. | [render-quality.ts](../src/render-quality.ts) |
| 반사·그림자 | 도심 반사는 여섯 면이 완성된 시점에 교체합니다. 그림자 캐시는 성공한 렌더링의 위치를 기억합니다. | [street-reflection.ts](../src/street-reflection.ts), [sun-shadow.ts](../src/sun-shadow.ts) |
| 엘리베이터 | 탑승 → 문 닫힘 → 출발 대기 → 이동 → 문 열림 → 하차 → 완료. 도착음을 내는 시점과 승객이 내리는 시점은 별도로 계산합니다. | [transit-phases.ts](../src/transit-phases.ts), [metro-lift.ts](../src/metro-lift.ts) |
| 열차 | 정차, 출발 안내, 출발, 화면 밖, 진입을 운행 시계로 구분합니다. 낙성대 승강장안전문과 열차문은 각각의 시간표로 연속적으로 열리고 닫힙니다. | [transit-phases.ts](../src/transit-phases.ts), [metro-platform.ts](../src/metro-platform.ts), [naks-platform.ts](../src/naks-platform.ts) |
| 버스 | 가속, 정속, 감속, 정류장 정차, 운행 대기 순으로 진행합니다. | [transit-routes.ts](../src/transit-routes.ts), [bus-traffic.ts](../src/bus-traffic.ts) |

주행 속도·시야각·보행 거리·에스컬레이터 발판·조명 보간은 계산 결과를 그대로 렌더에 사용합니다. 자동차의 도로 구간, 보행자의 루프 위치, 지도 스케일, 발소리의 보폭, 충돌음과 정차 알림의 에지는 기존 갱신 루프에서 관리합니다. 지도 생성 스크립트는 입력 자료를 파일로 변환하는 빌드 파이프라인입니다.

`window.__KU_WALK__.snapshot()`은 현재 지역, 위치, 층, 프레임, 오디오 필드와 함께 `state`를 반환합니다. `state.region`, `state.overlay`, `state.metro`, `state.input`으로 다음 행동이 가능한지 확인할 수 있고, `state.assets`에서 느린 자산과 실패한 자산을 확인할 수 있습니다. 이 함수는 게임 상태를 변경하지 않습니다.

`npm run verify:state`로 최신 요청 우선, 컨텍스트 복구, 취소 후 재시도, 지상 복귀, 자동 해상도 샘플링과 교통수단 시간 경계를 검증합니다.

로컬 서버를 실행한 뒤 `npm run verify:drive -- http://127.0.0.1:5173/`로 장소 선택 후 운전 버튼과 숫자 키를 통한 전환, 차량 출발을 검증합니다.
