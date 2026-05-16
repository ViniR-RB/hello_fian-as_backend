import AppException from '@/core/exceptions/app_exception';

export class TransactionRepositoryException extends AppException {
  constructor(message: string, statusCode: number = 500, cause?: Error) {
    super(message, statusCode, cause);
  }
}

export class TransactionRepositoryNotFoundException extends TransactionRepositoryException {
  constructor() {
    super('Transaction not found', 404, undefined);
  }
}
