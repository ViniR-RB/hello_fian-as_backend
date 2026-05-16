import AppException from '@/core/exceptions/app_exception';
import { TransactionType } from '@/modules/transactions/domain/entities/transaction.entity';
import { CreateTransactionParam } from '@/modules/transactions/domain/usecase/i_create_transaction_use_case';
import { TransactionRepositoryException } from '@/modules/transactions/exceptions/transaction_repository.exception';
import CreateTransactionService from './create_transaction.service';
import {
  MockTransactionRepository,
  createTransactionRepositoryMock,
  mockSaveError,
  mockSaveSuccess,
  resetTransactionRepositoryMock,
} from '@test/mocks/transaction-repository.mock';
import { TRANSACTION_CONSTANTS } from '@test/constants/transaction.constants';

describe('CreateTransactionService', () => {
  let service: CreateTransactionService;
  let repositoryMock: MockTransactionRepository;

  const validParam = new CreateTransactionParam(
    TRANSACTION_CONSTANTS.userId,
    TRANSACTION_CONSTANTS.description,
    TransactionType.INCOME,
    TRANSACTION_CONSTANTS.amount,
  );

  beforeEach(() => {
    repositoryMock = createTransactionRepositoryMock();
    service = new CreateTransactionService(repositoryMock as any);
  });

  afterEach(() => {
    resetTransactionRepositoryMock(repositoryMock);
  });

  describe('execute', () => {
    it('should create a transaction successfully', async () => {
      mockSaveSuccess(repositoryMock);

      const result = await service.execute(validParam);

      expect(result.isRight()).toBe(true);
      expect(repositoryMock.save).toHaveBeenCalledTimes(1);
    });

    it('should return a CreateTransactionResponse with fromResponse on success', async () => {
      mockSaveSuccess(repositoryMock);

      const result = await service.execute(validParam);

      expect(result.isRight()).toBe(true);
      if (result.isRight()) {
        const response = result.value.fromResponse();
        expect(response).toHaveProperty('id');
        expect(response).toHaveProperty('userId');
        expect(response).toHaveProperty('description');
        expect(response).toHaveProperty('type');
        expect(response).toHaveProperty('amount');
      }
    });

    it('should pass the correct userId, description, type and amount to the entity', async () => {
      mockSaveSuccess(repositoryMock);

      await service.execute(validParam);

      const savedEntity = repositoryMock.save.mock.calls[0][0];
      expect(savedEntity.userId).toBe(TRANSACTION_CONSTANTS.userId);
      expect(savedEntity.description).toBe(TRANSACTION_CONSTANTS.description);
      expect(savedEntity.type).toBe(TransactionType.INCOME);
      expect(savedEntity.amount.toDecimal()).toBe(TRANSACTION_CONSTANTS.amount);
    });

    it('should return left when repository save fails', async () => {
      mockSaveError(repositoryMock);

      const result = await service.execute(validParam);

      expect(result.isLeft()).toBe(true);
      expect(result.value).toBeInstanceOf(TransactionRepositoryException);
    });

    it('should return left with the original error from repository', async () => {
      const repoError = new TransactionRepositoryException(
        'DB connection error',
        500,
      );
      mockSaveError(repositoryMock, repoError);

      const result = await service.execute(validParam);

      expect(result.isLeft()).toBe(true);
      expect(result.value).toBe(repoError);
    });

    it('should return left with AppException when an unexpected error is thrown', async () => {
      repositoryMock.save.mockRejectedValue(new Error('unexpected'));

      const result = await service.execute(validParam);

      expect(result.isLeft()).toBe(true);
      expect(result.value).toBeInstanceOf(AppException);
      if (result.isLeft()) {
        expect(result.value.statusCode).toBe(500);
      }
    });

    it('should return left with domain exception when amount is invalid', async () => {
      const invalidParam = new CreateTransactionParam(
        TRANSACTION_CONSTANTS.userId,
        TRANSACTION_CONSTANTS.description,
        TransactionType.INCOME,
        -50,
      );

      const result = await service.execute(invalidParam);

      expect(result.isLeft()).toBe(true);
      expect(repositoryMock.save).not.toHaveBeenCalled();
    });

    it('should return left with domain exception when description is empty', async () => {
      const invalidParam = new CreateTransactionParam(
        TRANSACTION_CONSTANTS.userId,
        '',
        TransactionType.INCOME,
        TRANSACTION_CONSTANTS.amount,
      );

      const result = await service.execute(invalidParam);

      expect(result.isLeft()).toBe(true);
      expect(repositoryMock.save).not.toHaveBeenCalled();
    });
  });
});
