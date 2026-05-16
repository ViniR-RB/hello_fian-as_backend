import Amount from './amount.value_object';
import TransactionDomainException from '@/modules/transactions/exceptions/transaction_domain_exception';

describe('Amount ValueObject', () => {
  describe('fromDecimal', () => {
    it('should create Amount from a valid decimal value', () => {
      const amount = Amount.fromDecimal(10.5);
      expect(amount.toCents()).toBe(1050);
      expect(amount.toDecimal()).toBe(10.5);
    });

    it('should convert 0.01 to 1 cent correctly', () => {
      const amount = Amount.fromDecimal(0.01);
      expect(amount.toCents()).toBe(1);
    });

    it('should handle integer values', () => {
      const amount = Amount.fromDecimal(100);
      expect(amount.toCents()).toBe(10000);
      expect(amount.toDecimal()).toBe(100);
    });

    it('should round to nearest cent', () => {
      const amount = Amount.fromDecimal(10.999);
      expect(amount.toCents()).toBe(1100);
    });

    it('should allow zero', () => {
      const amount = Amount.fromDecimal(0);
      expect(amount.toCents()).toBe(0);
    });

    it('should throw for negative value', () => {
      expect(() => Amount.fromDecimal(-1)).toThrow(TransactionDomainException);
      expect(() => Amount.fromDecimal(-1)).toThrow(
        'Amount must be a positive value',
      );
    });

    it('should throw for Infinity', () => {
      expect(() => Amount.fromDecimal(Infinity)).toThrow(
        TransactionDomainException,
      );
      expect(() => Amount.fromDecimal(Infinity)).toThrow(
        'Amount must be a finite number',
      );
    });

    it('should throw for NaN', () => {
      expect(() => Amount.fromDecimal(NaN)).toThrow(TransactionDomainException);
    });
  });

  describe('fromCents', () => {
    it('should create Amount from valid cents', () => {
      const amount = Amount.fromCents(1050);
      expect(amount.toCents()).toBe(1050);
      expect(amount.toDecimal()).toBe(10.5);
    });

    it('should allow zero cents', () => {
      const amount = Amount.fromCents(0);
      expect(amount.toCents()).toBe(0);
    });

    it('should throw for negative cents', () => {
      expect(() => Amount.fromCents(-1)).toThrow(TransactionDomainException);
      expect(() => Amount.fromCents(-1)).toThrow(
        'Amount in cents must be a positive value',
      );
    });

    it('should throw for non-integer cents', () => {
      expect(() => Amount.fromCents(10.5)).toThrow(TransactionDomainException);
      expect(() => Amount.fromCents(10.5)).toThrow(
        'Amount in cents must be an integer',
      );
    });
  });

  describe('add', () => {
    it('should correctly add two amounts', () => {
      const a = Amount.fromDecimal(10.5);
      const b = Amount.fromDecimal(5.25);
      expect(a.add(b).toCents()).toBe(1575);
      expect(a.add(b).toDecimal()).toBe(15.75);
    });

    it('should not mutate original amounts', () => {
      const a = Amount.fromDecimal(10);
      const b = Amount.fromDecimal(5);
      a.add(b);
      expect(a.toCents()).toBe(1000);
    });

    it('should avoid floating point errors', () => {
      const a = Amount.fromDecimal(0.1);
      const b = Amount.fromDecimal(0.2);
      expect(a.add(b).toDecimal()).toBe(0.3);
    });
  });

  describe('subtract', () => {
    it('should correctly subtract two amounts', () => {
      const a = Amount.fromDecimal(10.5);
      const b = Amount.fromDecimal(3.25);
      expect(a.subtract(b).toDecimal()).toBe(7.25);
    });

    it('should allow subtracting equal amounts resulting in zero', () => {
      const a = Amount.fromDecimal(10);
      const b = Amount.fromDecimal(10);
      expect(a.subtract(b).toCents()).toBe(0);
    });

    it('should throw when result would be negative', () => {
      const a = Amount.fromDecimal(5);
      const b = Amount.fromDecimal(10);
      expect(() => a.subtract(b)).toThrow(TransactionDomainException);
      expect(() => a.subtract(b)).toThrow(
        'Subtraction result cannot be negative',
      );
    });
  });

  describe('divide', () => {
    it('should correctly divide an amount', () => {
      const a = Amount.fromDecimal(10);
      expect(a.divide(2).toDecimal()).toBe(5);
    });

    it('should round the result to nearest cent', () => {
      const a = Amount.fromDecimal(10);
      expect(a.divide(3).toCents()).toBe(333);
    });

    it('should throw when dividing by zero', () => {
      const a = Amount.fromDecimal(10);
      expect(() => a.divide(0)).toThrow(TransactionDomainException);
      expect(() => a.divide(0)).toThrow('Cannot divide by zero');
    });
  });

  describe('equals', () => {
    it('should return true for equal amounts', () => {
      const a = Amount.fromDecimal(10.5);
      const b = Amount.fromDecimal(10.5);
      expect(a.equals(b)).toBe(true);
    });

    it('should return false for different amounts', () => {
      const a = Amount.fromDecimal(10.5);
      const b = Amount.fromDecimal(10.51);
      expect(a.equals(b)).toBe(false);
    });
  });
});
