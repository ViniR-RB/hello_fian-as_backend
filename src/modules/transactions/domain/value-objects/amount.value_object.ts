import TransactionDomainException from '@/modules/transactions/exceptions/transaction_domain_exception';

export default class Amount {
  private readonly cents: number;

  private constructor(cents: number) {
    this.cents = cents;
  }

  static fromDecimal(value: number): Amount {
    if (value < 0) {
      throw new TransactionDomainException('Amount must be a positive value');
    }
    if (!isFinite(value)) {
      throw new TransactionDomainException('Amount must be a finite number');
    }
    const cents = Math.round(value * 100);
    return new Amount(cents);
  }

  static fromCents(cents: number): Amount {
    if (cents < 0) {
      throw new TransactionDomainException(
        'Amount in cents must be a positive value',
      );
    }
    if (!Number.isInteger(cents)) {
      throw new TransactionDomainException(
        'Amount in cents must be an integer',
      );
    }
    return new Amount(cents);
  }

  add(other: Amount): Amount {
    return new Amount(this.cents + other.cents);
  }

  subtract(other: Amount): Amount {
    const result = this.cents - other.cents;
    if (result < 0) {
      throw new TransactionDomainException(
        'Subtraction result cannot be negative',
      );
    }
    return new Amount(result);
  }

  divide(divisor: number): Amount {
    if (divisor === 0) {
      throw new TransactionDomainException('Cannot divide by zero');
    }
    return new Amount(Math.round(this.cents / divisor));
  }

  toDecimal(): number {
    return this.cents / 100;
  }

  toCents(): number {
    return this.cents;
  }

  equals(other: Amount): boolean {
    return this.cents === other.cents;
  }
}
