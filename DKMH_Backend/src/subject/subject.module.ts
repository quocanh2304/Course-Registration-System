/* eslint-disable prettier/prettier */
// DKMH_Backend/src/subject/subject.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SubjectService } from './subject.service';
import { SubjectController } from './subject.controller';
import { SubjectProgram, SubjectProgramSchema } from './subject.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: SubjectProgram.name, schema: SubjectProgramSchema, collection: 'cntt_db' }, // ✅ Dùng collection 'cntt_db'
    ]),
  ],
  controllers: [SubjectController],
  providers: [SubjectService],
  exports: [SubjectService],
})
export class SubjectModule {}