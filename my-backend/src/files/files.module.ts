import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FileAttachment } from './file.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FileAttachment])],
  providers: [],
  controllers: [],
  exports: [],
})
export class FilesModule {}
