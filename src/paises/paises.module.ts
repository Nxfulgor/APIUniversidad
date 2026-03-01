import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { PaisesService } from './paises.service';
import { PaisesController } from './paises.controller';
import { Pais, PaisSchema } from 'src/pais/pais.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Pais.name, schema: PaisSchema }]),
  ],
  controllers: [PaisesController],
  providers: [PaisesService],
})
export class PaisesModule {}
