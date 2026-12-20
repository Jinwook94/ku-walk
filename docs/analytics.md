# 고려대 산책 행동 분석

이벤트 계약은 [events.json](../serverless-sam-go/internal/analytics/events.json)에서 공유합니다. 웹과 Go에서 `page_viewed`, `button_clicked`, `game_ready`, `play_summary`, `api_called`를 기록합니다. 페이지 이름과 버튼 이름은 화면 언어와 독립적입니다. 채팅은 `join`에서 받은 브라우저 분석 정보를 연결 상태에 저장합니다. 최초 WebSocket 연결처럼 식별 정보를 받을 수 없는 API 요청도 별도로 기록합니다.

## 공통 속성과 보관

`$device_id`는 웹 저장소에 생성한 브라우저 ID입니다. 계정 가입 기능이 없는 현재에는 이 값을 `distinct_id`로 사용합니다. `session_id`의 범위는 브라우저 탭의 세션입니다. `initial_referrer`에는 최초 외부 유입의 origin만 남습니다. 브라우저와 OS는 User-Agent에서 추정하고, 화면 크기는 CSS 픽셀로 저장합니다.

`time`은 이벤트 발생 시각의 Unix 초입니다. 시간순 조회에는 `occurred_at_ms`를 사용합니다. `event_sent_at`은 최초 이벤트 생성 시각이고, `time_processed_utc`는 수집 Lambda가 처리한 UTC 시각입니다. 재전송에서는 이벤트 ID와 발생 시각을 유지합니다. 채팅 본문·인증 토큰·IP·URL 쿼리는 분석 테이블에 저장하지 않습니다.

SAM이 브라우저 수집 API, 수집 Lambda, 채팅 로그 구독 필터와 분석 전용 DynamoDB를 관리합니다. `AnalyticsRetentionDays` 기본값은 90일입니다. 수집 Lambda에는 테이블 쓰기 권한만 부여하며, 조회 명령은 분석 테이블과 보조 인덱스의 `dynamodb:Query` 권한을 사용합니다.

## 접속 환경과 게임 조작

운영 웹은 같은 도메인의 `/api/analytics/events`로 전송합니다. CloudFront가 원본 요청에 추가한 국가 코드는 `viewer_country`에 저장합니다. VPN 등으로 실제 위치와 다를 수 있고 기존 클라이언트나 채팅 API 이벤트에는 없을 수 있습니다. `browser_language`와 `time_zone`은 브라우저 설정입니다. 국가 정보는 통계 용도로만 사용합니다.

`play_summary`는 구간별 증가량입니다. 첫 10초 이후에는 조작이나 이동이 있으면 30초 간격으로 기존 큐에 넣습니다. 지역 전환과 탭 숨김 및 종료 시에도 남은 구간을 보냅니다. 브라우저가 강제로 종료되면 마지막 구간이 누락될 수 있습니다. 방문자별 합산 전에 쿼리 범위에 걸친 구간에 유의합니다.

- `walk_cm`, `drive_cm`, `fly_cm`은 게임 좌표에서 매 시뮬레이션 단계에 이동한 거리입니다. 도보와 운전은 수평 거리, 비행은 수직 이동도 포함합니다. 장소 선택이나 모드 전환에 따른 순간 이동은 제외합니다.
- `joystick_ms`는 패드를 누른 시간입니다. `camera_yaw_deg`와 `camera_pitch_deg`는 직접 시점 회전과 조향으로 생긴 각도의 절댓값 합계입니다.
- `play_ms`는 게임 실행 시간, `active_ms`는 입력 중이거나 마지막 입력 후 5초 이내인 시간입니다. 숨김과 로딩, 게임이 멈춘 대화상자는 제외하고 한 프레임을 최대 250ms로 계산합니다.
- `mode`, `region`, `last_place`와 `last_x_m`, `last_y_m`, `last_z_m`은 마지막 모드, 맵, 확인 가능한 실내 구역 또는 도로명과 미터 단위 게임 좌표입니다. `visited_cells`는 맵별 100m 격자 `floor(x/100):floor(z/100)`의 집합입니다. 기기 GPS를 사용하지 않습니다.

검증은 `node --experimental-strip-types --test scripts/verify-play.mjs`와 `make -C serverless-sam-go check`로 실행합니다.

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

## DynamoDB 저장 형식

이벤트 계약과 저장 형식은 독립적으로 관리합니다. 기존 레코드는 그대로 두며 새 레코드에 저장 형식 번호 `v=1`을 붙입니다. 분석할 때는 아래 `analytics-report` 명령이나 Go의 `Store.Query`를 사용합니다. DynamoDB 원시 항목을 바로 집계하면 일부 속성이 누락됩니다.

- 브라우저 ID는 `distinct_id`, 삽입 ID는 `event_key`의 첫 `#` 뒤 문자열, Unix 초는 `occurred_at_ms`로 복원합니다. 서비스와 이벤트 유형별 출처, 사용자 유형과 플랫폼도 조회 시 복원합니다. 발생 시각의 UTC 밀리초 표기와 정확히 일치하는 전송 시각만 생략합니다.
- 속성 이름과 값, 중첩 구조를 포함해 920바이트 이하를 목표로 합니다. 이를 넘으면 환경 정보와 이벤트 속성을 JSON으로 묶어 zlib로 무손실 압축합니다. 압축된 항목에서도 이벤트명과 발생 시각, 방문자 및 세션 식별자, 국가를 직접 조회할 수 있습니다.
- 압축 후에도 큰 값은 같은 테이블의 별도 파티션에 나누어 저장합니다. 조각은 원본과 만료 시각이 같고 일별 인덱스에는 들어가지 않습니다. 조각을 먼저 저장하고 이벤트를 마지막에 기록합니다. 조회 시 조각을 순서대로 읽고 무결성을 확인합니다. 이 경우에만 추가 쓰기와 조회가 발생합니다.
- 로컬 검증은 DynamoDB Local 실행 후 `DYNAMODB_LOCAL_URL=http://127.0.0.1:18019 make -C serverless-sam-go check`로 진행합니다.

## 읽기 전용 조회

운영 테이블 이름은 `ap-northeast-2`의 `ku-walk-chat-prod` 스택 출력 `AnalyticsTableName`에서 확인할 수 있습니다. 해당 AWS 프로필과 리전을 지정한 뒤 `serverless-sam-go`에서 실행합니다.

```sh
go run ./cmd/analytics-report --table "$ANALYTICS_TABLE" --from 2026-12-09 --through 2026-12-15
go run ./cmd/analytics-report --table "$ANALYTICS_TABLE" --visitor "$DISTINCT_ID" --from 2026-12-09 --through 2026-12-15
```

기간 내 모든 이벤트를 복원하려면 첫 명령에 `--events`를 추가합니다. 날짜와 이벤트 종류별로 묶은 JSON Lines를 출력하며 전체 시간순 정렬에는 `occurred_at_ms`를 사용합니다. 파일로 보관할 때는 저장소 루트의 `output/analytics/` 아래에 저장합니다.

날짜는 UTC 기준이며 양끝 날짜를 포함합니다. 첫 명령은 기간 내 페이지 조회, 고유 브라우저 방문자, 게임 준비 완료, 버튼별 클릭, API별 호출과 실패를 집계합니다. 두 번째 명령은 지정 ID의 이벤트를 시간순으로 출력합니다.

운영 배포 스크립트는 스택 출력 `AnalyticsUrl`과 Git 커밋을 웹 빌드에 연결합니다. 로컬 웹에는 `VITE_ANALYTICS_URL`을 명시하면 수집이 켜집니다. DynamoDB Local을 사용할 때는 `ANALYTICS_TABLE`, `ANALYTICS_DYNAMODB_ENDPOINT`, `ANALYTICS_LOCAL_ADDR`, `ALLOWED_ORIGINS`, `STAGE=local`을 지정해 `go run ./cmd/analytics`를 실행할 수 있습니다. 로컬 프로세스는 루프백에 바인딩합니다.
