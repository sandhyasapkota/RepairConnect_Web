import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
const roles = ['admin', 'user', 'technician'] as const;
export class CreateUserDto {
  @IsNotEmpty({ message: 'Name is required.' })
  @IsString()
  fullname: string;

  @IsNotEmpty({ message: 'Email is required.' })
  @IsEmail()
  email: string;

  @IsNotEmpty({ message: 'Password is required.' })
  @IsString()
  @MinLength(8)
  @MaxLength(100)
  password: string;

  @IsNotEmpty({ message: 'City is required.' })
  @IsString()
  city: string;

  @IsNotEmpty({ message: 'Phone number is required.' })
  @IsString()
  @MinLength(10)
  @MaxLength(10)
  phonenumber: string;

  @IsOptional()
  @IsString()
  profilePicture?: string;

  @IsOptional()
  @IsString()
  @IsEnum(roles, {
    message: "Role must be either 'admin' or 'user' or 'technician'",
  })
  role?: string;
}
