import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Pais } from 'src/pais/pais.schema';
import { CreatePaiseDto } from './dto/create-paise.dto';
import { UpdatePaiseDto } from './dto/update-paise.dto';

@Injectable()
export class PaisesService {
  constructor(
    @InjectModel(Pais.name)
    private readonly paisModel: Model<Pais>,
  ) {}

  // ✅ CREATE
  async create(createPaisDto: CreatePaiseDto) {
    return await this.paisModel.create(createPaisDto);
  }

  // ✅ FIND ALL
  async findAll(limit: number = 10, offset: number = 0) {
    const total = await this.paisModel.countDocuments();

    const paises = await this.paisModel
      .find()
      .limit(limit)
      .skip(offset)
      .sort({ id: 1 });

    return {
      total,
      limit,
      offset,
      results: paises,
    };
  }

  // ✅ FIND ONE (por id personalizado)
  async findOne(id: number) {
    const pais = await this.paisModel.findOne({ id });

    if (!pais) {
      throw new NotFoundException(`Pais con id ${id} no encontrado`);
    }

    return pais;
  }

  // ✅ UPDATE
  async update(id: number, updatePaiseDto: UpdatePaiseDto) {
    const pais = await this.paisModel.findOneAndUpdate({ id }, updatePaiseDto, {
      new: true,
    });

    if (!pais) {
      throw new NotFoundException(`Pais con id ${id} no encontrado`);
    }

    return pais;
  }

  // ✅ DELETE
  async remove(id: number) {
    const result = await this.paisModel.deleteOne({ id });

    if (result.deletedCount === 0) {
      throw new NotFoundException(`Pais con id ${id} no encontrado`);
    }

    return { message: 'Pais eliminado correctamente' };
  }

  // Regiones

  async getRegiones(id: number) {
    const pais = await this.paisModel.findOne({ id });

    if (!pais) {
      throw new NotFoundException('Pais no encontrado');
    }

    return pais.regiones;
  }

  async addRegion(id: number, regionData: any) {
    return this.paisModel.findOneAndUpdate(
      { id },
      { $push: { regiones: regionData } },
      { new: true },
    );
  }

  async updateRegion(id: number, nombre: string, updateData: any) {
    const pais = await this.paisModel.findOneAndUpdate(
      { id },
      {
        $set: {
          'regiones.$[elem]': updateData,
        },
      },
      {
        arrayFilters: [{ 'elem.nombre': nombre }],
        new: true,
      },
    );

    if (!pais) {
      throw new NotFoundException('Pais no encontrado');
    }

    return pais;
  }

  async removeRegion(id: number, nombre: string) {
    const pais = await this.paisModel.findOneAndUpdate(
      { id },
      {
        $pull: {
          regiones: { nombre },
        },
      },
      { new: true },
    );

    if (!pais) {
      throw new NotFoundException('Pais no encontrado');
    }

    return pais;
  }
}
