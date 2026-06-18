import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';


@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  //SIGN UP
  @Post('signup')
  async signup(
    @Body() 
    signUpData: CreateAuthDto
  ) {
    return this.authService.signup(signUpData);
  }

  //LOGIN
@Post('login')
async login(
  @Body()
  credential: LoginDto  ){
    return this.authService.login(credential);
  }

  //REFRESHTOKEN
@Post('refreshtoken')
async refreshtoken(
  @Body() 
  refreshTokenDto: RefreshTokenDto
){
  return this.authService.refreshTokens(refreshTokenDto.token)
}
   
}
