import { CreateAuthDto } from './dto/create-auth.dto';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private UserModel;
    private RefreshTokenModel;
    private jwtService;
    constructor(UserModel: Model<User>, RefreshTokenModel: Model<User>, jwtService: JwtService);
    signup(signupData: CreateAuthDto): Promise<void>;
    login(credentials: LoginDto): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    generateUserToken(userId: any): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
}
