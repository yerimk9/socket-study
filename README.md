## express

- Node.js로 서버를 쉽게 만들 수 있게 도와주는 프레임워크
- express 애플리케이션 객체는 라우팅, 미들웨어, 설정 같은 것 가능

## Node.js 기본 모듈

< http 모듈 >

- 웹 서버를 만들 때 사용되는 가장 기본적인 네트워크 모듈
  - 서버 만들기(createServer)
  - 요청(HTTP Request) 처리하기
  - 응답(HTTP Response) 처리하기
  - 포트 열기
  - 라우팅 구현(기본적)

< path 모듈 >

- 운영체제에 맞게 파일 경로를 조합하고 다루는 기능 제공(OS 상관없이 안전하게 경로 만들기)
  - 윈도우 C:\folder\file
  - 맥,리눅스 /folder/file

< url 모듈 >

- URL 처리(파싱, 조작) 전용 내장 모듈
- URL 문자열을 객체 형태로 바꿔서 쉽게 다루게 해주는 모듈

### createServer

- HTTP 서버(요청/응답 처리하는 서버)를 만드는 함수
- 호출할 때 express 객체를 인자로 전달
- 실제로 포트를 열고 네트워크 요청을 받는 역할

### dirname

- 어떤 파일 경로에서 "디렉터리 부분만" 뽑아내는 함수
  ex: dirname("/Users/me/project/server.js"); -> "/Users/me/project"

### join

- 경로를 조각조각 이어붙여서 하나의 경로로 만들어주는 함수

### fileURLToPath

- ES모듈 환경에서 \_\_dirname 비슷한 걸 만들 때 필수로 사용하는 친구
- import.meta.url: 현재 파일의 URL
  ex: file:///Users/me/project/server.js
- fileURLToPath(...): 그 URL을 실제 파일 경로로 변환
  ex: /Users/me/project/server.js

### express.static(폴더경로)

- 해당 폴더 안에 있는 파일들은 그냥 파일로 내려주는 정적(static) 파일이라고 알려주는 미들웨어

### sendFile()

- 서버에서 특정 파일을 그대로 브라우저에 보내주는 함수
