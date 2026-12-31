import { Test, TestingModule } from '@nestjs/testing';
import { EdiPayerService } from './edi-payer.service';

describe('EdiPayerService', () => {
  let service: EdiPayerService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EdiPayerService],
    }).compile();

    service = module.get<EdiPayerService>(EdiPayerService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
