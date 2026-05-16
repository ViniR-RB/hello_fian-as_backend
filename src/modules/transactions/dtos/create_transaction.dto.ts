import TransactionDto from '@/modules/transactions/dtos/transaction.dto';
import { OmitType } from '@nestjs/swagger';

export default class CreateTransactionDto extends OmitType(TransactionDto, [
  'id',
  'userId',
  'createdAt',
  'updatedAt',
]) {}
