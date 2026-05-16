import TransactionEntity, {
  TransactionType,
} from '@/modules/transactions/domain/entities/transaction.entity';

export const TRANSACTION_CONSTANTS = {
  id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  userId: 1,
  description: 'Test transaction',
  type: TransactionType.INCOME,
  amount: 150.75,
  amountInCents: 15075,
  createdAt: new Date('2024-01-01T00:00:00.000Z'),
  updatedAt: new Date('2024-01-01T00:00:00.000Z'),
};

export function makeTransactionEntity(): TransactionEntity {
  return TransactionEntity.fromData({
    id: TRANSACTION_CONSTANTS.id,
    userId: TRANSACTION_CONSTANTS.userId,
    description: TRANSACTION_CONSTANTS.description,
    type: TRANSACTION_CONSTANTS.type,
    amount: TRANSACTION_CONSTANTS.amount,
    createdAt: TRANSACTION_CONSTANTS.createdAt,
    updatedAt: TRANSACTION_CONSTANTS.updatedAt,
  });
}
