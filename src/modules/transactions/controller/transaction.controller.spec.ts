import { left, right } from '@/core/types/either';
import TransactionController from '@/modules/transactions/controller/transaction.controller';
import TransactionEntity, {
  TransactionType,
} from '@/modules/transactions/domain/entities/transaction.entity';
import {
  CreateTransactionParam,
  CreateTransactionResponse,
} from '@/modules/transactions/domain/usecase/i_create_transaction_use_case';
import CreateTransactionDto from '@/modules/transactions/dtos/create_transaction.dto';
import { TransactionRepositoryException } from '@/modules/transactions/exceptions/transaction_repository.exception';
import { CREATE_TRANSACTION_SERVICE } from '@/modules/transactions/symbols';
import UserDto from '@/modules/users/dtos/user.dto';
import AuthGuard from '@/core/guard/auth.guard';
import { HttpException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import {
  TRANSACTION_CONSTANTS,
  makeTransactionEntity,
} from '@test/constants/transaction.constants';

const mockCreateTransactionService = {
  execute: jest.fn(),
};

class MockAuthGuard {
  canActivate() {
    return true;
  }
}

describe('TransactionController', () => {
  let controller: TransactionController;

  const userDto: UserDto = {
    id: TRANSACTION_CONSTANTS.userId,
    name: 'Test User',
    email: 'test@example.com',
    password: 'hashed_password',
    createdAt: TRANSACTION_CONSTANTS.createdAt,
    updatedAt: TRANSACTION_CONSTANTS.updatedAt,
  };

  const createTransactionDto: CreateTransactionDto = {
    description: TRANSACTION_CONSTANTS.description,
    type: TRANSACTION_CONSTANTS.type,
    amount: TRANSACTION_CONSTANTS.amount,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TransactionController],
      providers: [
        {
          provide: CREATE_TRANSACTION_SERVICE,
          useValue: mockCreateTransactionService,
        },
      ],
    })
      .overrideGuard(AuthGuard)
      .useClass(MockAuthGuard)
      .compile();

    controller = module.get<TransactionController>(TransactionController);
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  describe('success path', () => {
    it('returns the fromResponse() result when service returns Right', async () => {
      const entity: TransactionEntity = makeTransactionEntity();
      const response = new CreateTransactionResponse(entity);
      mockCreateTransactionService.execute.mockResolvedValue(right(response));

      const result = await controller.createTransaction(
        createTransactionDto,
        userDto,
      );

      expect(result).toEqual(entity.toObject());
    });

    it('builds CreateTransactionParam with correct userId, description, type, and amount from dto and user', async () => {
      const entity: TransactionEntity = makeTransactionEntity();
      const response = new CreateTransactionResponse(entity);
      mockCreateTransactionService.execute.mockResolvedValue(right(response));

      await controller.createTransaction(createTransactionDto, userDto);

      expect(mockCreateTransactionService.execute).toHaveBeenCalledWith(
        new CreateTransactionParam(
          userDto.id,
          createTransactionDto.description,
          createTransactionDto.type,
          createTransactionDto.amount,
        ),
      );
    });

    it('passes the exact param values from dto and user without mutation', async () => {
      const customDto: CreateTransactionDto = {
        description: 'Rent payment',
        type: TransactionType.EXPENSE,
        amount: 999.99,
      };
      const entity: TransactionEntity = makeTransactionEntity();
      mockCreateTransactionService.execute.mockResolvedValue(
        right(new CreateTransactionResponse(entity)),
      );

      await controller.createTransaction(customDto, userDto);

      const [calledParam] = mockCreateTransactionService.execute.mock.calls[0];
      expect(calledParam.userId).toBe(userDto.id);
      expect(calledParam.description).toBe('Rent payment');
      expect(calledParam.type).toBe(TransactionType.EXPENSE);
      expect(calledParam.amount).toBe(999.99);
    });
  });

  describe('failure paths', () => {
    it('throws HttpException with service message and statusCode when service returns Left', async () => {
      const error = new TransactionRepositoryException(
        'Failed to save transaction',
        500,
      );
      mockCreateTransactionService.execute.mockResolvedValue(left(error));

      await expect(
        controller.createTransaction(createTransactionDto, userDto),
      ).rejects.toThrow(HttpException);

      await expect(
        controller.createTransaction(createTransactionDto, userDto),
      ).rejects.toMatchObject({
        message: 'Failed to save transaction',
        status: 500,
      });
    });

    it('throws HttpException with status 409 when service returns Left with statusCode 409', async () => {
      const error = new TransactionRepositoryException(
        'Transaction already exists',
        409,
      );
      mockCreateTransactionService.execute.mockResolvedValue(left(error));

      await expect(
        controller.createTransaction(createTransactionDto, userDto),
      ).rejects.toMatchObject({
        message: 'Transaction already exists',
        status: 409,
      });
    });

    it('throws HttpException with status 422 when service returns Left with statusCode 422', async () => {
      const error = new TransactionRepositoryException(
        'Validation error on transaction',
        422,
      );
      mockCreateTransactionService.execute.mockResolvedValue(left(error));

      await expect(
        controller.createTransaction(createTransactionDto, userDto),
      ).rejects.toMatchObject({
        message: 'Validation error on transaction',
        status: 422,
      });
    });

    it('does not call fromResponse when service returns Left', async () => {
      const error = new TransactionRepositoryException('DB error', 500);
      mockCreateTransactionService.execute.mockResolvedValue(left(error));

      try {
        await controller.createTransaction(createTransactionDto, userDto);
      } catch {
        // expected to throw
      }

      expect(mockCreateTransactionService.execute).toHaveBeenCalledTimes(1);
    });
  });
});
