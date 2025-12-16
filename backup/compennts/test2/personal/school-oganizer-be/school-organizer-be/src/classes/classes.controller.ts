import { Controller, Get, Param } from '@nestjs/common';
import { ClassesService } from './classes.service';
import { ClassType } from './dto/class.entity';

@Controller('classes')
export class ClassesController {
  constructor(private classesService: ClassesService) {}

  // @Get()
  // getAllClasses(@Query() filterDto: getTaskFilterDto): ClassType[] {
  //   if (Object.keys(filterDto).length) {
  //     return this.classesService.getClassesWithFilter(filterDto);
  //   } else {
  //     return this.classesService.getAllClasses();
  //   }
  // }
  @Get('/:id')
  getClassById(@Param('id') id: string): Promise<ClassType | null> {
    return this.classesService.getClassById(id);
  }

  // @Post()
  // createClass(@Body() createClassDto: CreateClassDto): ClassType {
  //   return this.classesService.createClass(createClassDto);
  // }

  // @Delete('/:id')
  // deleteClass(@Param('id') id: string): void {
  //   return this.classesService.deleteClass(id);
  // }

  // @Patch('/:id')
  // updateCLass(
  //   @Param('id') id: string,
  //   @Body() createClassDto: CreateClassDto,
  // ): ClassType | null {
  //   return this.classesService.updateClass(id, createClassDto);
  // }
}
