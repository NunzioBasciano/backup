import { IsEnum, IsOptional } from 'class-validator';
import { ClassYear } from '../class-year.enum';
import { ClassSection } from '../class-section.enum';

export class getTaskFilterDto {
  @IsOptional()
  @IsEnum(ClassYear)
  year?: ClassYear;
  @IsOptional()
  @IsEnum(ClassSection)
  section?: ClassSection;
}
