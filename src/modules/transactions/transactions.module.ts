import CoreModule from '@/core/core_module';
import AuthModule from '@/modules/auth/auth.module';
import ITransactionRepository from '@/modules/transactions/adapters/i_transaction.repository';
import CreateTransactionService from '@/modules/transactions/application/create_transaction.service';
import TransactionController from '@/modules/transactions/controller/transaction.controller';
import TransactionModel from '@/modules/transactions/infra/models/transaction.model';
import TransactionRepository from '@/modules/transactions/infra/repositories/transaction.repository';
import {
  CREATE_TRANSACTION_SERVICE,
  TRANSACTION_REPOSITORY,
} from '@/modules/transactions/symbols';
import { Module } from '@nestjs/common';
import { getRepositoryToken, TypeOrmModule } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Module({
  imports: [
    CoreModule,
    AuthModule,
    TypeOrmModule.forFeature([TransactionModel]),
  ],
  controllers: [TransactionController],
  providers: [
    {
      provide: TRANSACTION_REPOSITORY,
      inject: [getRepositoryToken(TransactionModel)],
      useFactory: (repo: Repository<TransactionModel>) =>
        new TransactionRepository(repo),
    },
    {
      provide: CREATE_TRANSACTION_SERVICE,
      inject: [TRANSACTION_REPOSITORY],
      useFactory: (transactionRepository: ITransactionRepository) =>
        new CreateTransactionService(transactionRepository),
    },
  ],
})
export default class TransactionsModule {}
