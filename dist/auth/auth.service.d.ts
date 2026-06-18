import { CreateAuthDto } from './dto/create-auth.dto';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { RefreshToken } from './schemas/refresh-token.schema';
export declare class AuthService {
    private UserModel;
    private RefreshTokenModel;
    private jwtService;
    constructor(UserModel: Model<User>, RefreshTokenModel: Model<RefreshToken>, jwtService: JwtService);
    signup(signupData: CreateAuthDto): Promise<void>;
    login(credentials: LoginDto): Promise<{
        userId: import("mongoose").Types.ObjectId;
        accessToken: string;
        refreshToken: string;
    }>;
    refreshTokens(refreshToken: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    generateUserToken(userId: any): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    storeRefreshToken(token: string, userId: any): Promise<void>;
}
