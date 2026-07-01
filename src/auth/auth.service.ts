import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterDto } from './dto/registerUser.dto';
import { genHashPass } from 'src/utils/genHashPass';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService,private jwtService: JwtService) {}
  async registerUser(registerUserDto: RegisterDto) {
    const hash = await genHashPass(registerUserDto.password);

    const user = await this.userService.createUser({
      ...registerUserDto,
      password: hash,
    });

     const payload = { sub: user._id, username: user.fname };


    return {
      access_token: await this.jwtService.signAsync(payload)
    };
  }
}
