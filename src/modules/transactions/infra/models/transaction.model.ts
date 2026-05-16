import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { TransactionType } from '@/modules/transactions/domain/entities/transaction.entity';
import { BaseModelPrimaryColumnUuid } from '@/core/interface/base_model';
import UserModel from '@/modules/users/infra/models/user.model';

@Entity({ name: 'transactions' })
export default class TransactionModel extends BaseModelPrimaryColumnUuid {
  @ManyToOne(() => UserModel, { nullable: false })
  @JoinColumn({ name: 'user_id' })
  user: UserModel;

  @Column({ name: 'user_id' })
  userId: number;

  @Column({ name: 'description' })
  description: string;

  @Column({ name: 'type', type: 'enum', enum: TransactionType })
  type: TransactionType;

  @Column({ name: 'amount', type: 'decimal', precision: 10, scale: 2 })
  amount: number;
}
