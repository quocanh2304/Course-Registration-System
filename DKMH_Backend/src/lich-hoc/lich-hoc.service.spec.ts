import { Test, TestingModule } from '@nestjs/testing';
import { LichHocService } from './lich-hoc.service';

describe('LichHocService', () => {
  let service: LichHocService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LichHocService],
    }).compile();

    service = module.get<LichHocService>(LichHocService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
