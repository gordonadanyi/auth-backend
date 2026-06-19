import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Authentication')
@Controller('authentication')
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
@ApiOperation({ summary: 'Used to login user'})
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
