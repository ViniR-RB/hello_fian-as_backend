import ErrorMessages from '@/core/constants/error_messages';
import AppException from '@/core/exceptions/app_exception';
import AsyncResult from '@/core/types/async_result';
import { left, right } from '@/core/types/either';
import ITransactionRepository from '@/modules/transactions/adapters/i_transaction.repository';
import TransactionEntity from '@/modules/transactions/domain/entities/transaction.entity';
import ICreateTransactionUseCase, {
  CreateTransactionParam,
  CreateTransactionResponse,
} from '@/modules/transactions/domain/usecase/i_create_transaction_use_case';

export default class CreateTransactionService
  implements ICreateTransactionUseCase
{
  constructor(private readonly transactionRepository: ITransactionRepository) {}

  async execute(
    param: CreateTransactionParam,
  ): AsyncResult<AppException, CreateTransactionResponse> {
    try {
      const transactionEntity = TransactionEntity.create({
        userId: param.userId,
        description: param.description,
        type: param.type,
        amount: param.amount,
      });

      const savedResult =
        await this.transactionRepository.save(transactionEntity);

      if (savedResult.isLeft()) {
        return left(savedResult.value);
      }

      return right(new CreateTransactionResponse(savedResult.value));
    } catch (error) {
      if (error instanceof AppException) {
        return left(error);
      }
      return left(new AppException(ErrorMessages.UNEXPECTED_ERROR, 500, error));
    }
  }
}
