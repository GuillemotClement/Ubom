import {
  ConflictException,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from '../../features/users/users.service.js';
import * as bcrypt from 'bcrypt';
import { SignInDto } from './dto/sign-in.dto.js';
import { SignUpDto } from './dto/sign-up.dto.js';
import { TokenService } from '../token/token.service.js';
import { UserResponseDto } from '../../features/users/dto/user-response.dto.js';
import { AUTH_CONSTANTS } from './auth.constants.js';

interface AuthReturn {
  user: UserResponseDto;
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private tokenService: TokenService,
  ) {}

  private readonly logger = new Logger(AuthService.name);

  //   Méthode	Quand l'utiliser
  // error	Une vraie panne : la base est injoignable, une exception inattendue
  // warn	Un événement anormal mais géré : refresh refusé, token expiré, rejeu
  // log	Un événement métier normal : connexion réussie, rotation OK
  // debug / verbose	Du détail pour le développement, coupé en production

  async signIn({ email, password }: SignInDto): Promise<AuthReturn> {
    const user = await this.usersService.findOneByEmailWithPassword(email);

    // dans tous les cas, on compare avec le password ou bien le dummy
    const isValid = await bcrypt.compare(
      password,
      user?.password ?? AUTH_CONSTANTS.DUMMY_HASH,
    );
    if (!isValid || !user) {
      throw new UnauthorizedException('invalid credentials');
    }

    const accessToken = await this.tokenService.generateAccessToken(user.id);
    const refreshToken = await this.tokenService.generateRefreshToken();

    await this.tokenService.createRefreshToken(user.id, refreshToken);

    return {
      user: UserResponseDto.from(user),
      accessToken,
      refreshToken,
    };
  }

  async signUp({ email, username, password }: SignUpDto): Promise<AuthReturn> {
    const isUsernameTaken = await this.usersService.isUsernameTaken(username);
    if (isUsernameTaken) {
      throw new ConflictException("Nom d'utilisateur déjà utilisé");
    }

    const isEmailTaken = await this.usersService.isEmailTaken(email);
    if (isEmailTaken) {
      throw new ConflictException('Email déjà utilisé');
    }

    const hashedPassword = await bcrypt.hash(
      password,
      AUTH_CONSTANTS.BCRYPT_ROUNDS,
    );

    const user = {
      email,
      username,
      password: hashedPassword,
    };

    const savedUser = await this.usersService.create(user);

    const accessToken = await this.tokenService.generateAccessToken(
      savedUser.id,
    );
    const refreshToken = await this.tokenService.generateRefreshToken();

    await this.tokenService.createRefreshToken(savedUser.id, refreshToken);

    return {
      user: UserResponseDto.from(savedUser),
      accessToken,
      refreshToken,
    };
  }

  async refresh(refreshToken: string): Promise<AuthReturn> {
    this.logger.log('Start refresh');

    const hashedToken = this.tokenService.hashToken(refreshToken);
    const token = await this.tokenService.findByHashedToken(hashedToken);
    if (!token) {
      this.logger.warn('Refresh failed: token not found');
      throw new UnauthorizedException('failed refresh');
    }

    // vérifie si le token est expirer
    const dateNow = new Date();
    if (token.expiredAt < dateNow) {
      await this.tokenService.deleteRefreshTokenByHashedTokenWithHashInside(
        token.hashedToken,
      );

      this.logger.warn('Refresh failed: Refresh token is expired');
      throw new UnauthorizedException('failed refresh');
    }

    const user = await this.usersService.findOneById(token.userId);
    if (!user) {
      this.logger.warn('Refresh failed: user not found');
      throw new UnauthorizedException('failed refresh');
    }

    // TODO: do the hash in the service
    const newRefreshToken = await this.tokenService.generateRefreshToken();
    const hashedNewRefreshToken = this.tokenService.hashToken(newRefreshToken);
    const isRotate = await this.tokenService.rotateRefreshToken(
      hashedToken,
      token.userId,
      hashedNewRefreshToken,
      token.expiredAt,
    );

    if (!isRotate) {
      this.logger.warn('Refresh failed: rotate refresh token is failed');
      throw new UnauthorizedException('failed refresh');
    }

    const accessToken = await this.tokenService.generateAccessToken(user.id);

    this.logger.log('Refresh success');

    return {
      user: UserResponseDto.from(user),
      accessToken,
      refreshToken: newRefreshToken,
    };
  }
}
