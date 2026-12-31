import { Controller } from '@nestjs/common';
import { EdiPayerService } from './edi-payer.service';

@Controller('edi-payer')
export class EdiPayerController {
  constructor(private readonly ediPayerService: EdiPayerService) {}
}
