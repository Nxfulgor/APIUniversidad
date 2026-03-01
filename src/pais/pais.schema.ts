import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ _id: false })
export class Ciudad {
  @Prop({ required: true })
  nombre: string;

  @Prop()
  capitalRegion: boolean;

  @Prop()
  capitalPais: boolean;
}

export const CiudadSchema = SchemaFactory.createForClass(Ciudad);

@Schema({ _id: false })
export class Region {
  @Prop({ required: true })
  nombre: string;

  @Prop()
  area: number;

  @Prop()
  poblacion: number;

  @Prop({ type: [CiudadSchema] })
  ciudades: Ciudad[];
}

export const RegionSchema = SchemaFactory.createForClass(Region);

@Schema()
export class Pais extends Document {
  @Prop({ required: true })
  id: number;

  @Prop({ required: true })
  nombre: string;

  @Prop()
  continente: string;

  @Prop()
  tipoRegion: string;

  @Prop()
  codigoAlfa2: string;

  @Prop()
  codigoAlfa3: string;

  @Prop({ type: [RegionSchema], default: [] })
  regiones: Region[];
}

export const PaisSchema = SchemaFactory.createForClass(Pais);
