import UseCase from '@/core/interface/use_case';
import UserEntity from '@/modules/users/domain/entities/user.entity';

type IExtractUserUseCase = UseCase<ExtractUserParam, ExtractUserResponse>;
export default IExtractUserUseCase;

export class ExtractUserParam {
  constructor(public readonly userId: number) {}
}

export class ExtractUserResponse {
  constructor(public readonly userEntity: UserEntity) {}

  fromResponse() {
    return {
      ...this.userEntity.toObject(),
    };
  }
}
