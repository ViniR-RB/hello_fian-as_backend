import UseCase from '@/core/interface/use_case';
import AuthTokenEntity from '@/modules/auth/domain/entities/auth_token.entity';

type IRefreshTokenUseCase = UseCase<RefreshTokenParam, RefreshTokenResponse>;
export default IRefreshTokenUseCase;

export class RefreshTokenParam {
  constructor(public readonly sub: number) {}
}

export class RefreshTokenResponse {
  constructor(public readonly authTokens: AuthTokenEntity) {}

  fromResponse() {
    return this.authTokens.toObject();
  }
}
