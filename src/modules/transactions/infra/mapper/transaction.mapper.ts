import BaseMapper from '@/core/mappers/base.mapper';
import TransactionEntity from '@/modules/transactions/domain/entities/transaction.entity';
import TransactionModel from '@/modules/transactions/infra/models/transaction.model';

export default abstract class TransactionMapper extends BaseMapper<
  TransactionEntity,
  TransactionModel
> {
  static toEntity(model: TransactionModel): TransactionEntity {
    return TransactionEntity.fromData({
      id: model.id,
      userId: model.userId,
      description: model.description,
      type: model.type,
      amount: Number(model.amount),
      createdAt: model.createdAt,
      updatedAt: model.updatedAt,
    });
  }

  static toModel(entity: TransactionEntity) {
    return entity.toObject();
  }
}
