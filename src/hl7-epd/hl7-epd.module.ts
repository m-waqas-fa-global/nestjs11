import { Module } from '@nestjs/common';
import { Hl7EpdController } from './hl7-epd.controller';
import { Hl7EpdService } from './services/hl7-epd.service';

@Module({
  controllers: [Hl7EpdController],
  providers: [Hl7EpdService],
})
export class Hl7EpdModule {}
