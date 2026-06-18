import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    signup(signUpData: CreateAuthDto): Promise<void>;
    login(credential: LoginDto): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
}
