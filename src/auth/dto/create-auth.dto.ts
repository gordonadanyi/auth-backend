import { IsEmail, IsString, MinLength, Matches } from 'class-validator';

export class CreateAuthDto {
    @IsString()
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    @MinLength(8, { message: 'Password must be at least 8 characters long' })
    @Matches(/^(?=.*[0-9])/, { message: 'Password must contain at least one number' })
    password: string;
}
