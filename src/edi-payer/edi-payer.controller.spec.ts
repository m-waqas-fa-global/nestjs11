import { Test, TestingModule } from '@nestjs/testing';
import { EdiPayerController } from './edi-payer.controller';
import { EdiPayerService } from './edi-payer.service';

describe('EdiPayerController', () => {
  let controller: EdiPayerController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EdiPayerController],
      providers: [EdiPayerService],
    }).compile();

    controller = module.get<EdiPayerController>(EdiPayerController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
