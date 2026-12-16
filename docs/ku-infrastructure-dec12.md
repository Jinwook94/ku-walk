# 정후에서 경영본관·CJ법학관까지의 거리 시설 대조

2026년 12월 12일에 확인한 지점별 기록이다. 네이버 거리뷰에서 장소·방면정보 표기를 끄고 관찰했다. 아래 수치는 게임 좌표계에서 장면을 맞추기 위한 추정치다. 촬영 시기마다 공사 가림막, 식생, 주차 상태가 다르다.

| 지점과 관찰 방향 | 게임에서 확인하는 위치 | 구현 범위 |
| --- | --- | --- |
| [고려대로27길 입구](https://map.naver.com/p?c=15.08,0,0,0,adh&p=ROUFCv8_fT0q5i0Q3mQ3Ag,-13.57,-9.71,80,Float) | `?view=ku-political-gate-lane` | CU 쪽 전주와 돌출 진입금지·일방통행 표지, 노란 점선, 회색 블록과 붉은 띠 |
| [정후 입구](https://map.naver.com/p?c=15.08,0,0,0,adh&p=YWIEoWGL-nIVq9wr1fqmXQ,31.07,3.63,80,Float)와 [계단 앞](https://map.naver.com/p?c=15.08,0,0,0,adh&p=9Ztwu46vbRhOOawsqJYUfg,51,-20,80,Float) | `?view=ku-political-gate` | 계단 앞 회색 포장, 오른쪽 배수구, 주황색 자전거 금지 도형 |
| [시네마트랩 방면](https://map.naver.com/p?c=15.08,0,0,0,adh&p=BsgvRQBxlTAJSlQQNg8IDQ,-130,-7,80,Float)과 [주차장](https://map.naver.com/p?c=15.08,0,0,0,adh&p=3PheQOQ6lJXLdU4XKX8nNw,-57,-7,80,Float) | `?view=ku-cinema-trap-lane`, `?view=ku-political-parking` | 삼거리 아스팔트, 황백색 방지턱, 경계선, 수목과 관목, 주차장 연석 사선 |
| [경영본관](https://map.naver.com/p?c=15.08,0,0,0,adh&p=F9T9HWxsNkerWpDz7JAlFg,44,-12,80,Float) | `?view=ku-business-main`에서 도로 쪽으로 후진 | 중앙 석재 보행로와 입구 격자, 양쪽 잔디와 흙, 수목과 구형 가로등 |
| [CJ법학관](https://map.naver.com/p?c=15.08,0,0,0,adh&p=XOELspgm2aQL1gsxhVh5DQ,36,-12,80,Float) | `?view=ku-cj-lobby-entrance`에서 두세 걸음 후진 | 회색 블록 보도와 연석, 보행 통로를 남긴 화분 두 개 |

## 높이와 통행

시네마트랩 앞 방지턱 길이는 3.5m, 최고점은 포장보다 9.5cm 높게 잡았다. 차량과 보행자의 높이는 같은 포물선에서 계산하고 화면은 열 구간으로 나눠 근사한다. 지하주차장 경사로에서는 기존 높이 계산을 우선한다. [카카오 로드뷰](https://map.kakao.com/link/roadview/37.5874107,127.0311815)에서는 반대 방향의 노면과 황백색 도색을 대조했다. 현장 측량이나 전체 고도 보정은 하지 않았다.

`npm run verify:ku-approach`가 방지턱 통과와 높이, 경영본관 중앙 보행로와 가로등 충돌·광원, CJ법학관 화분 사이 통행을 확인한다. 픽셀 오차를 검사하는 테스트는 아니다.

## 남은 차이

거리뷰의 수목 수형과 계절색, 균열·마모와 그림자, 임시 가림막 인쇄물, 이동식 간판과 주차된 이륜차까지 일치하지 않는다. 주변 건물 전 층과 실내, 다른 구간의 횡단보도와 신호 체계는 이 변경에서 검증하지 않았다. S-MAP과 Google Street View, Mapillary, KartaView에서 해당 삼거리의 치수나 고도를 확정할 자료는 얻지 못했다.

## 고려대로27길 경사

[골목 입구](https://map.naver.com/p?c=15.08,0,0,0,adh&p=ROUFCv8_fT0q5i0Q3mQ3Ag,-13.57,-9.71,80,Float)에서 [정후 계단](https://map.naver.com/p?c=15.08,0,0,0,adh&p=9Ztwu46vbRhOOawsqJYUfg,50.69,2.42,80,Float)을 지나 [북쪽 골목](https://map.naver.com/p?c=15.08,0,0,0,adh&p=zUpui6lL64KVeecRnj45jw,160,-9,80,Float)까지 2026년 9월 22일 12시 23분 05~40초에 촬영된 네이버 거리뷰의 연속 16개 위치를 대조했다. 카메라 높이가 일정하다고 가정해 입구 대비 정후 +1.06m, 그 북쪽의 완만한 정점 +1.14m, 마지막 위치 +1.02m를 적용했다. 입구의 기존 게임 지형 28.67m를 유지하고 주변 서울시 지형 격자와 연결했다.

검증은 16개 좌표의 게임 지형과 카메라 상대고도 차이가 5cm 미만인지 확인한다. 이 허용치는 게임 지형 보간 오차에 적용하며 실제 지면 측량 정확도를 나타내지 않는다. 계단 단높이와 점포 바닥은 별도 모델이다.

## 고려대로27길 4 옆문과 공용 통로

[골목 입구에서 본 모서리](https://map.naver.com/p?c=15.08,0,0,0,adh&p=ROUFCv8_fT0q5i0Q3mQ3Ag,60,-9,80,Float), [옆문 정면](https://map.naver.com/p?c=15.08,0,0,0,adh&p=44L6tFtV_b1RDns2iWTRMA,61,-10,80,Float), [주차장 쪽에서 본 통로](https://map.naver.com/p?c=15.08,0,0,0,adh&p=qWwL8jQZ20yVLxvci-iQdw,116,4,80,Float)를 대조했다. 우리은행 골목 쪽 회색 철문은 닫혀 있으며 옆 공용 통로는 열려 있다. 거리뷰에서 확인되지 않는 통로 끝과 내부 깊이는 추정이다. 은행 영업장 입구는 큰길 쪽이다. 주차금지 표지 사이 사슬과 검은 고깔에 충돌을 적용했다. 게임에서는 `?view=ku-seoksil-alley`로 확인한다.

## 고려대로27길 입구 횡단보도

[은행 쪽](https://map.naver.com/p?c=15.08,0,0,0,adh&p=ROUFCv8_fT0q5i0Q3mQ3Ag,142,-52,80,Float), [CU 쪽](https://map.naver.com/p?c=15.08,0,0,0,adh&p=ROUFCv8_fT0q5i0Q3mQ3Ag,204,-43,80,Float), [골목 안쪽](https://map.naver.com/p?c=15.08,0,0,0,adh&p=44L6tFtV_b1RDns2iWTRMA,144,-28,80,Float)을 대조했다. 기존 자동 생성 지점 한 곳을 대체했다. 도색은 양 끝의 희미한 잔여분을 포함해 여섯 줄로 해석했고, CU 쪽 두 번째 줄은 맨홀을 사이에 두고 나눴다. 보도 모서리 곡률, 배수구와 도색 치수는 영상으로 추정했다. 도막이 갈라진 자국은 블록 줄눈에 맞춰 절차적으로 표현했다.

## CU 보도와 은행 앞 가로수

[골목에서 본 환기구](https://map.naver.com/p?c=15.08,0,0,0,adh&p=ROUFCv8_fT0q5i0Q3mQ3Ag,-108,-9,80,Float)와 [차도에서 본 환기구](https://map.naver.com/p?c=15.08,0,0,0,adh&p=QGMCQqIA1git1UQ3sqOM2A,29,-8,80,Float)에서 확인한 격자 덮개, 석재 받침, 유리와 금속 기둥을 반영했다. [우리은행 모퉁이](https://map.naver.com/p?c=15.08,0,0,0,adh&p=ROUFCv8_fT0q5i0Q3mQ3Ag,90,8,80,Float)와 [대로 건너편 시점](https://map.naver.com/p?c=15.08,0,0,0,adh&p=Ay1gaaDPa5s9VYdla0goRQ,-35,-3,80,Float)을 대조해 은행 앞 표지 기둥과 검은 안내판을 배치했다. 건물과 겹치던 은행나무 세 그루를 보도에 맞춰 옮겼다. 환기구 크기와 수목 간격은 추정이며 안내판 작은 글자는 판독되지 않아 형태만 표현했다.

## CU 안암역점과 포케파크

[큰길 진열창](https://map.naver.com/p?c=15.08,0,0,0,adh&p=QGMCQqIA1git1UQ3sqOM2A,7,0,80,Float), [골목 냉동고](https://map.naver.com/p?c=15.08,0,0,0,adh&p=44L6tFtV_b1RDns2iWTRMA,-108,-4,80,Float), [상층 외벽](https://map.naver.com/p?c=15.08,0,0,0,adh&p=ROUFCv8_fT0q5i0Q3mQ3Ag,-61,30,80,Float)을 대조했다. 창가 진열대와 옥외 냉동고 세 대, 세로형 냉장고, 상자 더미에 보행 충돌을 적용했다. 식품 포장, 포스터 삽화와 포케파크 음식 그림은 관찰한 구도와 색을 바탕으로 다시 그렸다. 판독이 어려운 광고 문구와 실내 깊숙한 상품 배치는 추정이다.

## 법후에서 구 법학관까지의 상대고도

2026년 9월 22일 11시 49분 23초~11시 50분 16초에 연속 촬영된 [구 법학관 앞](https://map.naver.com/p?c=15.08,0,0,0,adh&p=6Wfs8SInbsvpl-ksWaCY6A,-130,-9,80,Float), [CJ법학관](https://map.naver.com/p?c=15.08,0,0,0,adh&p=XOELspgm2aQL1gsxhVh5DQ,-48,-12,80,Float), [법후](https://map.naver.com/p?c=15.08,0,0,0,adh&p=jYQvQBxJCbLca6KFFGKgkA,-31.45,-7,80,Float) 일대를 대조했다. 기존 지형은 법후 안쪽에서 구 법학관 앞까지 2.8m 가까이 낮아졌지만 같은 구간의 카메라 고도 변화는 약 0.2~0.3m였다. CJ 현관 바닥 41.44m에서 보도 두께 약 0.21m를 뺀 값을 기준으로 지형을 조정했다. 별도 형상으로 표현하는 방지턱과 횡단보도의 고도는 기본 경사에 중복 반영하지 않았다. 카메라 상대고도와 게임 지형의 보간 차이는 현장 측량 오차와 구별한다.

## 법후 안쪽 일방통행로와 신관 계단 앞

[법후에서 안쪽을 본 모습](https://map.naver.com/p?c=15.08,0,0,0,adh&p=naQNPPEIWf3OK0mFXD58pA,143,-14,80,Float), [신관 계단 앞](https://map.naver.com/p?c=15.08,0,0,0,adh&p=xqVDpVF_e1Yw1Kd7pfF05w,135,-12,80,Float), [차단기 정면](https://map.naver.com/p?c=15.08,0,0,0,adh&p=DXsJAGgvi05CIrTXoCCSOg,-45,-12,80,Float), [투썸 앞 일방통행 표시](https://map.naver.com/p?c=15.08,0,0,0,adh&p=XOELspgm2aQL1gsxhVh5DQ,-48,-12,80,Float), [구 법학관 쪽에서 본 굴곡](https://map.naver.com/p?c=15.08,0,0,0,adh&p=y9nB8SBGKjeJA5Sdk_kVuA,-43,-9,80,Float)을 기준으로 CJ 외벽과 구 법학관 앞 횡단보도 사이 차도와 보도를 연결했다.

- 양쪽 보행 난간과 점자블록, 신관 계단 앞 회색 고원식 포장, 맨홀, 탄력봉, 20 표지와 방지턱 주의 표지, 차단기, 사각 화분, 자전거와 수목을 배치했다.
- 차단기는 촬영 시점의 닫힌 상태로 고정했다. 팔 길이와 작은 안내 문구, 폭과 단차, 자전거 대수와 수종은 추정했다. 기존 카페와 CJ 현관 사이의 보행 통로는 열려 있다.
- 게임 확인 시점은 `?view=ku-law-approach`, `?view=ku-law-barrier`, `?view=ku-law-oneway-cj`, `?view=ku-cj-law`이다. 마지막 시점은 건물 뒤쪽에서 사용자가 지정한 거리뷰 카메라 위치로 옮겼다.

## 법후 돌기둥과 북악산로 사이

[차도에서 본 입구](https://map.naver.com/p?c=15.08,0,0,0,adh&p=4fcDsAWxHEsC6Dff9riFpg,155,-14,80,Float), [횡단보도 위](https://map.naver.com/p?c=15.08,0,0,0,adh&p=9DLRFTCeE-zr4MmzGT69yw,-89,-34,80,Float), [교정에서 본 도색](https://map.naver.com/p?c=15.08,0,0,0,adh&p=dnli5RJesNt4EJ0TpX8yJw,-37,-24,80,Float), [방지턱 안쪽 포장 보수](https://map.naver.com/p?c=15.08,0,0,0,adh&p=dnli5RJesNt4EJ0TpX8yJw,140,-38,80,Float), [진입금지 표지 앞면](https://map.naver.com/p?c=15.08,0,0,0,adh&p=9DLRFTCeE-zr4MmzGT69yw,118,-37,80,Float)을 대조했다. 교문 앞 횡단보도는 흰색 8줄 중 2줄이 맨홀에서 끊긴다. 북악산로를 건너는 적색 횡단보도는 별개다. 방지턱은 높이 약 10.5cm로 추정해 도색과 보행·주행에 같은 곡면을 사용했다. 하단 작은 안내 문구는 생략했다.

## CJ법학관 투썸과 로비

[상부 창과 돌기둥](https://map.naver.com/p?c=15.08,0,0,0,adh&p=XOELspgm2aQL1gsxhVh5DQ,21.62,22,80,Float), [차도 건너편](https://map.naver.com/p?c=15.08,0,0,0,adh&p=iFappbqpPOwaL8PAXHaDJA,12,4,80,Float), [로비](https://map.naver.com/p?c=15.08,0,0,0,adh&p=yBth4MrA4p2tFK-9fxLntg,59,6,80,Float), [카페 정면](https://map.naver.com/p?c=15.08,0,0,0,adh&p=ouJn3Nz3_Y3Un808fraMGg,47,2,80,Float)을 장소·방면정보 표시 없이 비교했다. 카페와 로비 출입구의 서로 다른 바닥 높이와 후퇴 거리를 유지하고, 마지막 기둥을 로비 문 밖으로 옮겼다. 7칸의 기둥 간격은 기존 건물 윤곽 기준이다. 돌판 줄눈 간격과 상층 창의 돌출 깊이, 열린 환기창 위치와 개수는 추정이다. 유리 너머는 기존 실내 모델이며 거리뷰에서 가려진 집기의 위치는 검증하지 못했다.

## 신관 동쪽 계단 화단

[정면](https://map.naver.com/p?c=15.08,0,0,0,adh&p=7MqjOmz01aCwWAq4QWi9FQ,-139,-7,80,Float), [안내석과 소나무](https://map.naver.com/p?c=15.08,0,0,0,adh&p=7MqjOmz01aCwWAq4QWi9FQ,-117,4,80,Float), [차단기 옆 생울타리](https://map.naver.com/p?c=15.08,0,0,0,adh&p=7MqjOmz01aCwWAq4QWi9FQ,-162,3,80,Float)에서 화단 높이와 수형을 확인했다. 계단 왼쪽에는 돌과 생울타리, 오른쪽에는 낮은 관목과 가지가 퍼지는 소나무를 배치했다. 수목 크기와 배치는 추정이다. 상록수 재질 81과 도서관 로비 타일 56을 분리했다. 계단 시작점과 차단기 사이 거리, 유도블록 분기 위치는 추가 대조가 필요하다.

### 신관 계단 하단과 차량 차단기

[계단 중앙에서 이어지는 점자블록](https://map.naver.com/p?c=15.08,0,0,0,adh&p=8O3jfyH1MqYWWXYsUu90lw,-155,-23,80,Float), [차단기 바로 옆](https://map.naver.com/p?c=15.08,0,0,0,adh&p=7MqjOmz01aCwWAq4QWi9FQ,-132,-29,80,Float), [연석과 배수구](https://map.naver.com/p?c=15.08,0,0,0,adh&p=7MqjOmz01aCwWAq4QWi9FQ,-99,-24,80,Float), [단말기와 맨홀](https://map.naver.com/p?c=15.08,0,0,0,adh&p=DXsJAGgvi05CIrTXoCCSOg,-87,-12,80,Float), [법후 쪽에서 본 전경](https://map.naver.com/p?c=15.08,0,0,0,adh&p=xqVDpVF_e1Yw1Kd7pfF05w,175,-11,80,Float)을 대조했다. 연석에서 첫 단까지 약 3m를 확보하고 계단 두 구간에 34cm 디딤판을 적용했다. 30cm 점자블록을 기준으로 추정한 값이다. 계단과 차도 사이에는 선형 블록 한 줄을 보도와 직각으로 놓고 연석 쪽 끝에 점형 블록 다섯 장을 배치했다. 점자블록 분기, 난간과 경계석, 단말기 옆 통행, 계단 위아래 이동은 별도 테스트로 확인한다. 안내석에는 프로젝트의 기존 교표를 사용했다. 단말기의 작은 글자와 측면 자전거 배열, 각 단 실측 높이는 미확인이다.

### 법후 캠퍼스 안내판과 주차된 이륜차

[계단 옆](https://map.naver.com/p?c=15.08,0,0,0,adh&p=8O3jfyH1MqYWWXYsUu90lw,-115,-9,80,Float), [난간 맞은편](https://map.naver.com/p?c=15.08,0,0,0,adh&p=xqVDpVF_e1Yw1Kd7pfF05w,-145,-12,80,Float), [안내판 정면](https://map.naver.com/p?c=15.08,0,0,0,adh&p=xqVDpVF_e1Yw1Kd7pfF05w,-119,-21,80,Float), [교문 방향에서 본 짐바구니](https://map.naver.com/p?c=15.08,0,0,0,adh&p=jYQvQBxJCbLca6KFFGKgkA,169,-11,80,Float)를 대조했다. 흰색 세 대, 연두색 두 대, 파란색 한 대와 짐바구니 스쿠터 한 대로 해석했다. 흰색 자전거 일부와 스쿠터가 서로 가려져 수량과 세부 형상은 추정이다. 자전거가 통행을 막지 않도록 점자블록 주변의 위치를 소폭 조정했다. 지도는 현재 게임의 건물 윤곽과 도로를 사용했으며 건물 번호와 작은 글씨는 실제 판면을 그대로 옮긴 것이 아니다.

## 법학관 신관 주차장 출입구

[법후 쪽 정면](https://map.naver.com/p?c=15.08,0,0,0,adh&p=naQNPPEIWf3OK0mFXD58pA,-153,-13,80,Float), [높이 표지 확대](https://map.naver.com/p?c=15.08,0,0,0,adh&p=naQNPPEIWf3OK0mFXD58pA,-148,-4,31,Float), [경사로의 도색](https://map.naver.com/p?c=15.08,0,0,0,adh&p=jYQvQBxJCbLca6KFFGKgkA,-121,-21,31,Float), [돌기둥 옆 옹벽](https://map.naver.com/p?c=15.08,0,0,0,adh&p=jYQvQBxJCbLca6KFFGKgkA,-116,-6,80,Float), [교문에서 바라본 전체 배치](https://map.naver.com/p?c=15.08,0,0,0,adh&p=dnli5RJesNt4EJ0TpX8yJw,170,-9,80,Float)를 비교했다. 지명·방면 표시를 껐다. 주차장 출입구의 청색 주의 문구와 황색 제한높이 2.3m, 출차주의 수직 표지, 차단기, 노면 글자와 우측 사선 및 주황색 유도봉을 반영했다. 경사로의 약 10.6% 기울기, 연석 반경, 기둥 위치는 영상 비례에 따른 추정이다. 경사로의 바닥과 보행 높이를 동일한 함수로 계산한다. 닫힌 차단기 뒤는 보이는 범위만 모델링했고 지하 주차장 내부는 확인하지 못했다. 비교 시점은 `?view=ku-law-garage`와 `?view=ku-law-garage-side`이다.

### 법후에서 본 신관 상층과 계단 모서리

- 네이버 거리뷰의 장소·방면정보를 끄고 [차고 앞](https://map.naver.com/p?p=naQNPPEIWf3OK0mFXD58pA,-152,32,80,Float), [법후](https://map.naver.com/p?p=jYQvQBxJCbLca6KFFGKgkA,-124,32,80,Float), [도로 북측](https://map.naver.com/p?p=dnli5RJesNt4EJ0TpX8yJw,173,31,80,Float), [횡단보도](https://map.naver.com/p?p=9DLRFTCeE-zr4MmzGT69yw,167,22,80,Float), [안내도 앞](https://map.naver.com/p?p=xqVDpVF_e1Yw1Kd7pfF05w,-101,30,80,Float), [계단 아래](https://map.naver.com/p?p=7MqjOmz01aCwWAq4QWi9FQ,-127,34,80,Float)를 비교했다.
- 차고 석재 기단 위에 4개 층의 두 열 창과 세 돌출 기둥을 배치했다. 두 날개의 좁은 창과 안으로 들어간 창, 계단 방향으로 돌아가는 세 열의 창을 지붕 외곽선에 맞췄다. 창 상부 환기창, 인방, 창대, 지붕 턱과 관목을 별도 형상으로 표현했다.
- 차고 기준 중앙부 상단 22.69 m, 창 간격 3.64 m, 날개 창 간격 3.47 m는 사진 비례 추정치다. 서쪽 끝은 지도상의 좁은 폭에 맞춰 창 사이를 압축했다. 나무에 가린 하층 창, 옥상 내부, 후면과 실내는 확인되지 않았다.
- 비교용 브라우저에서만 수직 화각 80도와 보행 카메라의 시선 높이 보정을 적용했다. 기본 게임 카메라 설정은 유지했다. 테스트에서는 상층 창 개수와 층별 정렬, 주차장 중심선 및 계단 모서리의 유리 패널을 검사한다.

### 법후 주차장 양쪽의 소나무

- 장소·방면정보를 끈 네이버 거리뷰에서 [석주 뒤 새순](https://map.naver.com/p?p=naQNPPEIWf3OK0mFXD58pA,-116,25,31,Float), [안내도 뒤 수관](https://map.naver.com/p?p=naQNPPEIWf3OK0mFXD58pA,169,24,31,Float), [교내에서 바라본 석주](https://map.naver.com/p?p=jYQvQBxJCbLca6KFFGKgkA,-92,19,31,Float), [방지턱 바깥쪽](https://map.naver.com/p?p=9DLRFTCeE-zr4MmzGT69yw,-161,16,31,Float)을 대조했다.
- 석주 쪽으로 낮게 뻗은 연두색 가지, 뒤쪽의 짙은 잎, 안내도 뒤의 겹친 줄기와 가지 틈을 표현했다. 전경 5그루는 그리기와 보행 충돌에 동일 좌표를 쓴다. 뒤 5그루는 기존 법후 수목 좌표와 충돌을 유지했다. 수량, 가지 길이, 서쪽 석주 위치와 높이는 사진에 맞춘 추정이다.
- 솔잎 묶음은 가지에 고정한 교차 면 두 장에 81번 재질의 스타일 2를 적용한다. 줄기와 가지 포함 10그루가 19,540개 삼각형이다. 게임 내 출입구 폭 안에서 잎을 그릴 면의 가장 낮은 꼭짓점은 지면 위 약 2.76 m다. 이 값은 실측 통과 높이를 뜻하지 않는다.

### 법후 방지턱 경고판과 서측 보도

- 장소·방면정보를 끈 [북악산로에서 교내 방향](https://map.naver.com/p?p=9DLRFTCeE-zr4MmzGT69yw,-159,-8,80,Float), [보도 쪽](https://map.naver.com/p?p=dnli5RJesNt4EJ0TpX8yJw,-115,-5,80,Float), [교내에서 바깥 방향](https://map.naver.com/p?p=jYQvQBxJCbLca6KFFGKgkA,-66,0,80,Float)을 비교했다. [담장 정면](https://map.naver.com/p?p=9DLRFTCeE-zr4MmzGT69yw,-132,3,80,Float)과 [옆면](https://map.naver.com/p?p=dnli5RJesNt4EJ0TpX8yJw,-86,8,80,Float)도 확인했다.
- 두 카메라에서 표지판 중심과 지주 하단을 향하는 시선을 수평면에 투영했다. 법후 좌표계에서 추정한 지주 하단은 약 (-5.58, -1.01) m다. 턱과 화분 사이에 맞춰 (-5.46, -0.86) m에 세웠다. 바깥쪽에서 보이는 삼각형의 둥근 모서리, 은색 테와 적색 띠, 노란 바탕, 검은 방지턱 그림, 뒷면과 고정대를 분리했다.
- 높은 화분 두 개와 낮은 화분 한 개, 보도 뒤의 돌담과 식재를 배치했다. 화분 위치에 있던 빨간 유도봉 두 개는 거리뷰에서 보이지 않아 제거했다. 서측 보행 높이를 포장에 맞추고 점자블록을 따라 반경 21 cm의 보행자가 지나갈 공간을 검사한다.
- 화분과 담장의 크기, 가려진 경사면의 식재는 추정했다. 더 안쪽 종암동 방향의 흰 안내판, 경사로 노면, 가로등과 보도 가장자리 형태는 추가 대조가 필요하다.

### 법후 북악산로 서쪽 보도와 안내판

- 네이버 거리뷰 장소·방면정보를 끄고 [법후 보도](https://map.naver.com/p?p=dnli5RJesNt4EJ0TpX8yJw,-85,13,16,Float)와 [횡단보도](https://map.naver.com/p?p=9DLRFTCeE-zr4MmzGT69yw,-107,16,16,Float)에서 한영 안내판과 진입금지 표지를 읽었다. [도로 반대편](https://map.naver.com/p?p=0oxneAW4_X24hzirLNHK4w,73,-9,80,Float)에서 본 가로등에는 30 제한 표지와 방지턱 표지가 달려 있다. 영문 기숙사 이름 일부는 가지에 가려져 University Dormitory로 추정했고 교표는 단순화했다.
- [방지턱](https://map.naver.com/p?p=eRp32jZjW5MdAcmXzk4IQQ,-105,3,80,Float)에서 [상부 경사](https://map.naver.com/p?p=wm2sXLV-EfIxxupc1OXIDA,73,-9,80,Float)까지 보도와 난간, 황색 차선, 적색 포장, 마름모와 배수로를 지형에 맞췄다. 방지턱의 높이 8.8 cm와 폭, 식재는 사진 비례로 추정했다.
- 2026-09-22 10:39:11–19 촬영된 14개 파노라마의 상대 높이 차 8.67 m를 맵의 북악산로에 맞춰 보간한다. 게임 지면과 카메라 고도 기준의 차이를 25.74 m로 잡았다. 비교한 14개 위치에서 최대 오차는 약 17 cm다. 이는 지면 실측과의 오차가 아니다. 양쪽 보도와 각 차로의 통행, 표지·가드레일 충돌, 한영 표지 렌더링 입력을 검사한다.

### 정문 차도와 양측 횡단보도

- 장소·방면정보를 끈 [정문](https://map.naver.com/p?p=8Py5zYD-uS0FS6_6eJGEKw,-34.72,0.46,80,Float), [출차 방향](https://map.naver.com/p?p=UY9r-Thrl-Wr8H4-2jkWDA,-60,-22,80,Float), [근접 노면](https://map.naver.com/p?p=ywW8pM88iFfgqwk2XNX7KA,-36,-42,80,Float), [진입부](https://map.naver.com/p?p=igt4hG-59whMOvk2q5Lh5w,-42,-28,80,Float)에서 황색 분기, 희미해지는 흰 차선, 짧은 회전 유도선과 입구 글자를 확인했다.
- 시 도색 데이터에서 이 구간의 선 7개만 교체했다. 횡단보도는 조사 다각형과 방향별 9줄을 유지하고 바탕은 적색 아스팔트, 화살표와 줄은 도로 페인트로 변경했다. 포장면의 높이는 게임 지형 기준으로 차도 17.8 cm, 횡단보도 24.4 cm, 중앙 보도 28.6 cm다. 카메라 위치와 실측 지면의 차이, 균열과 마모의 세부 모양, 도색 색상과 글자 비례는 추정이다.

### 정문 삼각 교통섬

- [서쪽 횡단보도에서 차도 방향](https://map.naver.com/p?p=8Py5zYD-uS0FS6_6eJGEKw,127,-33,80,Float), [서쪽 출구](https://map.naver.com/p?p=UY9r-Thrl-Wr8H4-2jkWDA,-153,-30,80,Float), [반대쪽 차로](https://map.naver.com/p?p=TFSIjm9PmItRo6BPYW-Bmg,83,-23,80,Float)를 대조해 둥근 모서리, 연석 이음, 관목 바깥의 마른 풀과 황색 사선을 배치했다. 서쪽 좌회전 화살표 꼬리가 황색선과 겹쳐 차로 안으로 88 cm 옮겼다.
- [동쪽 진입로](https://map.naver.com/p?p=i8Ht3nmoilfNT3xzzHr76g,78,-22,80,Float)와 [도로 쪽 시점](https://map.naver.com/p?p=H-8l6FhcOJx42eT8oRYxpA,-13,-9,80,Float)에서 버스 통행금지와 유턴금지 표지가 하나의 기둥에 달린 형태를 확인했다. 두 교통섬의 경계, 관목 수·높이, 표지 크기·위치와 사선 간격은 사진과 기존 차선 좌표를 바탕으로 추정했다.
- 교통섬 내부 세 위치의 진입 차단과 양옆 네 경로에서 차량 전체 폭이 들어가는지 각 13개 위치에서 검사한다. 실제 주행 궤적과 실측 간격을 검증한 것은 아니다.

### 정문 바깥쪽 보도와 녹지

- [서쪽 담장](https://map.naver.com/p?p=ywW8pM88iFfgqwk2XNX7KA,-122,2,80,Float), [안쪽 횡단보도 방향](https://map.naver.com/p?p=ywW8pM88iFfgqwk2XNX7KA,-80,-4,80,Float), [동쪽 담장](https://map.naver.com/p?p=ZGka8dZP3pfp5jGTEKHtcw,82,-2,80,Float)을 대조했다. 기존 서쪽 담장 경로를 보정하고 동쪽 경로를 별도로 작성했다. 회색 보도블록, 점형·선형 유도블록, 황색 띠가 달린 스테인리스 난간과 녹색 철책, 관목과 소나무 군락을 지형 위에 배치했다.
- 모서리와 차도 경계는 조사된 횡단보도의 끝점에서 보도 쪽으로 보간했다. 보행 높이와 벽·난간 충돌은 같은 단면을 사용한다. 보도와 보도 사이 차도에 겹쳐 보이던 어두운 도로 조각도 정리했다. 식재의 수, 높이와 수종, 석재 줄눈, 난간 길이는 현장 실측값이 아니다.

### 정문 경고 표지와 고도 대조

- [진입 차로에서 본 경고판](https://map.naver.com/p?p=i8Ht3nmoilfNT3xzzHr76g,-53,-6,23,Float)은 2025년 11월 촬영본이다. [횡단보도 반대편](https://map.naver.com/p?p=tSv9RV0MX6bKLv7g60rIAA,-16,-1,23,Float)과 [정면](https://map.naver.com/p?p=igt4hG-59whMOvk2q5Lh5w,-36,-3,23,Float)의 2026년 9월 촬영본에도 같은 경고판이 보인다. 삼각 횡단보도 픽토그램과 두 줄짜리 ‘속도를 줄이시오’ 문구를 재구성했다. 기존 A064의 02-0000185076에 달린 버스·유턴 금지 표지는 차량 진행 방향을 향하도록 돌리고 중복 생성하던 표지를 제거했다.
- 주변 파노라마 14개 위치를 대조했다. 이 가운데 2026년 9월 22일 11시 39분 10초 서쪽 횡단보도 앞(8Py5)과 14초 도로 중앙(igt4)의 카메라 고도는 각각 48.22 m와 47.15 m다. 같은 좌표의 게임 지형은 약 22.15 m와 21.12 m로 두 지점의 상대 높이 차가 카메라 기준 1.07 m, 게임 기준 1.03 m다. 이 구간의 기존 경사를 유지했다. 촬영 일시와 위치가 다른 진입 차로와 중앙광장 등 나머지 지점에는 이 차이를 일괄 적용하지 않았다.

### 정문 노면의 밝기와 식재 그림자

- [서쪽 횡단보도](https://map.naver.com/p?p=8Py5zYD-uS0FS6_6eJGEKw,-34.72,0.46,80,Float)와 뒤쪽 [교통섬](https://map.naver.com/p?p=8Py5zYD-uS0FS6_6eJGEKw,127,-33,80,Float)의 밝기와 마모를 비교했다. 정문용 아스팔트와 도색을 분리해 기존 노면 텍스처의 대비, 회색 골재, 적색 피복 위 흰 페인트가 떨어져 나간 부분과 주행 흔적을 조정했다.
- 같은 방향에서 낮 조명과 비교용 카메라 높이 2.26 m로 렌더링했다. 두 이미지를 600×380으로 맞춘 뒤 ImageMagick Gray에서 잰 0~255 평균은 아스팔트(80×16, 좌상단 244,306)가 거리뷰 158.76, 변경 전 183.14, 변경 후 159.01이었다. 횡단보도(140×39, 193,228)는 차례로 170.49, 186.98, 169.75였다. 표본은 이 장면의 밝기 조정용이며 픽셀·광원이나 카메라 내부 파라미터의 일치를 입증하지 않는다.
- 정문의 담장·난간·수목과 교통섬의 관목을 그림자 계산에 포함했다. 가로등 기둥과 쌍등은 원거리 그림자 맵의 한 칸보다 얇아 게임의 태양 방향을 따라 바닥에 별도로 투영한다. 실제 촬영 때의 태양 방향과 다르다. 빠른 품질·야간·비행에서는 기존 직사광 그림자 설정을 따른다.

### 정문 안쪽 일방통행과 광장 경계

- 네이버 거리뷰 장소·방면정보를 끄고 [진입부](https://map.naver.com/p?p=ZGka8dZP3pfp5jGTEKHtcw,-57,-7,80,Float), [동쪽 파라솔](https://map.naver.com/p?p=aMrZqq7UpxtSKgwgd2iDXA,-123,-9,80,Float), [광장에서 돌아본 난간](https://map.naver.com/p?p=bQXMsnYc4p6_zldektuYzA,-143,-9,80,Float), [서쪽 출구](https://map.naver.com/p?p=ywW8pM88iFfgqwk2XNX7KA,-42,-3,80,Float)를 대조했다. 비교 카메라 높이는 2.26 m, 시야각은 80°다.
- 지도 보행로와 진입 차로가 만나는 지점에 붉은 횡단면을 두었다. 양쪽 차로의 일방통행 글씨와 화살표, 정문 문턱 철판, 난간의 꺾임, 중앙 화분 6개와 주황색 콘 2개, 양쪽 큰 화분, 자주색 파라솔, 보행부의 헤링본 벽돌과 돌 띠를 모델링했다. 화분 수와 간격, 횡단면 폭 3.36 m, 차로 대비 단차 4.2 cm, 석재 띠 폭과 벽돌 크기는 사진과 지도에서 추정했다. 파라솔과 석주는 게임의 태양 방향에 맞춰 그림자를 투영한다.
- 차량이 양쪽 차로를 각각 19.5 m 진행하고 보행자가 동서 횡단보도를 건너는지 이동 로직으로 검사한다. 난간과 화분, 콘, 파라솔 기둥의 충돌 범위는 렌더링 좌표와 공유한다. 난간 뒤 수목의 밀도, 건물과 철문 색, 촬영 시점의 일조는 거리뷰와 차이가 남는다.

### 정문 석주·아치와 접힌 철문

- 장소·방면정보를 끄고 시야각 36°로 [서쪽 아치](https://map.naver.com/p?p=ywW8pM88iFfgqwk2XNX7KA,-5,7,36,Float), [정문에서 동쪽 철문](https://map.naver.com/p?p=8Py5zYD-uS0FS6_6eJGEKw,10,3,36,Float), [동쪽 석주 앞](https://map.naver.com/p?p=ZGka8dZP3pfp5jGTEKHtcw,-130,5,36,Float), [파라솔 뒤](https://map.naver.com/p?p=aMrZqq7UpxtSKgwgd2iDXA,-153,5,36,Float)를 확대했다. 시점은 지도 좌표 기반이며 카메라 높이는 비교용 2.26 m다.
- 석주를 포장면 위로 올리고 서로 다른 돌출 깊이의 석재를 쌓았다. 안쪽과 바깥쪽 탑 높이 7.32 m와 5.56 m, 큰 문짝과 작은 문짝 길이 3.92 m와 1.48 m는 화면 비율을 참고한 추정치다. 네 철문 끝까지 충돌 범위를 연장했다. 꼭대기에서 살짝 각이 지는 두 원호, 아치 안쪽 돌림띠, 모서리 부벽과 박공을 구현했다. 밝은 면과 그늘진 면은 기준 사진에 맞춰 방향별 명암을 보정한 것이며 실제 일조 시뮬레이션에는 차이가 있다.
- 석재 조각은 재질별로 묶었다. 테스트에서 모델에 광선을 쏴 통로 3개와 양쪽 아치 천장, 철문 끝을 검사하고 이동 엔진에서 세 통로를 각각 7 m 걸었다. 남은 차이에는 문주와 길의 상대 위치, 호랑이 머리 부조의 세부 조각, 사진의 시선 높이와 주변 건물이 있다.

### 정문 중앙의 화분

[도로에서 바라본 정문](https://map.naver.com/p?p=igt4hG-59whMOvk2q5Lh5w,-54.62,-2.6,21,Float)을 21°로 확대해 네 화분의 둥근 테두리, 점점 좁아지는 받침과 가운데 통로를 확인했다. 캠퍼스 지면에 묻혀 있던 화분을 벽돌 포장면에 세우고 짙은 속잎과 바깥 잎을 나눠 그렸다. 화분 반지름 약 0.58 m와 통로 위치는 추정치다. 화분 안으로 걸어 들어가지 못하는지, 중앙과 좌우 0.35 m의 평행한 세 경로에서 각각 8.8 m 걸을 수 있는지 확인한다.

### 정문 서쪽 진입금지 표지와 출차선

- 장소·방면정보를 끄고 시야각 36°에서 [도로 앞](https://map.naver.com/p?p=igt4hG-59whMOvk2q5Lh5w,-75,-5,36,Float), [출구 차로](https://map.naver.com/p?p=tSv9RV0MX6bKLv7g60rIAA,-69,-4,36,Float), [서쪽 횡단보도](https://map.naver.com/p?p=8Py5zYD-uS0FS6_6eJGEKw,47,-10,36,Float), [교내 방향](https://map.naver.com/p?p=ywW8pM88iFfgqwk2XNX7KA,68,-7,36,Float)을 확인했다. 흰 띠 안의 ‘진입금지’ 네 글자와 후면 철판, 가로 고정대 두 개, 얇은 기둥을 다시 만들었다. 기존 표지 셀 80은 중복 생성하지 않는다.
- 파노라마 중심 대비 원판 중심의 가로 변위를 반영해 네 시선의 방위각을 각각 −73.91°, −62.46°, 47.10°, 66.41°로 추정했다. 각 광선까지 수직 거리 제곱합이 최소가 되는 지점은 월드 (−115.75, 176.98) 부근이다. 캠퍼스 좌표 (−4.16, −14.79)에 지주와 충돌을 배치했다. 네 광선과의 잔차가 0.25 m 이내라는 테스트는 이 관측들의 일관성을 검사한다. 실제 측량 오차를 뜻하지 않는다.
- 표지와 보도 가장자리의 간격에 맞춰 서측 연석의 곡선을 조정하고, 안쪽 출차 차로의 좌회전 화살표와 정지선을 추가했다. 원판 지름 약 0.81 m, 중심 높이 1.84 m와 정지선 길이 등은 사진상 비율을 이용한 추정치다. 시간대별 일조와 주변 상가, 세부 포장 균열은 차이가 남는다.

### 정문 안내도와 백주년기념관 사이의 출입 차로

- 2026년 9월 22일 네이버 거리뷰에서 장소·방면정보를 끄고 [진입부](https://map.naver.com/p?p=Lx9YdINc7KIp_1qmMCz_9g,52,-6,80,Float), [차단기 전면](https://map.naver.com/p?p=ivN-lJiHkIzI3QkBau-LrQ,39,-7,80,Float), [반대편](https://map.naver.com/p?p=-o1_vUOBJUNvaLkrH7qXGw,-140,-7,80,Float), [일방통행 표시](https://map.naver.com/p?p=BP9rFg6Ijx3ICiNXTMrm0Q,41,-5,80,Float), [회랑 옆 난간](https://map.naver.com/p?p=wYr40mgfKnXnYLh3xsdPJg,35,-7,80,Float)을 확인했다.
- 끊겨 있던 캠퍼스 u=49.35~101.01 구간에 두 차로와 보도를 연결했다. 경영대 쪽으로 갈수록 차로 폭이 줄어든다. 중앙 목재 화분 15개와 광장 쪽 낮은 화분 6개, 세 안전섬, 올라간 차단봉 2개, 청록색 부스, 정지선과 배수구를 배치했다. 간격과 크기, 구체적인 개수는 사진 기반 추정이다. 관찰 시점은 `?view=ku-plaza-drive`, `?view=ku-museum-drive`다.
- 이전 주행 검사의 중심선과 계단 접근선은 새 화분 및 부스를 지난다. 두 차로를 따로 주행하고 부스 뒤로 걸어서 동쪽 계단에 접근하도록 경로를 갱신했다. 화분과 부스의 충돌, 양쪽 난간 통과 차단, 기존 백주년기념관 정산소 앞까지의 주행도 검사한다.
- 진입부부터 회랑 방향까지 거리뷰 카메라의 고도 변화는 작지만, 맵의 중앙광장 동쪽 계단 상단과 기념관 앞 지형에는 약 4.52 m 차이가 있다. 계단과 현관 높이는 유지하고 차단기 뒤 23.25 m에 높이 차를 분산했다. 시작과 끝 1.5 m씩 경사를 점진적으로 바꾸며, 양쪽 차로에서 25 cm 간격으로 최대 경사 21% 미만과 역경사 유무를 검사한다. 게임 내 연결을 위한 보정으로 실제 측량값과 차이가 남는다.
