// express: Node.js로 서버를 쉽게 만들 수 있게 도와주는 프레임워크
import express from 'express';
// "node:http": Node.js 기본 내장 모듈
// createServer: HTTP 서버(요청/응답 처리하는 서버)를 만드는 함수
import { createServer } from "node:http";

// Express 애플리케이션 객체 생성
const app = express();
/**
 * createServer에 app을 넣어서 실제 HTTP 서버를 만드는 코드
 * app: 요청을 어떻게 처리할지(라우팅, 라우터, 미들웨어 등)
 * server: 실제로 포트를 열고 네트워크 요청을 받는 역할
 */
const server = createServer(app);

app.get("/", (req, res) => {
  res.send('<h1>Hello world</h1>');
});

// 서버 실행 코드
// 3000 포트에서 서버를 대기시키겠다는 뜻
server.listen(3000, () => {
  console.log('server running at http://localhost:3000');
});