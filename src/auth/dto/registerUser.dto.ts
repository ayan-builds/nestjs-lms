import { IsEmail, IsNotEmpty } from 'class-validator';
export class RegisterDto {
  @IsNotEmpty()
  fname!: string;

  @IsNotEmpty()
  lname!: string;

  @IsEmail()
  email!: string;

  @IsNotEmpty()
  password!: string;
}
