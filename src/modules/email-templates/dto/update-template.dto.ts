import { PartialType } from '@nestjs/swagger';
import { CreateEmailTemplateDto } from './create-template.dto';

export class UpdateEmailTemplateDto extends PartialType(CreateEmailTemplateDto) {}
