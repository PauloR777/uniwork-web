import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { CreateJobDto } from './jobs.dto';
import { Job, JobDocument } from './job.schema';

@Injectable()
export class JobsService {
  constructor(@InjectModel(Job.name) private readonly jobs: Model<JobDocument>) {}

  listAvailable() { return this.jobs.find({ status: 'available' }).sort({ createdAt: -1 }).lean(); }

  async getOne(id: string, studentId: string) {
    if (!isValidObjectId(id)) throw new NotFoundException('ไม่พบโพสต์');
    const job = await this.jobs.findById(id).lean();
    if (!job) throw new NotFoundException('ไม่พบโพสต์');
    if (job.studentId !== studentId) throw new ForbiddenException('ไม่มีสิทธิ์ดูโพสต์นี้');
    return job;
  }

  create(input: CreateJobDto, studentId: string) { return this.jobs.create({ ...input, studentId, status: 'available' }); }

  async accept(id: string, studentId: string) {
    if (!isValidObjectId(id)) throw new NotFoundException('ไม่พบโพสต์หรือมีผู้รับไปแล้ว');
    const result = await this.jobs.updateOne(
      { _id: id, studentId: { $ne: studentId }, status: 'available' },
      { $set: { status: 'accepted', acceptedBy: studentId } },
    );
    if (!result.modifiedCount) throw new ForbiddenException('งานนี้รับไม่ได้หรือมีผู้รับไปแล้ว');
    return { success: true };
  }

  async update(id: string, input: CreateJobDto, studentId: string) {
    if (!isValidObjectId(id)) throw new NotFoundException('ไม่พบโพสต์หรือไม่มีสิทธิ์แก้ไข');
    const result = await this.jobs.updateOne(
      { _id: id, studentId, status: 'available' },
      { $set: input },
    );
    if (!result.matchedCount) throw new ForbiddenException('ไม่พบโพสต์หรือไม่มีสิทธิ์แก้ไข');
    return { success: true };
  }

  async remove(id: string, studentId: string) {
    if (!isValidObjectId(id)) throw new NotFoundException('ไม่พบโพสต์หรือไม่มีสิทธิ์ลบ');
    const result = await this.jobs.deleteOne({ _id: id, studentId, status: 'available' });
    if (!result.deletedCount) throw new ForbiddenException('ไม่พบโพสต์หรือไม่มีสิทธิ์ลบ');
    return { success: true };
  }

  acceptedBy(studentId: string) {
    return this.jobs.find({ status: 'accepted', acceptedBy: studentId }).sort({ updatedAt: -1 }).lean();
  }

  async complete(id: string, studentId: string) {
    if (!isValidObjectId(id)) throw new NotFoundException('ไม่พบงานที่รับไว้');
    const result = await this.jobs.updateOne(
      { _id: id, status: 'accepted', acceptedBy: studentId },
      { $set: { status: 'completed' } },
    );
    if (!result.modifiedCount) throw new ForbiddenException('ไม่มีสิทธิ์ปิดงานนี้');
    return { success: true };
  }

  async history(studentId: string) {
    const [posted, worked] = await Promise.all([
      this.jobs.find({ studentId }).sort({ createdAt: -1 }).lean(),
      this.jobs.find({ acceptedBy: studentId }).sort({ updatedAt: -1 }).lean(),
    ]);
    return { posted, worked };
  }
}
