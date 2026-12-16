# 자연계 현수막 대조 기록

촬영일별로 다른 게시물을 한 월드에 재현했다. 2026년 12월 15일에 동시에 걸려 있었다는 의미는 아니다. 인쇄 원본, 학교 문장 세부, 개인정보, QR 연결과 뒷면은 재현하지 않았다. 지지대 높이와 천 처짐은 보행자 시점에서 추정했다.

## 동문 F05

[2025년 11월 왼쪽](https://map.naver.com/p?c=17.00,0,0,0,adh&p=rBvBqfJtsyeNB-Uhw9xTPw,82,6,18,Float)과 [오른쪽](https://map.naver.com/p?c=17.00,0,0,0,adh&p=rBvBqfJtsyeNB-Uhw9xTPw,120,4,30,Float)을 출구를 향해 위에서 아래로 읽었다. f.md의 임시 도형을 다음 순서로 교체했다.

| 왼쪽 | 오른쪽 |
| --- | --- |
| 흰색 바탕과 자주색 띠. 제목 판독 불가로 학교명만 표기 | 흰색 5급 행정고시 합격 축하. 생명과학대학 고시실 글자 확인. 가려진 축하 문구 일부 추정 |
| 연분홍 [제5회 학부대학 에세이 공모전](https://uc.korea.ac.kr/uc/curriculum/requirements_writing_notice.do?articleNo=785333&mode=view) | 자주색 기술직렬 최종합격 축하. 개별 합격자 명단 생략 |
| 금색 경축 월계수와 [이인규 교수 제70회 대한민국학술원상](https://www.korea.ac.kr/bbs/ko/42/121115/artclView.do) | [CHOO CHOO DAY 학생창업가 데모데이](https://biz.korea.ac.kr/news/news_view.html?g=n&key=&keyfield=&no=4296&page=24). QR 위치는 장식 무늬 |
| 검정과 분홍 [Lab to Life 연구페스티벌](https://www.korea.ac.kr/bbs/ko/42/121173/artclView.do) | 한 칸을 띄우고 청색에서 자주색으로 바뀌는 [QS Higher Ed Summit](https://www.korea.ac.kr/bbs/ko/42/121135/artclView.do) |

## 그 밖의 확인 지점

- [A09 서관 경사로](https://map.naver.com/p?c=17.00,0,0,0,adh&p=BGlHRF6MlXu-84SrnCRC2Q,134,-6,16,Float). 2026년 5월 하늘색, 미색, 흰색 세 장. 가운데 [총장님과의 대화](https://www.korea.ac.kr/bbs/ko/42/121844/artclView.do)의 일정과 장소는 학교 기록으로 보완했다. 위아래 두 장은 내용을 읽을 수 없어 학교명으로 대체했다. 9월 광장 쪽에서는 다른 색이 보인다.
- [D03 미래융합기술관 앞](https://map.naver.com/p?c=17.00,0,0,0,adh&p=i9TDZmTHclYVQs8ViwKCLA,90,2,25,Float). 2026년 5월 야외 탁자 옆 세로 깃발 한 쌍. [개교 121주년 기념식 및 고대인의 날](https://www.korea.ac.kr/ko/552/subview.do?enc=Zm5jdDF8QEB8JTJGa3VzdG9yeSUyRmtvJTJGYXJ0Y2xWaWV3LmRvJTNGYXJ0Y2xTZXElM0QyODM0OSUyNg%3D%3D) 행사명과 날짜를 확인했다.
- 과학도서관 C03~06과 창의관 E06의 9월 거리뷰에서는 외부 현수막의 위치와 문구를 함께 확정하기 어려웠다. 창의관 유리 너머 분홍색 띠는 반사와 구분하기 어려워 외부에 별도 게시물을 만들지 않았다.

기존 간판 텍스처 끝에 인쇄물 한 장당 네 칸을 사용한다. 제어점에서 천이 처져도 글자는 이어지며, 서관과 미래융합기술관 지지대는 기존 화단과 탁자의 충돌 범위에 둔다. 동문은 89번 차로와 겹치던 왼쪽 틀을 길 밖으로 옮기고 오른쪽 틀을 454번 보도와 나란히 돌렸다. 지주 사이에 낮은 천이 있어 걸어서 통과할 수 없게 했다. scripts/verify-ku-sci-f.mjs에서 동문 보행과 차로 89~245의 왕복 통행을 검사한다. scripts/verify-ku-lettering.mjs에서 표면 개수와 두 텍스처 해상도를 검사한다.
