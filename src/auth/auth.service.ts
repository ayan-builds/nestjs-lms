import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterDto } from './dto/registerUser.dto';
import { genHashPass } from 'src/utils/genHashPass';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService) {}
  async registerUser(registerUserDto: RegisterDto) {
    const hash = await genHashPass(registerUserDto.password);

    const user = await this.userService.createUser({
      ...registerUserDto,
      password: hash,
    });

    console.log('user :', user);
    return user;
  }
}
