import express from 'express';
import cookieParser from 'cookie-parser';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1) เปิด body parser ของ express
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // 2) ✅ ติดตั้ง cookie-parser middleware
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  app.use(cookieParser());

  // จากตรงนี้ controller หรือ route ของ NestJS สามารถอ่าน cookie ได้ทันทีผ่าน req.cookies

  console.log('Server is running on http://localhost:3000');
  await app.listen(3000);
}
bootstrap();
