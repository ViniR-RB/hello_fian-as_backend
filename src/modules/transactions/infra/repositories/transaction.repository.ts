import ErrorMessages from '@/core/constants/error_messages';
import AppException from '@/core/exceptions/app_exception';
import AsyncResult from '@/core/types/async_result';
import { left, right } from '@/core/types/either';
import ITransactionRepository from '@/modules/transactions/adapters/i_transaction.repository';
import TransactionEntity from '@/modules/transactions/domain/entities/transaction.entity';
import { TransactionRepositoryException } from '@/modules/transactions/exceptions/transaction_repository.exception';
import TransactionMapper from '@/modules/transactions/infra/mapper/transaction.mapper';
import TransactionModel from '@/modules/transactions/infra/models/transaction.model';
import { Repository } from 'typeorm';

export default class TransactionRepository implements ITransactionRepository {
  constructor(
    private readonly transactionRepository: Repository<TransactionModel>,
  ) {}

  create(entity: TransactionEntity): TransactionModel {
    return this.transactionRepository.create(TransactionMapper.toModel(entity));
  }

  async save(
    entity: TransactionEntity,
  ): AsyncResult<AppException, TransactionEntity> {
    try {
      const model = this.create(entity);
      await this.transactionRepository.save(model);
      return right(TransactionMapper.toEntity(model));
    } catch (error) {
      return left(
        new TransactionRepositoryException(
          ErrorMessages.UNEXPECTED_ERROR,
          500,
          error,
        ),
      );
    }
  }
}
