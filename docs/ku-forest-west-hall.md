# 다람쥐길과 서관

## 다람쥐길

[고려대 공개 사진](https://www.korea.ac.kr/sites/ko/atchmnfl/bbs/44/20231121_141421266_44838.jpg)의 회색 포장과 낮은 석축, 검은 등주, 머리 위로 이어지는 녹음을 기준으로 삼았다. [구 교환실 쪽 거리뷰](https://map.naver.com/p?c=18.60,0,0,0,adh&p=Qe3i0L2-ovU2njpGPj0tcA,-66,3,80,Float)와 기존 계단 모델을 연결했다.

[OSM 792411485](https://www.openstreetmap.org/way/792411485)의 양 끝 사이 약 103m를 따라 경사면을 절개한다. 게임 도로 데이터의 기본 폭 1.7m는 그대로 보존하고 화면과 보행 판정은 양쪽 가장자리를 포함해 2.46m로 추정했다. 계단과 양 끝 접속부의 기존 지형을 기준으로 중간 높이를 보간했다. 석축 단수와 수목, 등주의 정확한 개수, 높이 및 좌표는 추정이다. 그늘은 노면에 고정한 절차적 효과다.

## 서관

- [문과대학의 서관 자료](https://libart.korea.ac.kr/libart/notice/notice2.do?article.offset=20&articleLimit=10&articleNo=336695&mode=view&totalBoardNo=&totalNoticeYn=N)와 [캠퍼스 사진](https://dobelion.github.io/polarBear/html5up-multiverse/index.html)을 기존 건물 윤곽 및 전면 아치와 대조했다.
- 2012년 4월 [후면 출입구](https://map.naver.com/p?c=18.60,0,0,0,adh&p=v_zaiJThYFoTM30YpdGhQw,35,6,70,Float)와 [중정](https://map.naver.com/p?c=18.60,0,0,0,adh&p=v_zaiJThYFoTM30YpdGhQw,113,4,80,Float)을 바탕으로 차양, 발코니, 창살, 녹청색 지붕과 잔디 경계를 구성했다. 당시와 현재의 차이, 후문 계단의 단수와 치수, 건물 사이 조경의 세부 배치는 현장 확인이 필요하다.
- [조지훈 시비 사진](https://map.naver.com/p?c=18.60,0,0,0,adh&p=v_zaiJThYFoTM30YpdGhQw,-21,9,46,Float)과 [고려대 안내](https://sustainability.korea.ac.kr/campus/SDG_view.html?no=1168&page=1)를 참고했다. 받침과 세 석재의 비례 및 위치는 근사치다. 비문은 표제와 작가명으로 축약했다.

원본 사진을 게임에 넣지 않았다. 보행 검사는 `node --test scripts/verify-ku-forest.mjs scripts/verify-ku-footways.mjs`로 실행한다. 브라우저에서 `?view=ku-squirrel-west`, `?view=ku-squirrel-shade`, `?view=ku-squirrel-east`, `?view=ku-west-court`, `?view=ku-west-wing`, `?view=ku-jihoon-stone`으로 이동할 수 있다.
