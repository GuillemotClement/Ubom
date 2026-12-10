import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class SignUpDto {
  @IsEmail()
  @MaxLength(200)
  @IsNotEmpty()
  email: string;

  // @IsString()
  // @MaxLength(100)
  // @IsNotEmpty()
  // username: string;

  @IsString()
  @MinLength(8)
  @IsNotEmpty()
  password: string;
}
