import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Pais } from '../pais/pais.schema';
import { paises } from './data/paises.data';

@Injectable()
export class SeedService {
  constructor(
    @InjectModel(Pais.name)
    private readonly paisModel: Model<Pais>,
  ) {}

  async executeSeed() {
    // 🔥 Evita duplicados (borra todo antes)
    await this.paisModel.deleteMany({});

    // 🚀 Inserta todos los datos de una
    await this.paisModel.insertMany(paises);

    return {
      message: 'Seed ejecutado correctamente 🚀',
      inserted: paises.length,
    };
  }
}
