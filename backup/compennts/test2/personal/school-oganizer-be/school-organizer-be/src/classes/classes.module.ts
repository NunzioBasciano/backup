import { Module } from '@nestjs/common';
import { ClassesController } from './classes.controller';
import { ClassesService } from './classes.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClassType } from './dto/class.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ClassType])],
  controllers: [ClassesController],
  providers: [ClassesService],
  exports: [TypeOrmModule],
})
export class ClassesModule {}
