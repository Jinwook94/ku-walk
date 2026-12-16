# 안암학사 구관과 프런티어관 사이

[안암학사 층별 안내](https://dorm.korea.ac.kr/front/content/3)의 지상 7개 층을 기준으로 했다. 2026년 9월 네이버 거리뷰에서 장소·방면정보를 끄고 다음 방향을 확인했다.

- [남학생동 입구](https://map.naver.com/p?c=16,0,0,0,adh&p=S9iZU_zbSBGiFbpRjYS0Cw,0,10,80,Float)와 [반대편](https://map.naver.com/p?c=16,0,0,0,adh&p=S9iZU_zbSBGiFbpRjYS0Cw,155,10,80,Float)의 붉은 띠, 유리 출입문, 중앙 채광부와 양쪽 차양, 원형 기둥, 노란 띠가 둘린 차단석을 반영했다.
- [프런티어관 상층](https://map.naver.com/p?c=16,0,0,0,adh&p=fmqEc1JgLYVk2cL9sbx1-g,136.14,26.12,80,Float)과 [동쪽 모서리](https://map.naver.com/p?c=16,0,0,0,adh&p=WolPb9A1WHdP0aJ3iYnDYA,-160.68,21.47,80,Float)를 참고해 가로 창과 돌출 환기창, 수직 유리창, 외장 패널과 하부 통로를 만들었다.
- 기존 건물 외곽과 지형을 유지했다. 기둥 수와 간격, 층고, 지형 경사, 창 분할과 개폐 위치, 색상, 현판 세부와 식재는 추정했다. 차양의 채광부는 프레임만 그렸다. 구관 문은 닫혀 있고 기숙사 내부, 지하층, 관리 부스와 자전거, 경사면 아래쪽 난간은 재현하지 않았다.

게임에서 `?view=frontier-court`, `?view=frontier-passage`, `?view=frontier-east`로 확인할 수 있다. `node --experimental-strip-types --test scripts/verify-anam-frontier.mjs`가 계단길 상단에서 필로티를 통과해 구관 앞까지 왕복하고 동서 방향 통행, 기둥, 나무, 차단석, 벽과 천장 충돌을 점검한다.

## 관리동 CU와 화정체육관 연결

네이버 거리뷰의 [관리동 앞](https://map.naver.com/p?c=16,0,0,0,adh&p=1FnPl7M7VYRojCviteIYvA,30,3,30,Float), [계단과 상부 창](https://map.naver.com/p?c=16,0,0,0,adh&p=1FnPl7M7VYRojCviteIYvA,13,4,32,Float), [서쪽 도로](https://map.naver.com/p?c=16,0,0,0,adh&p=1FnPl7M7VYRojCviteIYvA,-20,3,65,Float)를 참고했다. 관리동 남측에 CU 간판과 기둥, 유리 매장, 계단과 금속 난간을 추가했다. 관리동 입구는 계단참까지만 연결된다.

게임 시점은 `?view=anam-cu`와 `?view=anam-cu-door`다. 기존 프런티어관 서측 끝과 새 계단 사이 간격이 1m 미만이어서 사진 속 차량 통행 공간을 고려해 서쪽 날개 북단을 게임에서 4.4m 줄였다. 원본 지도 데이터는 그대로다. 외부 계단 수와 높이, 파란 안내판 문구, 출입문과 가려진 부분, 실내 진열과 상품은 추정이다. 사진의 가로수, 테이블, 주변 주차 차량은 추가하지 않았다.

보행 테스트는 정문 맞은편 안암로에서 안암역, 개운사길, 안암학사 정문, 숲길 계단, 프런티어관 통로, 구관과 CU 앞을 지나 화정체육관 계단 상단까지 약 1.49km를 왕복한다. 도로 일부를 가로지르며 게임의 정적 장애물과 지형을 검사한다. 모든 골목이나 점포, 교통 상황과 실제 보행 경로를 검증하는 검사는 아니다.

## 개운사길 일주문

[정면](https://map.naver.com/p?c=16,0,0,0,adh&p=zolQQ5WtekNQUkigV9ZEBA,-31,10,30,Float), [현판과 현수막](https://map.naver.com/p?c=16,0,0,0,adh&p=zolQQ5WtekNQUkigV9ZEBA,-37,0,35,Float), [측면](https://map.naver.com/p?c=16,0,0,0,adh&p=7-wppbdu8sS0fRnTt3sqAA,-110,1,80,Float)의 2026년 9월 모습에서 일주문과 석축, 교차로의 색을 확인했다. 장소·방면정보 표기는 껐다.

기존 4m 높이의 작은 건물 중심과 방향을 기준으로 기둥 두 개와 통로, 단청, 처마와 용마루, 한자 현판, 무료 사찰 음식 안내 현수막과 주차장 표지판을 구성했다. 지붕 곡률과 크기, 단청 무늬와 글꼴은 근사치다. 주차 요금과 현수막 하단의 작은 글씨는 생략했다. 담 너머 주차장과 사찰 내부는 미구현이다.

게임 시점은 `?view=gaeunsa-gate`, `?view=gaeunsa-pillar`이다. 경로 검사에서 두 기둥 및 상부 충돌과 세 지점의 출입을 확인한다.

## 개운사길 56

[건축물 정보](https://realty.daangn.com/buildings/10137605)의 지상 4층과 [같은 주소의 두 점포](https://ijip.app/s/7nfrtnbg)를 참고했다. 네이버 거리뷰에서 장소·방면정보를 끄고 [두 점포 전면](https://map.naver.com/p?c=16,0,0,0,adh&p=zolQQ5WtekNQUkigV9ZEBA,70,5,80,Float), [편의점](https://map.naver.com/p?c=16,0,0,0,adh&p=zolQQ5WtekNQUkigV9ZEBA,48,3,36,Float), [세탁소와 현관](https://map.naver.com/p?c=16,0,0,0,adh&p=zolQQ5WtekNQUkigV9ZEBA,102,4,43,Float), [상부 창](https://map.naver.com/p?c=16,0,0,0,adh&p=zolQQ5WtekNQUkigV9ZEBA,80,42,30,Float)을 대조했다.

세로 타일과 갈색 계열의 외벽, 검은 창틀과 흰 격자창, 옥상 유리 띠, 실외기, 도로명 주소판과 유리 현관, GS25 양면 돌출간판과 청록색 차양, 진열대와 냉동고, 런드리익스프레스의 나무색 간판과 반투명 유리, 목재 바닥을 구현했다. 건물 좌표와 치수, 경사로, 출입문 개방 위치, 옆면과 후면, 가려진 간판 문구, 매대와 상품, 세탁기 수 및 실내 구조는 추정이다. 지하와 주거층 내부는 구현하지 않았다.

게임 시점은 `?view=gaeunsa-56`, `?view=gaeunsa-laundry`다. 두 매장의 출입과 내부 집기 충돌을 왕복 경로 검사에서 함께 확인한다.

## 안암학사 서쪽 차량 오르막

거리뷰에서 장소·방면정보를 끄고 [목재 계단 옆](https://map.naver.com/p?c=16,0,0,0,adh&p=WSUzQjwjfYvcChIZ3uND1w,-32.77,9.26,80,Float), [돌과 원반형 가로등](https://map.naver.com/p?c=16,0,0,0,adh&p=kDTisVle8P0SzgllXW7mrQ,-49.17,13.81,80,Float), [수목 구간](https://map.naver.com/p?c=16,0,0,0,adh&p=GmH8iFy3ZyI3pFTYB1RZrA,-27.13,17.38,80,Float), [CU 앞 방지턱](https://map.naver.com/p?c=16,0,0,0,adh&p=gXo3knOeLNXEhhbdaADbAg,-1.58,6.21,80,Float)을 비교했다.

기존 도로 중심선을 따라 아스팔트와 가장자리 흰 선, 경계석, 배수구, 자연석, 보행등, 수목과 방지턱 도색을 추가했다. 수목 종류와 위치, 돌 개수, 등 간격, 도로의 정확한 폭과 배수구 위치는 추정이다. 방지턱의 높이와 조명의 야간 광원은 반영하지 않았다. 게임에서 `?view=anam-hill`, `?view=anam-hill-turn`으로 볼 수 있다. 숲길 계단 입구에서 관리동 갈림길까지 도로 중앙 왕복 보행도 검증한다.

## 안암역에서 개운사1길로 진입하는 구간

2026년 9월 네이버 거리뷰의 장소·방면정보를 끄고 도로 중앙과 양옆에서 확인했다.

- [세한빌딩 저층부](https://map.naver.com/p?c=16,0,0,0,adh&p=wgUvvBW-0FVIgedDevV-cA,-137,14,74,Float)와 [상층부](https://map.naver.com/p?c=16,0,0,0,adh&p=wgUvvBW-0FVIgedDevV-cA,-99,39,66,Float)를 기준으로 KFC, 샤브단, 닥터민치과, 더스터디 간판을 그렸다. [건물 정보](https://realty.daangn.com/buildings/10137566)와 [더스터디 주소](https://ijip.app/s/9m9qn9ft)를 대조했다.
- [타이거빌딩 서쪽](https://map.naver.com/p?c=16,0,0,0,adh&p=wgUvvBW-0FVIgedDevV-cA,77,24,80,Float)과 [남쪽](https://map.naver.com/p?c=16,0,0,0,adh&p=SpxW_nd90lDHeABuleANow,49,33,60,Float)에서 커피빈의 목재 띠, PC 간판과 유리 곡면, 더씨 붉은 등, 모심, 놀숲, 휘트니스피플우먼, 위드치과를 확인했다. [건물 및 입점 정보](https://heyzip.kr/building/1129012500101010003)도 참고했다.
- [대학약국 사선 모서리](https://map.naver.com/p?c=16,0,0,0,adh&p=03cLmA0GPr-tZgPi7Qi6IA,-86,19,64,Float)와 [소원약국 적색 차양](https://map.naver.com/p?c=16,0,0,0,adh&p=SpxW_nd90lDHeABuleANow,110,7,65,Float)을 반영했다.

게임에서 sehan, tiger-building, daehak-pharmacy, sowon-pharmacy, gaeunsa-crossroad를 view 값으로 쓴다. 네 곳의 주출입구와 1층만 출입 가능하다. 실측 없이 추정한 부분은 층고, 창호와 간판 비례, 골목 경계, 배선, 계단, 매장 내부와 메뉴판이다. 상층 및 지하 내부, 보조 출입구, 가려진 간판과 골목 안쪽 점포, 실제 신호 주기와 차선 세부는 미완성이다.

## 개운사길 12·14

[타이거빌딩 옆 골목](https://map.naver.com/p?c=16,0,0,0,adh&p=ZEJYQbhH3YYv8gbZzAkFag,112,18,65,Float), [벽돌 외벽과 상담센터](https://map.naver.com/p?c=16,0,0,0,adh&p=ZEJYQbhH3YYv8gbZzAkFag,80,27,74,Float), [세아중식당과 팁씨 입구](https://map.naver.com/p?c=16,0,0,0,adh&p=6EMML0HsELSRNPQUc-WWgg,101,10,70,Float), [고른햇살 차양과 창호](https://map.naver.com/p?c=16,0,0,0,adh&p=6EMML0HsELSRNPQUc-WWgg,63,15,67,Float)를 참고했다. [고른햇살 주소와 메뉴](https://www.diningcode.com/profile.php?rid=7cqvGnkOWGHj)도 확인했다.

게임에서 gaeunsa-12, gaeunsa-12-table, gaeunsa-14를 view 값으로 쓴다. 1층 두 식당에서 카운터 앞까지 걷고 커피빈 사이 골목을 통과할 수 있다. 외벽 치수, 실내 테이블 수와 배치, 메뉴와 조명은 추정이다. 팁씨 입구는 외관만 있으며 지하층과 상담센터는 출입할 수 없다.

## 개운사길 서쪽 9·11

- [영보직물 정면](https://map.naver.com/p?c=16,0,0,0,adh&p=oZ7WkuQkzikto7GtflUwGw,-77,19,78,Float), [측면 세로 글자](https://map.naver.com/p?c=16,0,0,0,adh&p=wgUvvBW-0FVIgedDevV-cA,-59,17,70,Float), [안쪽 주차 공간](https://map.naver.com/p?c=16,0,0,0,adh&p=ZEJYQbhH3YYv8gbZzAkFag,-101,14,58,Float)과 [성북마을아카이브](https://archive.sb.go.kr/story/284)를 참고했다. 하부 주차 공간, 둥근 모서리와 띠창, 아치형 창, 흰 패널과 수직 명판을 구현했다. 차량은 게임의 승용차 모델로 대체했다.
- [평창식당과 등촌샤브칼국수](https://map.naver.com/p?c=16,0,0,0,adh&p=ZEJYQbhH3YYv8gbZzAkFag,-55,21,72,Float), [탑클래스 PC와 상층](https://map.naver.com/p?c=16,0,0,0,adh&p=6EMML0HsELSRNPQUc-WWgg,-103,39,61,Float), [주차장 입구](https://map.naver.com/p?c=16,0,0,0,adh&p=RigeiQX7J7RAw6YoJj1kgg,-135,26,73,Float) 및 [건물 층수와 상호](https://open.114.ai.kr/s/wbtfuqmt6y74)를 대조했다. [영업 신고 주소](https://food.issue-economy.com/restaurant/4761b6a0c9d6d38584dd9eb184f5f39b)는 평창식당이 지하 1층으로 되어 있다. 거리에서 보이는 유리문 뒤는 우선 보도 높이에 가까운 식당으로 모델링했다.
- 거리뷰에서 보이지 않는 동선은 가정했다. 개운사길 11 중앙 입구에서 같은 방향의 계단과 옆 복도를 통해 2층 식당, 3·4층 PC방에 출입할 수 있다. 계단과 좌석 수, 주방, 재질, 전선, 광고 문구는 실측하지 않았다. 영보직물 상층 내부, 개운사길 11 지하 및 5층 내부, 뒤편 부속 건물은 구현하지 않았다.

관찰 위치는 gaeunsa-9, gaeunsa-11, gaeunsa-11-north, gaeunsa-shabu, gaeunsa-pc다. verify-anam-frontier.mjs에서 양쪽 주차장과 매장 진입, 주차 차량 충돌, 계단을 통한 2~4층 출입과 지상 복귀를 검증한다.

## 개운사길 15·18

- [왕림빌딩 앞](https://map.naver.com/p?c=16,0,0,0,adh&p=RigeiQX7J7RAw6YoJj1kgg,-48,11,58,Float)과 [갈비집 출입로](https://map.naver.com/p?c=16,0,0,0,adh&p=zug12SZmvXH7giGK8t75EQ,-116,7,55,Float), [상층 외장](https://map.naver.com/p?c=16,0,0,0,adh&p=RigeiQX7J7RAw6YoJj1kgg,-91,41,65,Float)을 확인했다. [왕림빌딩 층수](https://realty.daangn.com/buildings/10137573), [GS25 뉴고대안암점](https://oncorner.co.kr/s/eh6znxhdcptl), [무등산 참숯갈비](https://www.tabling.co.kr/place/677cc75b66de5f0698748e1d)를 대조했다. 3층 띠창에 보이는 기구 필라테스와 요가 문구를 반영했다.
- [청평빌딩 정면](https://map.naver.com/p?c=16,0,0,0,adh&p=RigeiQX7J7RAw6YoJj1kgg,80,25,74,Float), [감자탕집 차양과 계단실](https://map.naver.com/p?c=16,0,0,0,adh&p=zug12SZmvXH7giGK8t75EQ,110,8,57,Float), [연두색 차양과 위층 창](https://map.naver.com/p?c=16,0,0,0,adh&p=RigeiQX7J7RAw6YoJj1kgg,49,22,52,Float)을 확인했다. [옥두헌손두부와 매스플레이트](https://www.diningcode.com/rank/서울특별시-성북구-개운사길-18), [플러스 휘트니스](https://fit.infomoa.co.kr/place/3070000-cdfh3301062004000007.html) 층 정보를 참고했다.
- 왕림빌딩 1~3층과 청평빌딩 1~4층에 걸어서 접근할 수 있다. 계단실 구조, 집기와 메뉴, 차양 치수, 건물 높이, 보도와 전선 위치는 추정했다. 왕림빌딩의 갈비집 진입로와 계단실은 게임에서 분리해 두었다. 그 위층과 지하, 건물 뒤편, 가려진 안내판과 임차 정보는 미완성이다. 관찰 위치는 gaeunsa-15, gaeunsa-18, gaeunsa-gs, gaeunsa-mass, gaeunsa-gym이다.

## 개운사길 19·22-2와 남쪽 진입로

- 네이버 거리뷰의 장소·방면정보를 끄고 [열쇠 가게와 캡틴어](https://map.naver.com/p?c=16,0,0,0,adh&p=k6_2Lknoagj3c0HKnt_URQ,-102,25,77,Float), [공카라 난간과 화단](https://map.naver.com/p?c=16,0,0,0,adh&p=k6_2Lknoagj3c0HKnt_URQ,-57,8,66,Float), [상층 창](https://map.naver.com/p?c=16,0,0,0,adh&p=k6_2Lknoagj3c0HKnt_URQ,-86,44,59,Float), [교차로 쪽 역방향](https://map.naver.com/p?c=16,0,0,0,adh&p=s7ouFML9IAc3oMJkjv4hBQ,-133,19,67,Float)을 확인했다. [건물 정보](https://realty.daangn.com/buildings/10137575)의 지상 7층을 참고했다. [캡틴어 신고 주소](https://dining.ayo.pe.kr/restaurant/91c53afcbb8374c6063ca837ef51cd7f)는 지하 1층으로 나온다. 게임에서는 거리에서 보이는 출입구를 보도 높이에 놓았고 위층 공카라에 계단을 연결했다. 실제 층별 동선은 확인하지 못했다.
- [한솥과 컴포즈커피 위 곡면 발코니](https://map.naver.com/p?c=16,0,0,0,adh&p=k6_2Lknoagj3c0HKnt_URQ,63,16,67,Float), [주차장](https://map.naver.com/p?c=16,0,0,0,adh&p=k6_2Lknoagj3c0HKnt_URQ,93,4,57,Float), [남쪽 과속방지턱](https://map.naver.com/p?c=16,0,0,0,adh&p=zug12SZmvXH7giGK8t75EQ,-3,4,80,Float)을 확인했다. [22-2 층수](https://open.114.ai.kr/s/4jvuotb4ql7r)와 [컴포즈커피 주소](https://app.passorder.co.kr/advance/028829cb-3d3e-4d7b-8fb4-821ce97bf038)를 참고했다.
- 출입구 폭과 집기, 내부 평면, 메뉴판 글씨와 그림, 외장 치수, 전주 위치와 방지턱 높이는 추정했다. 지하와 상층 주거부 내부, 뒤쪽 건물과 골목의 가려진 면은 미완성이다. 관찰 위치는 gaeunsa-19, gaeunsa-keys, gaeunsa-gong, gaeunsa-22, gaeunsa-driveway, gaeunsa-south다.

## 개운사길 27 원영스위트

- 네이버 거리뷰에서 장소·방면정보를 끄고 [남측 골목](https://map.naver.com/p?c=16,0,0,0,adh&p=s7ouFML9IAc3oMJkjv4hBQ,-39,6,32,Float), [전면 간판](https://map.naver.com/p?c=16,0,0,0,adh&p=_7gl0-4EZ72OVJEliUB8Tg,-45,3,47,Float), [출입부](https://map.naver.com/p?c=16,0,0,0,adh&p=2nIHsJsBduYKrRnhYRC8ZA,-118,6,42,Float), [돌출 간판](https://map.naver.com/p?c=16,0,0,0,adh&p=_7gl0-4EZ72OVJEliUB8Tg,-17,19,28,Float), [발코니](https://map.naver.com/p?c=16,0,0,0,adh&p=2nIHsJsBduYKrRnhYRC8ZA,-118,48,77,Float)를 대조했다.
- [건물 개요](https://juso.zzxxccvv.com/a/서울/성북구/개운사길/27)에서 높이 18.9m와 지상 6층, 지하 1층을 참고했다. [도란도란](https://www.diningcode.com/profile.php?rid=H1edtn3rZAdL)과 [타타스파이스](https://open.114.ai.kr/s/oivk63cnjbxr) 정보를 참고했다. 비비당은 거리뷰 촬영 당시의 간판을 반영했다. 인허가 기록에는 2026년 8월까지로 나와 현재 영업 여부를 보장하지 않는다.
- 1층 합판 벽은 통과할 수 없다. 지하와 2층, 3층은 걸어서 진입할 수 있다. 계단 배치, 가구, 조명, 음식 그림과 메뉴명, 층고, 보도 폭, 건물 깊이는 추정했다. 3층은 창가의 당구공 표식을 근거로 당구대를 배치했다. 현재 입점 여부와 뒤편은 확인하지 못했다. 상층 주거부는 외관만 구현했다.
- 관찰 위치는 gaeunsa-27, gaeunsa-bibi, gaeunsa-27-stair, gaeunsa-tata, gaeunsa-doran, gaeunsa-27-hall이다.

## 개운사길 28 혜인

- 장소·방면정보를 끄고 [제제집 차양과 통로](https://map.naver.com/p?c=16,0,0,0,adh&p=2nIHsJsBduYKrRnhYRC8ZA,81,-9,58,Float), [건물명과 주소판](https://map.naver.com/p?c=16,0,0,0,adh&p=2nIHsJsBduYKrRnhYRC8ZA,107,1,43,Float), [포케올데이 창과 상층 외벽](https://map.naver.com/p?c=16,0,0,0,adh&p=2nIHsJsBduYKrRnhYRC8ZA,82,42,72,Float), [남쪽 골목](https://map.naver.com/p?c=16,0,0,0,adh&p=_7gl0-4EZ72OVJEliUB8Tg,34,14,28,Float)과 [북측 주차 공간](https://map.naver.com/p?c=16,0,0,0,adh&p=2nIHsJsBduYKrRnhYRC8ZA,43,18,67,Float)을 살폈다.
- [혜인 건물 정보](https://heyzip.kr/building/1129012500100150012), [제제집](https://www.diningcode.com/profile.php?rid=BnM9lzEpBW1v), [포케올데이 안암점](https://pf.kakao.com/_tIdxnG)의 주소와 층 정보를 참고했다. 기존 5층 건물의 바닥 윤곽과 높이 15.6m를 기반으로 4층과 5층 북쪽 벽을 안으로 들였다.
- 거리에서 확인하기 어려운 통로 안쪽과 2층 계단, 집기, 뒷벽과 옆 창, 차양 문구, 음식 사진을 대신한 그림, 층별 치수는 추정했다. 상층 주거부 내부와 옆 건물 사이 설비는 미완성이다. 관찰 위치는 gaeunsa-28, gaeunsa-jeje, gaeunsa-jeje-door, gaeunsa-shutter, gaeunsa-hyein-stair, gaeunsa-poke다.

## 대흥빌딩과 개운사길 29번지 담장

- 장소·방면정보를 끈 거리뷰에서 [주차 관리실과 입구](https://map.naver.com/p?c=16,0,0,0,adh&p=EKJLMe_iMRyjjs9goH6aLg,-86,15,77,Float), [원영스위트 북측](https://map.naver.com/p?c=16,0,0,0,adh&p=2nIHsJsBduYKrRnhYRC8ZA,-79,4,66,Float), [29번지의 낮은 옹벽과 수목](https://map.naver.com/p?c=16,0,0,0,adh&p=4iOTl0Ja3L6J9NhP7hQUrA,-97,10,75,Float), [담장 출입부와 소화기](https://map.naver.com/p?c=16,0,0,0,adh&p=v1xHOLl5Z_Jt7khSXAEsWg,-131,12,58,Float)를 비교했다. 주차장 안은 걸어서 들어갈 수 있다. 담장 안의 사유지와 주택은 외부에서 보이는 부분만 표현했다.
- [이디야와 백소정](https://map.naver.com/p?c=16,0,0,0,adh&p=4iOTl0Ja3L6J9NhP7hQUrA,77,15,63,Float), [출입문과 금색 문틀](https://map.naver.com/p?c=16,0,0,0,adh&p=v1xHOLl5Z_Jt7khSXAEsWg,127,8,58,Float), [주정차 표지](https://map.naver.com/p?c=16,0,0,0,adh&p=EKJLMe_iMRyjjs9goH6aLg,77,15,79,Float), [차량과 주차 공간](https://map.naver.com/p?c=16,0,0,0,adh&p=4iOTl0Ja3L6J9NhP7hQUrA,117,11,67,Float)을 확인했다. [대흥빌딩](https://heyzip.kr/building/1129012500100150057)과 [백소정 본점](https://www.diningcode.com/profile.php?rid=9tp9zPGuIvve)의 층 정보도 참고했다.
- 기존 이디야 출입구를 유지하고 오른쪽 통로에 계단과 2층 식당을 연결했다. 계단 단수, 실내 치수와 집기, 안내 문구와 음식 그림, 차량 모델과 담장 뒤의 건물 형태는 추정했다. 3층 이상 내부는 미구현이다.
- 관찰 위치는 gaeunsa-27-parking, gaeunsa-29, gaeunsa-30, gaeunsa-30-stairs, gaeunsa-baek이다.

## 개운사길 31 상운빌딩과 32 이세돈가스

- 장소·방면정보를 끄고 [아다나케밥과 굽네](https://map.naver.com/p?c=16,0,0,0,adh&p=zLtFjVplg6az1PrP_olpog,-52,4,51,Float), [오른쪽 출입문과 CREAM 안내판](https://map.naver.com/p?c=16,0,0,0,adh&p=v5zGJzOG9hOseuHBhMfp3Q,-66,6,46,Float), [회색 벽돌과 상층 창](https://map.naver.com/p?c=16,0,0,0,adh&p=zLtFjVplg6az1PrP_olpog,-74,43,75,Float), [이세돈가스 차양과 스쿠터](https://map.naver.com/p?c=16,0,0,0,adh&p=v5zGJzOG9hOseuHBhMfp3Q,92,4,73,Float), [원통형 계단실과 옥상](https://map.naver.com/p?c=16,0,0,0,adh&p=zLtFjVplg6az1PrP_olpog,95,41,72,Float)을 비교했다.
- [상운빌딩](https://heyzip.kr/building/1129012500100150102)의 지하 1층과 지상 6층, [굽네](https://ijip.app/s/52c088kb)의 2층, [이세돈가스 건물](https://heyzip.kr/building/1129012500100150053)의 5개 층을 참고했다. 크림스터디카페는 건물 정보의 1층 표기와 거리뷰가 달라 현장 간판의 B1 ↓를 따랐다. [베이커리로컬고려대점](https://ijip.app/s/htz820yq)은 별도 점포 전면을 식별하지 못해 위치 확인이 필요하다.
- 지하와 2층의 계단 분기, 단수, 홀과 좌석, 상층 후퇴부, 작은 글씨와 메뉴, 전봇대와 보도 집기의 위치는 추정했다. 3층 이상 내부 및 이세돈가스 건물 상층 내부는 미구현이다. 관찰 위치는 gaeunsa-31, gaeunsa-kebab, gaeunsa-lobby, gaeunsa-cream, gaeunsa-pub, gaeunsa-32다.

## 개운사길 34

- 장소·방면정보를 끈 [정면](https://map.naver.com/p?c=16,0,0,0,adh&p=VRaXN1q1D_1OkUz3_DLKlQ,92,6,69,Float), [골목 쪽 세로 간판](https://map.naver.com/p?c=16,0,0,0,adh&p=umHSvwhVoFaLwxK78V5Jnw,105,-2,68,Float), [상층 징크 마감](https://map.naver.com/p?c=16,0,0,0,adh&p=VRaXN1q1D_1OkUz3_DLKlQ,92,41,73,Float)과 [샤브온당](https://www.diningcode.com/profile.php?rid=3xUvuPEBci4b), [만복식당 지하 1층 정보](https://stampeat.zzxxccvv.com/s/%EC%84%B1%EB%B6%81%EA%B5%AC-%EB%A7%8C%EB%B3%B5%EC%8B%9D%EB%8B%B9)를 참고했다.
- 정면 오른쪽 계단은 샤브온당으로 연결된다. 만복식당은 화살표가 가리키는 북쪽 골목 차양을 통해 진입한다. 계단 치수와 꺾이는 위치, 메뉴 그림, 지하 홀과 좌석 배치 및 집기는 추정했다. 관찰 위치는 gaeunsa-34, gaeunsa-34-door, gaeunsa-manbok이다.

## 34번지 맞은편 공사 구간

- 장소·방면정보를 끈 [붉은 담장과 공사장 모서리](https://map.naver.com/p?c=16,0,0,0,adh&p=VRaXN1q1D_1OkUz3_DLKlQ,-69,4,85,Float), [소화전과 전주](https://map.naver.com/p?c=16,0,0,0,adh&p=umHSvwhVoFaLwxK78V5Jnw,-93,6,89,Float), [금속 가림막](https://map.naver.com/p?c=16,0,0,0,adh&p=l8nbsV-Uobm-82QJl_USTQ,-88,6,85,Float), [북쪽 천막과 보도](https://map.naver.com/p?c=16,0,0,0,adh&p=12pN6UMEOU7Yfg4huxgxaQ,-3.2,4,78,Float)를 비교했다.
- 2026년 9월 거리뷰를 기준으로 기존 지도에서 같은 위치를 차지한 무명 4층 건물 하나를 런타임에서 제외했다. 가림막 길이와 높이, 내부 경계, 소화전 및 볼라드의 간격은 추정했다. 관찰 위치는 gaeunsa-works와 gaeunsa-screen이다.

## 2026-12-15 북측 연속 조사

아래는 서울 기준 확인일이다. 네이버 거리뷰에서 장소·방면정보를 끄고 양방향과 상층을 대조했다. 주 자료는 2026-09-22 촬영분이다. 기존 절의 미구현 기록은 그 당시 기준이며 아래 변경이 우선한다. 주소별 지적 경계와 지도 중심선, 카메라 좌표가 달라 길 양끝의 교차로와 기존 출입구를 기준으로 맞췄다.

| 북상 구간 | 서측·왼쪽 | 동측·오른쪽 및 분기 |
| --- | --- | --- |
| [안암역 북측](https://map.naver.com/p?c=16,0,0,0,adh&p=03cLmA0GPr-tZgPi7Qi6IA,0,4,80,Float)∼개운사1길∼고려대로27길 남측 접점 | 대학약국·세한 KFC·영보직물·평창식당·GS25·열쇠점과 개운사1길 유지 | 소원약국·타이거빌딩·팁씨·세아·고른햇살·매스플레이트 등 기존 건물 유지. 교차로 출구·신호는 변경하지 않았다. |
| 27∼34∼[정후 사거리](https://map.naver.com/p?c=16,0,0,0,adh&p=3ffW5XXgi54QAT3uEla29A,180,4,80,Float) | 원영·29 담장·상운·공사 가림막·동우설렁탕 유지 | 혜인·대흥·이세돈가스·샤브온당·만복·36 카페·38 썬더치킨·비야·와플앨리 유지. 보도를 막던 무명 지도 도형 제거 |
| 42-3∼[교회](https://map.naver.com/p?c=16,0,0,0,adh&p=Gc1PCiFwzTR6ExxR4U75aA,-92,13,80,Float)∼56 | 석재 건물과 [로뎀나무교회](https://www.rodemnamu.org/) 51번지, 붉은 외벽과 수평 유리띠 건물 추가 | [I’HAIR와 골목](https://map.naver.com/p?c=16,0,0,0,adh&p=LR4OZxWiNRI9H2dFKOlzIQ,88,13,80,Float)·[밀플랜비](https://map.naver.com/p?c=16,0,0,0,adh&p=Gc1PCiFwzTR6ExxR4U75aA,88,13,80,Float)·벽돌동 추가. 기존 GS25·세탁소 유지 |
| [일주문 맞은편](https://map.naver.com/p?c=16,0,0,0,adh&p=Y4lXm96Ou5vRB69PR5btYA,80,9,80,Float)∼개운사 북단 | 사찰 돌담·기와·식재 보완. 담장 안 공사장과 주차장 내부 미확인 | 승가마트·벽돌동·[REASON STORE](https://map.naver.com/p?c=16,0,0,0,adh&p=zq4jehV-hDAG0h2qfQSqyQ,80,10,80,Float)·[청색 공사망](https://map.naver.com/p?c=16,0,0,0,adh&p=nBpkarU5nP6EVHvZK6ZBrg,80,10,80,Float)·주택 추가. GS25를 통과하던 고려대로27길을 매장 북측으로 이동 |
| [승가원 언덕](https://map.naver.com/p?c=16,0,0,0,adh&p=YB8czmZA7lv3LN_sLqlhGg,0,4,80,Float)∼정문∼CU | 주택과 담장 추가. 기존 정문·경비실·숲길 계단과 차량 우회로 유지 | 승가원 측 벽돌 담장과 울타리 보완. 기존 필로티·구관·프런티어관·CU 출입부 유지 |
| [CU 서쪽](https://map.naver.com/p?c=16,0,0,0,adh&p=Ii6yrVMHIdVifgPqIJoTag,-45,8,80,Float)∼[계단](https://map.naver.com/p?c=16,0,0,0,adh&p=KsGr0hbaumpbsn1QIWZC0g,-45,5,80,Float)∼[CJ 위 교차로](https://map.naver.com/p?c=16,0,0,0,adh&p=xcz2_6hoKPH5a2w_1D8xwQ,-45,3,80,Float) | 숲 가장자리·등주·노면·연석 보완. CJ 앞 경사면 표본 2개 보정 | 기존 OSM 923278842 계단과 우회 분기 유지. 횡단부·보도 추가. CJ 쪽 일부는 2024-04-19 자료 |
| [체육관 진입](https://map.naver.com/p?c=16,0,0,0,adh&p=2noE-hfrG5RXY7jCJkOUHA,-50,6,80,Float)∼[주차장](https://map.naver.com/p?c=16,0,0,0,adh&p=y73FNHrsZSuXf-qE6XyV8w,-65,13,80,Float)∼현관 | 보행 유도선·계단 난간·상단 포장·유리 현관·캐노피·조명 추가 | 주차장 위쪽 2025-12-14 자료, [학교 안내도](https://kuhj.korea.ac.kr/kuhj/about/location.do)·[야간 전경](https://kuhj.korea.ac.kr/_res/kuhj/img/main/img_m_visual01.jpg) 비교. 차량 진입 아치와 표지 추가. 기존 지하 주차장과 현관 안쪽은 닫혀 있다. |

신규 13동은 건물 외곽과 상점 베이크를 공유한다. 미용실·밀플랜비·마트·무인점포는 출입 가능하다. 실내 깊이·가구·공사 이후 변화, 가려진 상층과 뒷면 창호, 주택 층수 일부, 체육관 현관 문 수·표지 글꼴·야간 색과 비탈길 단면은 추정이다. 간판을 판독하지 못한 출입구에는 상호를 지어 넣지 않았다. 모든 임차인과 실제 영업 여부는 미확인이다.

재현 시점은 `?view=gaeunsa-hair`, `gaeunsa-meal`, `gaeunsa-church`, `gaeunsa-mart`, `gaeunsa-reason`, `gaeunsa-wall`, `gaeunsa-return`, `hwajeong-bend`, `hwajeong-cross`, `hwajeong-arch`, `hwajeong-door`, `hwajeong-return`이다.

### 12월 15일 로컬 제작 검증

- `scripts/verify-anam-frontier.mjs`에서 안암역 동측 보도부터 프런티어 필로티·CU·체육관 현관 앞까지 편도 993.6m를 StreetMotion으로 연속 왕복했다. 서측 보도와 별도 분기, 계단·차량 우회, 폐쇄부 충돌, 신규 상점 4곳 출입, 학생 순환 경로의 역·관리동·체육관 진출입 표본을 검사했다. 학생은 계단 아래에서 회차한다.
- 하나스퀘어 수정 5192f9fd5 반영 후 보행·계단·교통·이공캠 52건, 메모리 단위 검사 10건, 타입·데이터·제작 빌드·아카이브 통과. 112MiB에서 가로·세로 각각 171,616시점의 상세 진입 및 유지 초과는 모두 0건이다. 실기기 프레임 성능은 측정하지 않았다.
- 제작 Chrome 터치 모의 환경에서 가로 1120×760 낮 18곳과 세로 820×1180 밤 7곳, 장소 선택 6회로 재진입을 확인했다. 화면 기록과 별도 재진입 검사에서 콘솔·페이지 오류 및 중단 요청을 제외한 네트워크 실패가 없었다.
- 전체 학생 검사 `verify-ku-students.mjs`는 시작점 `b19021710`과 이 작업에서 동일하게 남측 참살이길 오르막 순환로가 빠져 15/16으로 실패했다. 북측 경로를 독립 검사했고 기존 16개 기준은 유지했다.
- `verify:mobile-memory`, `verify:world-stream`, `verify:stream` 통과. 상점 스트리밍은 복구 확인 뒤 Chrome 종료 지연 경고가 있었다. 별도 화면 수집 프로세스도 촬영 후 종료가 지연되어 중단했고 재진입 6회와 오류 수집을 다시 확인했다.

## 2026-12-16 북측 골목 후속 검증

[분기·양측 필지·점포·시설 대조표](anam-lanes.md)는 12월 15일 기준이다. 안암역 1번 출구 두 약국 뒤편, 삼정빌딩 CU, 서울쌈냉면 맞은편 금쪽삼겹, 디어브레드 옆 학교 진입부, 만복식당 옆길, 고려대로27길 안쪽, 2길·승가원 언덕과 기숙사 주변의 141개 모델과 기존 19개 외관을 보완했다. 역 출구와 신호는 기존 배치를 유지했다. 실제 전 점포 수나 모든 층의 입주 현황을 확인한 수치는 아니다.

- `node --experimental-strip-types --test scripts/verify-gaeunsa-lanes.mjs`에서 경로 101개를 양 끝에서 각각 왕복했다. 게임 출입면 73곳의 문턱도 양방향으로 통과했다. 정면과 모서리 문을 분리하고 배치표·경로표가 코드에서 누락되면 실패하도록 했다.
- `verify-anam-frontier.mjs`에서 역 동측 보도부터 체육관 문 앞까지 편도 993.6m를 연속 왕복했다. 서쪽 대체로, CU 계단, 셔터 양쪽 차단과 돌아가는 길도 확인했다. 최종 골목·본선·학생·교통 119건 통과. 90초간 개운사길·학사·숲길·체육관에서 이동 차량을 각각 4·3·2·4대 확인했다.
- 상태 250건, 정후·참살이와 교통을 포함한 회귀 118건, 역 접점 21건은 해당 변경 단계에서 통과했다. 검사 집합 사이에 중복이 있다. 지형·건물 변경 후 영향 구간만 다시 검사했다. 남측 도로 목록 검사는 바뀐 북측 7개 도로를 좌표와 폭까지 별도로 대조한다.
- 타입·데이터·제작 빌드·아카이브 및 메모리 단위 검사 통과. 제작 월드 `de47f100d945da76f3d2`의 [112MiB 검사](ku-memory.md)는 가로·세로 각각 171,504시점에서 진입과 유지 초과 모두 0건이었다. 앞선 검사 중 소스가 바뀌어 버전 검증이 실패한 결과는 폐기했다. 실기기 전체 메모리 측정치는 아니다.
- 제작 Chrome에서 골목 35시점 중 같은 위치 전후 26쌍, 반대 방향 31곳과 주요 관찰 위치 15곳을 확인했다. 낮·밤, 가로·세로, 장소 재진입, 월드·상점 스트리밍, 모바일 메모리 정책과 회전 9개를 확인했다. 일부 촬영에서 이미지 저장 후 Chrome 종료 시간 초과 경고가 있었다. 경사로·수목 보완 후 해당 구간과 학교 출입구를 다시 촬영했다. 비교에 쓴 임시 카메라 중 E7·E10·E11·N1은 건물에 닿아 도로 위로 옮겨 재검사했다.

### 12월 16일 추가 검수

[경로 대조표](anam-lanes.md)의 R71은 정경관 모서리를 돌아 미디어관 앞으로 잇는다. CJ 국제관은 2024년 4월 거리뷰에서 확인한 필로티 양쪽 벽을 열고 차도와 보도, 지지 기둥 세 곳과 천장을 모델링했다. R1076의 종점을 안뜰 건너편으로 옮겼다. 실내나 기숙사 출입 권한은 재현하지 않는다. 체육관 후면과 CJ 옆길 등 15개를 추가해 총 116개 경로를 검사한다. 뒤편의 지도 기반 보행로는 차량 통행 판정에서 제외한다.

- 골목 검사 118건 통과. 양 끝에서 시작한 보행 왕복과 체육관 쪽에서 안뜰까지의 연속 보행, CJ 차로 차량 왕복, 양쪽 벽·기둥·천장 충돌을 검사했다. 포장 전 보행·교통·참살이·정후 포함 236건과 중복된다.
- 타입·데이터·제작 빌드·아카이브·메모리 단위 검사 통과. 월드 `5c79a0e35d80947bb9ee`에서 가로와 세로 각각 171,520시점의 112MiB 진입·유지 초과 0건.
- 제작 빌드에서 CJ와 정경관 주변 6시점 전후와 이동, CJ 입구·안뜰·정경관·화정체육관의 낮 가로와 밤 세로 및 장소 재진입을 확인했다. 입구 벽 중첩과 보행로 잔디를 수정하고 다시 촬영했다. 콘솔·페이지·HTTP 오류 0건. 촬영 후 Chrome 종료 시간 초과 경고가 한 차례 있었다.

### 12월 16일 서쪽 골목·역 북측·기숙사 갈림길

[주소와 거리뷰 대조표](anam-lanes.md)의 누적 확인 하한은 123개 경로, 274개 건물·외관 행, 74개 출입면이다. 일반 주택의 문은 출입면 집계에서 제외한다. 서울쌈냉면 맞은편의 주차기와 공용 출입구는 `?view=gaeunsa-parking`에서 확인한다. 주차기 접근 왕복과 설비 차단은 W5에서 별도로 검사한다.

- `?view=ilwol-door`에서 개운사길 41-3의 입구와 바 좌석을 본다. 대로의 공사 가림막은 유지하고 옆길을 막던 뒷벽을 41-1 주택 뒤로 물렸다. 제면소의 1층과 이웃 주택, 금쪽삼겹 상층·측면, 개운사2길 주차장 두 곳과 굽이의 포장을 보완했다. `?view=tiger-building`은 B1 피피엘 PC와 B2 FORCE GYM 간판, `?view=gaeunsa-86`은 동쪽 JUNG빌딩과 86-2를 확인하는 위치다.
- 골목 검사에서 144개 새 모델의 바닥 윤곽과 주변 건물의 실제 게임 다각형을 대조한다. JUNG빌딩과 86-2의 약 0.224㎡, 하우재와 60-15 서관의 약 0.013㎡ 중첩을 없앴다. 간판·처마와 모델의 실측 오차를 검사하는 수치는 아니다.
- 제작 Chrome에서 제면소는 전진·후진 키로 z 161.50 → 168.53 → 161.43까지 이동했다. 83번길의 임시 카메라 한 곳은 벽에 닿아 정지 비교에만 쓰고 실제 골목에서 다시 걸었다. 안암역·개운사길·안암학사·화정체육관 재진입과 보완 지점의 낮 가로·밤 세로를 확인했다. 페이지·콘솔·HTTP 오류는 기록되지 않았다. 일부 촬영 후 브라우저 종료 지연 경고가 있었다.
- 경계 조정 전 237건과 최종 보행·교통·학생·골목 135건은 중복된다. 최종 후보에서 동쪽 보도부터 체육관까지 편도 993.6m 연속 왕복, 각 분기 양방향, 점포 문턱, 막힌 차고·공사장과 우회를 검사했다. 타입·데이터·제작 빌드·아카이브·메모리 단위 검사 통과. 월드 `ee9cc712ced60d8c7032`, 상점 `cbd907b8c346bc706654`에서 112MiB 진입·유지 초과는 가로·세로 각 171,520시점 모두 0건이었다.
- [대조표](anam-lanes.md)의 중복을 뺀 네이버 거리뷰 링크 332개에서 촬영점 ID와 요청 방향·상하 각도를 점검했다. 최초 결과의 이동·누락 65개를 재열람한 뒤 ID 일치, 각도 차이 4° 이내와 빈 화면 여부를 확인했다. 링크 검사는 화면 속 모든 층과 시설을 판독했다는 뜻이 아니다. 상호와 주소가 상충하거나 영업 지속을 확인할 수 없는 곳은 대조표에 남겼다.

### 개운사2길 13 정정

[승가원행복마을 주소](https://open.114.ai.kr/s/mnp4xiprl4wz)와 [건축물 정보](https://heyzip.kr/building/1129012500101490010), [지도](https://map.naver.com/p?c=14140753.486034907,4521469.598608635,19,0,0,0,dh), 2026-09-22 [북측 현관](https://map.naver.com/p?c=16,0,0,0,adh&p=93_O4W8fPs3P5YsBzRmDsw,239,5,80,Float)과 [동측 담장](https://map.naver.com/p?c=16,0,0,0,adh&p=EefeZCxtFA_Kl5LTEHLYuw,273,16,80,Float)을 대조했다. W4 기존 ‘사찰교육동’ 1건을 교체했다. 지상 4층, 장식 벽돌·살창, 기와와 목재 회랑, 현판·차단기·유리 현관·점자블록은 관찰에 근거한다. 몸체 깊이·지붕 단차·문양·가려진 뒤쪽은 추정이다. 지하와 거주 공간은 열지 않았다. `?view=gaeunsa-care`에서 W4·W7·W8 합류부 쪽 외관을 볼 수 있다.

### 12월 16일 개운사2길·60번지·83번지 추가 확인

- [분기와 건물 대조표](anam-lanes.md)에서 확인한 범위는 12개 관찰 축, 왕복 경로 123개와 출입면 74곳이다. 건물·외관 274행은 유지 106, 기존 보완 24, 신규 144로 구분한다. 이번 교체 대상은 기존 행에 반영했다. 대조표의 중복을 뺀 거리뷰 396개는 촬영점 ID·방향과 상하 각도·이미지 유무를 검사했다.
- W4·T1은 `gaeunsa-care`, `gaeunsa-young`, `gaeunsa-works-east`, `gaeunsa-sol`에서 재현한다. 승가원행복마을과 유영빌딩, 길 건너 공사장 두 곳, 주택가와 31번지·청솔하우스를 구분했다. N1은 `gaeunsa-glass`, `gaeunsa-best`에서 승가마트 뒤 유리 계단실과 베스트빌라의 둥근 모서리·셔터를 본다. 공사와 상층 주거부는 2026년 9월 사진 이후 변화와 보이지 않는 부분이 있다.
- `gaeunsa-limit`은 로뎀나무교회 출입면·가로등과 30 표지, `gaeunsa-83`은 막다른길 표지다. 남행 차로·개운사2길 노면과 전주를 보완했고 고려대로27길 견인지역·일방통행과 안암역 신호는 보존했다. 64개 전주와 가로등 1개, 수목 23점의 기초를 건물 윤곽과 비교해 전주 9개와 나무 1개의 좌표를 조정했다.
- `scripts/verify-gaeunsa-lanes.mjs`는 144개 필지의 ID·좌표·각도·층수·치수·마감과 문서가 일치하는지, 주변 건물 및 95개 기초와 겹치는지 검사한다. `?view=gaeunsa-ramp`에서는 고려대로27길 52-18·52-16과 동광하이츠빌라 사이의 주차 차단대를 피해서 골목 끝까지 왕복한다. 승가원행복마을 앞마당과 2길 17·31·13-31 앞, 교회 서측 보도를 왕복하고 출입 제한부가 열리지 않았는지 확인한다. 경계가 떨어져 있던 10곳은 기존 종점에서 인접 보행선까지 이동한다. 최초 N1 검사에서 계단실과 주변 건물의 중첩을 고친 뒤에도 남은 통행 오류를 찾아 계단실 방향과 위치를 다시 조정했다.
- 최종 후보에서 본선·골목·고려대로27길·안암 접점·교내 보행로·학생·교통·참살이길 회귀 237건과 메모리 단위 10건이 통과했다. 동쪽 보도부터 체육관 출입구까지 편도 993.6m 왕복을 포함한다. 타입·데이터·제작 빌드·아카이브 통과. 월드 `67997414d7fb8f48adcc`, 상점 `4ae95684441feeacb2cf`의 가로·세로 171,520시점씩 112MiB 진입·유지 초과 0건이다. 실제 기기의 전체 메모리 수치와는 다르다.
- Playwright에서 N1 양방향, 청솔하우스, 서울쌈냉면, 관리동 CU와 체육관 도착부를 확인했다. 낮 가로·밤 세로 및 6회 장소 이동에서 페이지·콘솔·네트워크 오류가 없었다. 촬영 후 Chrome 종료 시간 초과 경고가 있었다. 도로 밖에 놓인 임시 촬영점 세 곳은 이동 증거에서 제외하고 실제 보행선 위로 옮겼다. 새 비교 페이지 2개에서 이미지 58장과 46장을 확인했다. 모든 실물 점포와 설비가 빠짐없이 일치한다는 판정은 유보한다.

### 12월 16일 서울쌈냉면 맞은편과 고려대로27길 52번지

- W5 주차기·공용문과 E7 경사로·차단대를 반영한 월드 `f24ebe5aff89d23a8293`, 상점 `d2c750d3738f85c009e1`에서 보행·교통 등 237건, 메모리 10건과 타입·데이터·제작 빌드·아카이브 검사를 통과했다. 가로와 세로 각각 171,520시점에서 112MiB 상세 진입 및 유지 초과는 모두 0건이다.
- `gaeunsa-ramp`, `gaeunsa-parking`, `seoul-noodles-door`, `anam-cu`, `hwajeong-door`의 낮 가로·밤 세로 화면과 장소 이동 6회를 확인했다. 페이지·콘솔·네트워크 오류는 없었다. 촬영 후 Chrome 종료 시간 초과 경고가 한 번 있었다. 두 비교 페이지의 이미지 20장과 18장 모두 열렸다. 19번지 지도 상호와 거리뷰 간판의 차이, 52번지 녹지 뒤 출입 여부와 추정 범위는 [대조표](anam-lanes.md)에 기록했다.

### 12월 16일 만복식당과 31번지 주차장

- 일월의제면소 쪽 W6와 만복식당 북측 E17을 구분했다. `?view=manbok-north`, `manbok-south`, `cream-parking`에서 본다. E17∼21, W17을 더해 왕복 경로가 123개다. 주차 진입부가 포함되며 공개 도로 수와 다르다. 33·35·37번지의 깊이와 측후면을 보완했다. [층별 자료 차이와 주차면 경계 추정](anam-lanes.md)은 대조표에 표시했다.
- 35번지 모서리에 걸렸던 검사 시작점을 실제 진입선으로 옮겨 양방향 차단과 우회를 확인했다. 본선과 골목 126건, 배선·담장 등 시설표 대조 1건, 고려대로27길·참살이길·학생·교통 등 117건, 메모리 단위 10건이 통과했다. 초기 상점 버전 불일치 후 다시 베이크했다. 타입·데이터·제작·아카이브 검사와 월드 `36b3afa822c8c81d8db3`, 상점 `a8f262b3e2cea7e057f1`의 가로·세로 각각 171,520시점에서 112MiB 진입·유지 초과 0건을 확인했다.
- 양쪽 골목 여섯 지점에서 같은 카메라로 전후 비교와 전진을 확인했다. 낮 가로와 밤 세로 각 6곳, 재진입 6회, 페이지·콘솔·네트워크 오류 0건이다. 두 촬영 작업에서 렌더링 후 Chrome 종료 시간 초과 경고가 있었다. 비교 페이지의 이미지 26장과 모바일 폭 390px을 확인했다.

- 화정체육관 도착부는 `?view=hwajeong-arch`, `hwajeong-driveway`, `hwajeong-door`, `hwajeong-return`에서 확인한다. 계단 오른편을 덮던 지형과 주차장 너머가 보이던 후벽을 수정하고 표지, 식재와 옹벽을 보완했다. [H7·H8 대조와 위치 오차](anam-lanes.md#h7h8-체육관-진입부-역방향-대조)에 근거와 통행 검사를 기록했다.

- 추가 대조에서 커피빈과 소원약국 사이 후퉁반점, 뒤 셔터와 기와집을 추가했다. 9하우스에서 52-5 방향으로 갈라지는 경사로와 화단도 보완했다. `?view=gaeunsa-hutong`과 `?view=gaeunsa-court`에서 본다. [E22·E23 대조](anam-lanes.md#거리뷰-촬영점에서-다시-찾은-골목)에 2022년 상호 변경과 현장 자료를 구분했다.

### 12월 16일 도착부와 안쪽 분기 대조 (31493e558 기준)

- [구간별 목록](anam-lanes.md)은 A·H 12축, 양방향 127경로, 건물·외관 278행, 출입 충돌면 74곳을 다룬다. 52번지 안마당은 양쪽 집 사이 폭을 보정했다. 56-6 쪽과 86-6 파인트리빌 앞은 흙으로 남았던 길을 포장하고 2개 동의 저층과 위층을 구분했다. `?view=gaeunsa-56-end`, `?view=gaeunsa-pine`에서 본다. 27길 개운승복 쪽 굽이와 촬영점 간 10∼13m 차이, 주택 측후면과 가려진 간판·층별 입주 정보는 남아 있다.
- 월드 `2a84ad67e8d3bef8bb86`, 상점 `3aca7c18c515e8120cb4`에서 타입·데이터·제작·아카이브 검사와 메모리 단위 10건 통과. 가로·세로 각각 171,520시점에서 112MiB 진입·유지 초과 0건이다. 정적 도형 검사이며 실기기 전체 메모리 수치와는 다르다.
- 회귀 249건 중 E23의 옛 벽 좌표 검사 한 건이 실패했다. 옛 두 지점 왕복과 이동한 두 벽 차단을 각각 검사하도록 수정하고 골목 전체 131건을 다시 통과했다. 나머지 118건은 같은 게임 빌드의 본선 왕복·교통·학생·역 접점·참살이길 등 결과를 사용했다. 화정체육관 계단 상태 검사도 통과했다.
- 제작판의 별도 카메라 8곳에서 보행 전후를 비교하고 공개 시점 7곳에서 태블릿 가로 낮과 세로 밤, 6회 장소 전환을 확인했다. 페이지·콘솔 오류 및 HTTP 오류와 취소 외 요청 실패는 없었다. 촬영 후 Chrome 종료 시간 초과 경고가 남았다. 거리뷰 419개 링크는 촬영점·방향과 이미지 로딩을 대조한 수다. 실물 총수와 일치 여부는 확정하지 않았다.

### 12월 16일 고려대로27길 개운승복 앞 굽이

- [구간별 대조표](anam-lanes.md)의 중복 윤곽을 60번지로 통합해 12축, 127경로, 건물·외관 277행으로 정리했다. 거리뷰 링크 424개를 점검했다. 도로 중심과 촬영점 6곳 사이 최대 거리는 12.30m에서 2.21m로 줄었다. 건물 깊이와 가려진 입면·입주 정보는 여전히 추정 또는 미확인이다.
- `?view=gaeunsa-robe`와 `?view=gaeunsa-56-end`에서 개운승복과 56번지 경사로를 볼 수 있다. E4 양측 보행·차량 통행과 E24 왕복, 안암역·참살이길 접점 등 회귀 249건과 체육관 계단 상태 검사를 통과했다.
- 월드 `0f8685fd6e2d24c91ea8`, 상점 `761142b33720e57a8cc3`에서 타입·데이터·제작 빌드·아카이브·메모리 단위 10건 통과. 가로·세로 각각 171,536시점에서 정적 도형 112MiB 진입·유지 초과 0건이다.
- 제작판 낮·밤 태블릿 화면과 재진입에서 페이지·콘솔·네트워크 오류가 기록되지 않았다. 촬영 후 Chrome 종료 시간 초과 경고가 있었다. 비교용 고정 좌표 10곳 중 옛 차도 위치 JDREAM은 변경 후 건물에 가려져 전진할 수 없었다. 이동한 차도의 통행은 별도 경로 검사로 확인했다.
