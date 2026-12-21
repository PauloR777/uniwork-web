import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { AuthenticatedRequest, AuthGuard } from '../auth/auth.guard';
import { CreateJobDto } from './jobs.dto';
import { JobsService } from './jobs.service';

@UseGuards(AuthGuard)
@Controller('jobs')
export class JobsController {
  constructor(private readonly jobs: JobsService) {}
  private studentId(request: AuthenticatedRequest) { return request.user.studentId; }

  @Get() list() { return this.jobs.listAvailable(); }
  @Get('mine/accepted') accepted(@Req() req: AuthenticatedRequest) { return this.jobs.acceptedBy(this.studentId(req)); }
  @Get('history') history(@Req() req: AuthenticatedRequest) { return this.jobs.history(this.studentId(req)); }
  @Post() create(@Body() input: CreateJobDto, @Req() req: AuthenticatedRequest) { return this.jobs.create(input, this.studentId(req)); }
  @Post(':id/accept') accept(@Param('id') id: string, @Req() req: AuthenticatedRequest) { return this.jobs.accept(id, this.studentId(req)); }
  @Post(':id/complete') complete(@Param('id') id: string, @Req() req: AuthenticatedRequest) { return this.jobs.complete(id, this.studentId(req)); }
  @Patch(':id') update(@Param('id') id: string, @Body() input: CreateJobDto, @Req() req: AuthenticatedRequest) { return this.jobs.update(id, input, this.studentId(req)); }
  @Delete(':id') remove(@Param('id') id: string, @Req() req: AuthenticatedRequest) { return this.jobs.remove(id, this.studentId(req)); }
  @Get(':id') getOne(@Param('id') id: string, @Req() req: AuthenticatedRequest) { return this.jobs.getOne(id, this.studentId(req)); }
}
