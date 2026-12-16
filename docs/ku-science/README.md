# 이공캠 작업 규약

서울 2026-12-15 기준. 출발점은 `de4a2c41054793347e049bd440854d537e18cfed`다. 각 구역은 이 문서가 들어간 통합 커밋에서 분기한다. 병합은 통합 담당이 인계 SHA별로 진행한다.

## 독립 작업

- A부터 F까지 각각 `codex/ku-sci-a` … `codex/ku-sci-f` 전용 worktree에서 작업한다. 프로젝트 디렉터리에서 각자 npm ci를 실행한다. node_modules, .vite, dist, output, public/ku-world, public/ku-shops, public/gpu-textures는 공유하지 않는다. 통합은 5610, A~F는 순서대로 5611~5616부터 빈 포트를 쓴다.
- A의 변경 범위는 `src/ku-sci-a.ts`, `src/ku-sci-a-*.ts`, `scripts/verify-ku-sci-a*.mjs`, `public/ku-sci/a/`, `docs/ku-science/a.md`다. 나머지는 소문자만 바꾼다. 월드 JSON, 생성기, 등록부, 메뉴, 지형과 이동 공통 코드, 통합 검사는 통합 담당만 변경한다.
- [60개 거리뷰](views.json)의 camera는 월드 미터 x, z와 yaw 라디안이다. 진행 벡터는 (sin yaw, cos yaw)다. pitch는 게임의 시선 보정값이다. 높이는 실행 시 지형에서 읽는다. floorAtBaseline은 과거 기록이다. 지도 원본, 거리뷰와 게임 비교 화면은 저장소에 넣지 않는다.
- 촬영 지점은 경계가 아니다. 메뉴에는 자연계 정문 A03, 하나스퀘어 C03, 공학관 E02만 추가했다. 모든 구도는 `?view=ku-sci-a01` 형식으로 연다. D10·F03·F04는 2024년 4월 자료다. 기본 URL은 [대체 위치](alternatives.json)를 쓰며 `?view=ku-sci-d10&review=1`처럼 열면 원래 좌표를 확인한다. D09 도로, E06 쪽 서측 통로와 노벨광장 연결로를 현장 자료상 가까운 공개 경로로 골랐다. 가림막 뒤 접근 가능 여부와 최단 거리까지 확정하지 않았다. D04/F02, E09/F10, F08/F09는 각각 같은 자리에서 다른 방향이다.

## 지형과 렌더링

1. [등록 타입](../../src/ku-sci-types.ts)을 따른다. 예를 들어 a-layout.ts에 해당하는 `ku-sci-a-layout.ts`에 순수 계산, `ku-sci-a-render.ts`에 그리기를 두고 `ku-sci-a.ts`의 zone에서 조합한다. geo, meshes의 타입은 import type으로 참조한다. 등록 시 DOM 접근이나 전역 장면 생성은 피한다. 빈 등록은 원래 건물을 유지한다.
2. grade는 기존 DEM 꼭짓점에서만 적용되며 base는 원본 고도다. 국소 경사, 계단과 다층 바닥은 surface에서 이전 높이와 walk/drive를 구분한다. undefined는 기존 처리에 위임한다. 차량 제한은 별도 검사한다. blocks는 발 높이, 반경, 머리 여유를 포함한다. 교량 아래와 위는 각각 통과해야 한다.
3. openings는 지형과 그 위에 맞춘 포장을 절개한다. pavingCuts는 기존 도로·보행로 포장만 비운다. 볼록 절개 하나의 bounds는 [xmin,zmin,xmax,zmax], planes의 [a,b,c]는 ax+bz ≥ c 안쪽이다. 비운 곳의 바닥·난간·충돌은 같은 소유자가 채운다.
4. draw에서 tile(x,z)로 가까운 기존 GeometryBatch를 받고 pave로 지면 포장을 맞춘다. 긴 구조물은 위치별로 나눠 기존 타일, 그림자, 가림과 HLOD를 사용한다. 지하도 실제 높이에 그린다. mesh-worker 의존성은 worldVersion에 들어간다. 독립 에셋이나 별도 실내 스트리밍이 필요하면 통합 담당에게 경로와 근거리 로딩 조건을 전달한다.
5. 건물 전체가 준비된 커밋에서만 replaces와 blocks, draw를 함께 등록한다. 이름, 위치, 다각형을 함께 검사한다. 기존 윤곽은 Geography 생성 때 그리기·충돌·지도에서 함께 빠진다. 여러 구역이 같은 원본을 대체하면 오류가 난다. 원본 인덱스는 조사 단서이며 필터 이후 배열 순서는 달라진다.

## 경계와 소유권

[seams.json](seams.json)의 11개 점은 기존 도로 꼭짓점이다. y는 게임 지면 고도이고 width와 yaw는 거리뷰와 도로 축에 맞춘 통행 시험 폭과 방향이다. 실측 치수가 아니다. 통합이 주도로, 기본 고도·그래프를 유지한다. paving과 collision은 그 접점의 유일한 마감·충돌 소유자다. 양쪽은 같은 범위를 비교한다. [levels.json](levels.json)의 5개 지점은 별도 층의 설계 가정이다. 교량 유효 높이, 램프와 지하 문지방이 확정되면 통합 담당이 양쪽 결과를 대조한 뒤 실제 층별 왕복 검사로 승격한다.

| 담당과 첫 검수 | 건물과 짧은 길 | 이웃 구역과 나누는 곳 |
| --- | --- | --- |
| A · A01 A03 A08 | 안암역 4번 기존 출구, 남측 보도·횡단부, 정문, 생명 동·서관, CJ, 후면 숲길, 무명 #48 | 정문 내리막은 첫 분기까지. 서관 상부 도착 이음부터 A. A10 교량 본체와 하부 차로는 A |
| B · B02 B07 B09 | 하나과학관 A/B와 #710, 메디힐, 아산, 기초과학관, 산학관, 사이길·주차 진입·서측 후면 | 북측 연결교와 하부 차로, 아산 계단 끝·기단, 산학관 남단까지. E01 덮인 통로는 E |
| C · C03 C05 C06 | 하나스퀘어 지상·지하, 과도관, 유리 구조물·#292/293, 선큰·공용 계단·조경 공사 | C02 램프 포장, 아산 기단 앞 광장, 건물 출입 문지방까지. A10과 같은 상판이면 중복 생성 금지 |
| D · D01 D04 D05 | 우정, 미래융합, 정운오, 환경실험관, 이학관별관 부지, #47, 변전소 경계와 외곽 계단 | 동측 차로·보도는 동문 굴곡 직전까지. 생활관 샛길 분기 이후와 가림막은 F |
| E · E02 E06 E09 | 공학관, 제2실험관, 창의관, 신공학관, 로봇융합관, 안뜰·덮인 길·3층 산책로와 후면 계단 | 광장 서단 이후 앞마당과 신공학관 전면 차도·보도. 송현 옆길로 꺾이는 지점부터 F |
| F · F01 F07 F09 | 동산 산책로·능선·생활관, 동문·노벨광장, 송현과 남문, #746~748·840·2080 주변 샛길 | 자연계 중앙광장 공사장 전체와 뒤편 우회로. 기존 ku-sci-f-access.ts와 ku-sci-f-perimeter.ts를 직접 보완한다. 두 번째 가림막을 만들지 않는다 |

건물은 옥상부터 현관, 연결 계단, 보이는 실내까지 한 담당이 맡는다. 이름 없는 윤곽의 용도는 미확인이다. 병원·의대·녹지 전역과 외부 상권은 유지한다. [학교 지도](https://www.korea.ac.kr/campusMap/ko/view.do)와 [견학 동선](https://tour.korea.ac.kr/tour/info/tourinfo.do), [공개 사진](https://photo.korea.ac.kr/servlet/com.avatar.cybr.photo.photo.PhotoLstCmd?pPage=1&pClsId=119&pClsGubun=sbj), [학교 동선 영상](https://www.youtube.com/watch?v=lrR0DainZPM)을 참고하되 과거 사진과 조감도만으로 현재 개방을 판정하지 않는다.

## 검증과 인계

각 구역은 `node --test scripts/verify-ku-sci-a.mjs` 형식으로 독립 검사를 둔다. 통합 검사처럼 Vite SSR과 실제 Geography·StreetMotion·streetLamps를 쓴다. 구역별 대표 3개와 나머지 7개, 새 역방향 2개 이상에서 정지 기준점, 가림, 벽 관통, 높이 변화를 기록한다. 단순 배치 성공과 실제 왕복 성공은 따로 보고한다. 계단·교량·지하는 각 층에서 위아래 시야와 충돌을 모두 확인한다.

```sh
npx tsc --noEmit
npm run verify:data
npm run verify:ku-approach
node --test scripts/verify-ku-footways.mjs scripts/verify-ku-science.mjs
npm run build
npm run verify:archive
npm run verify:ku-memory
npm run audit:ku-memory
```

제작 빌드에서 정문, 안암역, 참살이길과 담당 구역 URL을 연다. 인계 문서에는 SHA, 출처와 촬영월, 추정 치수, 미확인 범위, 접점별 양방향 결과, 공유 코드 변경 요청을 남긴다. [이번 기반 검증과 한계](baseline.md)도 참고한다.
