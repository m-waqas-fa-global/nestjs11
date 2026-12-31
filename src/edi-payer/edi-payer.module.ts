import { Module } from '@nestjs/common';
import { EdiPayerService } from './edi-payer.service';
import { EdiPayerController } from './edi-payer.controller';

@Module({
  controllers: [EdiPayerController],
  providers: [EdiPayerService],
})
export class EdiPayerModule {}
