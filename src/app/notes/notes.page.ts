import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActionSheetController, AlertController, ModalController, NavController } from '@ionic/angular';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';
import { NotesService, Note } from '../services/notes.service';
import { CreateNoteModalComponent } from '../modals/create-note-modal/create-note-modal.component';

@Component({
  selector: 'app-notes',
  templateUrl: 'notes.page.html',
  styleUrls: ['notes.page.scss'],
  standalone: false,
})
export class NotesPage implements OnInit, OnDestroy {
  isGridView: boolean = true;
  sortBy: string = 'date';
  currentView: string = 'all';
  searchQuery: string = '';

  personalNotes: Note[] = [];
  groupNotes: Note[] = [];
  filteredPersonalNotes: Note[] = [];
  filteredGroupNotes: Note[] = [];

  private notesSubscription: Subscription = new Subscription();

  constructor(
    private actionSheetCtrl: ActionSheetController,
    private alertController: AlertController,
    private modalCtrl: ModalController,
    private navCtrl: NavController,
    private router: Router,
    private notesService: NotesService
  ) {}

  ngOnInit() {
    this.notesSubscription = this.notesService.notes$.subscribe(notes => {
      this.personalNotes = this.notesService.getPersonalNotes();
      this.groupNotes = this.notesService.getGroupNotes();
      this.applyFiltersAndSearch();
    });
  }

  ngOnDestroy() {
    this.notesSubscription.unsubscribe();
  }

  async presentCreateActionSheet() {
    const actionSheet = await this.actionSheetCtrl.create({
      header: 'Create New Note',
      cssClass: 'create-note-sheet',
      buttons: [
        {
          text: 'Text Note',
          icon: 'create',
          cssClass: 'text-note-option',
          handler: () => {
            this.createTextNote();
          }
        },
        {
          text: 'Upload File',
          icon: 'document',
          cssClass: 'file-upload-option',
          handler: () => {
            this.uploadFile();
          }
        },
        {
          text: 'Take Photo',
          icon: 'camera',
          cssClass: 'camera-option',
          handler: () => {
            this.takePhoto();
          }
        },
        {
          text: 'Record Voice',
          icon: 'mic',
          cssClass: 'voice-note-option',
          handler: () => {
            this.recordVoiceNote();
          }
        },
        {
          text: 'Cancel',
          icon: 'close',
          role: 'cancel'
        }
      ]
    });
    await actionSheet.present();
  }

  async createTextNote() {
    const modal = await this.modalCtrl.create({
      component: CreateNoteModalComponent,
      componentProps: {
        noteType: 'text'
      }
    });
    await modal.present();
  }

  searchNotes(event: any) {
    this.searchQuery = event.detail.value || '';
    this.applyFiltersAndSearch();
  }

  filterChanged(event: any) {
    this.currentView = event.detail.value;
    this.applyFiltersAndSearch();
  }

  setSort(sortType: string) {
    this.sortBy = sortType;
    this.applyFiltersAndSearch();
  }

  toggleView() {
    this.isGridView = !this.isGridView;
  }

  openFilters() {
    this.showNotImplementedAlert('Advanced filters');
  }

  openNote(note: Note) {
    console.log('Opening note:', note.title);
    this.router.navigate(['/tabs/note-viewer', note.id]);
  }

  quickAction(event: Event, note: Note, action: string) {
    event.stopPropagation();

    switch (action) {
      case 'star':
        this.notesService.toggleStar(note.id);
        break;
      case 'delete':
        this.deleteNote(note);
        break;
      default:
        console.log('Quick action:', action, 'on note:', note.title);
    }
  }

  async deleteNote(note: Note) {
    const alert = await this.alertController.create({
      header: 'Delete Note',
      message: `Are you sure you want to delete "${note.title}"?`,
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Delete',
          role: 'destructive',
          handler: () => {
            this.notesService.deleteNote(note.id);
          }
        }
      ]
    });
    await alert.present();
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

  // Note Creation Methods
  uploadFile() {
    console.log('Uploading file');
    this.showNotImplementedAlert('File upload functionality');
  }

  takePhoto() {
    console.log('Taking photo');
    this.showNotImplementedAlert('Camera functionality');
  }

  recordVoiceNote() {
    console.log('Recording voice note');
    this.showNotImplementedAlert('Voice recording and transcription');
  }

  private applyFiltersAndSearch() {
    let personalNotes = [...this.personalNotes];
    let groupNotes = [...this.groupNotes];

    // Apply search
    if (this.searchQuery.trim()) {
      personalNotes = this.notesService.searchNotes(this.searchQuery).filter(note => !note.groupId);
      groupNotes = this.notesService.searchNotes(this.searchQuery).filter(note => note.groupId);
    }

    // Apply filters
    switch (this.currentView) {
      case 'personal':
        groupNotes = [];
        break;
      case 'groups':
        personalNotes = [];
        break;
      default:
        // Show all
        break;
    }

    // Apply sorting
    this.filteredPersonalNotes = this.notesService.sortNotes(personalNotes, this.sortBy);
    this.filteredGroupNotes = this.notesService.sortNotes(groupNotes, this.sortBy);
  }

  private async showNotImplementedAlert(feature: string) {
    const alert = await this.alertController.create({
      header: 'Feature Coming Soon',
      message: `${feature} will be implemented in a future update.`,
      buttons: ['OK']
    });
    await alert.present();
  }
}
