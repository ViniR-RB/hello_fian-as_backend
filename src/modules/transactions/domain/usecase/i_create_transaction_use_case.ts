import UseCase from '@/core/interface/use_case';
import TransactionEntity, {
  TransactionType,
} from '@/modules/transactions/domain/entities/transaction.entity';

type ICreateTransactionUseCase = UseCase<
  CreateTransactionParam,
  CreateTransactionResponse
>;
export default ICreateTransactionUseCase;

export class CreateTransactionParam {
  constructor(
    public readonly userId: number,
    public readonly description: string,
    public readonly type: TransactionType,
    public readonly amount: number,
  ) {}
}

export class CreateTransactionResponse {
  constructor(public readonly transactionEntity: TransactionEntity) {}

  fromResponse() {
    return this.transactionEntity.toObject();
  }
}
