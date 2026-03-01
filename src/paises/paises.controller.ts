import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  Query,
} from '@nestjs/common';

import { PaisesService } from './paises.service';
import { CreatePaiseDto } from './dto/create-paise.dto';
import { UpdatePaiseDto } from './dto/update-paise.dto';

@Controller('paises')
export class PaisesController {
  constructor(private readonly paisesService: PaisesService) {}

  // POST /paises
  @Post()
  create(@Body() createPaiseDto: CreatePaiseDto) {
    return this.paisesService.create(createPaiseDto);
  }

  // GET /paises
  @Get()
  findAll(
    @Query('limit', ParseIntPipe) limit = 10,
    @Query('offset', ParseIntPipe) offset = 0,
  ) {
    return this.paisesService.findAll(limit, offset);
  }

  // GET /paises/4
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.paisesService.findOne(id);
  }

  // PATCH /paises/4
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePaiseDto: UpdatePaiseDto,
  ) {
    return this.paisesService.update(id, updatePaiseDto);
  }

  // DELETE /paises/4
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.paisesService.remove(id);
  }

  // Regiones
  // 🔎 Obtener regiones de un país
  // GET /paises/1/regiones
  @Get(':id/regiones')
  getRegiones(@Param('id', ParseIntPipe) id: number) {
    return this.paisesService.getRegiones(id);
  }

  // ➕ Agregar región a un país
  // POST /paises/1/regiones
  @Post(':id/regiones')
  addRegion(@Param('id', ParseIntPipe) id: number, @Body() regionData: any) {
    return this.paisesService.addRegion(id, regionData);
  }

  // ✏️ Actualizar región por nombre
  // PATCH /paises/1/regiones/Antioquia
  @Patch(':id/regiones/:nombre')
  updateRegion(
    @Param('id', ParseIntPipe) id: number,
    @Param('nombre') nombre: string,
    @Body() updateData: any,
  ) {
    return this.paisesService.updateRegion(id, nombre, updateData);
  }

  // ❌ Eliminar región por nombre
  // DELETE /paises/1/regiones/Antioquia
  @Delete(':id/regiones/:nombre')
  removeRegion(
    @Param('id', ParseIntPipe) id: number,
    @Param('nombre') nombre: string,
  ) {
    return this.paisesService.removeRegion(id, nombre);
  }
}
