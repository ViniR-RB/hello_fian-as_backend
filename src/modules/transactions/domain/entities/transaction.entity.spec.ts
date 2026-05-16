import TransactionEntity, { TransactionType } from './transaction.entity';
import TransactionDomainException from '@/modules/transactions/exceptions/transaction_domain_exception';
import { TRANSACTION_CONSTANTS } from '@test/constants/transaction.constants';

describe('TransactionEntity', () => {
  describe('create', () => {
    it('should create a valid income transaction', () => {
      const transaction = TransactionEntity.create({
        userId: TRANSACTION_CONSTANTS.userId,
        description: TRANSACTION_CONSTANTS.description,
        type: TransactionType.INCOME,
        amount: TRANSACTION_CONSTANTS.amount,
      });

      expect(transaction.toObject()).toEqual(
        expect.objectContaining({
          id: expect.any(String),
          userId: TRANSACTION_CONSTANTS.userId,
          description: TRANSACTION_CONSTANTS.description,
          type: TransactionType.INCOME,
          amount: TRANSACTION_CONSTANTS.amount,
          createdAt: expect.any(Date),
          updatedAt: expect.any(Date),
        }),
      );
    });

    it('should create a valid expense transaction', () => {
      const transaction = TransactionEntity.create({
        userId: TRANSACTION_CONSTANTS.userId,
        description: TRANSACTION_CONSTANTS.description,
        type: TransactionType.EXPENSE,
        amount: TRANSACTION_CONSTANTS.amount,
      });

      expect(transaction.type).toBe(TransactionType.EXPENSE);
    });

    it('should store amount as Amount ValueObject in cents', () => {
      const transaction = TransactionEntity.create({
        userId: TRANSACTION_CONSTANTS.userId,
        description: TRANSACTION_CONSTANTS.description,
        type: TransactionType.INCOME,
        amount: 10.5,
      });

      expect(transaction.amount.toCents()).toBe(1050);
      expect(transaction.amount.toDecimal()).toBe(10.5);
    });

    it('should throw for empty description', () => {
      expect(() =>
        TransactionEntity.create({
          userId: TRANSACTION_CONSTANTS.userId,
          description: '',
          type: TransactionType.INCOME,
          amount: TRANSACTION_CONSTANTS.amount,
        }),
      ).toThrow(TransactionDomainException);
      expect(() =>
        TransactionEntity.create({
          userId: TRANSACTION_CONSTANTS.userId,
          description: '',
          type: TransactionType.INCOME,
          amount: TRANSACTION_CONSTANTS.amount,
        }),
      ).toThrow('Description cannot be empty');
    });

    it('should throw for blank description', () => {
      expect(() =>
        TransactionEntity.create({
          userId: TRANSACTION_CONSTANTS.userId,
          description: '   ',
          type: TransactionType.INCOME,
          amount: TRANSACTION_CONSTANTS.amount,
        }),
      ).toThrow('Description cannot be empty');
    });

    it('should throw for negative amount', () => {
      expect(() =>
        TransactionEntity.create({
          userId: TRANSACTION_CONSTANTS.userId,
          description: TRANSACTION_CONSTANTS.description,
          type: TransactionType.INCOME,
          amount: -1,
        }),
      ).toThrow(TransactionDomainException);
      expect(() =>
        TransactionEntity.create({
          userId: TRANSACTION_CONSTANTS.userId,
          description: TRANSACTION_CONSTANTS.description,
          type: TransactionType.INCOME,
          amount: -1,
        }),
      ).toThrow('Amount must be a positive value');
    });
  });

  describe('fromData', () => {
    it('should reconstruct a transaction from persisted data', () => {
      const transaction = TransactionEntity.fromData({
        id: TRANSACTION_CONSTANTS.id,
        userId: TRANSACTION_CONSTANTS.userId,
        description: TRANSACTION_CONSTANTS.description,
        type: TransactionType.INCOME,
        amount: TRANSACTION_CONSTANTS.amount,
        createdAt: TRANSACTION_CONSTANTS.createdAt,
        updatedAt: TRANSACTION_CONSTANTS.updatedAt,
      });

      expect(transaction.id).toBe(TRANSACTION_CONSTANTS.id);
      expect(transaction.amount.toCents()).toBe(
        TRANSACTION_CONSTANTS.amountInCents,
      );
    });
  });

  describe('id getter', () => {
    it('should auto-generate a UUID when id is not provided', () => {
      const transaction = TransactionEntity.create({
        userId: TRANSACTION_CONSTANTS.userId,
        description: TRANSACTION_CONSTANTS.description,
        type: TransactionType.INCOME,
        amount: TRANSACTION_CONSTANTS.amount,
      });

      expect(transaction.id).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
      );
    });

    it('should use the provided id when given', () => {
      const transaction = TransactionEntity.create({
        id: TRANSACTION_CONSTANTS.id,
        userId: TRANSACTION_CONSTANTS.userId,
        description: TRANSACTION_CONSTANTS.description,
        type: TransactionType.INCOME,
        amount: TRANSACTION_CONSTANTS.amount,
      });

      expect(transaction.id).toBe(TRANSACTION_CONSTANTS.id);
    });

    it('should generate a unique id for each instance without id', () => {
      const a = TransactionEntity.create({
        userId: TRANSACTION_CONSTANTS.userId,
        description: TRANSACTION_CONSTANTS.description,
        type: TransactionType.INCOME,
        amount: TRANSACTION_CONSTANTS.amount,
      });
      const b = TransactionEntity.create({
        userId: TRANSACTION_CONSTANTS.userId,
        description: TRANSACTION_CONSTANTS.description,
        type: TransactionType.INCOME,
        amount: TRANSACTION_CONSTANTS.amount,
      });

      expect(a.id).not.toBe(b.id);
    });
  });

  describe('toObject', () => {
    it('should return the amount as decimal in the plain object', () => {
      const transaction = TransactionEntity.fromData({
        id: TRANSACTION_CONSTANTS.id,
        userId: TRANSACTION_CONSTANTS.userId,
        description: TRANSACTION_CONSTANTS.description,
        type: TransactionType.INCOME,
        amount: TRANSACTION_CONSTANTS.amount,
        createdAt: TRANSACTION_CONSTANTS.createdAt,
        updatedAt: TRANSACTION_CONSTANTS.updatedAt,
      });

      const obj = transaction.toObject();
      expect(obj.amount).toBe(TRANSACTION_CONSTANTS.amount);
      expect(typeof obj.amount).toBe('number');
    });
  });
});
