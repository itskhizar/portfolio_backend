import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { EmailTemplatesService } from './email-templates.service';
import { CreateEmailTemplateDto } from './dto/create-template.dto';
import { UpdateEmailTemplateDto } from './dto/update-template.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../../common/enums';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('email-templates')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
@Controller('email-templates')
export class EmailTemplatesController {
  constructor(private readonly templatesService: EmailTemplatesService) {}

  @Post()
  @ApiOperation({ summary: 'Create an email template (Admin only)' })
  create(@Body() createDto: CreateEmailTemplateDto) {
    return this.templatesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'List all email templates (Admin only)' })
  findAll() {
    return this.templatesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get email template details (Admin only)' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.templatesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update email template details (Admin only)' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateDto: UpdateEmailTemplateDto,
    @CurrentUser() user: any,
  ) {
    return this.templatesService.update(id, updateDto, user.userId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete email template (Admin only)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.templatesService.remove(id);
  }

  @Post(':id/test')
  @ApiOperation({ summary: 'Send a test email for this template (Admin only)' })
  sendTest(@Param('id', ParseUUIDPipe) id: string, @Body() body: { email: string }) {
    return this.templatesService.sendTest(id, body.email);
  }
}
