import { User } from '@/core/decorators/user_request.decorator';
import AuthGuard from '@/core/guard/auth.guard';
import ICreateTransactionUseCase, {
  CreateTransactionParam,
} from '@/modules/transactions/domain/usecase/i_create_transaction_use_case';
import CreateTransactionDto from '@/modules/transactions/dtos/create_transaction.dto';
import TransactionDto from '@/modules/transactions/dtos/transaction.dto';
import { CREATE_TRANSACTION_SERVICE } from '@/modules/transactions/symbols';
import UserDto from '@/modules/users/dtos/user.dto';
import {
  Body,
  Controller,
  HttpException,
  Inject,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Transactions')
@ApiBearerAuth()
@Controller('api/transactions')
@UseGuards(AuthGuard)
export default class TransactionController {
  constructor(
    @Inject(CREATE_TRANSACTION_SERVICE)
    private readonly createTransactionService: ICreateTransactionUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new transaction' })
  @ApiResponse({
    status: 201,
    description: 'Transaction created successfully',
    type: TransactionDto,
  })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 422, description: 'Validation error' })
  async createTransaction(
    @Body() dto: CreateTransactionDto,
    @User() user: UserDto,
  ) {
    const param = new CreateTransactionParam(
      user.id,
      dto.description,
      dto.type,
      dto.amount,
    );

    const result = await this.createTransactionService.execute(param);

    if (result.isLeft()) {
      throw new HttpException(result.value.message, result.value.statusCode, {
        cause: result.value.cause,
      });
    }

    return result.value.fromResponse();
  }
}
