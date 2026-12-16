# KU Walk 실시간 채팅

KU Walk의 전체 채팅방입니다. 게임의 첫 화면이 뜨면 웹 클라이언트가 연결을 열며, 상단 말풍선 버튼으로 채팅창을 엽니다. 브라우저에 저장된 게스트 토큰으로 새로고침과 재접속 후에도 닉네임을 유지합니다. 채팅에 처음 연결하거나 재접속하면 최근 메시지 15개를 불러옵니다.

## 동시접속자

입장과 퇴장 시 기존 WebSocket으로 `presence` 이벤트를 보냅니다. 전체 채팅방에서 유효한 게스트 ID를 한 번씩 세므로 같은 토큰을 쓰는 여러 탭은 한 명입니다. 모바일도 집계에 포함하고, 데스크톱에서는 본인을 포함한 2명부터 소리 버튼 왼쪽에 표시합니다.

4분마다 기존 `ping`으로 연결의 만료 시각을 현재 시점에서 10분 뒤로 갱신하고 `pong`에 최신 인원을 담아 누락된 갱신을 보완합니다. 접속자 목록은 전송하지 않습니다. 기존 채팅 테이블과 경로를 그대로 사용하며 배포 시 채팅 SAM 스택과 웹을 모두 갱신합니다.

## 고려대 게시판

도보 또는 운전 모드로 게시판 중심에서 5.5m 이내에 들어오면 B 키나 화면 버튼으로 게시판을 열 수 있습니다. `/?view=ku-guestbook`으로 접속하면 게시판 앞에서 시작합니다. 위치 제한은 게임 UI에서 적용합니다. 게시글은 공개되며 연결된 모든 사용자에게 전송됩니다.

기존 WebSocket과 게스트 인증, 전송 속도 제한을 공유합니다. `boardHistory`는 최근 15개부터 before 커서로 조회하고 `boardPost`는 최대 280자의 글을 등록합니다. 작성자에게 `boardSent`, 다른 연결에 `boardPost`를 보냅니다. 메시지 테이블의 `board#ku-plaza` 파티션에 보관하며 전체 채팅의 미확인 개수에는 포함하지 않습니다. 웹 배포 전 채팅 SAM 스택을 먼저 갱신합니다.

## 대자보 하트

정경대 후문과 자연계 동문은 원문 게시글 ID별로 하트 합계를 공유합니다. 한 사람이 여러 번 누를 수 있습니다. 대자보를 열면 기존 채팅 WebSocket으로 `heartCounts`를 요청하고, 화면에 보이는 동안 15초마다 합계를 갱신합니다.

클릭은 화면에 즉시 반영합니다. 마지막 클릭 후 700ms, 첫 클릭 후 2.5초, 합계 100회 중 가장 빠른 시점에 여러 글의 증가량을 하나의 `heartAdd`로 보냅니다. 창을 닫거나 탭을 숨길 때도 보냅니다. 브라우저는 저장 확인(`heartSaved`)을 받기 전까지 묶음을 로컬에 보관하고, 24시간 이내 재접속 시 같은 요청 ID로 재전송합니다.

기존 메시지 테이블의 16개 파티션 키에 쓰기를 분산합니다. 글별 합계에 대한 원자적 `ADD`와 요청 ID의 조건부 등록은 한 트랜잭션으로 처리합니다. 중복 방지 기록만 48시간 후 만료되고 합계는 만료되지 않습니다. 대자보를 추가할 때 `internal/chat/hearts.go`의 허용 ID도 갱신하고 웹보다 먼저 SAM 스택을 배포합니다.

## 로컬 실행

Go 1.24 이상, Node.js 22, Docker가 필요합니다. 아래 DynamoDB Local 컨테이너는 파일에 데이터를 저장합니다. 중지 후에는 `docker start ku-walk-dynamodb`로 재시작합니다. 컨테이너를 삭제하면 데이터도 삭제됩니다.

```sh
docker run -d --name ku-walk-dynamodb -p 127.0.0.1:18019:8000 amazon/dynamodb-local:3.3.1 -jar DynamoDBLocal.jar -sharedDb
```

KU Walk 프로젝트 디렉터리에서 다음 명령을 각각 실행합니다.

```sh
make -C serverless-sam-go local
```

```sh
npm ci
VITE_CHAT_WS_URL=ws://127.0.0.1:4391/chat npm run dev -- --strictPort
```

`http://127.0.0.1:5173`을 엽니다. 두 사용자를 확인하려면 서로 다른 브라우저 프로필 또는 일반 창과 시크릿 창을 사용합니다. 포트를 바꿀 때는 Go 서버에 `CHAT_ORIGINS`로 화면의 정확한 주소를 넘깁니다. `VITE_CHAT_WS_URL`이 설정되지 않은 빌드에서는 채팅창에 사용 불가 상태가 표시됩니다.

### 하트 검증

KU Walk 프로젝트 디렉터리에서 실행합니다. 서버 테스트는 임시 테이블에 중복 요청을 동시에 쓰고 합계를 확인한 뒤 테이블을 삭제합니다. 브라우저 테스트는 로컬 Vite의 UI와 모의 전송 객체를 사용합니다.

```sh
DYNAMODB_LOCAL_URL=http://127.0.0.1:18019 make -C serverless-sam-go check
node scripts/verify-daejabo-hearts.mjs http://127.0.0.1:5173
```

## AWS 배포

`serverless-sam-go`에서 실행합니다. AWS CLI와 AWS SAM CLI가 필요합니다. AWS 리전 기본값은 `ap-northeast-2`입니다. 배포할 계정과 리전의 API Gateway에 CloudWatch 로그 역할이 설정되어 있어야 접근 로그를 기록할 수 있습니다.

```sh
make deploy STAGE=dev DRY_RUN=1
AWS_PROFILE=your-workload-profile make deploy STAGE=dev CHAT_ORIGINS=https://your-dev-site.example
```

배포 스크립트는 아티팩트 버킷과 게스트 서명 키를 준비하는 스택을 적용한 뒤 채팅 스택을 배포합니다. 여러 프런트엔드 주소는 쉼표로 구분합니다. 출력된 `VITE_CHAT_WS_URL`을 KU Walk의 웹 빌드 환경 변수로 설정하고, 기존 웹 배포 방식으로 빌드 결과를 게시합니다. `STAGE=prod`는 별도 스택과 DynamoDB 테이블을 사용합니다.

CloudWatch의 `/aws/lambda/ku-walk-chat-<stage>`에서 모든 채팅 동작을 확인할 수 있습니다. API Gateway 접근 로그는 `/aws/apigateway/ku-walk-chat-<stage>-access`에 기록됩니다. 두 로그 그룹에서 `requestId` 또는 `connectionId`로 요청을 찾을 수 있습니다.

메시지 테이블은 스택 삭제 시 보존되며 운영 테이블은 시점 복구를 활성화합니다. 연결 정보, 전송 속도 제한 기록, 전송 중복 방지 기록에는 TTL을 적용합니다. 메시지는 발신 확인 뒤 활성 연결에 직접 전달되며, 전송 실패 건수는 애플리케이션 로그에 기록됩니다.

## ku-walk.com 운영 배포

저장소 루트에서 `bash serverless-sam-go/scripts/deploy/production.sh deploy` 실행. AWS CLI와 SAM CLI, jq가 필요하며 두 AWS SSO 프로필의 로그인 상태를 먼저 확인

`serverless-sam-go/.env.production.local`에 한 줄에 하나씩 따옴표 없이 `이름=값`을 작성. 실제 설정은 커밋하지 않음

- `KU_WORKLOAD_PROFILE`, `KU_WORKLOAD_ACCOUNT`는 서비스 계정의 프로필과 계정 ID
- `KU_DNS_PROFILE`, `KU_DNS_ACCOUNT`는 도메인 관리 계정의 프로필과 계정 ID
- `KU_ZONE_ID`는 대표 도메인의 Route 53 영역 ID
- `KU_CERTIFICATE_ARN`은 대표 주소, www 및 별칭을 포함하는 서비스 계정의 us-east-1 ACM 인증서 ARN
- 기존 링크를 유지할 때는 `KU_REDIRECT_DOMAINS`에 호스트를 쉼표로 구분해 입력하고 `KU_REDIRECT_ZONE_ID`에 해당 호스트들의 상위 영역 ID를 지정. 별칭 순서는 스택 번호와 대응함
- 이전 브라우저 설정을 옮길 때는 `KU_PREVIOUS_STORAGE_PREFIX`에 이전 저장 키 접두사를 지정. 이 값은 브라우저에 전달됨

웹 빌드에는 공개용 API 주소와 버전, 선택적인 이전 저장 키 접두사만 전달. 게스트 서명 키는 Secrets Manager에서 관리

배포 후 `python3 serverless-sam-go/scripts/deploy/verify-domain.py` 실행. 추가로 확인할 이전 호스트 이름은 공백으로 구분해 명령 뒤에 입력
