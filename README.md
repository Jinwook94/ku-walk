# 고려대 산책 · KU Walk

[ku-walk.com](https://ku-walk.com)에서 고려대학교 서울캠퍼스와 안암동, 낙성대 일대를 걷거나 운전하며 둘러보는 3D 웹 게임. [GTA_SZ](https://github.com/linranff/GTA_SZ)를 참고해 제작

## 구현

- OpenStreetMap 도로망과 Overture Maps 건물 윤곽에 서울시 등고선·표고점과 건축물대장 높이를 결합
- 네이버 지도 거리뷰, 카카오맵 로드뷰, 고려대 공개 사진과 도면을 대조해 건물 외벽·간판·계단을 직접 모델링. 가려진 부분과 실측 자료가 없는 치수는 추정
- TypeScript와 Three.js로 WebGL 2 화면을 렌더링. Python으로 지도 데이터를 가공하고 Vite 빌드에서 지형과 상점 모델을 구역별로 나눠 필요할 때 로드
- 채팅·게시판·행동 분석은 Go, AWS SAM, Lambda, API Gateway, DynamoDB로 구현

## 실행

Node.js 22에서 `npm ci` 후 `npm run dev` 실행. 게임은 AWS 없이 실행 가능

[제작 과정과 조작법](docs/world-building.md) · [지도와 자료 출처](https://ku-walk.com/data-sources.html) · [서버 실행 및 배포](serverless-sam-go/README.md)

## 라이선스

직접 작성한 코드는 [The Unlicense](LICENSE)로 자유롭게 사용·수정·재배포 가능. 지도 데이터([OpenStreetMap 기여자](https://www.openstreetmap.org/copyright) · [ODbL](https://opendatacommons.org/licenses/odbl/1-0/)), [보행자 모델](public/pedestrians/SOURCES.txt), [글꼴](public/licenses/noto-serif-kr.txt) 등 외부 자료에는 원 출처의 조건이 적용됨. 대자보 원문과 스캔은 저장소에서 제외
