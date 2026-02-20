import CoreModule from '@/core/core_module';
import IEncryptionService from '@/modules/auth/adapters/encryption_service.interface';
import AuthModule from '@/modules/auth/auth.module';
import { ENCRYPTION_SERVICE } from '@/modules/auth/symbols';
import { IQueueService } from '@/modules/queue/adapters/i_queue.service';
import IUserRepository from '@/modules/users/adapters/i_user.repository';
import CreateUserService from '@/modules/users/application/create_user.service';
import UserModel from '@/modules/users/infra/models/user.model';
import UserRepository from '@/modules/users/infra/repositories/user.repository';
import { CREATE_USER_SERVICE, USER_REPOSITORY } from '@/modules/users/symbols';
import { forwardRef, Module } from '@nestjs/common';
import { getRepositoryToken, TypeOrmModule } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Module({
  imports: [
    CoreModule,
    forwardRef(() => AuthModule),
    TypeOrmModule.forFeature([UserModel]),
  ],
  providers: [
    {
      inject: [getRepositoryToken(UserModel)],
      provide: USER_REPOSITORY,
      useFactory: (userRepository: Repository<UserModel>) =>
        new UserRepository(userRepository),
    },
    {
      inject: [USER_REPOSITORY, ENCRYPTION_SERVICE],
      provide: CREATE_USER_SERVICE,
      useFactory: (
        userRepository: IUserRepository,
        encryption: IEncryptionService,
      ) => new CreateUserService(userRepository, encryption),
    },
  ],
  exports: [
    CREATE_USER_SERVICE,
    {
      inject: [getRepositoryToken(UserModel)],
      provide: USER_REPOSITORY,
      useFactory: (userRepository: Repository<UserModel>) =>
        new UserRepository(userRepository),
    },
  ],
})
export default class UsersModule {}
