import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { SeedService } from './seed.service';
import { SeedController } from './seed.controller';
import { Pais, PaisSchema } from 'src/pais/pais.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Pais.name, schema: PaisSchema }]),
  ],
  providers: [SeedService],
  controllers: [SeedController],
})
export class SeedModule {}
