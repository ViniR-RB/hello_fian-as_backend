import UserEntity from './user.entity';
import { USER_CONSTANTS } from '@test/constants/auth.constants';

describe('UserEntity', () => {
  it('should create a valid user', () => {
    const user = UserEntity.create({
      email: USER_CONSTANTS.email,
      name: USER_CONSTANTS.name,
      password: USER_CONSTANTS.password,
    });
    expect(user.toObject()).toEqual(
      expect.objectContaining({
        id: undefined,
        email: USER_CONSTANTS.email,
        name: USER_CONSTANTS.name,
        password: USER_CONSTANTS.password,
        createdAt: expect.any(Date),
        updatedAt: expect.any(Date),
      }),
    );
  });

  it('should throw an exception for invalid email', () => {
    expect(() =>
      UserEntity.create({
        email: 'invalid-email',
        name: USER_CONSTANTS.name,
        password: USER_CONSTANTS.password,
      }),
    ).toThrow('Invalid email');
  });

  it('should throw an exception for invalid name', () => {
    expect(() =>
      UserEntity.create({
        email: USER_CONSTANTS.email,
        name: '',
        password: USER_CONSTANTS.password,
      }),
    ).toThrow('Invalid name');
  });

  it('should throw an exception for invalid password', () => {
    expect(() =>
      UserEntity.create({
        email: USER_CONSTANTS.email,
        name: USER_CONSTANTS.name,
        password: '123',
      }),
    ).toThrow('Invalid password');
  });
});
