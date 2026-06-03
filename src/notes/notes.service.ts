import { Injectable } from '@nestjs/common';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';

type Note = {
  id: number;
  title: string;
  content: string;
}


@Injectable()
export class NotesService {

  private notes: Note[] = [];

  create(createNoteDto: CreateNoteDto) {
    const note = {
      id: Date.now(),
      ...createNoteDto,
    };

    this.notes.push(note);
    return note;

  }

  findAll() {
    return this.notes;
  }

  findOne(id: number) {
    return this.notes.find((note) => note.id === id);
  }

  update(id: number, updateNoteDto: UpdateNoteDto) {
    const note = this.findOne(id);

    if (!note) {
      return { message: 'Note not found' }
    }

    Object.assign(note, updateNoteDto);

    return note;
  }

  remove(id: number) {
    this.notes = this.notes.filter((note) => note.id !== id);

    return {
      message: 'Note deleted'
    }
  }
}
