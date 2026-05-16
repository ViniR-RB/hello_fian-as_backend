import AppException from '@/core/exceptions/app_exception';
import { left, right } from '@/core/types/either';
import IUserRepository from '@/modules/users/adapters/i_user.repository';
import UserEntity from '@/modules/users/domain/entities/user.entity';
import { UserRepositoryNotFoundException } from '@/modules/users/exceptions/user_repository.exception';
import { makeUserEntity } from '@test/constants/auth.constants';

export type MockUserRepository = {
  [K in keyof IUserRepository]: jest.Mock;
};

export function createUserRepositoryMock(): MockUserRepository {
  return {
    findOne: jest.fn(),
    save: jest.fn(),
    create: jest.fn(),
  };
}

export function mockFindOneSuccess(
  mock: MockUserRepository,
  user?: UserEntity,
): void {
  mock.findOne.mockResolvedValue(right(user ?? makeUserEntity()));
}

export function mockFindOneNotFound(mock: MockUserRepository): void {
  mock.findOne.mockResolvedValue(left(new UserRepositoryNotFoundException()));
}

export function mockFindOneError(
  mock: MockUserRepository,
  error: AppException,
): void {
  mock.findOne.mockResolvedValue(left(error));
}

export function mockSaveSuccess(
  mock: MockUserRepository,
  user?: UserEntity,
): void {
  mock.save.mockResolvedValue(right(user ?? makeUserEntity()));
}

export function mockSaveError(
  mock: MockUserRepository,
  error: AppException,
): void {
  mock.save.mockResolvedValue(left(error));
}

export function resetUserRepositoryMock(mock: MockUserRepository): void {
  mock.findOne.mockReset();
  mock.save.mockReset();
  mock.create.mockReset();
}
