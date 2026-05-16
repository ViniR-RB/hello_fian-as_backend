import Amount from '@/modules/transactions/domain/value-objects/amount.value_object';
import TransactionDomainException from '@/modules/transactions/exceptions/transaction_domain_exception';

export enum TransactionType {
  INCOME = 'income',
  EXPENSE = 'expense',
}

interface TransactionEntityProps {
  id: string;
  userId: number;
  description: string;
  type: TransactionType;
  amount: Amount;
  createdAt: Date;
  updatedAt: Date;
}

type CreateProps = Omit<
  TransactionEntityProps,
  'id' | 'createdAt' | 'updatedAt' | 'amount'
> & {
  id?: string;
  amount: number;
};

export default class TransactionEntity {
  private constructor(private readonly props: TransactionEntityProps) {
    this.props = { ...props };
  }

  private static validate(
    props: Partial<Omit<TransactionEntityProps, 'amount'>> & {
      amount?: number;
    },
  ) {
    if (
      props.description !== undefined &&
      props.description.trim().length === 0
    ) {
      throw new TransactionDomainException('Description cannot be empty');
    }
    if (
      props.type !== undefined &&
      !Object.values(TransactionType).includes(props.type)
    ) {
      throw new TransactionDomainException('Invalid transaction type');
    }
    if (props.amount !== undefined && props.amount < 0) {
      throw new TransactionDomainException('Amount must be a positive value');
    }
  }

  static create(props: CreateProps): TransactionEntity {
    this.validate(props);
    return new TransactionEntity({
      ...props,
      id: props.id ?? crypto.randomUUID(),
      amount: Amount.fromDecimal(props.amount),
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  static fromData(
    props: Omit<TransactionEntityProps, 'amount'> & { amount: number },
  ): TransactionEntity {
    return new TransactionEntity({
      ...props,
      amount: Amount.fromDecimal(props.amount),
    });
  }

  get id() {
    return this.props.id;
  }

  get userId() {
    return this.props.userId;
  }

  get description() {
    return this.props.description;
  }

  get type() {
    return this.props.type;
  }

  get amount() {
    return this.props.amount;
  }

  get createdAt() {
    return this.props.createdAt;
  }

  get updatedAt() {
    return this.props.updatedAt;
  }

  toObject() {
    return {
      id: this.props.id,
      userId: this.props.userId,
      description: this.props.description,
      type: this.props.type,
      amount: this.props.amount.toDecimal(),
      createdAt: this.props.createdAt,
      updatedAt: this.props.updatedAt,
    };
  }
}
