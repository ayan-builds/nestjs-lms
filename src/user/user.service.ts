import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { RegisterDto } from 'src/auth/dto/registerUser.dto';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
import { DUPLICATE_MONGOOSE_KEY_CODE } from 'src/utils/contants';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}
  async createUser(registerUserDto: RegisterDto) {
    try {
      return await this.userModel.create({
        fname: registerUserDto.fname,
        lname: registerUserDto.lname,
        email: registerUserDto.email,
        password: registerUserDto.password,
        // role:
      });
    } catch (error: unknown) {
      const e = error as { code?: number };

      if (e.code === DUPLICATE_MONGOOSE_KEY_CODE) {
        throw new ConflictException('Email is already taken');
      }
      throw error;
    }
  }
}
