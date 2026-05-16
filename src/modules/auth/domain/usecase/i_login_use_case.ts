import UseCase from '@/core/interface/use_case';
import AuthTokenEntity from '@/modules/auth/domain/entities/auth_token.entity';

type ILoginUseCase = UseCase<LoginParam, LoginResponse>;
export default ILoginUseCase;

export class LoginParam {
  constructor(
    public readonly email: string,
    public readonly password: string,
  ) {}
}

export class LoginResponse {
  constructor(public readonly authTokenEntity: AuthTokenEntity) {}

  fromResponse() {
    return {
      ...this.authTokenEntity.toObject(),
    };
  }
}
