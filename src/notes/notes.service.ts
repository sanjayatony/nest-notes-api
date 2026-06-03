import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { PrismaService } from '../prisma/prisma.service';


@Injectable()
export class NotesService {
  constructor(private readonly prisma: PrismaService) { }


  async create(createNoteDto: CreateNoteDto) {
    return this.prisma.note.create({
      data: createNoteDto
    })
  }

  async findAll() {
    return this.prisma.note.findMany();
  }

  async findOne(id: number) {
    const note = await this.prisma.note.findUnique({ where: { id } });
    if (!note) throw new NotFoundException(`Note #${id} not found`);

    return note;
  }

  async update(id: number, updateNoteDto: UpdateNoteDto) {
    try {
      return await this.prisma.note.update({
        where: { id },
        data: updateNoteDto,
      })
    } catch {
      throw new NotFoundException(`Note #${id} not found`);
    }
  }

  async remove(id: number) {
    try {
      await this.prisma.note.delete({ where: { id } });
      return { message: 'Note deleted' };
    } catch {
      throw new NotFoundException(`Note #${id} not found`);
    }

  }
}
