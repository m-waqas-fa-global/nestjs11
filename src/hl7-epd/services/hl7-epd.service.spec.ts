import { Test, TestingModule } from '@nestjs/testing';
import { Hl7EpdService } from './hl7-epd.service';

describe('Hl7EpdService', () => {
  let service: Hl7EpdService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Hl7EpdService],
    }).compile();

    service = module.get<Hl7EpdService>(Hl7EpdService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
