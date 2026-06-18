import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    signup(signUpData: CreateAuthDto): Promise<void>;
    login(credential: LoginDto): Promise<{
        userId: import("mongoose").Types.ObjectId;
        accessToken: string;
        refreshToken: string;
    }>;
    refreshtoken(refreshTokenDto: RefreshTokenDto): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
}
