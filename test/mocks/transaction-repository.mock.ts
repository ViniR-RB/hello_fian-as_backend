import AppException from '@/core/exceptions/app_exception';
import { left, right } from '@/core/types/either';
import ITransactionRepository from '@/modules/transactions/adapters/i_transaction.repository';
import TransactionEntity from '@/modules/transactions/domain/entities/transaction.entity';
import { TransactionRepositoryException } from '@/modules/transactions/exceptions/transaction_repository.exception';
import { makeTransactionEntity } from '@test/constants/transaction.constants';

export type MockTransactionRepository = {
  [K in keyof ITransactionRepository]: jest.Mock;
};

export function createTransactionRepositoryMock(): MockTransactionRepository {
  return {
    save: jest.fn(),
    create: jest.fn(),
  };
}

export function mockSaveSuccess(
  mock: MockTransactionRepository,
  entity?: TransactionEntity,
): void {
  mock.save.mockResolvedValue(right(entity ?? makeTransactionEntity()));
}

export function mockSaveError(
  mock: MockTransactionRepository,
  error?: AppException,
): void {
  mock.save.mockResolvedValue(
    left(
      error ??
        new TransactionRepositoryException('Unexpected error occurred', 500),
    ),
  );
}

export function resetTransactionRepositoryMock(
  mock: MockTransactionRepository,
): void {
  mock.save.mockReset();
  mock.create.mockReset();
}
