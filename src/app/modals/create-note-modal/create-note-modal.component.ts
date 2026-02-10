import { Component } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { NotesService, Note } from '../../services/notes.service';

@Component({
  selector: 'app-create-note-modal',
  templateUrl: './create-note-modal.component.html',
  styleUrls: ['./create-note-modal.component.scss'],
  standalone: false,
})
export class CreateNoteModalComponent {
  note: Partial<Note> = {
    title: '',
    content: '',
    type: 'text',
    tags: [],
    starred: false
  };

  tagInput: string = '';

  constructor(
    private modalCtrl: ModalController,
    private notesService: NotesService
  ) {}

  dismiss() {
    this.modalCtrl.dismiss();
  }

  addTag() {
    if (this.tagInput.trim() && !this.note.tags?.includes(this.tagInput.trim())) {
      this.note.tags = [...(this.note.tags || []), this.tagInput.trim()];
      this.tagInput = '';
    }
  }

  removeTag(tag: string) {
    this.note.tags = this.note.tags?.filter(t => t !== tag) || [];
  }

  saveNote() {
    if (!this.note.title?.trim()) {
      return; // Show validation error
    }

    const newNote: Omit<Note, 'id'> = {
      title: this.note.title.trim(),
      content: this.note.content || '',
      type: this.note.type || 'text',
      date: new Date().toISOString(),
      tags: this.note.tags || [],
      wordCount: this.notesService.countWords(this.note.content || ''),
      starred: this.note.starred || false,
      preview: this.notesService.generatePreview(this.note.content || ''),
      // For personal notes, groupId is undefined
    };

    this.notesService.addNote(newNote);
    this.modalCtrl.dismiss(newNote);
  }

  getFileAcceptType(): string {
    switch (this.note.type) {
      case 'pdf':
        return '.pdf';
      case 'image':
        return 'image/*';
      case 'voice':
        return 'audio/*';
      case 'video':
        return 'video/*';
      default:
        return '*';
    }
  }
}
