import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

interface User {
  id: string;
  tin: string;
  domain: string;
  email?: string; // เพิ่ม field สำหรับ Firebase email
}

@Injectable()
export class AuthService {
  // mockUp local DB
  private users: User[] = [];

  constructor(private jwtService: JwtService) {}

  createJwt(payload: any) {
    return this.jwtService.sign(payload);
  }

  findOrCreateUser(userId: string, tin: string, domain: string) {
    //userId เอาที่ได้จาก SSO หรือจะ tin มาเช็คด้วยก็ได้ เอา จาก firebase แล้ว กรณีมีอยู่ใน db ของ classic car ทำ token ด้วย email (custom)
    let user = this.users.find((u) => u.id === userId);

    // 2️ ถ้าไม่เจอ ให้สร้าง เดวคิดต่อว่าต้อง ให้ FE เด้งไปฝั่ง register เพื่อกรอกข้อมูลเพิ่มมั่ย
    if (!user) {
      user = { id: userId, tin, domain };
      this.users.push(user);
    }

    // -----------------------------
    // สำหรับต่อ Firebase
    // -----------------------------
    /*
    // 1. เช็ค user ใน Firestore
    const firebaseUser = await this.firebaseService.getUserFromDB(userId);

    if (firebaseUser) {
      user.email = firebaseUser.email; // ดึง email จาก Firebase
    } else {
      // 2. ถ้าไม่มี user ใน Firestore → check Firebase Auth
      const authUser = await this.firebaseService.getUserById(userId);
      if (authUser) {
        user.email = authUser.email;
        // 3. สร้าง user ใน Firestore
        await this.firebaseService.createUserInDB(user);
      }
    }
    */

    return user;
  }
}
