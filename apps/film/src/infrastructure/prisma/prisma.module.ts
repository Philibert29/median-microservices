import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Module({
  providers: [PrismaService],
  exports: [PrismaService], // Important : on l'exporte pour que le Repository puisse l'utiliser
})
export class PrismaModule {}