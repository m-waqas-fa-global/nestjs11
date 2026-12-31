import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProxyModule } from './proxy/proxy.module';
import { Hl7EpdModule } from './hl7-epd/hl7-epd.module';
import { EdiPayerModule } from './edi-payer/edi-payer.module';

@Module({
  imports: [ProxyModule, Hl7EpdModule, EdiPayerModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
