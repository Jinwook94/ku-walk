# 고려대 산책 개발 및 자료 출처

고려대학교와 안암동을 실제 좌표로 탐색하는 웹 3D 주행 프로젝트입니다. 장소 메뉴에서 낙성대 일대도 선택할 수 있습니다.

## 실행

    npm ci
    npm run dev

운영 빌드 검증은 **npm run verify:data**, **npm run verify:i18n**, **npm run build**로 실행합니다. 운영 빌드는 **npm run preview**로 실행합니다. Node.js 22와 WebGL 2를 지원하는 브라우저를 사용합니다. 런타임에 지도 서버, API 키, 외부 지도 요청이 필요하지 않습니다.

실시간 전체 채팅의 로컬 실행과 AWS 배포는 [채팅 안내](../serverless-sam-go/README.md)를 참고하세요.

### 고려대 상점 텍스처와 지도 타일

`npm run build`는 지도 메시와 상점 원화를 미리 생성하고 해시를 검사합니다. 한글 글꼴과 Chrome 또는 Playwright Chromium이 필요합니다. Chrome이 없는 빌드 환경에서는 `npx playwright install chromium`을 먼저 실행하세요. 입력과 파일 해시가 일치하면 다음 빌드에서 결과를 재사용합니다. 글꼴이나 브라우저만 바꿨을 때는 `npm run bake:shops -- --force`로 다시 만듭니다.

개발 서버에서 스트리밍을 확인하려면 `npm run bake:world && npm run bake:shops`를 실행하고 새로고침하세요. `public/ku-world/`와 `public/ku-shops/`는 생성물입니다. 개발 중 원본과 일치하지 않으면 해당 생성물을 무시하고 원본에서 복원합니다. 지도 워커는 WebGL 2와 Web Crypto를 사용할 수 있는 HTTPS 또는 localhost에서 확인하세요.

- `npm run verify:archive`로 원본 대비 메시 데이터와 메모리 회수를 검사합니다.
- 실행 중인 로컬 주소를 `npm run verify:stream -- http://127.0.0.1:5173`, `npm run verify:world-stream -- http://127.0.0.1:5173`, `npm run verify:render -- http://127.0.0.1:5173 --stream`에 넘겨 상점·지도 손상 복구와 렌더링을 검사합니다.
- [스트리밍 설계와 Android 실측 방법](ku-render-performance.md)에 메모리 예산, 장애 복구, 실기기 측정 조건과 한계를 정리했습니다.

### iPad·iPhone에서 열기

1. Mac과 iPad 또는 iPhone을 같은 Wi-Fi에 연결합니다.
2. Mac에서 `npm run dev:lan`을 실행합니다. 빌드 결과를 확인하려면 `npm run build` 후 `npm run preview:lan`을 실행합니다.
3. 터미널의 `Network` 줄에서 Mac의 Wi-Fi IP 주소와 일치하는 URL을 찾아 Safari에서 엽니다. 개발 서버의 기본 포트는 `5173`, 빌드 미리보기의 기본 포트는 `4173`입니다. 장면으로 바로 가려면 주소 뒤에 `/?view=naks-bungeoppang`처럼 붙입니다.

화면 언어는 브라우저의 언어 목록에서 처음 일치하는 번역을 사용합니다. 한국어, 영어, 일본어, 중국어 간체와 번체, 프랑스어, 스페인어, 아랍어, 독일어, 포르투갈어가 있으며 일치하는 번역이 없으면 영어로 표시합니다. 번역은 `src/i18n/locales`에 있고, 도로명은 OpenStreetMap의 다국어 명칭을 우선 사용합니다. 외국어 명칭이 없는 도로는 로마자 표기를 사용합니다. 실물 재현용 3D 간판과 상세 출처 원문은 한국어 표기를 따릅니다.

- **W A S D** 또는 방향키로 운전·이동합니다. **Shift**를 함께 누르면 이동 속도가 빨라집니다. **Space**는 운전 중 브레이크이며 비행 중에는 상승입니다.
- 터치 화면에서는 왼쪽 핸들을 좌우로 드래그하고 오른쪽 **가속** 페달을 누릅니다. **브레이크**로 정차한 뒤 다시 누르면 후진합니다. 도보·비행에서는 왼쪽 조이스틱으로 이동하고, 비행 높이는 오른쪽 **상승**과 **하강**으로 조절합니다.
- **1**, **2**, **3**으로 운전·도보·비행을 전환합니다. **Q** / **E**로 비행 고도를 바꿉니다.
- 화면을 드래그해 시점을 회전하고 **L**로 시간대를 바꾸며 **R**로 출발점으로 돌아옵니다.
- 플레이 화면에서 마우스 휠 또는 두 손가락으로 카메라를 확대·축소합니다. **+ / −** 키나 조작법의 줌 버튼으로도 조절할 수 있으며 **0**을 누르면 기본 배율로 돌아옵니다.
- 기본 출발지는 고려대 맵의 안암역 2번 출구입니다. 왼쪽 위 장소 이름을 눌러 출발 지점을 선택합니다. 도보로 출입구에 접근해 **F**로 대합실에 들어가고, 계단이나 연결 통로 표지에 다가가 **G** 또는 방면 버튼으로 이동합니다. 지하에서는 미니맵에 현재 층의 평면과 계단 위치를 표시합니다.
- **H**는 주행 중 경적, **M**은 음소거 전환입니다. 스피커 아이콘을 눌러 효과음과 배경음악의 음량을 따로 조절합니다.
- **성능 정보** 아이콘을 누르면 FPS, 프레임 시간, 드로 콜, 삼각형 수와 현재 렌더 해상도가 나옵니다. **자동**은 프레임이 지속적으로 밀릴 때 내부 렌더 해상도를 낮춥니다.
- 미니맵의 **전체 지도** 버튼으로 현재 지역을 한눈에 볼 수 있습니다. 지도에서 드래그로 이동하고 휠 또는 두 손가락으로 확대·축소합니다. **현재 위치로** 버튼은 주변을 확대하고 **Esc**는 플레이 화면으로 돌아갑니다.

상태 전이와 브라우저 진단 방법은 [상태 전이 문서](state-machines.md)에 정리했습니다.

## 데이터

지역별 JSON에는 OpenStreetMap 도로망과 지물, Overture Maps 건물 윤곽 및 수면, 서울시 등고선·표고점에서 보간한 지형이 들어 있습니다. 서울시 건축물대장 표제부는 도로명 주소와 건축면적이 일치하는 건물에 연결합니다. 지도에 주소가 빠져 있으면 상가·음식점 자료의 좌표가 한 건물 윤곽 안에 들어가고 주소와 면적으로 대장 기록 한 건이 확인될 때 높이 또는 층수를 보강합니다. 비행 시점의 지면에는 2026년 10월 8일 Copernicus Sentinel-2 영상에서 읽은 실제 색상을 섞습니다. 출처는 전체 지도 오른쪽 위 정보 아이콘에서 확인할 수 있습니다.

서울시 가로수 대장의 좌표와 수종, 횡단보도 위치, 서울교통공사의 출입구 너비와 캐노피 유형을 연결합니다. 서울대입구·낙성대·사당역의 지상 출입구 30곳을 실제 좌표에 배치했습니다. 낙성대 4번 출입구의 곡면 구조는 거리뷰에서 관찰해 모델링했습니다. 주요 역의 지하 1층은 2022년 7월 공개 설계 도면을 참고해 대합실 평면과 주요 통로를 단순화했습니다.

M1의 네온 아치와 보관함, B1의 개찰구, B5의 둥근 타일 기둥과 스크린도어는 [서울시 러너스테이션 자료](https://www.seoul.go.kr/policy/view.do?id=1017), [2026년 개찰구 사진](https://commons.wikimedia.org/wiki/File:20260729_%EC%97%AC%EC%9D%98%EB%82%98%EB%A3%A8%EC%97%AD_%EA%B0%9C%EC%B0%B0%EA%B5%AC.jpg)과 [2025년 승강장 사진](https://commons.wikimedia.org/wiki/File:20250727_%EC%97%AC%EC%9D%98%EB%82%98%EB%A3%A8%EC%97%AD_%EC%8A%B9%EA%B0%95%EC%9E%A5.jpg)을 참고했습니다. 에스컬레이터 위에서 정지해 있어도 해당 방향으로 이동하며 기계음이 들립니다.

서울대입구 3번·사당 3번 출입구는 지상 면을 잘라 실제로 내려갈 수 있는 계단으로 연결합니다. 출입구 안에서도 **F**로 대합실에 들어갈 수 있습니다. 계단의 단수와 하단 깊이, 내부 마감은 추정입니다. [서울대입구 3번 출구 현장 사진](https://commons.wikimedia.org/wiki/File:20250627_%EA%B4%80%EC%95%85%EB%A1%9C_%EC%84%9C%EC%9A%B8%EB%8C%80%EC%9E%85%EA%B5%AC%EC%97%AD_3%EB%B2%88%EC%B6%9C%EA%B5%AC.jpg)

사당역 중앙정류소 22028의 승강장 윤곽과 펜스 및 버스차로는 OpenStreetMap을 사용합니다. 2026년 6월 9일 개통한 동쪽 횡단보도와 승차대, 맞은편 방음벽은 서울시 현장 자료를 참고했습니다. 횡단보도의 세부 위치·폭과 시설물 높이는 현장 사진에서 추정했습니다. [서울시 현장 자료](https://mediahub.seoul.go.kr/archives/2018715) · [OSM 승강장](https://www.openstreetmap.org/way/1495774872)

관악02-2·461·5513·5528·7770번의 실제 노선 일부를 게임용 배차와 정차 시간으로 운행합니다.

낙성대입구·서울대입구역·봉천로사거리·사당역 일대의 주요 안내판은 2026년 6~8월 로드뷰를 대조해 진행 방향별 14면을 다시 그렸습니다. 낙성대로, 관악로, 남부순환로와 동작대로·과천대로의 한글·영문 표기와 방향 화살표를 반영했습니다. 지주와 표지 면을 따로 배치해 중앙분리대 또는 도로 가장자리 지주에서 내민 지지대가 차로 위의 표지를 받치도록 했습니다. 현장 영상의 배치와 도로 윤곽을 사용해 위치·높이를 근사했습니다. 설치대장 사진을 사용하는 나머지 5면의 기준 시점은 서로 다릅니다. 둘러보기는 `?view=naks-traffic`, `?view=snu-traffic`, `?view=sadang-traffic`입니다. [낙성대입구 로드뷰](https://map.kakao.com/?panoid=1212784002&pan=300.65&zoom=1&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=491407.0&urlY=1105191.0&tilt=-1) · [서울대입구역 로드뷰](https://map.kakao.com/?panoid=1213020598&pan=14.64&zoom=1&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=489538.0&urlY=1105862.0&tilt=-1) · [사당역 로드뷰](https://map.kakao.com/?panoid=1212503466&pan=84.73&zoom=1&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=495713.0&urlY=1104730.0&tilt=-1)

서울시 2026년 안전표지 자료에서 형태와 내용을 구분할 수 있는 규제·주의·지시·보조표지 471면을 재현했습니다. 차량·보행 겸용 지주를 포함해 신호등 지주 80곳에 신호기 164개를 반영했습니다. 낙성대역 3번 출구 쪽에는 노란 단속 지주와 50km/h 표지가 있으며, 신호는 게임 시간으로 순환합니다. [서울시 안전표지 자료](https://data.seoul.go.kr/dataList/OA-15540/A/1/datasetView.do) · [서울시 신호등 부착대](https://data.seoul.go.kr/dataList/OA-15546/S/1/datasetView.do) · [서울시 보행등 좌표](https://data.seoul.go.kr/dataList/OA-22354/F/1/datasetView.do)

서울시 교통안전시설물 자료의 차선 중심선, 횡단보도 외곽, 신호등 부착대 위치를 적용합니다. 2021년 공개 SHP의 차선은 현재 지도상의 지상 차도와 겹치는 부분을 사용합니다. 횡단보도와 신호등은 현재 OSM 또는 2026년 서울시 목록에 인접한 것만 사용합니다. 도로 한쪽 가장자리선이 여러 지점에서 일관되게 관측된 경우 그쪽 폭을 보정합니다. 도색의 두께, 점선 간격과 신호등 외형은 용도별 게임 모델입니다. [서울시 차선 자료](https://data.seoul.go.kr/dataList/OA-15537/F/1/datasetView.do) · [서울시 횡단보도·부착대 자료](https://data.seoul.go.kr/dataList/OA-15554/F/1/datasetView.do)

진행 방향 화살표는 2026년 9월 위치, 회전각, 길이와 종류를 사용합니다. 차량은 진행 방향 기준 오른쪽 차로를 이용합니다. [서울시 방향표시 자료](https://data.seoul.go.kr/dataList/OA-15536/F/1/datasetView.do)

2026년 8월 [서울교통공사 역이용안내도](https://www.data.go.kr/data/15004974/fileData.do)에서 낙성대 227, 서울대입구 228, 사당 226·433번 도면을 참고했습니다. 낙성대와 사당 2호선은 양쪽 상대식 승강장, 서울대입구와 사당 4호선은 가운데 섬식 승강장입니다. 사당은 지하 2층 4호선 대합실, 지하 3층 승강장과 2호선 양쪽 승강장에서 내려가는 환승 계단을 연결합니다. 서울대입구 지하 2층의 완만한 선형과 기둥 간격은 [2026년 3월 M-12 도면](https://www.g2b.go.kr/pn/pnp/pnpe/UntyAtchFile/downloadFile.do?bidPbancNo=R26BK01512525&bidPbancOrd=000&fileSeq=6&fileType=&prcmBsneSeCd=07#page=13)을 참고했습니다. 승강장 모델은 첫 층 이동 때 불러오며, 지상으로 나가면 역 내부 그래픽 자원을 해제합니다.

사당역 2·4호선 환승은 방배 방면과 낙성대 방면의 통로를 각각 걸어 이동할 수 있습니다. 통로 입구를 지나거나 바로 앞에서 **G**를 누르면 진입합니다. 낙성대 방면에는 긴 연결 통로, 방배 방면에는 남태령 쪽 승강장 끝에서 이어지는 계단과 분리 펜스를 반영했습니다. 계단의 단수, 길이와 실제 셔터 운영은 게임용 모델에서 단순화했습니다. 승강장 기둥·천장·스크린도어와 전광판의 모양은 2025~2026년 현장 사진을 참고했습니다. [서울교통공사 환승 안내](https://www.youtube.com/watch?v=4MLIYt9nsis) · [동선과 현장 사진](https://brunch.co.kr/@bigstar102/146) · [2호선 승강장](https://commons.wikimedia.org/wiki/File:20250705_2%ED%98%B8%EC%84%A0_%EC%82%AC%EB%8B%B9%EC%97%AD_%EC%8A%B9%EA%B0%95%EC%9E%A5.jpg) · [4호선 승강장](https://commons.wikimedia.org/wiki/File:20260319_4%ED%98%B8%EC%84%A0_%EC%82%AC%EB%8B%B9%EC%97%AD_%EC%8A%B9%EA%B0%95%EC%9E%A5.jpg)

건물 레코드는 꼭대기 높이, 층수, 재질 유형, 높이 근거 코드, 이름, 평면 고리, 하단 높이, 지붕 유형, 지붕 높이, 선택적 지붕 방향 순입니다. 높이 근거 코드는 0 용도·면적 추정, 1 지도 층수 환산, 2 지도 높이, 3 건축물대장 높이, 4 건축물대장 층수 환산, 5 운영사 또는 설계사 공개 제원입니다. 도로의 폭과 차선, 높이 자료가 없는 고가도로의 높이는 추정합니다.

건물 레코드의 선택적 마지막 값은 건축물대장에서 확인된 지붕 재료입니다. 1은 콘크리트, 2는 기와, 3은 금속·패널, 4는 슬레이트를 뜻합니다. 대장에 경사가 적혀 있거나 지도에 박공 형태가 표시된 직사각형 건물은 지붕의 양쪽 경사를 그립니다. 능선의 방향과 높이, 표면 색상은 건물 윤곽과 재료에서 추정합니다. [서울시 건축물대장 표제부](https://data.seoul.go.kr/dataList/OA-22424/S/1/datasetView.do)

서울대입구역 사거리에서는 에그옐로우 71.8m·15층, Q타워 69.9m·20층 및 BS타워 53.4m·15층을 건축물대장에서 확인했습니다. 에그옐로우의 사거리 면은 외관 사진을 원근 보정해 읽은 세로창 좌표와 가로 유리띠를 사용합니다. Q타워의 엇갈린 패널과 대우디오슈페리움 저층부의 돌출부·유리창은 같은 건물 타일의 메시로 그립니다. 외벽 패널의 두께와 사진에서 가려진 면의 창문은 추정했습니다. [에그옐로우 외관](https://prediger.co.kr/10260) · [Q타워 외관](https://www.youtube.com/watch?v=xOwGZTbkqmY) · [관악로 현장 사진](https://commons.wikimedia.org/wiki/File:20250627_%EA%B4%80%EC%95%85%EB%A1%9C_%EC%84%9C%EC%9A%B8%EB%8C%80%EC%9E%85%EA%B5%AC%EC%97%AD_3%EB%B2%88%EC%B6%9C%EA%B5%AC.jpg)

서울대입구역 3번 출구에서 관악로 남쪽을 바라보면 홍빌딩과 WD빌딩, 관악로 171·173의 저층 상가가 보입니다. 홍빌딩의 35.7m·10층과 WD빌딩의 63.9m·14층을 건축물대장에서 확인했습니다. 롯데리아의 붉은 간판과 차양, WD빌딩의 세로 금속 핀과 층별 유리벽은 공개 사진을 바탕으로 모델링했습니다. 지도가 비어 있는 네 건물의 평면 윤곽은 주소점·대장 면적·사진 속 비례를 바탕으로 추정했습니다. [서울시 건축물대장 표제부](https://data.seoul.go.kr/dataList/OA-22424/S/1/datasetView.do) · [롯데리아 외관](https://luxteel.com/projects/case-599) · [WD빌딩 외관](https://realty.daangn.com/articles/5115877)

관악로의 21330 정류소는 서울시 좌표에 배치했고 5513번 버스가 게임 안에서 정차합니다. 제2공학관과 행정관 셔틀 승차 안내는 서울대학교의 안내를 참고했으며 표지판 위치와 치수는 추정했습니다. `?view=snu-gwanak-ro`에서 거리와 시내버스 정차를, `?view=snu-frontage`에서 홍빌딩 전면을 볼 수 있습니다. [서울시 버스정류소 위치정보](https://data.seoul.go.kr/dataList/OA-15067/S/1/datasetView.do) · [서울대학교 셔틀 안내](https://www.snu.ac.kr/about/gwanak/shuttles/shuttle_stops) · [5513번 정차 순서](https://makka.co.kr/bus/seoul/route/100100251)

낙성대역 남부순환로 1922·1924·1926의 32.4m·9층, 64.6m·13층, 40.06m·10층과 사당역 파스텔시티 SK리더스뷰의 93.92m·23층은 건축물대장 표제부를 따릅니다. 경동제약빌딩의 푸른 유리벽과 상부 창열, 파스텔시티의 저층 상가와 두 타워는 외관 사진을 참고해 모델링했습니다. 파스텔시티 타워 개별 윤곽과 발코니 치수는 사진에 보이는 비례에서 추정했습니다. [서울시 건축물대장 표제부](https://data.seoul.go.kr/dataList/OA-22424/S/1/datasetView.do) · [경동제약빌딩 외관](https://bdlogin.co.kr/building/bongcheondong-gyeongdongjeyak-building?sort=move) · [파스텔시티 외관](https://www.nemoapp.kr/share/store/883925)

낙성대역 4번 출구에서 낙성대역길로 이어지는 락성주유소는 OpenStreetMap의 대지와 캐노피 윤곽에 맞춰 열린 주유 공간으로 모델링했습니다. 낙성대역길의 담장과 녹색 보행 구역은 현장 사진을 참고했습니다. 서울시 2026년 11월 정류소 위치 자료와 서울대 안내를 대조해 21785와 21583 정류소 표지를 배치했습니다. 담장과 캐노피의 세부 치수는 사진 비례에서 추정했습니다. 둘러보기는 `?view=naks-exit4-street`, `?view=naks-village-stop`, `?view=naks-bakery`입니다. [OpenStreetMap 주유소](https://www.openstreetmap.org/way/482192318) · [낙성대역길 현장 사진](https://superchart.com/ko/@gwacheon-small-mirror/nakseongdae-ystarve-diet-salad-tofu-noodle/) · [서울시 버스정류소 위치정보](https://data.seoul.go.kr/dataList/OA-15067/S/1/datasetView.do) · [서울대 정류장 이전 안내](https://physics.snu.ac.kr/boards/notice?bbsidx=14136&md=v)

낙성대역길 8의 쟝 블랑제리는 기존 지도 윤곽과 건축물대장 높이 28.3m를 사용합니다. 낙성대역길 정면에는 검은 석재 틀, 크림색 입체 글자와 연락처, 이중 차양과 한 단 들어간 유리 출입문을 배치했습니다. 봉천로 쪽에는 차양 두 개와 진열창을 이어 놓고, 상층의 청록색 커튼월과 석재 띠창을 면마다 다르게 모델링했습니다. 차양과 창호의 세부 치수는 거리뷰 비례를 따릅니다. 코너는 `?view=naks-bakery`, 출입구 정면은 `?view=naks-bakery-front`, 봉천로 쪽 외벽은 `?view=naks-bakery-right`에서 볼 수 있습니다. [2026년 7월 네이버 거리뷰](https://map.naver.com/p?c=16.79,0,0,0,adh&p=IaTvvht0cO8426-8Lol9pA,0,0,80,Float) · [출입구 사진](https://www.st-news.co.kr/news/articleView.html?idxno=10330)

낙성대역 4번 출구 뒤 봉천로 사거리는 실측 횡단보도 네 곳을 기준으로 포장과 보도 경계를 연결했습니다. 관악02-2 마을버스는 2025년 11월 이전된 21785에서 문을 열고, 봉천로와 낙성대로를 따라 지도 내 서울대 방면 정류소 여섯 곳을 순서대로 지납니다. 차량 비례, 세부 접안 위치와 배차는 게임용입니다. 둘러보기는 `?view=naks-02-stop`입니다. [서울대 정류장 이전 안내](https://physics.snu.ac.kr/boards/notice?bbsidx=14136&md=v) · [서울대 노선 안내](https://snu.ac.kr/about/gwanak/transportation/public) · [서울시 정류소 위치정보](https://data.seoul.go.kr/dataList/OA-15067/S/1/datasetView.do) · [차량 사진](https://cm.asiae.co.kr/en/article/2025090109353983021)

낙성대역 2·7번 출구 일대의 남부순환로 1931·1933·1934·1935·1936 건물에 서울시 대장의 높이와 층수를 적용했습니다. 2번 출구 앞 낙성대빌딩의 회색 띠 창과 버거킹 입구, 7번 출구 뒤 케에타워와 스타벅스 건물의 유리 커튼월·간판과 보도 설비는 2026년 7월 거리뷰를 참고해 모델링했습니다. 지도에서 빠진 북쪽 세 동의 평면 윤곽은 항공 화면과 주소점·건축면적을 대조한 근사치입니다. 둘러보기는 `?view=naks-exit2-street`, `?view=naks-exit7-street`, `?view=naks-exit7-front`입니다. [2번 출구 거리뷰](https://map.naver.com/p/directions/-/-/-/transit/place/21405266?c=15.77,0,0,2,adh&p=8hf15dIVXdPPolcZ4-4acQ,156.42,10,80,Float) · [7번 출구 맞은편 거리뷰](https://map.naver.com/p/directions/-/-/-/transit/place/21405266?c=18.00,0,0,2,adh&p=mlB15nvBVEUHlG1MqYY8Kg,23.15,30.52,80,Float) · [스타벅스 매장 정보](https://www.starbucks.co.kr/store/store_map.do?in_biz_cd=4763)

2026년 낙성대역 2·3·6·7번, 서울대입구역 7·8번, 사당역 6번 출입구에 설치된 표준형 캐노피를 재현했습니다. 서울교통공사 입면도와 지붕 골조 평면도에 표시된 폭, 지붕 앞·뒤 높이, 유리 프레임 간격을 적용했습니다. 준공 사진을 바탕으로 유리·석재의 색과 표지를 제작했습니다. 지도에 놓인 위치와 각도는 공개 출입구 좌표와 공사 위치도를 대조한 값입니다. 지상 계단의 세부 치수와 대합실까지의 전환 지점은 게임에서 근사합니다. [공사 후 사진](https://go.seoul.co.kr/news/newsView.php?id=20260326500097)

| 위치 | 설계도 포함 입찰자료 | 직접 보기 |
| --- | --- | --- |
| 낙성대역 2·3번 | [R25BK01102614](https://www.g2b.go.kr/pn/pnp/pnpe/UntyAtchFile/downloadFile.do?bidPbancNo=R25BK01102614&bidPbancOrd=000&fileSeq=2&fileType=) | `?view=naks-exit2`, `?view=naks-exit3` |
| 낙성대역 6·7번 | [R25BK01102758](https://www.g2b.go.kr/pn/pnp/pnpe/UntyAtchFile/downloadFile.do?bidPbancNo=R25BK01102758&bidPbancOrd=000&fileSeq=2&fileType=) | `?view=naks-exit6`, `?view=naks-exit7` |
| 서울대입구역 7·8번 | [7번 도면](https://www.g2b.go.kr/pn/pnp/pnpe/UntyAtchFile/downloadFile.do?bidPbancNo=R25BK01105919&bidPbancOrd=000&fileSeq=2&fileType=), [8번 도면](https://www.g2b.go.kr/pn/pnp/pnpe/UntyAtchFile/downloadFile.do?bidPbancNo=R25BK01105954&bidPbancOrd=000&fileSeq=2&fileType=) | `?view=snu-exit7`, `?view=snu-exit8` |
| 사당역 6번 | [R25BK01130617](https://www.g2b.go.kr/pn/pnp/pnpe/UntyAtchFile/downloadFile.do?bidPbancNo=R25BK01130617&bidPbancOrd=000&fileSeq=2&fileType=) | `?view=sadang-exit6` |

낙성대역 2번 출구 앞 낙성대빌딩(1934)은 2026년 7월 로드뷰의 금속 창틀·층별 간판, 주차장 셔터, 점자블록과 가로등 표지를 맞췄습니다. 버거킹의 붉은 양문을 걸어서 통과할 수 있습니다. 실내의 창가 바, 빨간 의자, 키오스크 두 대와 주문대를 2020년과 2023년 방문 사진에서 확인했습니다. 실내 치수와 현 시점의 가구 배치, 양문이 열리는 각도는 근사했습니다. 옆 1932번지는 기존 지도 윤곽과 건축물대장의 7.1m·2층을 적용하고 성연각, 삼성웰약국, 레드신, 감성커피 입면을 대조했습니다. 둘러보기는 `?view=naks-burger`, `?view=naks-stores-1932`입니다. [낙성대빌딩 로드뷰](https://map.kakao.com/?panoid=1212787909&pan=184&zoom=2&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=492002.0&urlY=1104852.0&tilt=-1) · [1932번지 로드뷰](https://map.kakao.com/?panoid=1212787905&pan=176&zoom=1&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=491980.0&urlY=1104863.0&tilt=-8) · [버거킹 방문 사진](https://heinnnnna.tistory.com/28)

1932번지 감성커피에는 주문창과 붉은 외부 차양, 코너 유리창을 재현했습니다. 붉은 문을 통해 주문대와 키오스크, 흰 기둥 주변 벤치 좌석까지 걸어서 둘러볼 수 있습니다. 2층 아크로폴리스와 지하 챔프골프연습장 간판을 확인해 반영했습니다. 남부순환로244길 입구는 기존 서울시 횡단보도 윤곽에 로드뷰에서 확인한 두 줄 무늬를 적용했습니다. 가로등과 신호등, 도로명판, 중앙분리대의 세부 위치와 치수는 사진 및 지도 비례로 추정했습니다. 둘러보기는 `?view=naks-gamsung`과 `?view=naks-crossing-244`입니다. [2026년 골목 로드뷰](https://map.kakao.com/?panoid=1212787901&pan=236&zoom=2&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=491958.0&urlY=1104874.0&tilt=-5) · [횡단보도 로드뷰](https://map.kakao.com/?panoid=1212783899&pan=218&zoom=2&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=491969.0&urlY=1104915.0&tilt=-3) · [2024년 매장 사진](https://mandupi.tistory.com/entry/%EB%82%99%EC%84%B1%EB%8C%80-%EC%B9%B4%ED%8E%98-%EA%B0%90%EC%84%B1%EC%BB%A4%ED%94%BC) · [2026년 매장 사진](https://m.blog.naver.com/magaret52/224286437771)

1932번지 대로변 공용 계단을 올라 성연각과 아크로폴리스 호프에 걸어서 들어갈 수 있습니다. 2026년 8월 방문 사진을 참고해 회색 석재 계단과 파란 안내판, 성연각의 주황색 출입문과 벽돌 벽, 호프의 갈색 목재 문틀과 검은 소파를 재현했습니다. 사진에서 확인하기 어려운 계단의 꺾임, 실내 깊이와 가구 간격은 추정했습니다. 둘러보기는 `?view=naks-seongyeon`입니다. [성연각 방문 사진](https://m.blog.naver.com/dangdang_log/224389883653) · [아크로폴리스 방문 사진](https://m.blog.naver.com/dlsekco/224382989668)

낙성대역 6번 출구 뒤의 남부순환로 1927·1929와 골목 안 솔앤시티(1929-5)·더게이트(1929-9)를 추가했습니다. 건축물대장에 표시된 높이와 층수는 각각 14.1m·4층, 12.4m·4층, 20.9m·8층, 26.48m·8층입니다. 1927번지의 회색 석재와 층별 창, 서오릉피자가 있는 호전크리닉스타워 1층, 점자블록과 가로수 화단은 2026년 7월 거리뷰를 참고해 모델링했습니다. 1929번지의 동동국밥은 2026년 11월 인허가에 따라 반영했으며 새 간판과 점포 마감은 추정했습니다. 건물 윤곽도 주소 위치와 대장 면적, 사진을 대조한 근사치입니다. 둘러보기는 `?view=naks-exit6-street`, `?view=naks-exit6-row`입니다. [6번 출구 거리뷰](https://map.naver.com/p/search/%EB%82%99%EC%84%B1%EB%8C%80%EC%97%AD%206%EB%B2%88%20%EC%B6%9C%EA%B5%AC?c=15.00,0,0,2,adh&p=mu9qXFpXAY9qk02ytTXrdQ,46,0,80,Float) · [서울시 건축물대장](https://data.seoul.go.kr/dataList/OA-22424/S/1/datasetView.do) · [동동국밥 인허가](https://localbiz.kr/find/license/%EB%8F%99%EB%8F%99%EA%B5%AD%EB%B0%A5-%EB%82%99%EC%84%B1%EB%8C%80%EC%97%AD%EC%A0%90-107081842)

5·6번 출구의 1923·1925·1927번지는 2026년 7월 거리뷰를 기준으로 층별 창호와 간판, 1층 점포별 문틀과 차양을 맞췄습니다. 호전크리닉스타워의 개방된 입구와 8번 출구 우송빌딩 GS25의 문 너머 진열대는 보도에서 보이는 부분을 모델링했습니다. 1번 출구 대영빌딩(1942), 2번 출구 낙성대빌딩, 3·4번 출구 사이 동림오피스텔(1924), 7번 출구 1933번지의 간판과 1층 출입구도 대조했습니다. 사진에서 읽은 위치와 치수는 근사치입니다. [5번 출구 거리뷰](https://map.naver.com/p/search/%EB%82%99%EC%84%B1%EB%8C%80%EC%97%AD%205%EB%B2%88%20%EC%B6%9C%EA%B5%AC?c=15.00,0,0,2,adh&p=PbRaleGQoTK-zP59USo8BA,57.6,15.94,80,Float) · [8번 출구 거리뷰](https://map.naver.com/p/directions/-/-/-/transit/place/21405266?c=18.00,0,0,2,adh&p=BM4qsxGl7_1mV8J2w2BC4w,-3.1,8.31,80,Float) · [경희미르애한의원](https://meernsd.com/) · [짐박스피트니스 낙성대점](https://gymboxx.com/gym/41)

호전크리닉스타워(1925)는 2026년 7월 네이버·카카오 거리뷰에서 남부순환로 정면과 서쪽 측면을 대조했습니다. 푸른 유리의 패널 분할과 여닫는 창, 은색 측면 띠, 옥상 간판과 안테나를 모델링했습니다. 1층의 공용 출입구와 늘푸른온누리약국, 주황색 서오릉피자 문틀을 옮겨 맞췄습니다. 서오릉피자는 공개 매장 사진에 맞춰 열린 유리문, 간접조명, 밝은 목재 테이블, 메뉴 화면을 구성했습니다. 외장 부재와 실내 치수는 사진에서 추정했습니다. 둘러보기는 `?view=naks-hojeon`과 `?view=naks-seooreung`입니다. [1층 거리뷰](https://map.naver.com/p?c=16.79,0,0,0,adh&p=mu9qXFpXAY9qk02ytTXrdQ,28,-4,80,Float) · [상층 로드뷰](https://map.kakao.com/?panoid=1212787867&pan=55&zoom=1&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=491779.0&urlY=1104961.0&tilt=-13) · [서오릉피자 매장 사진](https://pcmap.place.naver.com/restaurant/2043755318/photo?locale=ko)

5번 출구의 남부순환로 1921-1은 2026년 7월 네이버 거리뷰를 정면과 위쪽에서 대조했습니다. 1층 조은공인중개사·치즈당·캐칭덕의 입면, 2층 북경반점의 산호색 외벽과 메뉴판, 3층 블라인드와 4층 창 위 테두리를 층별로 모델링했습니다. 옆 포36거리 건물은 작은 회색 타일로 조정했습니다. 가격과 영업시간 표기는 촬영 당시의 간판입니다. 둘러보기는 `?view=naks-exit5-bukgyeong`입니다. [5번 출구 정면](https://map.naver.com/p?c=16.79,0,0,0,adh&p=uW9pUc2oKOy_ngT_W3qIpw,19,-9,70,Float) · [2~4층 거리뷰](https://map.naver.com/p?c=16.79,0,0,0,adh&p=uW9pUc2oKOy_ngT_W3qIpw,16,25,65,Float)

북경반점은 캐칭덕 옆 골목의 공용 출입구에서 걸어 올라갈 수 있습니다. 2층 붉은 출입문, 테라조 계단, 단을 따라 돌아가는 난간, 붉은 창틀과 목재 테이블은 [입구 사진](https://m.blog.naver.com/nan-log/224355644797)과 [실내 사진](https://m.blog.naver.com/chuling_/224325786211)을 참고했습니다. 계단 치수와 실내 배치는 사진을 바탕으로 추정했습니다. 출입구에서 시작하려면 `?view=naks-bukgyeong-entry`를 엽니다.

1층 치즈당은 노란 유리문, 메뉴 화면, 목재 포장 카운터, 기다리는 의자 3개와 제조 구역 앞 커튼을 반영했습니다. 보행 시작 지점은 `?view=naks-cheesedang`입니다. 출입문의 개방 각도와 실내 치수는 사진에서 추정했습니다. [치즈당 외관과 카운터 사진](https://zaronge.tistory.com/31) · [치즈당 내부와 메뉴 사진](https://ori-bae.tistory.com/13)

옆 103호 캐칭덕은 장소 표기를 끈 2026년 7월 거리뷰와 시공 당시 내부 사진을 대조했습니다. 검은 `PRIZE SHOP` 차양, 노란 미닫이문, 원형 천장 조명과 보라·주황색 기계를 반영했습니다. 인허가 면적 29.78㎡는 매장 깊이의 기준으로 사용했습니다. 안쪽 기계의 수와 간격, 상품 종류는 사진에서 보이는 범위와 면적을 기준으로 추정했습니다. [거리뷰](https://map.naver.com/p?c=16.79,0,0,0,adh&p=uW9pUc2oKOy_ngT_W3qIpw,19,-9,70,Float) · [시공 사진](https://m.blog.naver.com/iotpro_/223902493748) · [인허가 기록](https://www.janayo.com/store/3200000_CDFF2241142025000008)

캐칭덕 오른쪽 창 앞의 ‘당근 거래 하는곳’은 팸플릿을 꽂은 독립형 전시대로 만든 게임용 소품입니다. 둘러보기는 `?view=naks-daangn`입니다.

6번 출구의 대성빌딩(1927)은 회색 석재판과 층별 창틀, 가구점과 광성교회·코인스타·미네르바의 간판을 거리뷰에 맞춰 조정했습니다. 왼쪽 골목의 유리문을 지나 계단으로 2층 미네르바에 갈 수 있습니다. 2025년 공개 좌석 배치도의 43석, 방문 사진의 목재 책상과 회색 칸막이, 사물함, 커피 코너를 참고했습니다. 계단 치수와 실내 평면의 비례는 추정했습니다. 코인스타는 거리뷰 및 매장 사진에서 확인한 건물 반대편의 지하 입구 간판과 문을 적용했습니다. 둘러보기는 `?view=naks-minerva`입니다. [대성빌딩 거리뷰](https://map.naver.com/p?c=16.79,0,0,0,adh&p=mu9qXFpXAY9qk02ytTXrdQ,67,16,52,Float) · [미네르바 계단 사진](https://m.blog.naver.com/dundun174/223376230623) · [좌석 배치도와 실내](https://m.blog.naver.com/threennu2/223748604812) · [코인스타 점포 사진](https://pcmap.place.naver.com/place/1813124600/photo?locale=ko)

6번 출구 앞 정차금지지대는 서울시 차선 자료의 네 변을 사용하고, 위성 화면에 맞춰 정지선과 함께 약 9m 서쪽으로 보정했습니다. 이 구간은 자료에 있는 노면 표시를 사용하고 도로 중앙선을 기준으로 생성하는 보조 차선을 생략합니다. 강감찬대로 표지와 신호기 지주, 그 옆 가로등의 주정차 금지·견인 표지와 도로 가장자리 배수 띠는 2026년 7월 거리뷰를 참고했습니다. 지주의 좌표는 서울시 신호등 부착대 자료를 쓰고 사선 간격과 표지 높이는 사진에서 추정했습니다. 6번 출입구와 외부 1호기는 위성 화면과 장소 좌표에 맞춰 옮겼습니다. 둘러보기는 `?view=naks-exit6-road`입니다. [서울시 차선 자료](https://data.seoul.go.kr/dataList/OA-15537/F/1/datasetView.do) · [서울시 신호등 부착대](https://data.seoul.go.kr/dataList/OA-15554/F/1/datasetView.do) · [6번 출구 거리뷰](https://map.naver.com/p/search/%EB%82%99%EC%84%B1%EB%8C%80%EC%97%AD%206%EB%B2%88%20%EC%B6%9C%EA%B5%AC?c=19.00,0,0,2,adh&p=mu9qXFpXAY9qk02ytTXrdQ,113,-8,80,Float) · [위성 화면](https://map.naver.com/p/search/%EB%82%99%EC%84%B1%EB%8C%80%EC%97%AD%206%EB%B2%88%20%EC%B6%9C%EA%B5%AC?c=20.00,0,0,2,dh)

5·6번 출구 사이 가로등의 주정차금지·견인지역 표지는 차량 접근 방향을 향하도록 돌렸습니다. 주황·노랑 보호대와 장애인보호구역 표기, 낮은 고무 볼라드 두 개, 보도 배전함의 문과 받침대를 거리뷰에 맞춰 보강했습니다. 부착물 치수와 볼라드 간격은 사진에서 추정했습니다. 둘러보기는 `?view=naks-exit6-poles`입니다. [시설물 정면 거리뷰](https://map.naver.com/p?c=16.79,0,0,0,adh&p=mu9qXFpXAY9qk02ytTXrdQ,-30,-8,60,Float) · [배전함과 가로수 거리뷰](https://map.naver.com/p?c=16.79,0,0,0,adh&p=mu9qXFpXAY9qk02ytTXrdQ,18,-12,67,Float)

낙성대역 2·3·6·7번에서는 출입구에서 계단을 내려가 지하 1층 교차 통로와 대합실까지 이어서 걸을 수 있습니다. 2·7번과 3·6번은 각각 도면에 표시된 횡단 통로를 공유합니다. 가로 좌표와 주요 통로 방향은 출입구 위치도와 대합실 도면의 5m 축선을 맞춰 정했습니다. 지하 1층 높이, 지붕 아래 계단의 세부 길이와 재료는 공개 자료에서 확인되는 범위를 바탕으로 근사했습니다. 서울교통공사 자료의 승강장 심도 12.27m는 지하 2층 승강장 기준입니다. [대합실 평면도 10–12쪽](https://www.g2b.go.kr/pn/pnp/pnpe/UntyAtchFile/downloadFile.do?bidPbancNo=20221030218&bidPbancOrd=000&fileSeq=16&fileType=&prcmBsneSeCd=01#page=10) · [서울교통공사 역사심도정보](https://data.seoul.go.kr/dataList/OA-13305/S/1/datasetView.do)

낙성대역 여덟 출구가 지하 1층 대합실로 이어집니다. 1번 출구의 2015년형 평지붕 아래에는 1,200mm형 하행 3호기와 상행 4호기, 5번 출구의 2017년형 평지붕 아래에는 800mm형 하행 5호기와 상행 6호기를 구현했습니다. 위치도에 따라 1번은 2·7·8번 쪽, 5번은 3·4·6번 쪽 횡단 통로로 연결합니다. 지상에서 보이는 출입구 내부만 그려 출입구 주변 화면의 렌더링 부담을 줄였습니다. 시작 지점은 `?view=naks-exit1`, `?view=naks-exit5`이며 가로 화면은 `?view=naks-exit1-street`, `?view=naks-exit5-street`입니다. [캐노피 설치대장](https://www.data.go.kr/data/15082999/fileData.do) · [에스컬레이터 설치대장](https://www.data.go.kr/data/15044260/fileData.do)

1번 출구 앞 에스타워(남부순환로 1940)의 2층 우리은행 유리창, 3층 낙성대성모이비인후과와 에일린 표지, 상부 창과 통풍구를 2026년 7월 로드뷰 기준으로 보정했습니다. 중앙칼국수에서는 열린 양문을 지나 주문 태블릿이 놓인 좌석과 개방형 주방 앞까지 걸을 수 있습니다. 성은빌딩의 유치과·박미란소아청소년과·백동한의원·미라클스터디카페 간판과 1번 출구 옆 벚나무 식재대를 반영했습니다. 매장 내부 깊이·좌석 수와 식재대 치수는 추정했습니다. 둘러보기는 `?view=naks-central-noodles`입니다. [에스타워 로드뷰](https://map.kakao.com/?panoid=1212787930&pan=152&zoom=1&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=492115.0&urlY=1104796.0&tilt=-17) · [성은빌딩과 식재대 로드뷰](https://map.kakao.com/?panoid=1212787926&pan=169&zoom=2&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=492092.0&urlY=1104807.0&tilt=-9) · [중앙칼국수 방문 사진](https://m.blog.naver.com/soso_daddy_/224419168139)

1번 출구의 우리은행·중앙칼국수 전면과 성은빌딩, 5번 출구의 치즈당·캐칭덕이 있는 상가, 모아핏휘트니스 건물과 호전크리닉스타워를 2026년 7월 거리뷰에 맞춰 제작했습니다. 남부순환로 1921-1·1923·1938 건물의 일부 윤곽은 주소 좌표와 건축물대장 면적에서 추정했습니다. 출입구의 세부 치수, 기기 좌우 배치와 속도, 통로의 마감은 근사했습니다. [1번 출구 거리뷰](https://map.naver.com/p/search/%EB%82%99%EC%84%B1%EB%8C%80%EC%97%AD%201%EB%B2%88%20%EC%B6%9C%EA%B5%AC?c=15.00,0,0,2,adh&p=2RbWb7oZhnMVK1Tvzs4Qmg,-110.92,13.21,80,Float) · [5번 출구 거리뷰](https://map.naver.com/p/search/%EB%82%99%EC%84%B1%EB%8C%80%EC%97%AD%205%EB%B2%88%20%EC%B6%9C%EA%B5%AC?c=15.00,0,0,2,adh&p=PbRaleGQoTK-zP59USo8BA,57.6,15.94,80,Float) · [서울시 건축물대장](https://data.seoul.go.kr/dataList/OA-22424/S/1/datasetView.do)

3·4번 출구 쪽 남부순환로 1922·1924의 상층 간판과 창을 2026년 7월 로드뷰에 맞춰 보강했습니다. 청동빌딩의 ARTBOX 보조 간판, 하이닥터와 하나은행 자동화코너 표지, 동림오피스텔의 의원 간판과 짐박스 돌출 표지를 포함합니다. 둘러보기는 `?view=naks-donglim`과 `?view=naks-exit4-canopy`입니다. [동림오피스텔 로드뷰](https://map.kakao.com/?panoid=1212787871&pan=211&zoom=2&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=491802.0&urlY=1104950.0&tilt=-11) · [청동빌딩 로드뷰](https://map.kakao.com/?panoid=1212787875&pan=265&zoom=2&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=491824.0&urlY=1104939.0&tilt=-22)

청동빌딩(1922)의 아트박스는 흰 간판과 통유리 출입구, 실내의 검은 진열대와 격자 천장을 반영했습니다. 오른쪽의 별도 홍콩반점 입구는 붉은 차양과 열린 유리문 안쪽으로 지하 계단이 이어지며, 식당의 검은 소파·목재 테이블·주문 단말기와 노출 덕트를 매장 사진을 참고해 배치했습니다. 평면도와 실측 자료가 없어 가구·진열 상품·계단의 상세 치수는 사진 비례로 추정했습니다. 보행 시작 지점은 `?view=naks-artbox`과 `?view=naks-hongkong`입니다. [4번 출구 앞 로드뷰](https://map.kakao.com/?panoid=1212787867&pan=213&zoom=2&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=491779.0&urlY=1104961.0&tilt=2) · [아트박스 매장 사진](https://pcmap.place.naver.com/place/1540072600/photo?locale=ko) · [홍콩반점 2026년 11월 입구 사진](https://ramacozy.tistory.com/338) · [홍콩반점 매장 사진](https://pcmap.place.naver.com/restaurant/145318355/photo?locale=ko)

3번 출구의 경동제약빌딩(1926)은 2026년 7월 로드뷰의 푸른 커튼월, 양옆의 흰 띠와 옥상 경동제약 간판을 적용했습니다. 1층의 KB국민은행·중앙 출입구·투썸플레이스, 2층의 마디튼튼재활의학과와 바른치과, 체육시설 안내를 사진에서 읽은 위치에 반영했습니다. 출구 앞에는 밝은 석재 보도, 화분, 난간과 설비함을 배치했습니다. 투썸플레이스는 매장 사진에서 확인한 오른쪽 유리문, 원형 천장 조명, 창가 펜던트, 목재 테이블과 유리 레터링을 반영했습니다. 문이 열리는 각도, 테이블 배치와 실내 깊이는 근사했습니다. 둘러보기는 `?view=naks-kyungdong`과 `?view=naks-twosome`입니다. [경동제약빌딩 로드뷰](https://map.kakao.com/?panoid=1212783920&pan=184&zoom=2&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=491856.0&urlY=1104970.0&tilt=-15) · [3번 출구 보도 로드뷰](https://map.kakao.com/?panoid=1212787888&pan=187&zoom=2&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=491891.0&urlY=1104906.0&tilt=-8) · [매장 사진](https://pcmap.place.naver.com/restaurant/31318082/photo?locale=ko) · [창가 사진](https://byeoljooboo-story.tistory.com/69) · [좌석 사진](https://kanglive.tistory.com/29?category=1135390)

5번 출구 옆 솔밭로 입구 횡단보도(06-0000004110)의 도색을 약 7m 차도 폭 안으로 맞췄습니다. 보행신호등 두 곳은 서울시 설치 좌표에 배치했습니다. 서쪽 지주에서 차도 위로 뻗는 차량 신호등의 위치와 높이는 2026년 6·7월 로드뷰에서 추정했습니다. 신호등은 게임의 교차로 제어와 연동됩니다. 둘러보기는 `?view=naks-exit5-crossing`입니다. [솔밭로 입구 로드뷰](https://map.kakao.com/?panoid=1212783953&pan=34.5085&zoom=0&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=491676&urlY=1105058&tilt=-5) · [솔밭로에서 본 신호등](https://map.kakao.com/?panoid=1212081423&pan=243.4349&zoom=0&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=491712&urlY=1105089&tilt=-5) · [서울시 보행등 좌표](https://data.seoul.go.kr/dataList/OA-22354/F/1/datasetView.do)

관악하나님의교회(1900)는 대형 커튼월, 상부 갤러리, 석재 탑, 뾰족아치 창과 `하나님의교회 세계복음선교협회 watv.org` 외벽 글자를 구현했습니다. 에덴오피스텔(1904)은 세로 유리 코어와 층별 실외기, 1층 써브웨이와 세븐일레븐을 배치했습니다. 금강빌딩(1921)은 파란 타일과 2층 맘스터치의 주황색 `MOMS TOUCH & PIZZA` 간판을 반영했습니다. 교회와 에덴오피스텔의 높이는 건축물대장에 맞췄고 금강빌딩 윤곽·높이와 세부 외장 치수는 거리뷰의 비례에서 추정했습니다. 둘러보기는 `?view=naks-gwanak-church`, `?view=naks-subway`, `?view=naks-subway-shop`, `?view=naks-moms-touch`입니다. [교회 정면](https://map.naver.com/p?c=16.79,0,0,0,adh&p=Orw8EMYTJN6nvU2fC1_5Vg,-152.62,15.27,80,Float) · [써브웨이 건물](https://map.naver.com/p?c=16.79,0,0,0,adh&p=QF17BOol9yf9j05vTavlCQ,-163,2,54,Float) · [맘스터치 정면](https://map.naver.com/p?c=16.79,0,0,0,adh&p=X1o0gWlNP2Goi1hYiECalA,-7,8,70,Float)

남부순환로 1923의 포36거리에는 노란 간판과 청록색 차양, 옆으로 열린 미닫이문을 적용했습니다. 문을 통과해 창가 좌석, 나무 테이블과 주문 키오스크를 볼 수 있습니다. 2024년 매장 사진과 2026년 7월 거리뷰를 참고했으며 실내 깊이와 가구 치수는 사진 비례로 추정했습니다. 둘러보기는 `?view=naks-pho36`입니다. [포36거리 외관과 실내 사진](https://mandupi.tistory.com/entry/%EA%B4%80%EC%95%85%EA%B5%AC-%ED%8F%AC36%EA%B1%B0%EB%A6%ACPho36st-%EB%82%99%EC%84%B1%EB%8C%80%EC%97%AD%EC%A0%90)

남정빌(1923)은 장소·방면정보를 끈 거리뷰를 두 방향에서 대조했습니다. 남부순환로 정면과 골목의 회분홍색 타일, 2~5층의 창 크기와 분할, 3층 모아핏 입체 간판을 조정했습니다. 1층 대로변 왼쪽은 천금당이며, 짱가분식은 서쪽 골목 쪽 붉은 차양 아래에 있습니다. 방문 사진을 바탕으로 모아핏 창 너머 운동기구와 짱가분식 조리대, 접이식 의자를 모델링했습니다. 창호와 실내 기구 치수는 추정했습니다. 둘러보기는 `?view=naks-namjeong`과 `?view=naks-jjangga`입니다. [남정빌 거리뷰](https://map.naver.com/p?c=16.79,0,0,0,adh&p=mu9qXFpXAY9qk02ytTXrdQ,-23,17,66,Float) · [짱가분식 골목 거리뷰](https://map.naver.com/p?c=16.79,0,0,0,adh&p=RmWNE67AHq6ZsQRdt2Jwng,174,1,80,Float) · [모아핏 방문 사진](https://m.blog.naver.com/hoji_jjang/224381202384) · [짱가분식 방문 사진](https://m.blog.naver.com/impact_galpi/224312525411)

붕어빵 노점은 낙성대역 5번 출구 따릉이 대여소 3813번의 서쪽 끝, 남부순환로를 마주 보고 오른쪽에 있습니다. 대로변 보도에 붙여 배치했습니다. 제보 사진을 바탕으로 붉은 우산, 투명 비닐막, ‘토종찹붕어빵’과 ‘착한붕어’ 간판, 양옆의 파랑·노랑 덮개를 재현했습니다. 간판의 가격은 사진 속 표기이며, 치수는 사진 비례로 추정했습니다. 할머니는 남부순환로 쪽에서 보도를 바라보며 굽습니다. 둘러보기는 `?view=naks-bungeoppang`입니다. [2024년 2월 거리뷰](https://map.naver.com/p/search/%EB%82%99%EC%84%B1%EB%8C%80%EC%97%AD%205%EB%B2%88%20%EC%B6%9C%EA%B5%AC?c=18.00,0,0,2,adh&p=Jn8YND26kaejgdLJTMHYCg,-6,-9,80,Float)

5번 출구에서 붕어빵 노점으로 이어지는 보도 초입에는 제보를 바탕으로 여호와의 증인 출판물 전시대를 재현했습니다. 전시대 왼쪽에는 게임용 인물 두 명이 허리 앞에 손을 포개고 나란히 서 있습니다. 가까이 다가가면 눈과 입을 더 세밀하게 표현한 모델이 표시됩니다. 이동식 3단 전시대의 형태를 참고해 팸플릿 표지를 새로 그렸습니다. 둘러보기는 `?view=naks-literature-cart`입니다. [이동식 전시대 참고 자료](https://wol.jw.org/ko/wol/d/r8/lp-ko/502500222)

낙성대역·서울대입구역·사당역 출입구에서 200m 안쪽에 있는 따릉이 대여소 16곳을 배치했습니다. 서울시 2026년 6월 자료의 대여소 번호·명칭·좌표와 거치대 수를 사용했습니다. 낙성대 3813번은 5번 출구 서쪽의 대로변 보도에 배치했습니다. 2148번은 3번과 4번 출구 사이의 보도에 있습니다. 거치대 방향과 차도·건물에 겹친 일부 좌표는 거리뷰와 지도 윤곽을 기준으로 보정했고, 자전거 수는 게임용입니다. 둘러보기는 `?view=bike-3813`, `?view=bike-2148`, `?view=bike-2111`, `?view=bike-2034`입니다. [서울 열린데이터광장 따릉이 대여소 정보](https://data.seoul.go.kr/dataList/OA-13252/F/1/datasetView.do?tab=F)

낙성대역 지하 1층의 개찰구 네 줄과 승강장 계단 여덟 곳을 2022년 평면도에 맞춰 배치했습니다. 가운데 통로에서 출입구 사이를 이동하고, 개찰구를 지나 사당·서울대입구 방면 지하 2층 승강장으로 갈 수 있습니다. 개찰구에서는 짧은 합성 효과음이 납니다. 5번 출구 쪽에는 고객안내부스와 개찰구 밖 화장실 입구를 배치했습니다. 기기 외장과 세부 치수, 지하 2층 계단 끝 위치는 근사했습니다. [서울교통공사 대합실 평면도 10–12쪽](https://www.g2b.go.kr/pn/pnp/pnpe/UntyAtchFile/downloadFile.do?bidPbancNo=20221030218&bidPbancOrd=000&fileSeq=16&fileType=&prcmBsneSeCd=01#page=10) · [서울교통공사 역사공중화장실정보](https://www.data.go.kr/data/15044453/fileData.do)

낙성대역 지하 2층은 현장 사진에 보이는 흰색 벽 패널, 녹색 테두리의 227번 역명판, 검은 스크린도어 프레임과 회색 석재 바닥을 반영합니다. 승강장안전문 설치 자료의 80개를 양쪽에 40개씩 배치했습니다. 빠른 하차 자료를 기준으로 승강장 계단과 엘리베이터 위치를 열차 문 번호에 맞췄습니다. 양방향 10량 열차는 정차 중 열차 문과 스크린도어를 열고 출발 전에 닫습니다. 열차 운행 간격과 승강장의 세부 치수는 게임용 추정값입니다. [2025년 승강장 사진](https://commons.wikimedia.org/wiki/File:20250723_%EB%82%99%EC%84%B1%EB%8C%80%EC%97%AD_%EC%8A%B9%EA%B0%95%EC%9E%A5.jpg) · [2025년 역명판 사진](https://commons.wikimedia.org/wiki/File:20250723_%EB%82%99%EC%84%B1%EB%8C%80%EC%97%AD_%EC%97%AD%EB%AA%85%ED%8C%90.jpg) · [승강장안전문 설치정보](https://data.seoul.go.kr/dataList/OA-22488/F/1/datasetView.do) · [빠른 하차 자료](https://dochak.kr/stations/691)

낙성대역 6번 출구 옆 외부 1호기(0020-066)는 지상과 지하 1층을 7.76m 오르내립니다. 대합실에서 개찰구를 지나면 내부 1호기(0020-064)와 내부 2호기(0020-065)를 이용해 사당 방면 8-2와 서울대입구 방면 3-3 승강장으로 각각 4.64m 내려갑니다. 세 대는 설치대장의 15인승·1,000kg 표기, 문 개폐, 층 표시와 합성 도착음을 반영했습니다. 지상 진입점은 `?view=naks-lift`이며 문 앞에서 **G**를 누르면 탑승합니다. 출입문 각도, 연결 복도, 승강장과 대합실의 마감 및 운행 속도는 배치도에 맞춰 근사했습니다. [서울교통공사 설치대장](https://www.data.go.kr/data/15044261/fileData.do) · [6번 출구 지상 엘리베이터](https://map.naver.com/p/entry/place/1640644311) · [승강행정](https://data.seoul.go.kr/dataList/OA-12514/A/1/datasetView.do) · [역이용안내도](https://www.data.go.kr/data/15004974/fileData.do)

낙성대역 4번 출구는 7월 거리뷰에서 확인한 길이 방향 곡면 유리 지붕과 외부 표지 기둥, 점자블록을 반영했습니다. 하행 1호기와 상행 2호기는 각각 800형으로, 지상에서 3·6번 출구 쪽 지하 1층 횡단 통로까지 이어집니다. 청동빌딩(남부순환로 1922)에는 푸른 커튼월, 측면 주차장 입면, 아트박스와 홍콩반점 전면을 반영했습니다. 곡면 치수, 에스컬레이터 좌우 배치·경사·속도, 지하 연결 거리와 마감은 사진과 도면을 바탕으로 근사했습니다. 둘러보기는 `?view=naks-exit4`와 `?view=naks-exit4-canopy`입니다. [서울교통공사 승강설비 대장](https://www.data.go.kr/data/15044260/fileData.do) · [4번 출구 거리뷰](https://map.naver.com/p/directions/-/-/-/transit/place/21405266?c=18.00,0,0,2,adh&p=a0-0fplAlOJ5xlc3w6ETOw,166.16,10,80,Float) · [아트박스 매장 정보](https://company.artbox.kr/OfflineStore.asp)

낙성대역 8번 출구의 2022년 캐노피와 지하 1층까지 이어지는 1,200형 에스컬레이터 두 대를 재현했습니다. 7호기는 상행, 8호기는 하행입니다. 출입구에서 방향에 맞는 에스컬레이터에 올라서면 이동키를 놓아도 탑승 방향으로 이동합니다. 지하에서는 공사 위치도의 2·7·8번 횡단 통로와 연결됩니다. 남부순환로 1937·1939의 상가 외벽과 출입구 앞 가로수·화단은 2026년 7월 거리뷰를 참고했습니다. 에스컬레이터 경사·속도, 좌우 배치와 캐노피 세부 치수는 근사치입니다. 둘러보기는 `?view=naks-exit8`과 `?view=naks-exit8-street`입니다. [서울교통공사 승강설비 대장](https://www.data.go.kr/data/15044260/fileData.do) · [공사 위치도](https://www.g2b.go.kr/pn/pnp/pnpe/UntyAtchFile/downloadFile.do?bidPbancNo=20200521655&bidPbancOrd=000&fileSeq=13&fileType=&prcmBsneSeCd=05#page=1) · [8번 출구 거리뷰](https://map.naver.com/p/directions/-/-/-/transit/place/21405266?c=18.00,0,0,2,adh&p=BM4qsxGl7_1mV8J2w2BC4w,-3.1,8.31,80,Float)

8번 출구 앞 우송빌딩(1937)은 요가품 창문 표지, 법무사 간판과 T CLUB 아래 층별 창 구성을 다시 맞췄습니다. 태양빌딩(1939)의 2층 레시핏, 박공지붕, 싸다김밥의 코너 유리벽과 청록색 차양을 2026년 7월 로드뷰에서 확인했습니다. 싸다김밥은 계단과 열린 출입문을 통해 들어가며 매장 사진을 참고해 창가 바 좌석, 테이블, 키오스크, 셀프 반찬대와 조명을 배치했습니다. 1941번지의 높이 15.8m와 5층은 건축물대장을 적용했습니다. 도로명판, 반사경, 횡단보도와 따릉이 거치대의 세부 위치, 건물 윤곽 및 점포 실내 치수는 사진과 자료의 비례를 바탕으로 근사했습니다. 둘러보기는 `?view=naks-taeyang`과 `?view=naks-ssada`입니다. [우송빌딩](https://map.kakao.com/?panoid=1212783861&pan=25&zoom=1&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=492172.0&urlY=1104814.0&tilt=-10) · [태양빌딩과 골목](https://map.kakao.com/?panoid=1212783849&pan=326&zoom=2&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=492237.0&urlY=1104779.0&tilt=-16) · [1941번지](https://map.kakao.com/?panoid=1212783849&pan=30&zoom=2&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=492237.0&urlY=1104779.0&tilt=-10) · [싸다김밥 실내](https://jgkim216.tistory.com/28)

서울시립 남서울미술관은 OpenStreetMap 윤곽에 공개 단면과 서울시 현장 사진의 비례를 적용한 2층 모델입니다. 붉은 벽돌, 석재 현관과 기둥, 녹색 지붕과 굴뚝, 앞마당을 포함합니다. 모델 높이와 정문·담장의 세부 치수는 추정했습니다. [OpenStreetMap 윤곽](https://www.openstreetmap.org/way/1173194150) · [서울시 현장 사진](https://mediahub.seoul.go.kr/archives/2018557)

서울대입구역 3번 출구에서 관악로를 따라 내려가면 관악구청과 구의회 앞 광장으로 이어집니다. 청사의 지상 9층과 최고 높이 43.56m, OpenStreetMap 건물 윤곽을 적용했습니다. 청록색 커튼월, 경사진 지붕선, 옥상 태양광 구조물과 앞 광장은 도면과 사진을 바탕으로 모델링했습니다. 층별 창 간격과 지붕·광장의 세부 치수는 추정했습니다. 뷰는 `?view=gwanak-office`입니다. [설계 제원](https://m.ancbook.com/contents/anc/2007/12/07.htm) · [외관 사진](https://www.khan.co.kr/article/202501061628001) · [OpenStreetMap 윤곽](https://www.openstreetmap.org/way/181412909)

낙성대역 4번 출구 남쪽 강감찬 생가 터는 지도 경계와 기록상 높이 2m의 유허비를 반영했습니다. 향나무, 생울타리와 석재 산책로의 배치는 현장 사진에서 추정했습니다. 뷰는 `?view=gamchan-memorial`입니다. [관악구 유산 안내](https://www.gwanak.go.kr/site/gwanak/05/10505020500002016051205.jsp) · [서울시 현장 사진](https://mediahub.seoul.go.kr/archives/1163095) · [OpenStreetMap 경계](https://www.openstreetmap.org/way/419595024)

사당역 7번 출구 옆 사당만남의공원에 2026년 1월 공개된 주황색 로봇 시계탑, 미디어폴, 쉼터의 벤치와 보행로를 구현했습니다. 시계는 기기의 시각을 한국 표준시로 변환해 표시합니다. 조형물의 공원 내 위치와 개별 치수는 사진에서 추정했습니다. 뷰는 `?view=sadang-meeting-park`입니다. [동작구 현장 영상](https://www.youtube.com/watch?v=WA67I-KOECw) · [제막식 보도와 사진](https://www.etoday.co.kr/news/view/2545456)

샤로수길의 관악로14길에는 보행자 우선도로의 도막 포장, 서쪽 출입구의 게이트 A, 골목 상부 전선과 일부 점포의 출입구·간판을 모델링했습니다. 세컨스페이스는 관악로14길 30의 지하 점포로 확인해 지상에는 입구 안내를 표시합니다. 정통집과 화룡주점의 전면은 공개 사진과 현장 설명을 참고했습니다. [관악구 게이트 설치 자료](https://www.gwanak.go.kr/site/enews/news/news_view.do?aid=9602&mvid=1265) · [서울연구원 거리 사진](https://data.si.re.kr/photo/06e02304dd60000) · [정통집 외관](https://dongddang.tistory.com/19?category=900425) · [세컨스페이스 입구 자료](https://www.diningcode.com/profile.php?rid=iBMn4OH7YHEx)

1번 출구 동쪽 대영빌딩(1942)과 선우빌딩(1944)의 높이와 층수는 서울시 건축물대장의 16.5m·5층, 14.9m·5층을 적용했습니다. 대영빌딩의 2층 내과, 3층 피부과·한의원, 4층 치과와 5층 의원 표지, 석재 아치와 바나프레소의 픽업창을 2026년 7월 로드뷰와 대조했습니다. 방문 사진을 참고해 바나프레소의 경사판과 유리문, 주문용 키오스크, 별도 좌석 공간을 걸어서 연결했습니다. 선우빌딩의 왁버거·서민정공인중개사·빽다방·다정약국 입면과 차양을 대조했습니다. 남부순환로246길의 일방통행·30 노면 표시와 도로명판을 반영하고 횡단보도에 걸쳐 있던 생성 가로등을 제거했습니다. 가구 간격과 내부 깊이, 보도·경사판·표지 치수는 근사했습니다. 둘러보기는 `?view=naks-banapresso`와 `?view=naks-246-corner`입니다. [대영빌딩 로드뷰](https://map.kakao.com/?panoid=1212787938&pan=168&zoom=2&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=492160.0&urlY=1104774.0&tilt=-4) · [246길 로드뷰](https://map.kakao.com/?panoid=1212787946&pan=208&zoom=2&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=492205.0&urlY=1104752.0&tilt=-9) · [매장 사진](https://m.blog.naver.com/tomatostar6278/223950948408)

7번 출구 더블유타워(1933)의 층별 병원·약국 표지와 스타벅스의 모서리 통유리, 검은 출입문 차양을 2026년 7월 로드뷰에 맞췄습니다. 매장 사진을 참고해 파란 주문대, 목재 루버, 창가 좌석과 공동 테이블을 배치했습니다. 실내 치수와 가구 간격은 사진을 바탕으로 근사했습니다. `?view=naks-starbucks`에서 보도로 진입할 수 있습니다. [더블유타워 로드뷰](https://map.kakao.com/?panoid=1212783881&pan=6&zoom=2&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=492059.0&urlY=1104871.0&tilt=-9) · [2026년 4월 매장 사진](https://m.blog.naver.com/sinnyzoe/224253168210) · [스타벅스 매장 정보](https://www.starbucks.co.kr/store/store_map.do?in_biz_cd=4763)

8번 출구 앞 한국해양소년단 연맹회관(1935)은 2026년 7월 로드뷰의 푸른 유리 외벽과 검은 창 사이 기둥, 토토아이앤디·토토공인중개사·연맹회관 입구, 2층 행운치과 간판을 반영했습니다. 더블유타워 옆 차량 진입로와 녹색 주차 구획, 닻 조형물, 자전거 보관대, 제한속도 50 표지와 볼록거울도 배치했습니다. 진입로 뒤편의 두성오피스텔(19m·7층), 월드오피스텔(17.45m·6층)은 주소점과 항공사진의 윤곽에 서울시 건축물대장 수치를 대조했습니다. 행운치과의 반투명 유리문, 석재 접수대와 회색 소파는 공식 방문 안내와 시설 사진을 참고했습니다. 계단과 방의 평면, 주차 진입로와 시설물의 치수는 근사했습니다. 둘러보기는 `?view=naks-sea-drive`와 `?view=naks-sea-hall`입니다. [연맹회관 로드뷰](https://map.kakao.com/?panoid=1212783865&pan=360&zoom=2&map_type=TYPE_MAP&map_attribute=ROADVIEW&urlX=492149.0&urlY=1104826.0&tilt=-6) · [행운치과 방문 안내](https://goodluckdental.kr/visit.html) · [행운치과 시설 사진](https://goodluckdental.kr/about.html) · [뒤편 건물 항공사진](https://map.kakao.com/?urlX=492135.0&urlY=1104943.0&map_type=TYPE_SKYVIEW&urlLevel=1)

낙성대역 1번 출구 방면 안내 조형물과 남부순환로 1944의 다정약국을 따라 인헌시장에 갈 수 있습니다. 봉천로 616 사거리의 별 모양 장식과 장군 조형물, 원당프라자약국 옆 시장 게시판, 회색 블록 포장과 양쪽 천막을 현장 사진에서 확인했습니다. 미도정육식당, 원마트, 황금축산과 고가네칼국수 등은 점포명과 주소를 반영했습니다. 천막과 진열대는 건물 윤곽과 같은 타일에 묶어 그립니다. 안내판과 조형물에는 보행 충돌을 적용했습니다. 천막 길이와 시설물의 정확한 위치·치수, 안내도 세부와 진열 내용은 사진과 도로·건물 배치를 기준으로 추정했습니다. 시작 지점은 `?view=naks-exit1`이며 시장 입구는 `?view=inheon-entry`에서 볼 수 있습니다. [서울시 전통시장 현황](https://news.seoul.go.kr/economy/archives/571689) · [OpenStreetMap 시장 구역](https://www.openstreetmap.org/way/901776582) · [시장 게시판과 조형물 사진](https://rise-again0326.tistory.com/202) · [인헌시장 골목 사진](https://cognos57.tistory.com/15978298)

Python 3.13으로 빌드 데이터를 재생성할 수 있습니다.

    pip install pillow shapely scipy pyproj pyshp overturemaps rasterio openpyxl

| 지역 | 경계 서·남·동·북 | Overture 추출 |
| --- | --- | --- |
| 낙성대 | 126.9460, 37.4663, 126.9886, 37.4862 | building |

Overture 2026-11-18.0에서 낙성대 건물 데이터를 추출합니다.

    overturemaps download -r 2026-11-18.0 -t building --bbox 126.9460,37.4663,126.9886,37.4862 -f geojsonseq -o .cache/nakseongdae-building.geojsonseq

OpenStreetMap XML은 지역별 범위만 받아 캐시합니다. [등고선·표고점](https://data.seoul.go.kr/dataList/OA-22241/F/1/datasetView.do) ZIP의 이름을 **.cache/seoul-contours.zip**으로 맞추고, [건축물대장 표제부](https://data.seoul.go.kr/dataList/OA-22424/S/1/datasetView.do) CSV를 **.cache/seoul-building-register.csv**로 저장합니다. 보간 영역이 자료의 경계 밖이면 지도 표고 타일을 보조 자료로 씁니다.

높이 보강을 재현하려면 [소상공인시장진흥공단 상가정보 2026년 3분기](https://www.data.go.kr/data/15083033/fileData.do) ZIP에서 서울 CSV를 꺼내 **.cache/seoul-store-addresses.csv**로 저장합니다. [서울시 일반음식점 인허가 CSV](https://data.seoul.go.kr/dataList/OA-23056/S/1/datasetView.do)는 **.cache/seoul-restaurant-permits.csv**로 저장합니다. 음식점 좌표는 [서울 데이터 허브 명세](https://data.seoul.go.kr/bsp/wgs/dataView/data300View/2103.do)에 따라 EPSG:5174에서 변환합니다. 1층 상가는 소상공인시장진흥공단 자료에서 주소·위치·층이 일치하는 것 가운데 차도에서 가려지지 않은 건물 면에 배치합니다. 상호를 표시하고 배치·간판 디자인과 매장 입구는 게임용으로 모델링합니다. 지역 JSON의 `stats.registerSpatial`에서 이 방식으로 보강한 건물 수를 확인할 수 있습니다.

[가로수 위치](https://data.seoul.go.kr/dataList/OA-22904/S/1/datasetView.do), [횡단보도 위치](https://data.seoul.go.kr/dataList/OA-23081/F/1/datasetView.do), [지하철 출입구 캐노피](https://www.data.go.kr/data/15082999/fileData.do)의 2026년 자료를 각각 **.cache/seoul-street-trees.xlsx**, **.cache/seoul-intersections.xlsx**, **.cache/seoul-exit-canopies.csv**로 저장합니다.

서울시 차선 자료의 **A058_L_차선.zip**, 횡단보도 자료의 **횡단보도 위치 및 부착대 정보.zip**, 방향표시 자료의 **A055_P_방향표시_20260910.zip**을 각각 **.cache/road-survey/lanes-shape.zip**, **.cache/road-survey/crossings-shape.zip**, **.cache/road-survey/arrows-shape.zip**으로 저장합니다. 안쪽의 SHP ZIP은 빌드 스크립트가 읽습니다. 세 자료 모두 EPSG:5186을 사용합니다.

도로 시설을 다시 생성하려면 `.cache/traffic-fixtures/`에 서울시 도로표지 설치현황 2025년 CSV를 `installation.csv`, 2026년 안전표지 SHP ZIP을 `safety.zip`, A057 신호등 부착대 SHP ZIP을 `mounts.zip`, 2026년 보행등 좌표와 교차로·횡단보도 XLSX를 각각 `pedestrians.xlsx`와 `intersections.xlsx`로 저장합니다. `python scripts/build_traffic_fixtures.py`가 현재 도로 패키지에 좌표를 맞추고 최근 로드뷰를 토대로 다시 그린 표지와 설치대장 사진을 한 텍스처로 합칩니다. 진행 방향별 배치와 원본 로드뷰 링크는 `scripts/traffic-guide-survey.json`에 기록되어 있습니다. 시설 자료는 [게임의 자료 출처](../data-sources.html)에 정리했습니다.

    python scripts/build_world.py all
    python scripts/build_imagery.py

지면 분류를 다시 만들려면 [서울시 2025 비오톱 유형·평가도](https://data.seoul.go.kr/dataList/OA-21145/S/1/datasetView.do) ZIP에서 `UPIS_BIOTOP_TYP_2025`의 SHP·SHX·DBF·PRJ 파일을 `.cache/biotope`에 풉니다. 같은 텍스처에 건물·가로수의 접지 음영, 표고와 지면 분류를 저장합니다. 조경녹지·산림·주거지 등 실제 경계에 따라 지면의 재질과 색을 섞습니다. 물의 경계는 수면 도형을 사용합니다.

    python scripts/build_lighting.py --biotope .cache/biotope/UPIS_BIOTOP_TYP_2025.shp

## 지역 확장

[지역 설정](../src/regions.json)에 지역 ID, 지도 경계와 원점, 출발 좌표, 조감 시점과 건축물대장에 사용할 행정구를 등록합니다. 지도 생성과 검증 스크립트는 이 목록을 읽으며, 게임은 같은 ID의 `public/world/<id>.json`을 필요할 때 불러옵니다. 이동 지점, 지역 시설, 버스·보행 노선은 지역 ID를 기준으로 추가합니다. 장소 메뉴의 지역 선택은 여러 지역이 등록되면 표시됩니다.

## 렌더링과 재현 범위

Three.js WebGL 2와 TypeScript를 사용합니다. 지역 자료는 선택할 때만 받아 전용 워커에서 메시와 인스턴스를 준비합니다. 버텍스 버퍼는 복제 없이 전송하고, 지역을 바꾸면 이전 GPU 자원을 해제합니다. 도로는 높이 표면의 삼각형에 맞춰 접합하고, 도로·건물과 1층 간판은 220m 단위 메시로 묶습니다. 지형을 타일로 나누고 화면 밖의 타일을 렌더링에서 제외합니다. 한 지역의 간판은 한 장의 텍스처에 합쳐 렌더링합니다. 식재와 교통 차량은 인스턴싱합니다. 식재를 구역 단위로 묶어 화면 밖의 그룹은 렌더링에서 제외합니다. 주행과 도보 시점의 햇빛 깊이 맵은 위치가 크게 바뀌거나 시간대가 바뀔 때 갱신합니다. 빠른 품질 모드와 비행에서는 해당 그림자 패스를 생략합니다. [GTA_SZ](https://github.com/linranff/GTA_SZ)의 실제 도로 기반 주행, 거리별 배치, 랜드마크 독립 모델링 방식을 참고했습니다.

공개 자료는 낙성대 일대의 지형·도로와 대다수 건물 윤곽을 보여 줍니다. 기록이 없는 차도와 횡단보도의 폭, 대표 건물 외벽, 식재 크기와 차량 교통은 일부를 추정해 표현합니다. 지하철역은 승강장 배치와 연결 관계를 반영하고, 계단·통로의 세부 치수 및 마감은 단순화했습니다. 모든 건물 외관이 실제와 일치하려면 기준 시점을 고정한 전방위 촬영 자료와 게임에 배포할 수 있는 정밀 3D 자산이 필요합니다.

도로·건물 메시에서 사각형을 이루는 두 삼각형의 정점을 공유합니다. 지형과 시가지의 방향·색상은 정규화된 16비트 정수 버퍼로 전송하며, 위치와 텍스처 좌표는 기존 정밀도를 사용합니다.

메시 생성 코드는 전용 워커에서 불러옵니다. 브라우저가 워커를 생성할 수 없으면 같은 코드를 필요할 때만 기본 스레드에서 불러옵니다.

## 그래픽 자산과 조명

시내버스는 현대 뉴 슈퍼에어로시티 초저상의 전장·전폭·축간거리를, 광역버스는 현대 유니버스 제원과 사당역 7770번 현장 사진을 참고했습니다. 차체·창문·바퀴·LED 행선지와 출입문은 인스턴싱하며, 같은 차종은 한 번에 렌더링합니다. [현대 뉴 슈퍼에어로시티](https://www.hyundai.com/kr/ko/c/products/bus/super-aero-city) · [현대 유니버스](https://www.hyundai.com/kr/ko/c/products/bus/universe)

플레이어 차량은 아이오닉 5(2021)이며, 교통 차량은 아이오닉 5, 쏘나타 디 엣지와 서울 택시, 카니발, 아반떼, 그랜저, 투싼, 스포티지, 쏘렌토, 싼타페, 셀토스, 레이, 포터 II로 구성했습니다. 제조사가 공개한 전장·전폭·전고·축거를 적용하고 도면과 외관 사진을 참고해 차체, 램프, 휠을 직접 모델링했습니다. 공개 자료를 바탕으로 한 외관 근사 모델입니다. 택시 도색은 서울시 자료를 참고했으며 번호판은 가상입니다. [현대 아이오닉 5](https://www.hyundai.com/kr/ko/brand/brandstory/model/ioniq-history/2021-ioniq5) · [현대 쏘나타 디 엣지](https://www.hyundai.com/kr/ko/brand/brandstory/model/sonata-history/2023-sonata-the-edge) · [기아 카니발](https://www.kia.com/kr/vehicles/carnival/specification/) · [서울시 택시](https://mediahub.seoul.go.kr/archives/165372)

가로수는 [Poly Haven Tree Small 02](https://polyhaven.com/a/tree_small_02)를 세 방향에서 렌더한 텍스처를 인스턴싱합니다. 차량 반사에는 [Schadowplatz HDR](https://polyhaven.com/a/schadowplatz)을 쓰고, 잔디·외벽·아스팔트에는 Poly Haven의 CC0 표면 데이터를 적용했습니다.

건물 윤곽과 가로수 위치를 이용해 미리 계산한 접촉 음영을 지역별 텍스처로 읽습니다. 아스팔트에는 [Asphalt 02](https://polyhaven.com/a/asphalt_02)에서 가져온 요철과 거칠기 정보를 한 장에 담아 햇빛이 퍼지는 정도를 계산합니다. 가까운 건물 유리에는 주변 건물·지형·하늘을 기록한 64픽셀 반사 큐브를 사용합니다. 한 번에 한 면을 갱신하며 여섯 면이 완성되면 새 큐브를 사용합니다. 지상에서 이동하거나 조명이 바뀔 때 다시 기록하며 빠른 품질에서는 하늘색을 사용합니다. 지역 데이터를 갱신한 뒤 `python scripts/build_lighting.py`로 접촉 음영을 다시 계산할 수 있습니다. `--asphalt NORMAL ROUGHNESS`에는 Poly Haven의 OpenGL 노멀 및 거칠기 이미지를 지정합니다.

야간 가로등 위치는 지도 도로망에서 추정하며, 차량 전조등과 제동등은 주변 노면을 밝힙니다.

보행자는 낙성대역·인헌시장·샤로수길·서울대입구역·사당역 주변의 지정 보행로를 이동합니다. 지도 윤곽과 건물·수면 충돌을 대조했고, 인원과 출발 간격은 게임용으로 구성했습니다. 네 가지 캐릭터는 지역 지도가 준비된 뒤에 불러옵니다. GPU에서 관절 움직임을 계산하고, 가까운 사람과 멀리 있는 사람을 두 단계로 그립니다. 모바일과 빠른 품질에서는 상세 모델 거리와 동시 인원을 낮춥니다. [캐릭터와 모션 출처](../public/pedestrians/SOURCES.txt)

## 교통

차량은 차로별로 생성되며 간선도로와 골목의 차량 간격이 다릅니다. 정지선과 방향 화살표는 서울시 조사 자료를 사용합니다. 차로별 관측 정지선이 누락된 곳은 신호기 위치와 접근 방향에서 정지 지점을 추정합니다. 교통량과 교차로별 점등 시간·시차는 도로 폭과 횡단거리를 바탕으로 시뮬레이션합니다. [서울시 교통량 조사](https://topis.seoul.go.kr/refRoom/openRefRoom_2.do) · [서울시 차선 자료](https://data.seoul.go.kr/dataList/OA-15537/F/1/datasetView.do)

차량 신호는 직진, 황색, 보호 좌회전과 전 적색 정리 시간을 교차로별로 적용합니다. 승용차와 버스는 신호 및 보행자 횡단 구간을 함께 확인합니다. 보행자는 녹색 점등 때 횡단을 시작하고 점멸 중에는 건너던 사람만 마저 건넙니다. 서울시 설치 목록과 연결한 횡단보도에는 녹색 점멸 중 및 적색에서 7–99초가 남았을 때 잔여시간을 숫자로 표시합니다. 설치 사례는 `?view=naks-ped-signal`에서 볼 수 있습니다. [도로교통법 시행규칙 별표 2](https://www.law.go.kr/LSW/flDownload.do?bylClsCd=110201&flSeq=168508747#page=1) · [신호순서 별표 5](https://www.law.go.kr/LSW/flDownload.do?bylClsCd=110201&flSeq=152755035#page=1) · [서울시 잔여시간 운영 기준](https://news.seoul.go.kr/traffic/archives/513671) · [서울시 설치 목록](https://data.seoul.go.kr/dataList/OA-23004/S/1/datasetView.do)

교차로 화면과 운전자 로직은 같은 신호 시계를 사용합니다. 앞차 제동, 대기열, 좌·우회전, 노면 표시가 있는 유턴을 시뮬레이션합니다. 노선버스에도 앞차와 신호에 따른 감속을 적용했습니다. 교통 테스트는 `npm run verify:traffic`으로 실행합니다.

차종 구성에는 국내 신규 등록 집계를 참고했습니다. 일부 차종의 제조사 제원은 아래에서 확인할 수 있습니다. [국내 신규 등록 집계](https://datafact.org/auto/monthly) · [현대 아반떼](https://www.hyundai.com/kr/ko/brand/brandstory/model/avante-history/2023-the-new-avante) · [현대 그랜저](https://www.hyundai.com/kr/ko/brand/brandstory/model/grandeur-history/2022-the-all-new-grandeur) · [현대 투싼](https://www.hyundai.com/kr/ko/e/vehicles/tucson/intro) · [현대 싼타페](https://www.hyundai.com/kr/ko/e/vehicles/santafe/intro) · [기아 스포티지](https://www.kia.com/kr/vehicles/sportage/specification) · [기아 쏘렌토](https://www.kia.com/kr/vehicles/sorento/specification) · [기아 셀토스](https://www.kia.com/kr/vehicles/seltos/specification) · [기아 레이](https://www.kia.com/kr/vehicles/ray/specification) · [현대 포터 II](https://www.hyundai.com/kr/ko/e/vehicles/porter2-electric/intro)

## 사운드

차가 들어갈 폭과 지면이 확보된 골목, 보도와 열린 공간을 자유롭게 지나갈 수 있습니다. 차량과 도보 이동은 건물, 수면, 나무줄기, 시설물과 실제 단차를 확인합니다. 차량 속도와 가속·제동에 따라 모터음, 주행풍과 노면음이 달라집니다. 차체가 장애물에 닿으면 충격에 비례해 충돌음과 타이어 마찰음이 재생됩니다. 가까운 차량은 위치에 따라 좌우로 들리고, 접근하거나 멀어질 때 상대 속도에 따라 통과음의 높이가 변합니다. 버스에는 별도의 낮은 엔진음이 들리고, 정차해 문이 열리면 공기압과 걸쇠 소리를 냅니다. 비행 중 바람, 보행 발걸음 및 대합실 잔향은 각 상황에서 재생합니다. 인헌시장을 걸으면 시장 소음과 환풍기 소리가 입구부터 점차 커지고 골목에서 멀어지면 줄어듭니다. 가까운 보행자의 발걸음도 위치와 거리에 따라 좌우로 들립니다.

사당 2·4호선, 낙성대·서울대입구 2호선의 승강장에서 열차가 정차와 출발, 재진입을 반복합니다. 출발 직전 오리지널 알림음이 울리고, 열차 위치와 속도에 따라 모터음과 레일 소리의 크기·높이·방향이 달라집니다. 열차 운행 주기는 게임용으로 구성했습니다.

모든 효과음과 오리지널 배경음악은 Web Audio로 합성합니다. 게임을 조작하거나 **소리 켜기**를 눌러 재생을 시작합니다. 음량과 음소거 설정은 브라우저에 저장하며, 탭이 숨겨지면 소리를 일시 정지합니다. [GTA_SZ 오디오 동작 참고](https://github.com/linranff/GTA_SZ/blob/main/src/city-audio.ts)
