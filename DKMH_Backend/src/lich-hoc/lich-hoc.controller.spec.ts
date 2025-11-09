import { Test, TestingModule } from '@nestjs/testing';
import { LichHocController } from './lich-hoc.controller';
import { LichHocService } from './lich-hoc.service';

describe('LichHocController', () => {
  let controller: LichHocController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LichHocController],
      providers: [LichHocService],
    }).compile();

    controller = module.get<LichHocController>(LichHocController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
