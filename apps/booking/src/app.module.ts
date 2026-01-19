import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './src/infrastructure/database/prisma/prisma/prisma.module';
import { PresentationModule } from './presentation/presentation.module';

@Module({
  imports: [PrismaModule, PresentationModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
