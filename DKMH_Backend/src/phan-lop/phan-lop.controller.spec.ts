import { Test, TestingModule } from '@nestjs/testing';
import { PhanLopController } from './phan-lop.controller';
import { PhanLopService } from './phan-lop.service';

describe('PhanLopController', () => {
  let controller: PhanLopController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PhanLopController],
      providers: [PhanLopService],
    }).compile();

    controller = module.get<PhanLopController>(PhanLopController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
