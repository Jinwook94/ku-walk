# 안암역에서 정경대 후문과 국제관까지

## 자료와 재현 범위

- 안암역 2번 출구는 [네이버 2026년 9월 거리뷰](https://map.naver.com/p?c=18.00,0,0,0,adh&p=2ruQb2sjDUyt3hDKJMbB-A,-10,0,80,Float)에서 장소·방면 표시를 끄고 정면과 좌우를 확인한 뒤 [카카오 2026년 7월 로드뷰](https://map.kakao.com/link/roadview/37.586370,127.029656)와 대조했다. 서쪽으로 낮아지는 유리 지붕, 횡방향 프레임, 독립형 표지주와 검정·노랑 중앙 난간을 별도 형상으로 만들었다. 난간은 서울시의 이중 황색선 좌표를 기준으로 배치했다.
- 고려대로 95와 고려대로27길 4의 건축물대장 기록은 각각 3층·8.5m와 5층·17m다. 현재 모델은 CU 쪽 전면 높이를 거리뷰 비율에서 추정한 10.35m로 잡았고, 우리은행 건물은 옥상 뒤로 물러난 부분까지 17m로 맞췄다. CU와 우리은행의 간판, 창틀, 상층 마감과 골목을 향하는 면은 거리뷰와 [학교 공식 보행 안내의 사진](https://klceng.korea.ac.kr/klceng/klcstory/notice.do?articleNo=776242&attachNo=284054&mode=download&totalBoardNo=&totalNoticeYn=)을 참고했다. 건물 윤곽은 지도와 주소 좌표에 맞춘 추정치다.
- [고려대로27길 14 거리뷰](https://map.naver.com/p?c=17.25,0,0,0,adh&p=3VltK2Nx2J_NYTuJt04U5A,87.29,10,80,Float)에서 장소·방면 표시를 끄고 지스타플라워의 크림색 전면, 노란 어닝, 붉은 벽돌 상층, 옆 출입구, 가공 전선, 토담김치찌개 간판을 확인했다. 주소와 지상 3개 층은 건축물대장과 대조했다.
- 정경대 후문은 학교 공식 보행 안내 사진의 석주 두 개와 계단을 반영했다. 석주 사이의 열린 보행로에는 게임의 지형 높이와 이어지는 계단을 배치했다. 석재 장식과 계단 단수는 사진을 토대로 추정했다.
- 국제관은 [학교 안내의 정면 사진](https://langtopia.korea.ac.kr/kuflc/community/notice.do?articleNo=778809&attachNo=287089&mode=download&totalBoardNo=&totalNoticeYn=#page=3), [국제대학원 안내](https://int.korea.edu/kuis/community/news.do?articleNo=1586052&attachNo=323250&mode=download#page=1), [AURUM 건축 자료](https://www.aurum.re.kr/Bits/BuildingDoc.aspx?num=301)를 참고했다. 측량된 지도 외곽에 화강석 하부, 청회색 커튼월과 줄눈, 현관 유리 및 현관 상부 차양을 구현했다. 창 분할과 지지 부재의 위치 및 치수는 추정치다.

출입문 세부와 매장·건물 실내, 촬영에 잡히지 않은 입면은 추가 확인이 필요하다.

## 확인 경로

- `?view=anam-exit2`에서 출발해 고려대로27길을 따라 걸어간다.
- `?view=ku-politics-rear-gate`와 `?view=ku-international`로 후문, 국제관 입면을 살펴볼 수 있다.
- `npm run verify:ku-approach`는 안암역 2번 출구의 계단과 유리 측면 충돌, 정경대 후문을 경유하는 고려대역까지의 보행을 검사한다.

## 캠퍼스 누락 검증

[고려대 공식 캠퍼스맵](https://www.korea.ac.kr/campusMap/ko/view.do)과 [대학원 안내의 건물 목록](https://koreanstudies.korea.ac.kr/bbs/bigdatascience/489/170851/download.do#page=117)을 대조 기준으로 삼는다. 통합 지도의 건물 외곽 데이터에는 인촌기념관, 동원글로벌리더십홀, 미디어관, 문과대학 서관이 들어 있다. 정문 수위실은 과거 캠퍼스 안내도에 표기돼 있고 현재 외관과 위치를 추가 확인해야 한다. 자유마루는 별도 건물 외곽을 두지 않는 야외 데크로 구현했다. 캠퍼스 건물 목록은 상가나 점포의 전체 목록을 대신할 수 없으므로 역 주변 골목은 출입구와 도로의 양쪽 면을 순서대로 확인한다.

## 상남정경관

고려대학교 공식 연표는 2024년 10월 준공과 상남정경관으로의 개칭을 기록한다. [고려대학교 연표](https://give.korea.ac.kr/ko/399/subview.do?enc=Zm5jdDF8QEB8JTJGaGlzdCUyRmtvJTJGMiUyRnZpZXcuZG8lM0ZmaW5kQ2xTZXElM0Q1MSUyNg%3D%3D)

[정경대학 외관 사진](https://hoan.korea.ac.kr/hoan/intro/objectives.do)과 [정책대학원의 2025년 출입구 사진](https://kopolicy.korea.ac.kr/kopolicy/about/photo.do?articleNo=780596&mode=view)에서 직사각형 석재 문틀, 어두운 유리문, 국·영문 현판, 거친 석재 외벽과 외부 계단을 대조했다. 상층부 창과 석재 줄눈에는 [2014년 박물관 외관 사진](https://archive.much.go.kr/archiveImage/thumb.do?idnbr=2016015466)을 참고했다. 건물은 [2024년 설계사 자료](https://www.m5plus.kr/54)의 지상 6층 규모를 반영했다. 안암 쪽과 국제관 쪽의 출입구에서 계단을 오를 수 있다. 골목과 언덕에서 각 계단까지의 좌표와 난간 세부는 추가 현장 대조가 필요하다.

로컬에서 `?view=ku-politics`와 `?view=ku-politics-upper`로 두 현관을 확인할 수 있다.

## 문과대학 서관

[문과대학 건축 기록과 2021년 1층 도면](https://libart.korea.ac.kr/libart/notice/notice2.do?article.offset=20&articleLimit=10&articleNo=336695&mode=view&totalBoardNo=&totalNoticeYn=N)을 바탕으로 E자 배치, 지붕 높이가 다른 세 날개, 경사 지붕이 올라간 정면부와 6층 석탑을 재현했다. 실제 지형에는 지도에 있는 외곽선을 맞춰 사용했다. 정면 포치의 폭 7.65m, 돌출 깊이 2.70m는 도면의 표시를 반영했다. 석재 몰딩, 창 배열, 첨두창과 아치 개구부는 [정면 사진](https://archive.much.go.kr/archiveImage/thumb.do?idnbr=2016015464)과 [측면 사진](https://archive.much.go.kr/archiveImage/thumb.do?idnbr=2016015465)을 참고했다.

시계판 바깥쪽 눈금 반경은 [학교 도서관이 기록한 지름 약 181cm](https://library.korea.ac.kr/give/giveguide/donor-report/?mod=document&pageid=1&uid=35)를 반영했다. 돌출 석재와 시곗바늘은 [Mimacds의 시계탑 사진](https://commons.wikimedia.org/wiki/File:Clock_tower_of_Korea_University.jpg)에서 형태를 확인했다. 석탑 높이, 창 치수, 후면의 세부 재료는 추정치다. 시곗바늘은 고정돼 있고 실내는 추가 대조가 필요하다.

로컬에서 `?view=ku-west-hall`과 `?view=ku-west-hall-tower`로 확인할 수 있다. 현관 아래 통행과 기둥 충돌은 `npm run verify:ku-approach`로 검증한다.

## 본관

국가유산청의 본관 설명과 학교의 정면 사진, 성북문화원의 건축 기록을 대조했다. 지도상의 H자 외곽에 3층 측면부와 6층 중앙탑을 만들고 층별 창 배열과 첨두창, 화강석 줄눈, 계단형 버트레스, 흉벽, 동판 경사 지붕, 지붕 위의 돌출창을 반영했다. 정면 호랑이와 후면 무궁화는 석조 부조 형태로 구현했다. [국가유산 본관 설명](https://digital.khs.go.kr/heri/heriDetail.do?ctptUid=13898859676390300902) · [고려대학교 캠퍼스 투어](https://www.korea.ac.kr/ko/403/subview.do) · [성북마을아카이브](https://archive.sb.go.kr/story/485) · [서울경관기록화 정면 사진](https://archive.sb.go.kr/item/10547)

국가유산청에서 2025년 실측 3D 기록과 2011년 실측도면 자료를 확인했다. 원본 다운로드에 로그인이 필요해 이번 구현은 공개 기록과 사진을 사용했다. 창과 지붕의 치수, 석조 부조의 세부, 후면 출입구의 세부는 실측 원본과 추가 대조가 필요하다. [본관 3D 실측 기록](https://digital.khs.go.kr/record/recordDetail3D.do?ichDataUid=13997662451820047986&bizId=20250000001) · [2011년 실측도면 자료](https://digital.khs.go.kr/buis/buisDetail.do?stakeholdersSes=&nation=&bizUid=13898748264141900228&ctptNo=1331102850000&ctptUid=13898859676390300902)

안암 인문사회계 캠퍼스 주변의 127.02995~127.036°E, 37.58605~37.59250°N 범위에서 공식 캠퍼스맵의 핀 45개를 게임 건물 외곽과 대조했다. 37개 핀이 건물 외곽 안에 있었고, 외곽 밖 8개는 정문, 파이빌99, 수당삼양패컬티하우스, 한국어교육관, 구)인쇄실, 자유마루, 4.18기념탑, 호상이다. 앞의 네 곳에는 대응하는 별도 형상 또는 인접 건물 외곽이 있다. 구)인쇄실은 이후 공식 사진과 거리뷰를 대조해 지도에서 창고로 표기된 외곽과 연결했다. 자유마루는 이후 공식 사진과 거리뷰를 대조해 아래에 기록했다. 당시 4.18기념탑과 호상이 독립된 야외 조형물로 빠져 있었으며, 아래에 두 곳의 재현 방식을 기록했다. 핀 대조는 건물 외관이나 상점의 재현 여부를 판정하지 않는다. [고려대학교 공식 캠퍼스맵](https://www.korea.ac.kr/campusMap/ko/view.do)

로컬의 `?view=ku-main-hall-front`, `?view=ku-main-hall-portal`, `?view=ku-main-hall-rear`에서 본관을 확인할 수 있다. `npm run verify:ku-approach`에서 정면 계단을 오르고 현관에서 멈추는 동작을 검사한다.


## 4.18기념탑

고려대학교 캠퍼스맵의 위도 37.588751, 경도 127.032514에 배치했다. 서울시 등록문화유산 기록의 가로 5.132m, 높이 3m, 두께 1.13m를 모형에 반영했다. 사진에서 확인한 왼쪽 청동 부조, 오른쪽 오석 비문과 월계관, 화강석 줄눈, 계단 양옆 턱을 재현했다. 기념탑 뒤와 양옆의 식재는 사진의 수관과 높이에 맞춰 배치했다. [고려대학교 캠퍼스맵](https://www.korea.ac.kr/campusMap/ko/view.do) · [국가유산포털 기록](https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaKdcd=25&ccbaAsno=00070000&ccbaCtcd=11&ccbaCpno=4421100070000) · [정면 기록 사진](https://www.khs.go.kr/unisearch/images/register_sd/2020122411004601.jpg) · [2022년 현장 사진](https://mobile.newsis.com/photo/NISI20220418_0018711739)

부조는 여러 높이의 메시로 조각했다. 인물의 세부는 추정치이며 비문에는 제목과 날짜를 넣었다. 방향과 단수는 사진 및 지도에 맞춰 추정했고, 계단과 참의 높이는 게임 지형을 연결하도록 조정했다. 로컬의 `?view=ku-418-monument`와 `?view=ku-418-monument-relief`에서 전경과 부조를 확인할 수 있다.


## 호상

공식 캠퍼스맵 핀에서 경영대 쪽으로 약 16m 옮겼다. [도로 네 지점의 관측 방향](ku-hall-drive.md)을 기준으로 지구본 중심을 맞추고 기단이 도로를 향하게 했다. 서로 다른 각도의 공개 사진을 대조해 낮게 웅크린 호랑이, 입과 꼬리, 지구본의 위·경도선과 대륙, 왼쪽 인물군, 경사진 화강석 기단과 명판을 별도 형상으로 구현했다. [고려대학교 캠퍼스맵](https://www.korea.ac.kr/campusMap/ko/view.do) · [고려대 공식 상징물 안내](https://www.korea.ac.kr/ko/378/subview.do) · [2026년 현장 취재 사진](https://www.ohmynews.com/NWS_Web/View/at_pg.aspx?CNTN_CD=A0003233932) · [2025년 다른 각도의 사진](https://v.daum.net/v/bTATYlOcnz)

조각의 크기와 방향, 주변 포장과 식재 위치는 사진 및 지형을 바탕으로 추정했다. 기단 명판은 형태만 구현했다. 지구본에는 Natural Earth 공개 지형 자료의 해안선을 단순화해 사용했다. 조각에 새긴 대륙의 윤곽과 위경도 배치를 개별 실측하면 추가 보정이 가능하다. [Natural Earth 1:110m 육지 데이터](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/)

로컬에서 `?view=ku-tiger-statue`와 `?view=ku-tiger-statue-profile`로 확인할 수 있다. 포장 전면의 접근과 기단 충돌은 `npm run verify:ku-approach`로 검증한다.


## 고려대로27길 13

2026년 9월 네이버 거리뷰에서 장소·방면정보를 끄고 정면, 사선, 상향 시점을 대조했다. 1층의 현대문화사와 공문화사 간판 및 열린 출입문, 리코퀸 지하 입구, 2층 고기장인 서울미트볼과 큰 창, 3층 실외기, 오른쪽 유리블록 계단창, 4층 돌출 곡면 창과 적갈색 벽돌을 모델링했다. 건물의 지상 4층은 공개 건축물대장 인용 자료와 대조했다. [거리뷰 정면](https://map.naver.com/p?c=18.00,0,0,0,adh&p=3VltK2Nx2J_NYTuJt04U5A,-92,6,78,Float) · [사선 거리뷰](https://map.naver.com/p?c=18.00,0,0,0,adh&p=3VltK2Nx2J_NYTuJt04U5A,-151,6,78,Float) · [건축물대장 인용 자료](https://open.114.ai.kr/s/itnhytiikhb5) · [주소와 좌표](https://findby.co.kr/details/02842-112904856606-st-652bf20c4e0223ae18094f76)

도로와 건물 사이의 회색 포장 및 붉은 띠를 확인한 구간에 반영했다. 건물 외곽과 높이는 항공사진, 주소점, 거리뷰를 맞춰 추정했다. 인쇄점은 문과 창 너머로 확인한 카운터, 복합기, 선반을 볼 수 있는 앞 공간을 만들었다. 확인 범위 밖의 실내와 지하 노래방 내부는 재현이 남아 있다.

로컬에서 `?view=ku-rear-print-house`와 `?view=ku-rear-print-entry`로 확인할 수 있다. 보행 테스트는 세 인쇄점 출입구, 닫힌 창, 카운터를 검사한다.

### 9번지와 13번지 사이 철문과 인쇄점 전면

2026년 9월 네이버 거리뷰에서 장소·방면정보를 끄고 [9번지 쪽에서 본 철문](https://map.naver.com/p?c=18.00,0,0,0,adh&p=pPVB9D5he2HiEHpquOHndg,-78,-8,42,Float), [13번지 측면](https://map.naver.com/p?c=18.00,0,0,0,adh&p=3VltK2Nx2J_NYTuJt04U5A,-151,-6,42,Float), [세 출입구 정면](https://map.naver.com/p?c=18.00,0,0,0,adh&p=3VltK2Nx2J_NYTuJt04U5A,-112,-3,80,Float)을 대조했다. 9번지의 계량기와 흰 벽, 통풍 구멍이 있는 벽돌 기둥, 세로 판재 철문과 경첩, 전주 보호대, 회색 포장과 주차금지 표지를 구현했다. 13번지에는 양쪽 현대문화사의 유리 시트와 열린 문, 공문화사의 세로 복사 표지와 용지 상자를 배치했다.

게임에서 `?view=ku-print-gate`와 `?view=ku-print-windows`로 비교할 수 있다. 철문의 폭과 보도 높이는 기존 건물 모서리와 지형에 맞췄다. 작은 글씨와 상자 인쇄는 근사 표현이며 카운터 뒤 선반, 모니터와 집기 배치는 추정이다. 보행 검증에는 철문, 기둥, 계량기 벽, 주차금지 표지와 후문 방향 통과 경로를 포함했다.

### 리코퀸 고대점과 지하 계단

장소·방면정보를 끈 2026년 9월 네이버 거리뷰의 [입구](https://map.naver.com/p?c=18.00,0,0,0,adh&p=W-zFfXMpNp1mAP4pI0aSng,-88,-6,42,Float), [간판 위 투광등과 계단창](https://map.naver.com/p?c=18.00,0,0,0,adh&p=W-zFfXMpNp1mAP4pI0aSng,-77,23,80,Float), [인쇄점 쪽 사선](https://map.naver.com/p?c=18.00,0,0,0,adh&p=3VltK2Nx2J_NYTuJt04U5A,-56,1,80,Float)을 대조했다. 분홍색 바탕에 청록색 테두리, 파랑과 주황 글자, 오른쪽 세로판과 계단 옆 조명 띠를 반영했다.

기존 지형과 충돌 영역에 계단 통로를 냈다. 16단과 계단참, 아래층 문틀의 높이 및 깊이는 보행을 위한 추정치다. 아래층 영업 공간은 아직 구현하지 않았다. 로컬 확인 시점은 `?view=ku-rico`, `?view=ku-rico-stairs`다.

## 고려대로27길 15

[건축물대장 인용 자료](https://heyzip.kr/building/1129012500101010002)에서 지상 4층과 1층 메가커피 고대점을 확인했다. 2026년 9월 네이버 거리뷰의 장소·방면정보를 끄고 [셔터와 현수막](https://map.naver.com/p?c=18.00,0,0,0,adh&p=0_X2ZbknUUKtzxJbF6hqPg,-104,6,80,Float), [건물 측면](https://map.naver.com/p?c=18.00,0,0,0,adh&p=0_X2ZbknUUKtzxJbF6hqPg,-64,28,80,Float), [주문창과 유리문](https://map.naver.com/p?c=18.00,0,0,0,adh&p=66vAEZRCB3ytVK8k7Le3aA,-79,-5,42,Float), [야외 좌석과 입간판](https://map.naver.com/p?c=18.00,0,0,0,adh&p=66vAEZRCB3ytVK8k7Le3aA,-79,0,80,Float), [Elim 쉼터와 카공24](https://map.naver.com/p?c=18.00,0,0,0,adh&p=66vAEZRCB3ytVK8k7Le3aA,-80,45,80,Float)를 대조했다.

기존 무명 건물과 중복되는 기본 점포 전면을 교체했다. 정면 폭과 층고는 추정치이며 간판 글꼴과 메뉴 그림, 현수막 세부 문구는 근사 표현이다. 카페 실내 깊이, 장비와 집기, 후면과 옆면 창문 배치도 추가 실측이 필요하다. 2층 이상은 외관만 구현했다. 로컬에서 `?view=ku-elim`, `?view=ku-mega`, `?view=ku-mega-entry`로 확인할 수 있다.

## 고려대로27길 17

[건축물대장 인용 자료](https://heyzip.kr/building/1129012500101010098)에서 안암동5가 101-98의 지상 4층, 지하 1층을 확인했다. 지도에서 이름 없이 3층으로 표시되던 외곽을 교체했다. 2026년 9월 네이버 거리뷰에서 장소·방면정보를 끄고 다음 시점을 대조했다.

- [15번지와의 사이](https://map.naver.com/p?c=18,0,0,0,adh&p=zUpui6lL64KVeecRnj45jw,-74,4,80,Float)와 [출입구 근접 시점](https://map.naver.com/p?c=18,0,0,0,adh&p=vh81M7dCy7lRz_mbiH4aMQ,-98,-10,42,Float)에서 판타스틱 코인 노래연습장 간판, 지하 1층 표기, 유리 양문, 요금 안내판, 건물번호판과 주차 차량 두 대를 확인했다.
- [식당 전면](https://map.naver.com/p?c=18,0,0,0,adh&p=4y9KgL5I_874MVUCyOIAkQ,-96,1,80,Float)과 [출입구](https://map.naver.com/p?c=18,0,0,0,adh&p=4y9KgL5I_874MVUCyOIAkQ,-108,-8,42,Float)에서 소바의온도 타일 간판, 투광등, 리뷰 행사 현수막, 화분, 상자, 입간판과 흰색 하단 벽을 확인했다. [북쪽 모퉁이](https://map.naver.com/p?c=18,0,0,0,adh&p=bzPNDZG3rnel9KxGH2ZKbQ,-131,5,80,Float)의 측면 아치와 차양도 반영했다.
- [계단실 상단](https://map.naver.com/p?c=18,0,0,0,adh&p=vh81M7dCy7lRz_mbiH4aMQ,-98,49,80,Float)과 [도로 쪽 상층부](https://map.naver.com/p?c=18,0,0,0,adh&p=4y9KgL5I_874MVUCyOIAkQ,-96,48,80,Float)를 기준으로 계단실 세로창과 원창, 2층의 아치창 두 개와 임대 표시, 3층 사각창, 4층 아치창과 기둥을 배치했다.

기존 외곽 남쪽 모서리에 맞춰 건물 폭과 깊이, 층고를 추정했다. 차량은 색상이 비슷한 게임 내 차종을 사용했다. 인쇄물과 음식 그림은 근사 표현이다. 계단 수와 계단참, 식당 내부와 후면 창문 배치는 추가 확인이 필요하다. 노래방 개별 룸과 상층 실내는 구현하지 않았다.

로컬에서 `?view=ku-soba-house`, `?view=ku-soba`, `?view=ku-soba-entry`, `?view=ku-fantastic`, `?view=ku-fantastic-stairs`, `?view=ku-soba-parking`으로 비교할 수 있다. 보행 검증은 두 출입구, 지하 계단 왕복, 식당 집기와 도로 입간판, 주차면 높이와 차량 충돌, 후문 방향 통과를 포함한다.

## 고려대로27길 9

2026년 9월 네이버 거리뷰의 장소·방면정보 표기를 끈 뒤 골목을 따라 이동하며 정면, 사선과 상향 시점을 대조했다. 1층의 인쇄와 디자인, 후문사 입간판, 열린 검은 프레임 유리문, 하단 파란 유리 시트, 카페데일리 간판, 건물번호판과 계량기를 반영했다. 2층은 달링스테이크 간판, 개방된 폴딩창, 철제 난간, 창가 탁자와 펜던트 조명을 넣었다. 3층의 흰 창틀과 어두운 정면 벽돌, 측면의 적갈색 벽돌을 구분했다. 인접 전주에는 원통형 변압기 두 개, 통신선과 전력선을 배치했다. [정면 거리뷰](https://map.naver.com/p?c=18.00,0,0,0,adh&p=pPVB9D5he2HiEHpquOHndg,-121.27,6,78,Float) · [상층 거리뷰](https://map.naver.com/p?c=18.00,0,0,0,adh&p=pPVB9D5he2HiEHpquOHndg,-121.27,36.65,78,Float) · [건축물 기록](https://heyzip.kr/building/1129012500101000004) · [주소와 좌표](https://findby.co.kr/details/02842-112904856606-st-652bf20c4e0223ae18094f86)

건물 외곽과 치수는 거리뷰, 항공사진, 주소 좌표를 기준으로 추정했다. 1층 인쇄점은 거리에서 보이는 복합기와 카운터가 있는 앞 공간을 구현했다. 2층 식당 안쪽과 지하층에는 추가 실내 자료가 필요하다. 로컬에서 `?view=ku-darling-house`와 `?view=ku-rear-copy-entry`를 열어 확인할 수 있다. 보행 검증은 열린 문과 바닥 높이, 닫힌 유리, 뒷벽, 전주 충돌을 검사한다.

## 고려대로27길 7

2026년 9월 네이버 거리뷰에서 장소·방면정보 표기를 끄고 정면, 골목 방향, 상향 시점을 대조했다. 회색 석재 마감에 1층 매머드커피의 연보라 문자와 흰 프레임 유리문, 카운터와 창가 좌석을 배치했다. 2층 다정소반은 검정 외부 간판, 별도 돌출 안내판, 반투명 하단 창과 창가 조명을 넣었다. 왼쪽 유리문 안의 석재 계단과 난간은 보행할 수 있다. 기존 지도 외곽선에 건축물 기록의 지상 2층과 높이 6.3m를 적용했다. [정면 거리뷰](https://map.naver.com/p?c=18.00,0,0,0,adh&p=dfKo69c0MlZwQS5HUtzvKQ,-109,6,78,Float) · [상향 거리뷰](https://map.naver.com/p?c=18.00,0,0,0,adh&p=dfKo69c0MlZwQS5HUtzvKQ,-64,37.52,78,Float) · [건축물 기록](https://juso.zzxxccvv.com/a/서울/성북구/고려대로27길/7) · [매머드커피 매장 안내](https://www.mmthcoffee.com/sub/store.html)

카페 실내와 식당 창가 외에는 거리에서 보이지 않아 추가 자료가 필요하다. 계단 단수와 개별 치수는 거리뷰와 총 층고로 추정했다. 로컬에서 `?view=ku-mammoth-house`와 `?view=ku-dajeong-entry`로 확인할 수 있다.

## 고려대로27길 5

2026년 9월 네이버 거리뷰에서 장소·방면정보를 끄고 정면, 양옆, 상향 시점을 대조했다. 1층 대신닷컴의 버건디 차양, 인쇄 안내 유리 시트, 열린 유리문, 카운터와 복합기를 배치했다. 로프트의 흰 돌출 간판은 왼쪽에, 2층 마르니의 간판과 열린 창짝은 회색 외벽 앞에 배치했다. 3층은 작은 흰 창 두 개와 옥상 턱을 반영했다. 전주와 검정·노랑 보호대, 전선, 보행자우선도로 표지와 구간 끝 110m 보조 표지는 건물 왼쪽 도로 가장자리에 배치했다. [정면 거리뷰](https://map.naver.com/p?c=18.00,0,0,0,adh&p=TA7CEkn9QxEc7UWOBLLIYA,-112,3,78,Float) · [상향 거리뷰](https://map.naver.com/p?c=18.00,0,0,0,adh&p=TA7CEkn9QxEc7UWOBLLIYA,-143.88,36.62,78,Float) · [건축물 기록](https://juso.zzxxccvv.com/a/서울/성북구/고려대로27길/5) · [주소와 좌표](https://findby.co.kr/details/02842-112904856606-st-652bf20c4e0223ae1809503d)

건물 외곽은 기존 지도 데이터를 유지했고, 높이와 전주 세부 위치는 거리뷰 기준 추정치다. 인쇄점은 거리에서 보이는 앞 공간을 구현했다. 로프트와 마르니 실내, 후면은 추가 자료가 필요하다. 로컬의 `?view=ku-marni-house`와 `?view=ku-daeshin-entry`에서 확인할 수 있다.

### 고려대로27길 5와 7 사이 담장

2026년 9월 [매머드커피 쪽에서 본 담장](https://map.naver.com/p?c=18.00,0,0,0,adh&p=dfKo69c0MlZwQS5HUtzvKQ,-151,-7,42,Float)과 [대신닷컴 쪽에서 본 담장](https://map.naver.com/p?c=18.00,0,0,0,adh&p=TA7CEkn9QxEc7UWOBLLIYA,-63,-5,42,Float)을 장소·방면정보 OFF 상태로 대조했다. 붉은 학원 광고판, 석재 이음매, 투광등 세 개, 주차금지 입간판, 주황색 봉 두 개, 세로 골판과 망문, 수거함 두 개를 반영했다. 확인 시점은 `?view=ku-daeshin-wall`이다.

기존 두 건물의 모서리 사이 거리는 게임 좌표 기준 9.77m다. 이 간격을 유지했으므로 담장과 골판의 폭, 높이, 망문 안쪽 깊이는 추정치다. 광고판 세부 문구는 일부만 판독했으며 QR 무늬는 연결 기능이 없는 도형이다. 담장 양쪽과 집기에는 보행 충돌을 적용하고 길을 따라 통과하는 경로를 검증했다.

## 고려대역 1번 출구와 경영대 보행로

2026년 9월 촬영 네이버 거리뷰의 장소·방면정보 표기를 끈 정면·상부 시점을 대조했다. 안암로에서 1번 출구 앞 회색 포장 광장과 낮은 볼라드를 지나면, 보행로가 수목 사이로 굽어 계단과 경사로로 갈라진다. 경영대 쪽 상부 보도에는 붉은 포장과 밝은 사각 인레이를 반영했다. 계단과 경사로의 상하 연결 높이는 게임 지형에서 정했고, 단별 높이와 난간 위치는 사진 기반 추정치다. [안암로에서 본 광장](https://map.naver.com/p?c=18.00,0,0,0,adh&p=9Y9DgiteFlHj2kAOyeNNXw,-74,0.62,80,Float) · [경영대 쪽 상부 보도](https://map.naver.com/p?c=18,0,0,0,adh&p=UhhZaX9KVGkZsl9zAmYQ9A,81.23,-10.15,80,Float)

로컬에서 `?view=ku-exit1-business-front`, `?view=ku-exit1-business-walk`, `?view=ku-exit1-business-upper`로 확인할 수 있다. 보행 검증은 안암역 2번 출구에서 정경대 후문을 거쳐 이 계단을 내려가 고려대역 1번 출구에 도착하는 동선과, 고려대역에서 경영대 쪽으로 계단·경사로를 각각 올라가는 동선을 포함한다.

안암로 쪽 광장에는 시야가 다른 2026년 9월 거리뷰 프레임을 대조해 청록색 1번 출구 표지, 50km/h 표지, 유리와 벤치가 있는 택시 승차대를 추가했다. 출구 표지와 승차대의 배치는 촬영 위치와 보도 경계를 맞춰 추정했다. 표지 각도와 개별 시설의 정확한 치수는 현장 실측이 필요하다. 로컬의 `?view=ku-exit1-street-fixtures`에서 안내 표지를 확인할 수 있다. [남쪽 거리뷰](https://map.naver.com/p?c=18.00,0,0,0,adh&p=gyjgrHdoocOqOuARQ7jDMQ,-67,0,80,Float) · [북쪽 거리뷰](https://map.naver.com/p?c=18.00,0,0,0,adh&p=LOHyeXwPSN9P0iy-qIyTXQ,-88,0,80,Float)

## SK미래관 중앙광장 입구

2026년 9월 22일 촬영 거리뷰의 장소·방면정보를 끄고 정면과 양쪽 사선을 대조했다. 석재 첨두아치의 안쪽까지 걸어갈 수 있고, 거리뷰에서 닫혀 있던 안쪽 유리문에서 멈춘다. 입구 위에는 석재 현판과 여섯 줄의 세로창을 배치했다. 밝은 거친 석재의 양쪽 탑, 쌍창을 묶는 첨두아치, 돌출된 하부 창 상인방, 화단과 황색 유도블록을 반영했다. 거리뷰의 촬영 위치와 건물 외곽선을 맞춰 입구를 배치했고, 탑과 창호의 세부 치수는 사진 기준 추정치다. [정면](https://map.naver.com/p?c=18.00,0,0,0,adh&p=kuZBKJD_rKvGh1kEOjZLOA,-48.19,15,80,Float) · [남서쪽 사선](https://map.naver.com/p?c=18.00,0,0,0,adh&p=iyoB9WXsLXeFvBMo2QZvyg,-35,21,80,Float) · [북동쪽 사선](https://map.naver.com/p?c=18.00,0,0,0,adh&p=Bw4p2JyAA6kOGlxjyZS-TA,-70,21,80,Float) · [삼우 설계 자료](https://samoo.com/kr/project/29076)

장소 메뉴에서 SK미래관 정면으로 이동할 수 있다. URL에서 `?view=ku-future-front`와 `?view=ku-future-oblique`를 열면 정면과 사선 시점을 확인할 수 있다.

## 정경대 후문 골목 입구

2026년 9월 거리뷰에서 큰길 건너 정면과 골목 안을 대조했다. CU 위의 붉은 벽돌, 주황색 POKEPARK 차양, 위층 유리의 곡선과 아래층 오른쪽 유리의 음식 그림, 옥상 가림막을 반영했다. CU 앞 유리 난간과 황색 유도블록을 배치하고, 열린 출입구로 들어가 진열대 사이를 걸을 수 있게 했다. 우리은행 건물은 골목 쪽의 세 층 발코니와 청록색 코너창, 최상층의 후퇴한 윤곽을 재현했다. 가려진 입면과 진열품의 상세 배치는 추정이다. [큰길 정면](https://map.naver.com/p?c=18.00,0,0,0,adh&p=c5ziQy24kYGnqLQgIO2O2w,0,12,80,Float) · [은행 쪽 사선](https://map.naver.com/p?c=18.00,0,0,0,adh&p=x65LCyXNSEmYL30_HLQlVQ,25,21,80,Float) · [골목 안](https://map.naver.com/p?c=18.00,0,0,0,adh&p=ROUFCv8_fT0q5i0Q3mQ3Ag,-13.57,-9.71,80,Float)

## 민주광장 자유마루

공식 캠퍼스맵은 자유마루를 건축물이 아닌 광장 뒤 목재 데크로 설명한다. 지도 핀과 광장 경계선을 맞춰 야외 시설로 배치했다. 학교 사진에서 목재 바닥, 나무 둘레의 개구부, 벤치, 화분과 야외 좌석을 확인했고, 2026년 9월 장소·방면정보를 끈 거리뷰에서 단차와 난간을 대조했다. 광장 쪽 네 단을 올라 뒤쪽 보행로로 이어진다. 데크 폭과 개별 좌석 배치는 사진 기준 추정치이며 행사·공사용 가설물은 제외했다. 점검 시점은 `?view=ku-jayu-maru`와 `?view=ku-jayu-maru-deck`이다. [공식 캠퍼스맵](https://www.korea.ac.kr/campusMap/ko/view.do) · [학교 사진](https://www.korea.ac.kr/sites/ko/atchmnfl/campusMap//thumbnail/egovtemp_201902260932555450.jpg) · [민주광장 거리뷰](https://map.naver.com/p?c=18.00,0,0,0,adh&p=qES_J1lObpJ0cRgGznWzKw,-74,5,80,Float)

## 안암로 정문 석조문

사용자가 지정한 2026년 9월 네이버 파노라마와 인접 시점은 장소·방면정보를 끄고 비교했다. 성북마을아카이브의 2023년 사진을 함께 대조해 중앙 통로 양쪽 석주와 바깥쪽 보행 아치, 기둥의 층별 돌출 장식, 아치 마루돌의 조각, 청록색 철문 격자와 뒤로 접힌 방향을 반영했다. 석주와 접힌 철문에는 보행 충돌을 적용했고, 중앙 통로와 두 보행 아치는 통과할 수 있다. 석재 규격과 조각의 세부 형상은 사진 기준 추정치다. 점검 시점은 `?view=ku-main-gate-survey`다. [정문 거리뷰](https://map.naver.com/p?c=18.00,0,0,0,adh&p=8Py5zYD-uS0FS6_6eJGEKw,-34.72,0.46,80,Float) · [성북마을아카이브 정문 사진](https://archive.sb.go.kr/item/14098)


## 정경대 후문 쪽 KU GARAGE

2025년 11월 거리뷰의 장소·방면정보를 끄고 같은 위치에서 입구 정면과 오른쪽을 대조했다. 차로의 높이 변화, 황색 중앙선, 흑황색 연석, 세로 홈이 있는 콘크리트 옹벽과 고리형 난간을 반영했다. 입구에는 KU GARAGE 글자, 서행 삼각 표지, 이륜차 통행 금지 표지와 덩굴을 배치했다. 차량으로 입구를 통과한 뒤 후진해 같은 길로 나올 수 있다. 차로 너비와 입구 높이는 사진 기반 추정치이고, 촬영 화면에서 보이지 않는 지하 주차장 내부는 추가 확인이 필요하다. 오른쪽 가림막은 촬영 당시 공사 상태다. [정면 거리뷰](https://map.naver.com/p?c=18.00,0,0,0,adh&p=3PheQOQ6lJXLdU4XKX8nNw,-57.55,3.12,70,Float) · [오른쪽 거리뷰](https://map.naver.com/p?c=18.00,0,0,0,adh&p=3PheQOQ6lJXLdU4XKX8nNw,-19,6,70,Float)


## KU 시네마트랩 외부 계단

2024년 4월 골목 시점과 2026년 9월 계단 앞 시점에서 장소·방면정보를 끄고, 고려대 미디어대학의 외관 사진과 함께 대조했다. 적갈색 세로 목재, 옥상 난간, 흰색 글자와 외부 계단을 재현했다. 계단의 연속 철제 보와 손잡이, 안으로 물린 어두운 출입문, 길가 소나무를 보완했다. 주차장 갈림길에서 계단 오른쪽으로 오르는 회색 보도 포장, 가장자리 석재 경계, 스테인리스 말뚝과 주황색 탄력봉을 추가했다. 학교 사진과 최신 거리뷰 사이에 계단 도장 색 차이가 있어 모델은 최신 거리뷰의 어두운 톤을 사용한다. 세부 치수와 식재 위치는 사진 기준 추정치다. 학교가 공개한 상영관 사진은 실내 재현에 참고할 수 있다. [골목 거리뷰](https://map.naver.com/p?c=18.00,0,0,0,adh&p=BsgvRQBxlTAJSlQQNg8IDQ,-130.76,6.22,70,Float) · [계단 앞 거리뷰](https://map.naver.com/p?c=18.00,0,0,0,adh&p=2phMLpL-p_Y5d4Czz9D2Vg,-128,18,70,Float) · [고려대 미디어대학 시설 안내](https://mediacom.korea.ac.kr/about/faculty.html)


## 시네마트랩 옆 정경관 계단과 화단

2024년 4월 골목 입구와 2026년 9월 계단 앞 거리뷰에서 장소·방면정보를 끄고 주차장 옹벽과 계단의 위치를 대조했다. 넓은 하부 디딤판, 짧은 상부 계단, 중앙 이중 난간, 측면 석재 마감과 두 높이의 화단을 반영했다. 난간 양쪽으로 올라갈 수 있으며, 상부 보도는 경사를 따라 기존 지형에 연결한다. 상부 화단에서는 개구부가 있는 은색 조형물의 정면 실루엣을 반영했다. 계단 치수, 식재 배열과 조형물의 측면 두께는 거리뷰 기준 추정치다. [2026년 계단 정면](https://map.naver.com/p?c=18.00,0,0,0,adh&p=2phMLpL-p_Y5d4Czz9D2Vg,-94,7,70,Float) · [2024년 사선](https://map.naver.com/p?c=18.00,0,0,0,adh&p=BsgvRQBxlTAJSlQQNg8IDQ,-97,4,70,Float)


## 상남정경관 동측 입면

장소·방면정보를 끈 2026년 9월과 2024년 4월 거리뷰를 대조했다. 동측 긴 입면의 층별 쌍창과 상층의 작은 창, 동북 모서리에 솟은 지붕선과 세 칸의 아치 창을 반영했다. 북측 끝은 넓은 석재 벽과 좁은 세로 유리 띠로 나눴다. 2024년 설계 자료의 지상 6층을 기준으로 삼고 화강석 요철이 보이는 하부와 잔줄눈이 있는 상부를 구분했다. 수목에 가려진 기단부와 창틀 치수는 사진 기준 추정치다. [2026년 동측 상부](https://map.naver.com/p?c=18.00,0,0,0,adh&p=2phMLpL-p_Y5d4Czz9D2Vg,-101,33,70,Float) · [2024년 북쪽 사선](https://map.naver.com/p?c=18.00,0,0,0,adh&p=9atPqvJlMMPgELBWaS5o8A,-128,17,70,Float) · [정경대학 현관 사진](https://hoan.korea.ac.kr/hoan/intro/objectives.do) · [리모델링 설계 자료](https://www.m5plus.kr/54)

## 고려대로27길 6번지

2026년 9월 네이버 거리뷰에서 장소·방면정보를 끄고 정면, 양쪽 사선과 외부 계단을 대조했다. 1층 빽다방의 노란 간판과 열린 문, 고대스튜디오의 밝은 간판과 사진 진열, 옆 인쇄점의 창과 글자를 반영했다. 2층은 적갈색 벽돌과 짙은 수직 차양을 재현하고, 건물 옆 외부 계단을 올라 언니네반점 출입구를 통과할 수 있게 했다. 전주와 견인·일방통행 표지를 추가했다. [외관 정면](https://map.naver.com/p?c=18.00,0,0,0,adh&p=3tAxWPwp4q0RmdvTFrS-YQ,79,18,80,Float) · [남쪽 사선](https://map.naver.com/p?c=18.00,0,0,0,adh&p=TA7CEkn9QxEc7UWOBLLIYA,21,11,80,Float) · [외부 계단](https://map.naver.com/p?c=18.00,0,0,0,adh&p=X2A0lI_JdDl82ciryQTRuw,98,6,80,Float)

1층 실내는 입구에서 보이는 공간부터 모델링했고, 2층 앞쪽 식당은 공개 사진의 목재 상판과 의자 형태를 참고했다. 치수와 실내 배치는 추정했다. 스튜디오 안쪽, 식당 주방, 인쇄점 실내와 지하층은 추가 자료가 필요하다. 점검 시점은 `?view=ku-rear-six`, `?view=ku-rear-six-coffee`, `?view=ku-rear-six-studio`, `?view=ku-rear-six-stairs`, `?view=ku-rear-six-dining`이다. [주소 자료](https://findby.co.kr/details/02842-112904856606-st-652bf20c4e0223ae18094f84) · [식당 공개 사진](https://polle.com/place/2T8CUA/%EC%96%B8%EB%8B%88%EB%84%A4%20%EB%B0%98%EC%A0%90)

### 6번지와 우리은행 사이 주차면

2026년 9월 거리뷰에서 장소·방면정보를 끄고 골목 입구와 6번지 양끝을 대조했다. 붉은 띠를 골목 입구의 CU 쪽과 6번지 앞의 점포 쪽에 각각 맞췄다. 점포 앞에는 끊어진 노란 가장자리선을 추가했다. 우리은행 옆 주차면에는 닳은 적갈색 포장, 흰 구획선, 콘크리트 블록 담의 줄눈과 상단 마감, 주차면 뒤 생울타리, 주차 멈춤턱, 맨홀과 배수구를 반영했다. 노면선의 시작·끝과 주차면·담의 치수는 거리뷰 기준 추정치다. 점검 시점은 `?view=ku-rear-six-parking`이다. [골목 입구](https://map.naver.com/p?c=18.00,0,0,0,adh&p=ROUFCv8_fT0q5i0Q3mQ3Ag,-18,-12,80,Float) · [6번지 앞 노면](https://map.naver.com/p?c=18.00,0,0,0,adh&p=X2A0lI_JdDl82ciryQTRuw,133,-13,80,Float) · [주차면](https://map.naver.com/p?c=18.00,0,0,0,adh&p=v6qzCygQ3G3zlrdaZaJNiA,41,-16,80,Float)

### 고려대로27길 4번지 우리은행 측면과 살롱에이 출입구

2026년 9월 거리뷰에서 장소·방면정보를 끄고 주차면 쪽 출입구와 상층 석재 입면을 대조했다. 검은 철제 프레임의 `AMOS PROFESSIONAL CONCEPT SALON salon a` 간판과 기둥의 `미용실 2F` 안내, 안쪽 계단과 손잡이를 반영했다. 주차면을 마주한 측면에는 2층 발코니의 깊은 개구부와 조명, 상층의 세로 개구부, 작은 창, 외부 전선과 공조기를 넣었다. 골목에서 계단을 올라 2층 계단참에 도달할 수 있다. 계단의 단수와 치수, 가려진 창 배치는 사진을 기준으로 추정했으며 미용실 실내는 자료 확인이 남아 있다. 점검 시점은 `?view=ku-salon-a-side`와 `?view=ku-salon-a-stairs`다. [출입구 거리뷰](https://map.naver.com/p?c=18.00,0,0,0,adh&p=v6qzCygQ3G3zlrdaZaJNiA,67,-2,80,Float) · [상층 거리뷰](https://map.naver.com/p?c=18.00,0,0,0,adh&p=v6qzCygQ3G3zlrdaZaJNiA,69,29,80,Float) · [우리은행 지점 주소](https://svc.wooribank.com/svc/Dream?withyou=SFSBK0036)

### 우리은행 고려대 스마트브랜치 정면과 고객 공간

2026년 9월 고려대로 거리뷰에서 장소·방면정보를 끄고 건너편 정면과 골목 모서리 사선을 대조했다. 파란색 입구 프레임, 흰색 `우리은행 / WIBEE SMART BRANCH` 글자, 은색 유리문 틀과 유리 띠, 돌출된 365 코너 안내를 반영했다. 유리문은 옆으로 열린 상태로 배치해 고객 공간까지 걸어갈 수 있다. [정면 거리뷰](https://map.naver.com/p?c=18.00,0,0,0,adh&p=c5ziQy24kYGnqLQgIO2O2w,15,1,80,Float) · [입구 쪽 거리뷰](https://map.naver.com/p?c=18.00,0,0,0,adh&p=ROUFCv8_fT0q5i0Q3mQ3Ag,114,-2,80,Float)

고객 공간의 흰색·청색 ATM, 미디어테이블, 라임색과 청색 좌석, 목재 띠 바닥과 후면 청색 세로 마감은 우리은행이 공개한 개점기 배치도와 상세 사진을 참고했다. 집기의 정확한 치수와 2026년 현장 배치는 확인이 남아 있다. 점검 시점은 `?view=ku-woori-branch`와 `?view=ku-woori-branch-lobby`다. [우리은행 고려대점 내부 안내](https://spot.wooribank.com/pot/Dream?cc=c012490:c012531&withyou=CQFNS0060) · [우리은행 공개 배치도](https://simg.wooribank.com/img/section/cq/img_ko.jpg)

### 석실빌딩 1층 나포리안경·콘텍트

2026년 9월 거리뷰에서 장소·방면정보를 끄고 정면과 동서쪽 사선을 대조했다. 건물 모서리를 감싸는 파란 간판, 흰 안경 모양과 `나포리안경·콘텍트` 글자, 진열창 하단의 `ACUVUE / 아큐브` 띠와 은색 손잡이를 반영했다. 정면 유리문은 열린 상태로 배치하고, 앞쪽 안경 진열대와 고객 동선을 구현했다. 옆면 유리문은 거리뷰에 맞춰 닫힌 상태다. 출입구와 앞쪽 진열대 위치는 거리뷰 기준 추정치이며, 광고지의 세부 내용과 안쪽 실내 배치는 추가 자료가 필요하다. 점검 시점은 `?view=ku-napori`, `?view=ku-napori-entry`, `?view=ku-napori-front-room`이다. [정면](https://map.naver.com/p?c=18.00,0,0,0,adh&p=Mw_BPPZ9HZtYySHnaZNrdQ,1,1,55,Float) · [동쪽 사선](https://map.naver.com/p?c=18.00,0,0,0,adh&p=BcQhXExGdSv5FZQP0CdRnQ,-24,3,55,Float) · [안경업 인허가 자료](https://dongnepedia.kr/seoul/seongbuk-gu/anam-dong/optician/naporiangyeongtaun-yafxjzht)

### 고려대로27길 4번지 상층 정면과 살롱에이 고객 공간

2026년 9월 거리뷰 정면과 동쪽 사선을 대조했다. 2층 통유리의 가로·세로 프레임과 반복되는 `salon a` 글자, 큰 간판과 양끝의 작은 보조 문구를 반영했다. 상부 석재 외벽에는 두 열의 작은 매립 창을 구현하고, 사람인치과의원 입체 글자, 전화번호판과 파란색 `4F` 원판을 추가했다. [정면 거리뷰](https://map.naver.com/p?c=18.00,0,0,0,adh&p=Mw_BPPZ9HZtYySHnaZNrdQ,1,1,55,Float) · [동쪽 사선](https://map.naver.com/p?c=18.00,0,0,0,adh&p=BcQhXExGdSv5FZQP0CdRnQ,-24,3,55,Float) · [사람인치과 주소 자료](https://dentalstatics.com/clinic/seongbukgu-saraminchigwauiwon)

매장 예약 페이지의 사진을 참고해 밝은 접수대와 조명, 제품 선반, 목재 틀 거울, 검은 시술 의자와 대기 좌석을 배치했다. 계단참에서 유리문을 지나 고객 공간까지 걸어갈 수 있다. 사진에 보이는 집기의 형태를 반영했으며, 실내 평면 치수와 계단참에서 유리문까지의 정확한 배치는 확인이 필요하다. 점검 시점은 `?view=ku-seoksil-upper`, `?view=ku-salon-a-reception`, `?view=ku-salon-a-studio`다. [살롱에이 매장 사진](https://mamedene.com/shops/48)

### 고려대로 99 주니퍼빌딩과 알파문구 입구

건축물대장 요약의 지상 4층·지하 1층과 높이 12.2m를 기준으로 삼았다. 2026년 9월 22일과 29일 네이버 거리뷰에서 장소·방면정보를 끄고, 꺾인 흰 외벽, 층별 창 배열과 원형창, 옥상 안테나, 녹색 `WAYMUSIC` 글자와 알파문구의 노란색·주황색 입구를 대조했다. 정면 굴곡을 따라 모서리 보도와 황색 유도블록을 배치했다. 큰길 쪽 1층의 기둥과 띠 마감은 더 늦은 9월 29일 촬영분의 밝은 톤을 참고했다. [건축물 자료](https://heyzip.kr/building/1129012500100530000) · [9월 29일 정면 사선](https://map.naver.com/p?c=18.00,0,0,0,adh&p=1SgJUL3k-WP5zloQktbhLA,45,16,70,Float) · [9월 22일 알파문구 입구](https://map.naver.com/p?c=18.00,0,0,0,adh&p=TlzIv1yxd0jdWqjMNl40xA,-38,8,71,Float)

알파 공식 점포 안내의 지하 1층 표기와 거리뷰에 보이는 입구를 토대로 보도에서 지하 계단참까지 걸어갈 수 있게 했다. 건물 외곽과 창호·계단 치수, 입구 뒤에서 가려진 계단 길이와 문 위치는 추정했으며, 지하 매장과 상층 내부는 추가 자료가 필요하다. 점검 시점은 `?view=ku-juniper`, `?view=ku-juniper-alpha`, `?view=ku-juniper-alpha-landing`이다. [알파 고대안암점 공식 안내](https://www.alpha.co.kr/customer/chain/chainDetilPopup.do?vIdx=1247)

### 고려대로 101 투투티와 봉구스밥버거

2026년 9월 네이버 거리뷰에서 장소·방면정보를 끄고 동서쪽 사선과 상층을 대조했다. 1층에는 투투티의 흰색 차양, 바깥 메뉴판, 봉구스밥버거의 크림색 간판과 글자가 반복되는 유리 띠를 배치했다. 2~4층에는 모서리를 돌아가는 녹색 창과 돌출 창호, 외부 공조기를, 5층에는 분홍빛 외벽과 작은 사각창을 반영했다. [주소와 점포](https://findby.co.kr/details/02842-112903352207-st-652bf20c4e0223ae1809507a) · [동쪽 외관](https://map.naver.com/p?c=18.00,0,0,0,adh&p=W_bVtXofJB3N-R5Ytlk4ng,-16,6,58,Float) · [서쪽 외관](https://map.naver.com/p?c=18.00,0,0,0,adh&p=50EUtE4etTSiQl84NNbX3A,43,-3,58,Float) · [상층](https://map.naver.com/p?c=18.00,0,0,0,adh&p=1SgJUL3k-WP5zloQktbhLA,45,16,70,Float)

두 매장은 보도에서 각자의 열린 유리문으로 들어갈 수 있다. 공개 매장 사진에 보이는 투투티의 연노란 벽, 메모판과 주문대, 봉구스밥버거의 노란 의자, 검은 상판, 목재 바닥과 뒤쪽 주문대를 구현했다. 층고, 간판 세부와 실내 배치 치수는 관측 자료에 근거해 추정했다. 후면과 상층 점포의 내부는 추가 자료가 필요하다. 점검 시점은 `?view=ku-goryeodae-101`, `?view=ku-toto-tea`, `?view=ku-toto-tea-counter`, `?view=ku-bongousse`, `?view=ku-bongousse-room`이다. [투투티 매장 사진](https://polle.com/place/3FsPGz/%ED%88%AC%ED%88%AC%ED%8B%B0) · [봉구스밥버거 매장 사진](https://m.blog.naver.com/tatarays/224007080525)

### 고려대로 103 울트라마켓, 버블, 프롬제로

2026년 9월 네이버 거리뷰에서 장소·방면정보를 끄고 정면과 서쪽 사선을 비교했다. 세로 목재 마감의 울트라마켓 전면, 위층 버블의 녹색 간판과 줄무늬 차양, 3층 석재 줄눈과 계단실의 노란 벽·유리 블록·마름모 창을 반영했다. [정면](https://map.naver.com/p?c=18,0,0,0,adh&p=8Fcsn7B3kuQeL7SgBaTL0g,7,9,58,Float) · [서쪽 사선](https://map.naver.com/p?c=18,0,0,0,adh&p=eAFE-6EgJfUygBoqq9rBNw,25,7,58,Float) · [건축물대장 요약](https://heyzip.kr/building/1129012500100560001)

지하 1층 프롬제로는 공식 사진에 보이는 검은 유리 칸막이, 원형 사무실 창, 전면 거울과 천장 레일 조명을 참고했다. 지하로 내려가는 계단 치수와 울트라마켓 실내는 사진을 근거로 추정했다. 버블은 외관까지 모델링했다. 점검 시점은 `?view=ku-goryeodae-103`, `?view=ku-ultra-market`, `?view=ku-fromzero-entry`, `?view=ku-fromzero-studio`다. [프롬제로 공식 공간 사진](https://fromzero.studio/) · [층별 주소](https://fromzero.studio/map/)

### 고려대로26길 45-4 춘자

[2026년 9월 네이버 거리뷰](https://map.naver.com/p?c=15.05,0,0,0,adh&p=VvXISCKAcwNxdTfbpdeahw,69.99,-2.63,80,Float)에서 장소·방면정보를 끈 전경, 모서리와 상층 화면을 대조했다. [도로명주소 지도](https://map.naver.com/p/search/서울%20성북구%20고려대로26길%2045-4)와 안암동5가 104-126의 건축물대장 조사값(지상 4층, 높이 14m, 건축면적 249.86㎡)을 바탕으로 비어 있던 자리에 약 249㎡의 건물을 추가했다. 외곽선과 차도 이격은 추정값이다.

거리 쪽 벽돌과 유리 패널, 세로 콘크리트 띠, 두 면에 걸친 목재 차양과 자주색 간판, 원형 春子 간판, 행사 안내판, 유리문과 측면 계단을 구현했다. [다이닝코드 후기](https://www.diningcode.com/profile.php?rid=BurzD3xOfBBG)에 언급된 넓은 홀과 쿠션 좌석을 참고했다. 테이블 수와 배열, 조명, 출입문 폭, 계단 치수, 후면 창은 추정했으며 지하층과 2층 이상 실내는 구현하지 않았다. 점검 시점은 `?view=chunja-corner`, `?view=chunja-door`, `?view=chunja-hall`이다.

## 정경대 후문 석주·게시판과 지스타플라워

2026년 9월 네이버 거리뷰에서 장소·방면정보를 끄고 [석주 정면](https://map.naver.com/p?c=18,0,0,0,adh&p=9Ztwu46vbRhOOawsqJYUfg,57,4,42,Float), [골목 건너편에서 본 게시판](https://map.naver.com/p?c=18,0,0,0,adh&p=YWIEoWGL-nIVq9wr1fqmXQ,34,1,42,Float), [전봇대 상부](https://map.naver.com/p?c=18,0,0,0,adh&p=9Ztwu46vbRhOOawsqJYUfg,38,22,42,Float)를 대조했다. 석주 네 면의 돌출된 석재 모서리, 중앙 세로 홈과 경사진 장식, 계단 위 배수구를 반영했다. 전봇대와 옆 조명 기둥은 별개로 배치하고 전선과 배전함, 하단 보호대를 추가했다. 돌의 개수와 전선 경로 및 부재 치수는 영상에서 추정했다.

게시판은 꽃집 건물 측벽을 따라 경사에 맞춰 높이를 달리했다. 흑갈색 바탕, 조명, 인쇄물과 큰 흰 대자보, 하단 화단을 반영했다. 게시물은 색상과 지면 구성을 근사했으며 개별 문구는 판독하지 못했다. [꽃집 입구](https://map.naver.com/p?c=18,0,0,0,adh&p=9Ztwu46vbRhOOawsqJYUfg,26,-3,42,Float)와 [간판 위쪽](https://map.naver.com/p?c=18,0,0,0,adh&p=9Ztwu46vbRhOOawsqJYUfg,27,16,42,Float)을 참고해 간판과 조명, 창 안쪽 커튼과 화환, 열린 유리문과 손잡이를 보강했다. 문이 열리는 각도와 매장 안쪽 진열은 추정값이다.

확인 시점은 `?view=ku-political-gate`, `?view=ku-political-gate-pier`, `?view=ku-political-gate-board`, `?view=ku-political-flower`다. 보행 테스트에서 게시판 끝까지 벽과 통로를 구분하고, 꽃집 유리문과 매장 출입 동선을 검사한다.

## 상남정경관 안암 쪽 현관과 게시판 길

장소·방면정보를 끈 2026년 9월 네이버 거리뷰의 [후문에서 본 기단과 창](https://map.naver.com/p?c=18,0,0,0,adh&p=9Ztwu46vbRhOOawsqJYUfg,59,9,42,Float), [층 사이 석재 띠](https://map.naver.com/p?c=18,0,0,0,adh&p=9Ztwu46vbRhOOawsqJYUfg,60,22,42,Float), [상층 모서리](https://map.naver.com/p?c=18,0,0,0,adh&p=9Ztwu46vbRhOOawsqJYUfg,66,37,80,Float), [꽃집 앞에서 본 중앙 세로창](https://map.naver.com/p?c=18,0,0,0,adh&p=3VltK2Nx2J_NYTuJt04U5A,84,22,80,Float)을 [정경대학 공식 사진](https://hoan.korea.ac.kr/_res/hoan/img/main/visual_intro.jpg)과 대조했다. 남측의 좁은 창 세 줄을 중앙 세로창과 밝은 판석으로 교체하고 두 격자창과 그 아래 석재, 루버와 실외기, 국·영문 현판, 중앙 석재 기둥, 양쪽으로 들어간 현관 및 천장 조명을 추가했다. 게시판 쪽 서벽은 경사면 위로 드러난 창의 높이를 구간마다 다르게 했다.

남측 계단은 지형과 사진을 맞춰 15단으로 추정했다. 정면 왼쪽에서 가려진 계단 일부, 양쪽 난간 치수, 유리문과 손잡이, 상층 중앙창의 전체 길이, 서쪽 안쪽 창 수와 바닥 포장 경계는 실측하지 않았다. 현관 양쪽 모두 유리문 앞까지 보행할 수 있다. 문 안쪽 실내는 구현하지 않았다.

점검 시점은 `?view=ku-sangnam-south`, `?view=ku-sangnam-stairs`, `?view=ku-sangnam-porch`, `?view=ku-sangnam-west`이다. 안암역에서 고려대역까지 이어지는 보행 검사는 계단 앞 포장 구간을 따라 진행한다. 별도 검사에서 좌우 현관 왕복과 매 단의 높이, 유리문과 측벽 및 중앙 기둥의 충돌을 확인한다.

## 고려대로27길 18

[건축물대장 인용 자료](https://open.114.ai.kr/s/g5d3b5d6vpvi)와 [입점 기록](https://ijip.app/s/rdgmg81q)을 대조해 기존 무명 3층 윤곽을 5층 건물로 교체했다. 2026년 9월 네이버 거리뷰에서 장소·방면정보 표시를 끄고 확인했다.

- [보헤미안커피하우스 전면](https://map.naver.com/p?c=18,0,0,0,adh&p=zUpui6lL64KVeecRnj45jw,50,-9,80,Float)과 [차양 아래](https://map.naver.com/p?c=18,0,0,0,adh&p=zUpui6lL64KVeecRnj45jw,88,-8,42,Float)에서 창별 COFFEE 레터링, 블라인드, 화분, 차양과 벤치를 확인했다.
- [주차장과 본어게인](https://map.naver.com/p?c=18,0,0,0,adh&p=4y9KgL5I_874MVUCyOIAkQ,84,-9,80,Float)에서 18번 표찰과 차량 두 대, 창 하단 글씨를 확인했다. [위층](https://map.naver.com/p?c=18,0,0,0,adh&p=vh81M7dCy7lRz_mbiH4aMQ,85,54,80,Float)은 벽돌 창 사이 금속판과 상층 테라스, 중앙 패널을 구분했다.

건물 크기와 단차, 측면 출입문 위치 및 열리는 방향, 카페 실내와 뒤쪽 창 배치는 추정이다. 차량은 기존 모델로 대체했다. 실제 차량 모델, 간판 서체와 로고, 벽돌 색과 줄눈은 일치 검증을 하지 않았다. 위층과 통로 끝 계단은 외관만 구현했다.

게임에서 `?view=ku-bohemian`, `?view=ku-bohemian-entry`, `?view=ku-born-again`으로 확인할 수 있다.

## 정가돈 진입로와 밤새출력

18번지와 꽃집 사이 오르막은 [정가돈 주소 기록](https://open.114.ai.kr/s/33xpn6uicqjl)에 따라 고려대로27길 14 쪽으로 분류했다. 게임에서는 경사로 위쪽 식당을 별도 건물로 배치했다. 2026년 9월 네이버 거리뷰의 장소·방면정보 표시를 끄고 다음 시점을 대조했다.

- [정면 오르막](https://map.naver.com/p?c=18,0,0,0,adh&p=66vAEZRCB3ytVK8k7Le3aA,80,-5,80,Float)과 [보헤미안 쪽에서 본 입구](https://map.naver.com/p?c=18,0,0,0,adh&p=zUpui6lL64KVeecRnj45jw,126,5,80,Float)에서 계단, 블록 경사면, 화단 난간, 전주, 입간판 위치를 확인했다.
- [상단 확대](https://map.naver.com/p?c=18,0,0,0,adh&p=66vAEZRCB3ytVK8k7Le3aA,73,13,42,Float)에서 벽돌 벽, 흰 창틀, 입구 위 조명, 정가돈 간판과 양쪽 화분을 확인했다.
- [밤새출력 측면](https://map.naver.com/p?c=18,0,0,0,adh&p=66vAEZRCB3ytVK8k7Le3aA,111,12,80,Float)과 [꽃집 쪽](https://map.naver.com/p?c=18,0,0,0,adh&p=3VltK2Nx2J_NYTuJt04U5A,49,14,80,Float)을 비교해 가격판과 창문, 토담 간판을 배치했다.

18단과 높이차 약 2.93m는 게임용 추정치다. 간판의 작은 글자와 메뉴 그림, 문이 열리는 방향, 실내 구조와 가구는 현장 일치 검증이 필요하다. 밤새출력은 외관만 반영했다. 진입로는 `?view=ku-jeonggadon`, 출입구는 `?view=ku-jeonggadon-door`, 옆 건물은 `?view=ku-bam-print`로 볼 수 있다.

## 고려대로27길 14 모서리와 토담 지하 출입구

[건물 정보](https://heyzip.kr/building/1129012500100120074)에 따르면 지상 3층과 지하 1층이 있다. [토담 업체 정보](https://bizsurfing.com/p/137602/%ED%86%A0%EB%8B%B4)에는 1층으로 나오지만 [출입구 근접 시점](https://map.naver.com/p?c=18,0,0,0,adh&p=3VltK2Nx2J_NYTuJt04U5A,42,-5,42,Float)에서 메뉴판과 벽면의 B1 화살표를 두 군데 확인해 지하로 연결했다. 17단, 단높이 16.6cm와 계단참, 지하 식당의 벽과 가구 배치는 게임용 추정치다.

[써니사이드 커피 로스터스](https://www.tabling.co.kr/place/677cce6966de5f069882d2d9)는 [정면](https://map.naver.com/p?c=18,0,0,0,adh&p=0_X2ZbknUUKtzxJbF6hqPg,105,-4,80,Float), [테라스](https://map.naver.com/p?c=18,0,0,0,adh&p=0_X2ZbknUUKtzxJbF6hqPg,83,-4,80,Float), [상층과 모서리](https://map.naver.com/p?c=18,0,0,0,adh&p=0_X2ZbknUUKtzxJbF6hqPg,120,22,80,Float)를 비교했다. 2026년 9월 네이버 거리뷰에서 장소·방면정보를 껐다. 모서리를 사선으로 바꾸고 밤새출력 간판과 창을 나눠 배치했다. 카페 목재 문과 천 가림막, 크림색 차양, 화분과 잔디, 줄을 건 조명 기둥, 아이스 커피 입간판을 반영했다. 내부 카운터, 메뉴 내용과 그림, 서체, 배선, 벽돌 재질과 치수는 근사치다.

게임 시점은 `?view=ku-sunnyside`, `?view=ku-sunny-door`, `?view=ku-todam`, `?view=ku-todam-room`이다. `verify:ku-approach`에서 카페와 식당 왕복, 각 계단과 옆 가게 바닥 높이, 계단 측벽과 테라스 충돌을 확인한다.

## 고려대로27길 보행자 우선도로

2026년 9월 네이버 거리뷰에서 장소·방면정보를 끄고 같은 구간의 양방향을 비교했다.

- [CU와 우리은행 사이](https://map.naver.com/p?c=18,0,0,0,adh&p=ROUFCv8_fT0q5i0Q3mQ3Ag,-13,-20,80,Float)에서 보행자 우선도로 두 줄 문구, 서쪽 붉은 띠와 원형 맨홀을 확인했다.
- [가챠숍 쪽에서 본 후문](https://map.naver.com/p?c=18,0,0,0,adh&p=YWIEoWGL-nIVq9wr1fqmXQ,-27,-19,80,Float)과 [후문 앞 보수면](https://map.naver.com/p?c=18,0,0,0,adh&p=pPVB9D5he2HiEHpquOHndg,-22,-19,80,Float)에서 붉은 띠의 방향 전환과 폭 변화, 주차금지 입간판, 배수구를 확인했다.
- [꽃집에서 본 인쇄 골목](https://map.naver.com/p?c=18,0,0,0,adh&p=9Ztwu46vbRhOOawsqJYUfg,-16,-23,80,Float)과 [토담에서 본 반대편](https://map.naver.com/p?c=18,0,0,0,adh&p=0_X2ZbknUUKtzxJbF6hqPg,160,-42,80,Float)에서 안암역 방향의 문구, 흰 경계선과 양쪽 황색 점선을 확인했다.
- [메가커피 앞](https://map.naver.com/p?c=18,0,0,0,adh&p=66vAEZRCB3ytVK8k7Le3aA,-10,-21,80,Float)과 [소바의온도 앞](https://map.naver.com/p?c=18,0,0,0,adh&p=vh81M7dCy7lRz_mbiH4aMQ,-4,-20,80,Float)에서 길 가장자리의 짧은 붉은 띠가 점차 길어지는 패턴을 확인했다.

노면 폭과 띠 간격, 줄눈, 도색의 마모와 시설물 위치는 영상에서 추정했다. 도로 원본의 중복 황색선 네 개는 렌더링에서만 제외했다. `verify:ku-approach`에서 중심과 좌우 55cm를 25cm씩 전진하며 105m의 보행 경로와 입간판 충돌을 검사한다. 확인 시점은 `?view=ku-lane-crossing`, `?view=ku-lane-print`, `?view=ku-lane-todam`, `?view=ku-lane-coffee`다.

## 정경대 후문 계단 오른쪽 주차 공간

2026년 9월 네이버 거리뷰의 장소·방면정보 표시를 끄고 [안암역 쪽](https://map.naver.com/p?c=18,0,0,0,adh&p=YWIEoWGL-nIVq9wr1fqmXQ,9,-22,80,Float), [계단 정면 오른쪽](https://map.naver.com/p?c=18,0,0,0,adh&p=pPVB9D5he2HiEHpquOHndg,76,-25,80,Float), [꽃집 쪽 역방향](https://map.naver.com/p?c=18,0,0,0,adh&p=9Ztwu46vbRhOOawsqJYUfg,125,-16,80,Float)을 대조했다.

- 녹색 자전거와 흰색 자전거, 검은 스쿠터, 흰 뚜껑이 있는 녹색 함, 주황색 탄력봉을 촬영 시점 기준으로 배치했다. 차량 모델과 치수, 함의 용도는 미확인이다. 판독할 수 없는 함의 작은 문구는 줄 형태만 표시했다.
- 담장 앞 보도와 경계석의 높이 및 평면은 추정값이다. 보도 표면과 보행 높이가 같은 꼭짓점을 사용한다. 진입로 충돌 검사에 차량과 함의 위치 및 계단 왕복 경로를 포함했다.
- 게임에서 `?view=ku-political-gate-bikes`로 확인할 수 있다.

## 정경대 후문 게시판에서 상남정경관 서쪽 오르막까지

네이버 거리뷰 장소·방면정보를 끈 상태에서 [석주 사이로 보이는 옹벽과 난간](https://map.naver.com/p?c=18,0,0,0,adh&p=9Ztwu46vbRhOOawsqJYUfg,68,4,42,Float), [게시판 끝과 정경관 화단](https://map.naver.com/p?c=18,0,0,0,adh&p=pPVB9D5he2HiEHpquOHndg,53,6,42,Float), [계단 오른쪽 나무](https://map.naver.com/p?c=18,0,0,0,adh&p=YWIEoWGL-nIVq9wr1fqmXQ,32,5,42,Float)를 대조했다.

기존 지도에서 (-487.6, 311.5)와 (-430.1, 244.6)을 잇는 선을 오르막 중심으로 사용했다. 정경관 방향 갈림길의 포장, 옹벽, 이중 난간, 오르막 가장자리의 석재 화단과 식재를 추가했다. 나무의 수종·수량·간격, 화단의 끊기는 위치, 옹벽의 꺾임과 난간 길이는 후문에서 보이는 범위를 기준으로 추정했다. 특히 언덕 정상 쪽은 거리뷰에서 가려져 있다.

게임 시점은 `?view=ku-gate-bank`, `?view=ku-gate-rail`, `?view=ku-gate-hill`이다. `npm run verify:ku-approach`에서 오르막 중앙과 양옆 1m 위치의 왕복 보행, 화단과 나무, 옹벽과 난간 충돌을 검사한다.

## 우당교양관 서쪽과 KU 시네마트랩 사이의 낮은 통로

장소·방면정보 표기를 끈 네이버 거리뷰에서 [2024년 4월 갈림길](https://map.naver.com/p?c=18,0,0,0,adh&p=BsgvRQBxlTAJSlQQNg8IDQ,-119,9,80,Float)과 2026년 9월 [우당교양관 서측 전경](https://map.naver.com/p?c=18,0,0,0,adh&p=2phMLpL-p_Y5d4Czz9D2Vg,-153,0,80,Float), [자전거와 계단](https://map.naver.com/p?c=18,0,0,0,adh&p=2phMLpL-p_Y5d4Czz9D2Vg,-145,-2,42,Float), [돌담과 구형 등](https://map.naver.com/p?c=18,0,0,0,adh&p=2phMLpL-p_Y5d4Czz9D2Vg,-134,-5,42,Float), [상층부](https://map.naver.com/p?c=18,0,0,0,adh&p=2phMLpL-p_Y5d4Czz9D2Vg,-155,39,80,Float)를 비교했다.

- 시네마트랩으로 오르는 목재 계단 옆에 낮은 포장 통로, 배수구, 입구의 세 말뚝, 자전거 다섯 대와 돌담을 배치했다. 우당교양관 서쪽에는 계단과 상부 참, 창 분할과 수직 석재 장식, 첨두창을 반영했다.
- 계단 13단, 자전거 수와 간격, 옹벽 높이와 가려진 뒷면, 안쪽 차폐문, 상부 문의 유리와 손잡이, 일부 창의 치수는 영상에서 추정했다. 뒤쪽 내부는 확인하지 못했다. 외부 계단은 상부 참까지 왕복할 수 있다.
- 시점은 `?view=ku-cinema-court`, `?view=ku-cinema-cycles`, `?view=ku-cinema-side-door`, `?view=ku-woodang-west`이다. `verify:ku-approach`는 자전거 옆 통과, 계단의 각 단 높이와 난간 충돌, 말뚝과 조명 및 차폐문 충돌을 검사한다.
- 미디어관으로 가는 기존 중심선이 추가한 말뚝과 계단을 지나므로 자전거 옆으로 옮겼다. 두 계단 아래에서 꺾어 미디어관 현관으로 걸어가는 지점은 게임 내 동선에 맞춰 추정했다. 현관까지의 왕복은 `StreetMotion`으로 확인한다.

## 민주광장에서 본 우당교양관 정면

네이버 거리뷰의 장소·방면정보 표기를 끄고 [정면 전경](https://map.naver.com/p?c=18,0,0,0,adh&p=K-7HCKLyD9rloc2BF5oMaA,-106.19,19.9,80,Float)과 [광장 건너편](https://map.naver.com/p?c=18,0,0,0,adh&p=qES_J1lObpJ0cRgGznWzKw,-117,11,42,Float)을 대조했다.

- [왼쪽 날개](https://map.naver.com/p?c=18,0,0,0,adh&p=K-7HCKLyD9rloc2BF5oMaA,-129,26,42,Float)에서 세로로 이어지는 창과 상단 첨두아치 여덟 칸을 세었다. [중앙 탑](https://map.naver.com/p?c=18,0,0,0,adh&p=K-7HCKLyD9rloc2BF5oMaA,-86,21,42,Float)은 현관 위 직사각형 창 세 줄과 그 위의 쌍첨두창, 좁은 세로창을 구분했다. 나무 뒤로 가린 반대편 날개도 여덟 칸으로 가정했다.
- [현관 옆](https://map.naver.com/p?c=18,0,0,0,adh&p=K-7HCKLyD9rloc2BF5oMaA,-83,6,42,Float)의 자전거와 스쿠터, 연보라색 입간판 세 개, [화단 앞](https://map.naver.com/p?c=18,0,0,0,adh&p=K-7HCKLyD9rloc2BF5oMaA,-123,1,42,Float)의 벤치와 장애인 주차 표시를 반영했다. 게시물은 판독 가능한 색과 배치만 표현했다. 창이 열린 위치, 수목, 벤치와 주차 차량의 수와 치수는 추정했다.
- 게임 시점은 `?view=ku-woodang-plaza`, `?view=ku-woodang-entrance`, `?view=ku-woodang-bays`, `?view=ku-woodang-apron`, `?view=ku-woodang-notices`에서 확인할 수 있다. `scripts/verify-ku-woodang.mjs`에서 화단을 따라 46m를 왕복하고 광장에서 현관까지 오가는 경로와 장애물 높이에 따른 충돌을 검사한다.

### 우당교양관 상층 확대 대조

장소·방면정보를 끈 시야각 24° 거리뷰에서 [동쪽 끝 돌출부](https://map.naver.com/p?c=18,0,0,0,adh&p=K-7HCKLyD9rloc2BF5oMaA,-141,34,24,Float), [반복되는 창과 석재 기둥](https://map.naver.com/p?c=18,0,0,0,adh&p=K-7HCKLyD9rloc2BF5oMaA,-125,27,24,Float), [중앙 탑](https://map.naver.com/p?c=18,0,0,0,adh&p=K-7HCKLyD9rloc2BF5oMaA,-90,24,24,Float)을 다시 확인했다. 끝 돌출부의 네 창은 두 쌍으로 묶이고, 중앙 탑은 가운데 두 창만 큰 아치 하나를 공유한다. 그 위 원형 장식과 갈라진 석재 창살, 상층 형광등의 밝은 사각형을 모델링했다. 줄눈 간격과 돌 표면의 요철, 각 조명 위치는 사진에 맞춰 추정했다.

현관 양편의 일곱 나무는 화단 안에 줄기를 두고 가까이에서 3D 모델로 전환한다. 기존 플라타너스 모델로 수관 폭과 기울기를 근사했다. 수종과 개별 가지 모양은 미확인이다. 먼 거리나 모델 로드 실패 시에는 평면 수목이 표시된다.

## 정경관과 국제관 사이 타이거플라자

[고려대 캠퍼스맵](https://www.korea.ac.kr/campusMap/ko/view.do)의 [건물 80번](https://www.korea.ac.kr/campusMap/ko/80/buildDetailView.do?command=build)과 [공식 사진](https://www.korea.ac.kr/sites/ko/atchmnfl/campusMap/thumbnail/egovtemp_201406030521364020.gif)으로 건물명과 지상 4층·지하 1층 규모를 확인했다. 지도 외곽선의 첫 두 꼭짓점 (-446.5,254.5), (-435,221.1)을 정면 양 끝으로 사용한다.

네이버 거리뷰의 장소·방면정보 표기를 끄고 [정경관 쪽 유리 입면](https://map.naver.com/p?c=18,0,0,0,adh&p=SUWOeCa8s9Kwl0iQNMRXtQ,-28,12,80,Float), [상부 영문 간판](https://map.naver.com/p?c=18,0,0,0,adh&p=SUWOeCa8s9Kwl0iQNMRXtQ,-62,48,80,Float), [2층 난간과 원기둥](https://map.naver.com/p?c=18,0,0,0,adh&p=TKKjhTH1YmFVq_xKVdDFig,-75,12,80,Float), [국제관 방면](https://map.naver.com/p?c=18,0,0,0,adh&p=qaA8nsty8hy1c1d_HbCn1A,-153,10,80,Float)을 대조했다. 세 지점 모두 2012년 4월 영상이다. 옥상 장식과 파라솔은 당시 모습을 참고했다.

점포는 네이버 지도의 [이마트24](https://pcmap.place.naver.com/cvs/1499691123/home), [맘스터치](https://pcmap.place.naver.com/restaurant/37393399/home), [이디야커피](https://map.naver.com/p/search/이디야커피%20고대타이거프라자점) 등록 정보를 참고했다. 이마트24 방문 사진에서 진열대, 바닥, 조명 형태를 확인했다. 매장 순서와 폭, 안쪽 통로와 조리대, 간판 색·크기, 블라인드, 건물 후면과 층고는 추정이다. 1층 두 점포와 2층 카페, 테라스까지 입장할 수 있다. 지하 점포와 3층 이상 실내는 구현하지 않았다. 지형과 연결한 앞쪽 경사도 게임 내 추정이다.

시점은 `?view=ku-tiger-plaza`, `?view=ku-tiger-roof`, `?view=ku-tiger-terrace`, `?view=ku-tiger-shops`, `?view=ku-tiger-emart`, `?view=ku-tiger-moms`이다. `node --experimental-strip-types --test scripts/verify-ku-tiger-plaza.mjs`로 시점의 보행 가능 여부, 파라솔 옆과 원기둥 뒤 통로, 두 점포 출입구 왕복 및 가구 충돌을 확인한다.

### 타이거플라자 2층 이디야와 계단

[이디야커피 고대타이거프라자점](https://pcmap.place.naver.com/restaurant/1333447702/home)의 2층 주소와 [방문 사진](https://pcmap.place.naver.com/restaurant/1333447702/photo)에서 목재 좌석, 밝은 사각 탁자와 검은 받침, 창가, 상품 선반, 검은 조명 레일과 밝은 벽을 확인했다. 장소·방면정보 표기를 끄고 본 [정면 유리문](https://map.naver.com/p?c=18,0,0,0,adh&p=SUWOeCa8s9Kwl0iQNMRXtQ,-9,2,32,Float)과 [테라스 난간](https://map.naver.com/p?c=18,0,0,0,adh&p=TKKjhTH1YmFVq_xKVdDFig,-91,18,32,Float)은 2012년 4월 모습이다.

파라솔 사이 출입구에서 1층 로비, 두 구간의 계단, 2층 계단참을 거쳐 테라스와 카페로 걸어갈 수 있다. 22단 계단의 방향, 층고, 복도, 매장 구획, 간판 부착 위치, 좌석 수와 배치, 상품 세부는 사진에서 확인할 수 없어 추정했다. 액자에는 사진에서 구분되는 색상만 반영했다. 1층 매장 내부와 바로 위 카페, 로비와 그 위 계단참은 직전 보행 높이에 따라 이동 층을 구분한다.

추가 시점은 `?view=ku-tiger-lobby`, `?view=ku-tiger-stairs`, `?view=ku-tiger-gallery`, `?view=ku-tiger-coffee`, `?view=ku-tiger-seats`이다.

### 인문관 신축 현장과 자유마루 앞길 (2026-12-12)

[고려대 지속가능원](https://sustainability.korea.ac.kr/campus/JEDI_view.html?no=78&page=1)의 지하 2층·지상 3층 계획과 [12월 11일 서울동북신문 현장 사진](https://www.dongbuknews.com/news/articleView.html?idxno=7824)을 기준으로, 지도 원본의 인문사회관 6층 표기를 유지하되 게임에서는 지상 3개 층의 공사 현장을 그린다. 국제관 오르막 쪽은 모서리 철제 비계, 적색 보호망과 녹색 세로 띠, 상부 흰 천, 경사로의 청·홍 물결 가림판과 난간을 반영했다.

네이버 거리뷰에서 장소·방면정보를 끄고 [2026년 9월 전경](https://map.naver.com/p?c=18,0,0,0,adh&p=Z-NBsMdhAMIX2CiDOpyBqg,-116,11,80,Float), [현수막](https://map.naver.com/p?c=18,0,0,0,adh&p=Z-NBsMdhAMIX2CiDOpyBqg,-120,12,32,Float), [공사장 입구](https://map.naver.com/p?c=18,0,0,0,adh&p=Z-NBsMdhAMIX2CiDOpyBqg,-143,6,32,Float), [오르막 상단](https://map.naver.com/p?c=18,0,0,0,adh&p=Z-NBsMdhAMIX2CiDOpyBqg,-96,9,32,Float)을 비교했다. 9월의 높은 흰 가림벽은 12월 사진과 달라 오르막에는 낮은 패널을 사용했다. [자유마루 방향](https://map.naver.com/p?c=18,0,0,0,adh&p=Tfzst_31Iw5Onjmh0xKdmA,-34,10,80,Float)은 2024년 자료라 현재의 배치를 확인할 수 없다.

현수막 문구와 가림판은 직접 그렸다. 로고와 서체, 층고, 가려진 창과 후면, 가림판 길이와 난간 위치는 추정했다. 지하층과 공사장 내부는 구현하지 않았다. 기존 건물 외곽선을 이용했으며 현장 외곽은 진입을 막았다.

게임 시점은 `?view=ku-humanities`, `?view=ku-humanities-hill`, `?view=ku-humanities-plaza`다. `node --experimental-strip-types --test scripts/verify-ku-humanities.mjs`로 세 시점, 경계와 난간 충돌, 오르막 42.7m와 자유마루 앞 66m의 왕복 보행을 검사한다.

### 국제관 남동쪽 유리 외벽과 현관

장소·방면정보를 끈 네이버 거리뷰에서 2012년 4월 촬영된 [왼쪽 벤치](https://map.naver.com/p?c=18,0,0,0,adh&p=Bt76MKzjBLiHh4QC91Hweg,-90,7,80,Float), [상층부](https://map.naver.com/p?c=18,0,0,0,adh&p=Bt76MKzjBLiHh4QC91Hweg,-43,29,80,Float), [현관 정면](https://map.naver.com/p?c=18,0,0,0,adh&p=vjcfoj-OjAYTtSY-T3DZ8A,-85,1,80,Float), [우측 표지석](https://map.naver.com/p?c=18,0,0,0,adh&p=vjcfoj-OjAYTtSY-T3DZ8A,-52,10,80,Float)을 대조했다. [국제대학원 모집요강 표지](https://int.korea.edu/kuis/community/news.do?articleNo=1586052&attachNo=323250&mode=download#page=1)에서도 짙은 색 차양과 현관 전면 석재 화단이 보인다. 사진의 실제 촬영 연도는 확인하지 못했다.

남동쪽 긴 면에 환기창 띠 세 줄, 상부 기둥과 돌출 지붕, 현관 차양 하부 격자와 조명, 금속 띠와 긴 손잡이가 달린 유리문을 배치했다. 좌측 벤치 네 개, 화단, 우측 표지석, 가로등, 경사로와 난간, 경계석과 배수구를 추가했다. 벤치와 화단 사이의 물체는 휴지통으로 추정했다. 봄철 꽃 색을 참고했고 유리창 분할 수, 경사로 기울기, 표지 글자와 조경 위치 등은 실측 전이다. 다른 면은 기존 모델을 사용한다. 현관 유리문은 닫힌 형태이며 로비는 구현하지 않았다.

`?view=ku-international`, `?view=ku-international-steps`, `?view=ku-international-garden`, `?view=ku-international-glass`에서 확인한다. `node --experimental-strip-types --test scripts/verify-ku-international.mjs`가 시점 충돌, 계단과 경사로의 왕복, 화단 옆 통행, 유리면이 벽 바깥에 있는지 검사한다.

### 국제관과 타이거플라자 사이 현수막 길

2012년 4월 네이버 거리뷰에서 장소·방면정보를 끄고 [국제관에서 타이거플라자 쪽](https://map.naver.com/p?c=18,0,0,0,adh&p=qaA8nsty8hy1c1d_HbCn1A,-140,12,80,Float), [반대 방향](https://map.naver.com/p?c=18,0,0,0,adh&p=TKKjhTH1YmFVq_xKVdDFig,43,9,80,Float), [남측 석재 벽과 화단](https://map.naver.com/p?c=18,0,0,0,adh&p=qaA8nsty8hy1c1d_HbCn1A,-103,4,80,Float), [난간 쪽](https://map.naver.com/p?c=18,0,0,0,adh&p=qaA8nsty8hy1c1d_HbCn1A,-179,8,80,Float)을 비교했다.

[초청강연](https://map.naver.com/p?c=18,0,0,0,adh&p=qaA8nsty8hy1c1d_HbCn1A,-155,11,32,Float)과 [대학원 공모](https://map.naver.com/p?c=18,0,0,0,adh&p=TKKjhTH1YmFVq_xKVdDFig,33,6,18,Float)의 큰 문구와 색을 읽어 양면에 나눠 그렸다. 아래쪽 천은 한쪽에서 글씨가 희미하게 비치고 두 곳에서 들린다. 로고와 세부 문구, 그림, 날짜 표기 형식, 천의 굴곡과 지지대 높이는 근사치다. 2012년의 게시물과 봄철 조경을 재현했다. 맞은편 인문관은 2026년 공사 당시 모델이므로 같은 시점의 풍경으로 볼 수 없다.

국제관 남쪽으로 돌아가는 석재 벽, 화단과 소나무, 맞은편 낮은 난간과 관목, 도로가 꺾이는 구간의 포장을 추가했다. 시점은 `?view=ku-international-cloth`, `?view=ku-tiger-walk`, `?view=ku-international-pines`이다. `scripts/verify-ku-international.mjs`에서 보행자의 현수막 아래 통과, 높은 물체와 지주 충돌, 중앙과 양쪽 가장자리 왕복을 확인한다.

### 정후 오르막 위 타이거플라자 갈림길

네이버 거리뷰 장소·방면정보를 끄고 2012년 4월 [내리막 전경](https://map.naver.com/p?c=18,0,0,0,adh&p=SUWOeCa8s9Kwl0iQNMRXtQ,-139,-9,80,Float), [차단석과 화살표](https://map.naver.com/p?c=18,0,0,0,adh&p=SUWOeCa8s9Kwl0iQNMRXtQ,-146,-11,18,Float), [타이거플라자 안내 기둥](https://map.naver.com/p?c=18,0,0,0,adh&p=SUWOeCa8s9Kwl0iQNMRXtQ,-122,-4,18,Float), [모서리 석재 포장과 맨홀](https://map.naver.com/p?c=18,0,0,0,adh&p=SUWOeCa8s9Kwl0iQNMRXtQ,-114,-5,32,Float), [정경관 하부 창](https://map.naver.com/p?c=18,0,0,0,adh&p=SUWOeCa8s9Kwl0iQNMRXtQ,-96,0,80,Float)을 대조했다.

정후 오르막 포장이 끊기던 지점부터 타이거플라자 앞까지 도로와 화단을 연장했다. 꺾인 화단과 교목, 노란 줄무늬 차단석 세 개, 노면 화살표와 층별 안내 기둥을 추가했다. 일부만 읽히는 노면 글자는 ‘진입금지’로 추정했다. 안내 기둥 하단은 촬영 당시의 점포가 판독되지 않아 게임의 이마트24·맘스터치·이디야 명칭을 사용했다. 차단석 간격, 맨홀 크기, 화단과 나무 위치는 실측 전이다. 정경관 서쪽 윗길의 석재 띠에 좁은 쌍창과 세로 유리창을 반영했으나 2024년 리모델링 뒤 이 면의 창 배치는 추가 확인이 필요하다.

게임 시점은 `?view=ku-gate-bend`, `?view=ku-gate-directory`, `?view=ku-gate-stops`이다. `scripts/verify-ku-approach.mjs`의 ‘Both gaps’ 검사는 게시판 위부터 타이거플라자 앞까지 두 통로의 왕복 보행과 시점, 안내 기둥, 차단석과 교목 충돌을 검사한다.

### 상남정경관 북측 현관

장소·방면정보를 끈 2012년 4월 네이버 거리뷰의 [정면](https://map.naver.com/p?c=18,0,0,0,adh&p=TKKjhTH1YmFVq_xKVdDFig,167,6,18,Float), [상부](https://map.naver.com/p?c=18,0,0,0,adh&p=TKKjhTH1YmFVq_xKVdDFig,167,20,18,Float), [측면](https://map.naver.com/p?c=18,0,0,0,adh&p=SUWOeCa8s9Kwl0iQNMRXtQ,141,4,80,Float)을 참고해 돌출된 반원 아치와 양측 석재 기둥을 구성했다. [2025년 정책대학원 사진](https://kopolicy.korea.ac.kr/kopolicy/about/photo.do?articleNo=780596&mode=view)을 기준으로 중앙을 비우고 국영문 건물명, 천장 매입등 두 줄, 안쪽 유리문과 손잡이를 배치했다. 계단 다섯 단과 현관 치수는 추정값이며 리모델링 이후 아치 상부는 추가 확인이 필요하다.

시점은 `?view=ku-sangnam-arch`, `?view=ku-sangnam-north`, `?view=ku-sangnam-doors`이다. 접근로 테스트에서 계단과 현관의 왕복 보행 및 기둥·출입문 충돌을 확인한다.
