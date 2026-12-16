# 본관 잔디와 경영대 방면

로컬 서버에서 아래 경로를 연다. 본관 양옆과 중앙의 길은 2025년 12월 촬영분, 벤치와 도로의 녹음은 2026년 9월 촬영분을 참고했다. 게임에서는 수목이 잎을 유지하는 계절로 통일했다.

| 게임 경로 | 관찰 기준 |
| --- | --- |
| `?view=ku-hall-left`, `?view=ku-hall-axis`, `?view=ku-hall-right` | [본관 전면](https://map.naver.com/p?c=17,0,0,0,adh&p=xwkvI_l-XSKohih01p3McQ,90.26,-13.94,80,Float)에서 정문 쪽으로 본 삼각형 잔디와 갈림길 |
| `?view=ku-hall-benches` | [잔디 횡단로](https://map.naver.com/p?c=17,0,0,0,adh&p=wZ_s3-7vbLyLtVmXinGttQ,52.92,-2.09,80,Float)의 나무와 석재 벤치 |
| `?view=ku-hall-drive`, `?view=ku-hall-bend` | [본관 아래](https://map.naver.com/p?c=17,0,0,0,adh&p=PXT8lcGBapfjPJKoQdXi1g,39.38,-4.84,80,Float)와 [동쪽 교차로](https://map.naver.com/p?c=17,0,0,0,adh&p=5eIjl3qSmFX3N94HaPuHPA,40,-5,80,Float)의 등주, 흰 횡단보도, 흑황색 방지턱 |
| `?view=ku-hall-tiger`, `?view=ku-tiger-south` | [호상 앞](https://map.naver.com/p?c=17,0,0,0,adh&p=HpcJLFHeojH_XPPYrVHeRg,168.75,-15.77,80,Float)의 황백색 방지턱과 벽돌 보도 |
| `?view=ku-hall-library`, `?view=ku-centennial-rear`, `?view=ku-hall-wood` | [후문](https://map.naver.com/p?c=17,0,0,0,adh&p=ZaGsj5FQ3wygbIkuznNVog,130,-5,80,Float)과 [반대편 목재 계단](https://map.naver.com/p?c=17,0,0,0,adh&p=BxLHtsqPheqxrWaSV6veOA,290,-5,80,Float) |
| `?view=ku-hall-business` | [경영대 방면](https://map.naver.com/p?c=17,0,0,0,adh&p=ki1nlQRw8dS6uPDGQ0WXmQ,42.19,7.7,80,Float)과 [카카오 로드뷰 역방향](https://map.kakao.com/link/roadview/37.58979,127.03387) |

서관의 `?view=ku-west-wood`는 별도 계단이다. 백주년기념관 건너편은 OSM 787353488 원본을 보존하고 렌더와 보행에 사용하는 첫 지점, 마감, 폭, 난간만 조정했다. 지형의 도로 횡경사와 종단경사는 추정치다. 수목, 등주와 시설물 간격, 색, 노면 마모, 계단 단수는 실측하지 않았다. 방지턱은 표면 도색으로 표현했다. 이 변경에는 건물 내부와 모든 층의 개별 개구부에 대한 현장 대조가 포함되지 않는다.

검증은 `node --test scripts/verify-ku-{footways,main-lawn,forest,plaza-fountain}.mjs`로 실행한다.

## 본관 현관과 중앙탑

[중앙탑](https://map.naver.com/p?c=17,0,0,0,adh&p=xwkvI_l-XSKohih01p3McQ,-45,24,80,Float), [현관 옆](https://map.naver.com/p?c=17,0,0,0,adh&p=P9QLWIoc5lFf4YaZr8QxLQ,30,6,80,Float), [동측 소나무](https://map.naver.com/p?c=17,0,0,0,adh&p=ckKfDCBZ1IYSYui4DwbGvQ,-82,14,80,Float)를 보고 석재 줄눈, 두 층의 계단, 창살과 아치, 돌출 장식과 화단을 모델링했다. 계단 단수와 폭, 문까지의 깊이는 사진에서 추정했다. 게임에서는 `?view=ku-hall-entry`와 `?view=ku-hall-tower`로 확인한다.

보행 경로 검사는 `scripts/verify-ku-approach.mjs`를 포함한다. 상부 보도 중앙에 가까운 v=126.8m를 지나며, 기존 경로가 가로지르던 계단 옆 석벽과 보도는 구분한다. 개별 계단의 왕복 통행, 석벽 충돌, 현관 단차는 `scripts/verify-ku-main-lawn.mjs`에서 따로 확인한다.

## 호상과 백주년기념관 서쪽

[안내석](https://map.naver.com/p?c=17,0,0,0,adh&p=E1VJ2SJvYjOmHXAn1LH0YQ,-7,-14,80,Float), [석축](https://map.naver.com/p?c=17,0,0,0,adh&p=-gMtJE7MppyTqNaig9vpOA,-12,-5,80,Float), [기단](https://map.naver.com/p?c=17,0,0,0,adh&p=HpcJLFHeojH_XPPYrVHeRg,-31,-5,80,Float), [계단](https://map.naver.com/p?c=17,0,0,0,adh&p=CbiPz1Os_-DryVWmOwLFcA,-54,-5,80,Float)에서 지구본까지의 시선을 캠퍼스 좌표계에 투영했다. 화면상의 지구본 중심과 추정 화각으로 얻은 교점은 u=87.5m, v=142.5m 부근이다. 카메라 높이, 석축 높이와 환기구 폭, 수목 위치는 추정치다. 안내석의 글자는 판독하지 못해 줄 배치만 표현했다.

게임에서 `?view=ku-tiger-marker`, `?view=ku-tiger-approach`, `?view=ku-tiger-road`, `?view=ku-tiger-statue`, `?view=ku-tiger-statue-profile`로 확인한다. [백주년기념관 서쪽 통로](https://map.naver.com/p?c=17,0,0,0,adh&p=HpcJLFHeojH_XPPYrVHeRg,120,-5,80,Float)와 수림은 `?view=ku-tiger-wing`에서 본다.

[후문 보행자 표지](https://map.naver.com/p?c=17,0,0,0,adh&p=BxLHtsqPheqxrWaSV6veOA,108,-11,80,Float)는 `?view=ku-hall-slow`, [우회전 금지 표지와 반사경](https://map.naver.com/p?c=17,0,0,0,adh&p=gT2r1m9ZnO6GzI5qzY65Kw,95,-11,80,Float)은 `?view=ku-hall-turn`에서 비교한다. 후문 표지의 하단 작은 글씨는 미판독 상태다. 반사경은 고정 재질을 사용해 실제 차량을 비추지 않는다.

## 상부 잔디 산책로와 동상

[서측 대각선 길](https://map.naver.com/p?c=17,0,0,0,adh&p=AihEtYwo3wO6c8M72-Ku-A,53,-10,80,Float), [한 지점 위](https://map.naver.com/p?c=17,0,0,0,adh&p=1YCAeVvcT36enUteFae0uA,89,-10,80,Float), [서측 나무 아래](https://map.naver.com/p?c=17,0,0,0,adh&p=JibKRyPzgoS2pLmoz6V5Nw,40,-6,80,Float), [잔디 내리막](https://map.naver.com/p?c=17,0,0,0,adh&p=Hp5Bcoz5-FR-yGx4wJAzrw,31,-6,80,Float)과 [동측 대각선 길](https://map.naver.com/p?c=17,0,0,0,adh&p=raNATPG1QiRyLJ0iSaoD8g,192,-10,80,Float)에서 동상의 위치와 크기를 추정했다. 2025년 12월과 2026년 9월 사진의 잎과 잔디 상태가 달라 게임은 녹음이 있는 계절로 맞췄다.

`?view=ku-hall-statue`는 본관에서 내려가는 사선 길, `?view=ku-hall-statue-front`는 잔디에서 올려다보는 별도 시점이다. 기단 중앙은 캠퍼스 좌표 (2.35, 167.25) 부근이다. 동상은 원거리에서 보이는 정장과 자세를 토대로 모델링했다. 얼굴, 손, 기단의 작은 명판은 세부 판독이 불가능했다. [동측 진입로](https://map.naver.com/p?c=17,0,0,0,adh&p=wCr2ZAZbUwV41nrdLonkXQ,225,-10,80,Float)와 `?view=ku-hall-east-seats`에서 두 벤치의 마감 차이를 확인할 수 있다. 상부 지형의 표고와 배수구 위치, 그림자의 범위는 추정치다.

## 본관 창호와 측면 출입구

[서측에서 본 중앙탑](https://map.naver.com/p?c=17,0,0,0,adh&p=1YCAeVvcT36enUteFae0uA,-26,17,80,Float)과 [동쪽 날개](https://map.naver.com/p?c=17,0,0,0,adh&p=ckKfDCBZ1IYSYui4DwbGvQ,-38,23,80,Float)를 기준으로 양쪽 긴 벽의 1·2·3·2·1 배열과 중앙탑의 사각창과 아치창을 구분했다. [서쪽 박공](https://map.naver.com/p?c=17,0,0,0,adh&p=hfmbOyis_lpWOgXm9VN5AA,-32,20,80,Float)과 [동쪽 박공](https://map.naver.com/p?c=17,0,0,0,adh&p=6wa3iYKN6nSma9NaknjhFg,-80,20,80,Float)의 다락창과 2층의 양끝 좁은 창을 포함했다. 각 면의 창 개수와 유리 깊이는 `scripts/verify-ku-hall-windows.mjs`로 검사한다.

[동측 출입구](https://map.naver.com/p?c=17,0,0,0,adh&p=AF2c8nHY_aWlXp42TpRD1A,242,10,80,Float)와 [서측 출입구](https://map.naver.com/p?c=17,0,0,0,adh&p=puMFSaa7-s6TJ4qNnEMrZg,6,-8,80,Float)는 접근로, 방범창, 아치, 계단과 등을 모델링했다. 서측 촬영 지점은 지도상 u=-38.0m로 게임 외벽 안쪽에 해당한다. 게임의 관측 지점은 서쪽으로 8.4m 옮겼다. 기단 높이와 석재의 색상, 새시 깊이, 문 안쪽의 형태는 추정치다. 출입구 안쪽 공간은 구현하지 않았다.

게임에서는 `ku-hall-west-view`, `ku-hall-wing`, `ku-hall-west-gable`, `ku-hall-east-gable`, `ku-hall-west-door`, `ku-hall-east-door`를 각각 `?view=` 뒤에 붙인다.

## 동측 출입구 맞은편 석조 부속 건물

[정면](https://map.naver.com/p?c=17,0,0,0,adh&p=WFQUGYtpnQe6XVsa7fHh0g,319,1,80,Float), [낮은 지붕 아래 창 네 개](https://map.naver.com/p?c=17,0,0,0,adh&p=lu3viWsfUEvCB8vDLMteQA,312,7,80,Float), [옆에서 본 갈림길](https://map.naver.com/p?c=17,0,0,0,adh&p=XPeKJw4HgSoBrKV5rpMrgw,23,-7,80,Float)을 장소·방면정보 없이 대조했다. 게임에서 `ku-main-service-stone`, `ku-main-service-arch`, `ku-main-service-bend` 순서로 확인할 수 있다.

박공 아래 두 창과 낮은 동 네 창에 창살과 후퇴한 유리를 넣었다. 박공 위쪽의 작은 뾰족창과 출입구의 여러 겹 석재 테두리를 분리했다. 아치 안쪽 오른편의 녹색 물체는 용도를 식별할 수 없어 색과 윤곽만 표현했다. 지붕 높이, 수림 위치와 포장 전환선은 관측 비율로 추정했다. 수목과 등주 충돌, 유리 깊이는 `scripts/verify-ku-service-stone.mjs`에서 검사한다. 다람쥐길은 `scripts/verify-ku-forest.mjs`로 양방향 통행을 확인한다.

## 백주년기념관 맞은편 목재 계단

[계단참과 벤치](https://map.naver.com/p?c=17,0,0,0,adh&p=BxLHtsqPheqxrWaSV6veOA,324,-15,80,Float)와 [횡단보도 쪽에서 본 계단](https://map.naver.com/p?c=17,0,0,0,adh&p=0qowY7R2rqTKfdMoh7zt6A,344,-10,80,Float)을 대조했다. 입구 폭을 연석에 맞춰 넓히고 첫 단을 평평한 계단참으로 늘렸다. 양쪽 나무 난간과 왼쪽 등받이 벤치 사이로 보행한다. 상부는 수목에 가려진 구간이 있어 길의 방향은 OSM 787353488을 따르고 단수는 지형으로 추정한다. `ku-hall-wood`와 `ku-hall-deck`에서 확인한다.

## 경영대 삼거리

장소·방면정보를 끄고 [서쪽 진입부](https://map.naver.com/p?c=17,0,0,0,adh&p=vtuT6LSBTfY7hmNUWfuGhw,44,-8,80,Float), [횡단보도](https://map.naver.com/p?c=17,0,0,0,adh&p=LxES8o8aqLPlu8rSdczu7A,95,-9,80,Float), [소나무 모퉁이](https://map.naver.com/p?c=17,0,0,0,adh&p=biOgCEMNe7UGocjCnD-Z9A,142,-3,80,Float), [본관 내리막](https://map.naver.com/p?c=17,0,0,0,adh&p=tk90hMB39qk7GAi-xdh4QA,218,-10,80,Float)을 대조했다. `ku-hall-fork`, `ku-hall-turn`, `ku-hall-pines`, `ku-hall-downhill`에서 볼 수 있다.

[중앙도서관 방향](https://map.naver.com/p?c=17,0,0,0,adh&p=RibRbVLNGBk9LazvecUIgw,309,-7,80,Float)과 [일방통행 노면](https://map.naver.com/p?c=17,0,0,0,adh&p=tk90hMB39qk7GAi-xdh4QA,311,-9,80,Float), [검정·노랑 방지턱](https://map.naver.com/p?c=17,0,0,0,adh&p=CE7EwqvckmyxR7mbK5BWMw,313,-7,80,Float)은 `ku-hall-crossroad`, `ku-hall-oneway`, `ku-hall-hump`에 대응한다. 방지턱의 두 줄짜리 고무 모듈은 평면 노면에서 중앙까지 8.3cm 높아지는 곡면으로 모델링했다. 높이는 추정치이며 보행과 차량 접촉에 같은 단면을 쓴다. 위치, 보도 폭, 경사와 나무 높이는 영상과 주변 지형을 이용한 추정값이다. 양쪽 볼록거울은 도로와 수목의 형태를 시선 방향에 맞춰 근사한다. 실제 차량이나 보행자의 실시간 반사에는 사용할 수 없다.

`scripts/verify-ku-main-lawn.mjs`가 이 구간의 종단·횡단 경사와 나무·표지 기둥 충돌, 횡단보도 두 곳과 진입로의 양방향 보행을 검사한다.

## 중앙도서관 앞 곡선 보도

[방지턱 위쪽](https://map.naver.com/p?c=17,0,0,0,adh&p=Qf5LUYkCgRhSCo8nO3_N1g,18,5,80,Float), [곡선 보도와 맨홀](https://map.naver.com/p?c=17,0,0,0,adh&p=82ZslYVq26berSassxMJ5g,54,-8,80,Float), [은행나무와 데크](https://map.naver.com/p?c=17,0,0,0,adh&p=sfdzNJzoj6-rptQ6TmRHNA,63,-5,80,Float), [법학관 방향](https://map.naver.com/p?c=17,0,0,0,adh&p=CKH0mSnogvjgdEhRgcKFDg,320,-4,80,Float)과 역방향을 대조했다. 게임에서는 `ku-hall-library-bend`, `ku-hall-library-walk`, `ku-hall-library-road`, `ku-hall-library-return`으로 확인한다. 보도 반지름, 가로수 간격과 벤치 수는 사진에서 보이는 범위를 기준으로 추정했다.
