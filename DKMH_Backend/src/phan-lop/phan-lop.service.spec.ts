import { Test, TestingModule } from '@nestjs/testing';
import { PhanLopService } from './phan-lop.service';

describe('PhanLopService', () => {
  let service: PhanLopService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PhanLopService],
    }).compile();

    service = module.get<PhanLopService>(PhanLopService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
