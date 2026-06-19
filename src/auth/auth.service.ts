import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
// import { UpdateAuthDto } from './dto/update-auth.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { RefreshToken } from './schemas/refresh-token.schema';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class AuthService {
  constructor(
  @InjectModel(User.name) private UserModel: Model<User>,
  @InjectModel(RefreshToken.name) private RefreshTokenModel: Model<RefreshToken>,
  private jwtService: JwtService
) {}

async signup(signupData: CreateAuthDto) {
    const { email, password, name } = signupData;
   //check if email is in use
    const emailInUse = await this.UserModel.findOne({email});
    if(emailInUse) {
      throw new BadRequestException('Email is already in use');
    } 
   //hash password
    const hashedPassword = await bcrypt.hash(password, 10);
   //create user and save to mongodb
   await this.UserModel.create({
    name,
    email,
    password: hashedPassword,
   });
  }
async login( credentials: LoginDto){
  //find if user exists by email
  const { email, password } = credentials
  const user = await this.UserModel.findOne({email});
  if(!user){
    throw new UnauthorizedException("Wrong credentials")
  }

  //compare entered password with existing password
  const passwordMatch = await bcrypt.compare(password, user.password);
  if(!passwordMatch){
    throw new UnauthorizedException("Wrong credentials");
  }

  //generate JWT 
  
  const tokens =  await this.generateUserToken(user._id);
  return {
    ...tokens,
    userId: user._id
  }
  
}

async refreshTokens(refreshToken: string){
  const token = await this.RefreshTokenModel.findOne({
    token: refreshToken,
    expiryDate: { $gte: new Date() },
  });

  if(!token){
    throw new UnauthorizedException('refresh token is invalid');
  }

  return this.generateUserToken(token.userId);
}

async generateUserToken(userId){
  const accessToken = this.jwtService.sign({userId}, {expiresIn: '1h'});
  const refreshToken = uuidv4();
  await this.storeRefreshToken(refreshToken, userId);
  return {
    accessToken,
    refreshToken
  };
}
  
async storeRefreshToken(token: string, userId){
  //calculate expiry date 3 days from now
  const expiryDate = new Date();
  expiryDate.setDate(expiryDate.getDate()+ 3);

  await this.RefreshTokenModel.updateOne({ token, userId}, {$set: {expiryDate}},
  {
    upsert: true,
  },);
}
}
