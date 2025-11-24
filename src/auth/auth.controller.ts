import { Controller, Post, Headers, Body, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import express from 'express';

@Controller('api')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('sso/login')
  ssoLogin(
    @Headers('oam_remote_userid') userId: string,
    @Headers('oam_identity_domain') domain: string,
    @Headers('oam_last_requthentication_time') authTime: string,
    @Body('tin') tin: string,
    @Res() res: express.Response,
  ) {
    // เพิ่ม check cookie กรณี session แต่ sso จะ redirect กลับไปที่ หน้า login อยู่แล้ว
    if (!userId) {
      return res.status(400).json({ error: '' });
    }
    console.log('oam_remote_userid:', userId);
    console.log('oam_identity_domain:', domain);
    console.log('oam_last_requthentication_time:', authTime);
    console.log('tin:', tin);

    // 1) หา user
    //
    //const user = this.authService.findOrCreateUser(userId, tin, domain);

    // 2) สร้าง token
    //const token = this.authService.createJwt(user);

    // 3) Redirect ไปหน้า React
    // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
    // แนบ token ไปให้กับ FE ไปลง ฝั่ง FE เก็บใน cookie หรือ local storage เอาเอง
    const frontendRedirectUrl = `https://classiccar-excise.devthinkbit.com/login-user`;

    return res.redirect(frontendRedirectUrl);
  }
}
