import AppException from '@/core/exceptions/app_exception';
import BaseRepository from '@/core/interface/base.repository';
import AsyncResult from '@/core/types/async_result';
import TransactionEntity from '@/modules/transactions/domain/entities/transaction.entity';
import TransactionModel from '@/modules/transactions/infra/models/transaction.model';

export default interface ITransactionRepository
  extends BaseRepository<TransactionEntity, TransactionModel> {
  save(entity: TransactionEntity): AsyncResult<AppException, TransactionEntity>;
}
