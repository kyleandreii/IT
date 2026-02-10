import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Note {
  id: number;
  title: string;
  content: string;
  type: 'text' | 'pdf' | 'image' | 'voice' | 'video';
  date: string;
  tags: string[];
  wordCount: number;
  aiScore?: number;
  starred: boolean;
  groupId?: number; // null for personal notes
  preview: string;
  fileUrl?: string; // for uploaded files
  fileName?: string;
  fileSize?: number;
  collaborators?: any[]; // for group notes
}

@Injectable({
  providedIn: 'root'
})
export class NotesService {
  private notesSubject = new BehaviorSubject<Note[]>([
    {
      id: 1,
      title: 'Quantum Mechanics Basics',
      content: 'Introduction to wave functions and Schrödinger equation...',
      type: 'text',
      date: '2 hours ago',
      tags: ['Physics', 'Quantum', 'Basics'],
      wordCount: 1247,
      aiScore: 85,
      starred: true,
      preview: 'Introduction to wave functions and Schrödinger equation...'
    },
    {
      id: 2,
      title: 'Calculus Derivatives',
      content: 'Rules for finding derivatives of polynomial functions...',
      type: 'pdf',
      date: '1 day ago',
      tags: ['Mathematics', 'Calculus'],
      wordCount: 856,
      aiScore: 92,
      starred: false,
      preview: 'Rules for finding derivatives of polynomial functions...'
    },
    {
      id: 3,
      title: 'Organic Chemistry Reactions',
      content: '',
      type: 'image',
      date: '3 days ago',
      tags: ['Chemistry', 'Organic'],
      wordCount: 0,
      aiScore: 78,
      starred: true,
      preview: 'Organic chemistry reaction diagram',
      fileUrl: 'assets/images/organic-reactions.jpg',
      fileName: 'organic-reactions.jpg',
      fileSize: 2457600
    }
  ]);

  notes$: Observable<Note[]> = this.notesSubject.asObservable();

  constructor() {
    this.loadNotesFromStorage();
  }

  private loadNotesFromStorage(): void {
    const storedNotes = localStorage.getItem('notes');
    if (storedNotes) {
      try {
        const notes = JSON.parse(storedNotes);
        this.notesSubject.next(notes);
      } catch (error) {
        console.error('Error loading notes from storage:', error);
      }
    }
  }

  private saveNotesToStorage(): void {
    localStorage.setItem('notes', JSON.stringify(this.notesSubject.value));
  }

  getNotes(): Note[] {
    return this.notesSubject.value;
  }

  getPersonalNotes(): Note[] {
    return this.notesSubject.value.filter(note => !note.groupId);
  }

  getGroupNotes(): Note[] {
    return this.notesSubject.value.filter(note => note.groupId);
  }

  getNoteById(id: number): Note | undefined {
    return this.notesSubject.value.find(note => note.id === id);
  }

  addNote(note: Omit<Note, 'id'>): void {
    const currentNotes = this.notesSubject.value;
    const newId = Math.max(...currentNotes.map(n => n.id), 0) + 1;
    const newNote: Note = { ...note, id: newId };
    this.notesSubject.next([...currentNotes, newNote]);
    this.saveNotesToStorage();
  }

  updateNote(updatedNote: Note): void {
    const currentNotes = this.notesSubject.value;
    const index = currentNotes.findIndex(note => note.id === updatedNote.id);
    if (index !== -1) {
      currentNotes[index] = updatedNote;
      this.notesSubject.next([...currentNotes]);
      this.saveNotesToStorage();
    }
  }

  deleteNote(noteId: number): void {
    const currentNotes = this.notesSubject.value;
    this.notesSubject.next(currentNotes.filter(note => note.id !== noteId));
    this.saveNotesToStorage();
  }

  toggleStar(noteId: number): void {
    const note = this.getNoteById(noteId);
    if (note) {
      this.updateNote({ ...note, starred: !note.starred });
    }
  }

  searchNotes(query: string): Note[] {
    if (!query.trim()) return this.getNotes();

    const lowerQuery = query.toLowerCase();
    return this.notesSubject.value.filter(note =>
      note.title.toLowerCase().includes(lowerQuery) ||
      note.content.toLowerCase().includes(lowerQuery) ||
      note.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
  }

  filterNotes(type: 'all' | 'personal' | 'groups'): Note[] {
    const allNotes = this.notesSubject.value;
    switch (type) {
      case 'personal':
        return allNotes.filter(note => !note.groupId);
      case 'groups':
        return allNotes.filter(note => note.groupId);
      default:
        return allNotes;
    }
  }

  sortNotes(notes: Note[], sortBy: string): Note[] {
    const sortedNotes = [...notes];
    switch (sortBy) {
      case 'date':
        return sortedNotes.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      case 'title':
        return sortedNotes.sort((a, b) => a.title.localeCompare(b.title));
      case 'group':
        return sortedNotes.sort((a, b) => {
          if (!a.groupId && !b.groupId) return 0;
          if (!a.groupId) return -1;
          if (!b.groupId) return 1;
          return a.groupId - b.groupId;
        });
      default:
        return sortedNotes;
    }
  }

  getStats(): { personal: number; groups: number; total: number } {
    const notes = this.notesSubject.value;
    return {
      personal: notes.filter(note => !note.groupId).length,
      groups: notes.filter(note => note.groupId).length,
      total: notes.length
    };
  }

  generatePreview(content: string, maxLength: number = 100): string {
    if (!content) return '';
    return content.length > maxLength ? content.substring(0, maxLength) + '...' : content;
  }

  countWords(content: string): number {
    if (!content) return 0;
    return content.trim().split(/\s+/).length;
  }
}
