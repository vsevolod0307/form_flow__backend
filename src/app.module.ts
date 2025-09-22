import { Module } from '@nestjs/common';
import { FormController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [DatabaseModule],
  controllers: [FormController],
  providers: [AppService],
})
export class AppModule {}
