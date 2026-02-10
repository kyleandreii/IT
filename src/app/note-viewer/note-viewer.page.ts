import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { NotesService, Note } from '../services/notes.service';

@Component({
  selector: 'app-note-viewer',
  templateUrl: './note-viewer.page.html',
  styleUrls: ['./note-viewer.page.scss'],
  standalone: false,
})
export class NoteViewerPage implements OnInit {
  note: Note | null = null;
  isEditing: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private navCtrl: NavController,
    private notesService: NotesService
  ) {}

  ngOnInit() {
    const noteId = this.route.snapshot.paramMap.get('id');
    if (noteId) {
      this.note = this.notesService.getNoteById(parseInt(noteId, 10)) || null;
    }
  }

  goBack() {
    this.navCtrl.back();
  }

  toggleEdit() {
    this.isEditing = !this.isEditing;
  }

  saveNote() {
    if (this.note) {
      this.notesService.updateNote(this.note);
      this.isEditing = false;
    }
  }

  deleteNote() {
    if (this.note) {
      this.notesService.deleteNote(this.note.id);
      this.navCtrl.back();
    }
  }

  getNoteTypeIcon(type: string): string {
    const icons: { [key: string]: string } = {
      'text': 'document-text',
      'pdf': 'document',
      'image': 'image',
      'voice': 'mic',
      'video': 'videocam'
    };
    return icons[type] || 'document';
  }

  openFile() {
    if (this.note?.fileUrl) {
      window.open(this.note.fileUrl, '_blank');
    }
  }
}
