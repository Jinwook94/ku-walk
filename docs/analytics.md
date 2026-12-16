# 고려대 산책 행동 분석

이벤트 계약은 [events.json](../serverless-sam-go/internal/analytics/events.json)에서 공유합니다. 웹과 Go에서 `page_viewed`, `button_clicked`, `game_ready`, `api_called`를 기록합니다. 페이지 이름과 버튼 이름은 화면 언어와 독립적입니다. 채팅은 `join`에서 받은 브라우저 분석 정보를 연결 상태에 저장합니다. 최초 WebSocket 연결처럼 식별 정보를 받을 수 없는 API 요청도 별도로 기록합니다.

## 공통 속성과 보관

`$device_id`는 웹 저장소에 생성한 브라우저 ID입니다. 계정 가입 기능이 없는 현재에는 이 값을 `distinct_id`로 사용합니다. `session_id`의 범위는 브라우저 탭의 세션입니다. `initial_referrer`에는 최초 외부 유입의 origin만 남습니다. 브라우저와 OS는 User-Agent에서 추정하고, 화면 크기는 CSS 픽셀로 저장합니다.

`time`은 이벤트 발생 시각의 Unix 초입니다. 시간순 조회에는 `occurred_at_ms`를 사용합니다. `event_sent_at`은 최초 이벤트 생성 시각이고, `time_processed_utc`는 수집 Lambda가 처리한 UTC 시각입니다. 재전송에서는 이벤트 ID와 발생 시각을 유지합니다. 채팅 본문·인증 토큰·IP·URL 쿼리는 분석 테이블에 저장하지 않습니다.

SAM이 브라우저 수집 API, 수집 Lambda, 채팅 로그 구독 필터와 분석 전용 DynamoDB를 관리합니다. `AnalyticsRetentionDays` 기본값은 90일입니다. 수집 Lambda에는 테이블 쓰기 권한만 부여하며, 조회 명령은 분석 테이블과 보조 인덱스의 `dynamodb:Query` 권한을 사용합니다.

## 대자보 행동

두 캠퍼스의 대자보는 `location_id`로 위치를 구분합니다. 값은 `ku-political-gate-board-upper` 또는 `ku-sci-east-board`입니다. 글별 행동에는 `target_resource_type=daejabo`와 `target_resource_id`를 기록합니다. ID는 정렬이나 필터에 따라 달라지지 않는 원문 게시글 번호입니다. 제목, 본문, 작성자와 찬반 분류는 보내지 않습니다.

| 행동 | 이벤트 | 구분 |
| --- | --- | --- |
| 목록 조회 | `page_viewed` | `page_name=daejabo_list`. 진입 경로 `entry_point`는 게시판 열기 `board`, 상세에서 복귀 `back`, 없는 글 링크 `missing_link` |
| 상세 조회 | `page_viewed` | `page_name=daejabo_detail`. 목록에서 열면 `list`, 공유 링크에서 바로 열면 `shared_link` |
| 공유 클릭 | `button_clicked` | `button_name=share_daejabo`. 기기 공유창에서 취소해도 클릭은 기록 |
| 하트 클릭 | `button_clicked` | `button_name=heart_daejabo`. 버튼을 누른 횟수만 집계 |

공유와 하트의 `page_name`은 클릭한 화면입니다. 공유 링크로 상세를 바로 열면 목록 조회는 발생하지 않습니다. 목록에서 필터만 바꾸거나 하트 합계를 새로 받아올 때도 조회를 추가하지 않습니다.

같은 위치·화면·글의 하트는 기존 분석 큐에서 1.5초 이내 최대 100회까지 한 레코드에 모읍니다. 각 클릭의 시각은 `occurred_at_ms`에 `properties.click_offsets_ms`의 각 값을 더해 구합니다. 수집기는 검증한 배열의 길이로 `properties.click_count`를 계산합니다. 전송이 시작된 레코드는 변경하지 않으며 재전송 시 동일한 이벤트 키를 사용합니다. 채팅의 하트 저장 요청 수와 클릭 횟수는 별도로 집계합니다.

`analytics-report`의 `page_views`에는 대자보 화면 조회가 포함됩니다. 게임 페이지 조회는 `page_views_by_name.game`으로 구분합니다. `button_clicks`는 하트 클릭 횟수를 합산하고, `daejabo_posts`에는 글 ID별 상세 조회·공유 클릭·하트 클릭 수가 표시됩니다.

운영 배포 시 수집 Lambda를 웹보다 먼저 갱신해야 새 필드가 저장됩니다. 기존 분석 테이블과 인덱스를 그대로 사용합니다. 프로젝트 디렉터리에서 `node scripts/verify-daejabo-analytics.mjs`로 실제 서버에 전송하지 않고 브라우저 동작을 검사할 수 있습니다.

## 읽기 전용 조회

운영 테이블 이름은 `ap-northeast-2`의 `ku-walk-chat-prod` 스택 출력 `AnalyticsTableName`에서 확인할 수 있습니다. 해당 AWS 프로필과 리전을 지정한 뒤 `serverless-sam-go`에서 실행합니다.

```sh
go run ./cmd/analytics-report --table "$ANALYTICS_TABLE" --from 2026-12-09 --through 2026-12-15
go run ./cmd/analytics-report --table "$ANALYTICS_TABLE" --visitor "$DISTINCT_ID" --from 2026-12-09 --through 2026-12-15
```

날짜는 UTC 기준이며 양끝 날짜를 포함합니다. 첫 명령은 기간 내 페이지 조회, 고유 브라우저 방문자, 게임 준비 완료, 버튼별 클릭, API별 호출과 실패를 집계합니다. 두 번째 명령은 지정 ID의 이벤트를 시간순으로 출력합니다.

운영 배포 스크립트는 스택 출력 `AnalyticsUrl`과 Git 커밋을 웹 빌드에 연결합니다. 로컬 웹에는 `VITE_ANALYTICS_URL`을 명시하면 수집이 켜집니다. DynamoDB Local을 사용할 때는 `ANALYTICS_TABLE`, `ANALYTICS_DYNAMODB_ENDPOINT`, `ANALYTICS_LOCAL_ADDR`, `ALLOWED_ORIGINS`, `STAGE=local`을 지정해 `go run ./cmd/analytics`를 실행할 수 있습니다. 로컬 프로세스는 루프백에 바인딩합니다.
