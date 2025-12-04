## express

- Node.js로 서버를 쉽게 만들 수 있게 도와주는 프레임워크
- express 애플리케이션 객체는 라우팅, 미들웨어, 설정 같은 것 가능

## Node.js 기본 모듈

### < http 모듈 >

- 웹 서버를 만들 때 사용되는 가장 기본적인 네트워크 모듈
  - 서버 만들기(createServer)
  - 요청(HTTP Request) 처리하기
  - 응답(HTTP Response) 처리하기
  - 포트 열기
  - 라우팅 구현(기본적)

1. createServer

- HTTP 서버(요청/응답 처리하는 서버)를 만드는 함수
- 호출할 때 express 객체를 인자로 전달
- 실제로 포트를 열고 네트워크 요청을 받는 역할

### < path 모듈 >

- 운영체제에 맞게 파일 경로를 조합하고 다루는 기능 제공(OS 상관없이 안전하게 경로 만들기)
  - 윈도우 C:\folder\file
  - 맥,리눅스 /folder/file

1. dirname

- 어떤 파일 경로에서 "디렉터리 부분만" 뽑아내는 함수
  ex: dirname("/Users/me/project/server.js"); -> "/Users/me/project"

2. join

- 경로를 조각조각 이어붙여서 하나의 경로로 만들어주는 함수

### < url 모듈 >

- URL 처리(파싱, 조작) 전용 내장 모듈
- URL 문자열을 객체 형태로 바꿔서 쉽게 다루게 해주는 모듈

1. fileURLToPath

- ES모듈 환경에서 \_\_dirname 비슷한 걸 만들 때 필수로 사용하는 친구
- import.meta.url: 현재 파일의 URL
  ex: file:///Users/me/project/server.js
- fileURLToPath(...): 그 URL을 실제 파일 경로로 변환
  ex: /Users/me/project/server.js

### express.static(폴더경로)

- 해당 폴더 안에 있는 파일들은 그냥 파일로 내려주는 정적(static) 파일이라고 알려주는 미들웨어

### sendFile()

- 서버에서 특정 파일을 그대로 브라우저에 보내주는 함수

### app.use()

- Express의 미들웨어를 등록하는 함수

## import { Server } from "socket.io";

- Socket.IO 서버를 만드는 클래스

### new Server(server):

- 이미 만들어져 있는 HTTP 서버 위에 Socket.IO 기능을 얹어서 실시간 통신(WebSocket)을 할 수 있게 해주는 기능
- io.on(...) → 이벤트 받기
  - connection: 클라이언트가 새로 연결될 때 발생
  - disconnect: 클라이언트가 나갈 때 발생
    - 브라우저 새로고침
    - 탭 닫기
    - 인터넷 끊김
    - 클라이언트 코드에서 socket.disconnect();
    - 서버 강제로 끊김
  - emit(...) : 이벤트를 발생시키는 함수
- io.emit(...) → 모든 클라이언트에게 보내기
- socket.emit(...) -> 메시지를 전송한 클라이언트에게만 메시지를 전송
- io.to(room).emit(...) → 특정 방에만 보내기

### broadcast 플래그

- 누군가 접속하면 "그 사람"을 제외한 모든 클라이언트에게 이벤트 전송
  ex: socket.broadcast.emit('hi');
