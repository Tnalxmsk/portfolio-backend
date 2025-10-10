import { Body, Controller, Headers, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { BasicTokenGuard } from './guard/basic-token.guard';
import { RefreshTokenGuard } from './guard/bearer-token.guard';
import { IsPublic } from '../common/decorator/is-public.decorator';
import {
  ApiBasicAuth,
  ApiBearerAuth,
  ApiHeader,
  ApiOperation,
} from '@nestjs/swagger';
import { RegisterUserDto } from './register-user.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('token/access')
  @IsPublic()
  @UseGuards(RefreshTokenGuard)
  @ApiBearerAuth('refresh-token')
  @ApiOperation({
    summary: 'Access Token 재발급',
    description: 'Refresh Token을 이용해 새로운 Access Token을 발급합니다.',
  })
  @ApiHeader({
    name: 'authorization',
    description:
      '인증 헤더 (자동 설정됨). Basic base64(email:password) 또는 Bearer {token} 형태.\n\n예시:\n- Basic ZW1haWxAZXhhbXBsZS5jb206cGFzc3dvcmQ=\n- Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    required: false,
  })
  postTokenAccess(@Headers('authorization') rawToken: string) {
    const token = this.authService.extractTokenFromHeader(rawToken, true);

    const newToken = this.authService.rotateToken(token, false);

    return {
      accessToken: newToken,
    };
  }

  @Post('token/refresh')
  @IsPublic()
  @UseGuards(RefreshTokenGuard)
  @ApiBearerAuth('refresh-token')
  @ApiOperation({
    summary: 'Refresh Token 재발급',
    description: 'Refresh Token을 이용해 새로운 Refresh Token을 발급합니다.',
  })
  @ApiHeader({
    name: 'authorization',
    description:
      '인증 헤더 (자동 설정됨). Basic base64(email:password) 또는 Bearer {token} 형태.\n\n예시:\n- Basic ZW1haWxAZXhhbXBsZS5jb206cGFzc3dvcmQ=\n- Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    required: false,
  })
  postTokenRefresh(@Headers('authorization') rawToken: string) {
    const token = this.authService.extractTokenFromHeader(rawToken, true);

    const newToken = this.authService.rotateToken(token, true);

    return {
      refreshToken: newToken,
    };
  }

  @Post('login/email')
  @IsPublic()
  @ApiBasicAuth('basic')
  @ApiHeader({
    name: 'authorization',
    description: 'Basic base64(email:password)',
    required: false,
  })
  @UseGuards(BasicTokenGuard)
  postLoginByEmail(@Headers('authorization') rawToken: string) {
    const token = this.authService.extractTokenFromHeader(rawToken, false);
    const credentials = this.authService.decodeBasicToken(token);
    return this.authService.loginWithEmail(credentials);
  }

  @Post('register/email')
  @IsPublic()
  postRegisterByEmail(@Body() body: RegisterUserDto) {
    return this.authService.registerWithEmail(body);
  }
}
