import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ModalController, ActionSheetController, AlertController } from '@ionic/angular';
import { GroupsService, Group } from '../services/groups.service';

@Component({
  selector: 'app-group-details',
  templateUrl: './group-details.page.html',
  styleUrls: ['./group-details.page.scss'],
  standalone: false,
})
export class GroupDetailsPage implements OnInit {
  group: Group | null = null;
  groupId: number = 0;
  currentSegment: string = 'overview';

  // Mock data for group content
  groupNotes = [
    { id: 1, title: 'Wave Functions', author: 'Sarah', date: '2h ago', type: 'pdf' },
    { id: 2, title: 'Quantum Entanglement', author: 'Mike', date: '1d ago', type: 'doc' },
    { id: 3, title: 'Schrödinger Equation', author: 'Alex', date: '3d ago', type: 'txt' }
  ];

  groupMembers = [
    { id: 1, name: 'Sarah Johnson', role: 'Admin', online: true, avatar: '#ef476f' },
    { id: 2, name: 'Mike Chen', role: 'Member', online: true, avatar: '#06d6a0' },
    { id: 3, name: 'Alex Rodriguez', role: 'Member', online: false, avatar: '#7209b7' },
    { id: 4, name: 'Emma Davis', role: 'Member', online: true, avatar: '#4cc9f0' }
  ];

  recentDiscussions = [
    { id: 1, title: 'Understanding Superposition', author: 'Sarah', replies: 12, lastActivity: '1h ago' },
    { id: 2, title: 'Homework Help - Problem 5', author: 'Mike', replies: 8, lastActivity: '3h ago' },
    { id: 3, title: 'Study Session Tomorrow', author: 'Alex', replies: 5, lastActivity: '6h ago' }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private groupsService: GroupsService,
    private modalCtrl: ModalController,
    private actionSheetCtrl: ActionSheetController,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.groupId = +this.route.snapshot.paramMap.get('id')!;
    this.loadGroup();
  }

  loadGroup() {
    const groups = this.groupsService.getGroups();
    this.group = groups.find(g => g.id === this.groupId) || null;
  }

  segmentChanged(event: any) {
    this.currentSegment = event.detail.value;
  }

  goBack() {
    this.router.navigate(['/tabs/groups']);
  }

  async addNote() {
    // Navigate to create note page with group context
    console.log('Add note to group:', this.group?.name);
    this.router.navigate(['/tabs/notes'], { queryParams: { action: 'create', groupId: this.groupId } });
  }

  async startDiscussion() {
    // Open create discussion modal
    console.log('Start discussion in group:', this.group?.name);
    const alert = await this.alertController.create({
      header: 'Start New Discussion',
      inputs: [
        {
          name: 'title',
          type: 'text',
          placeholder: 'Discussion title',
        },
        {
          name: 'content',
          type: 'textarea',
          placeholder: 'Discussion content',
        },
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Start Discussion',
          handler: (data) => {
            if (data.title && data.content) {
              console.log('New discussion created:', data.title);
              this.showAlert('Success', `Discussion "${data.title}" has been started!`);
              return true;
            } else {
              this.showAlert('Error', 'Please fill in both title and content.');
              return false;
            }
          },
        },
      ],
    });
    await alert.present();
  }

  async inviteMembers() {
    // Open invite members modal
    console.log('Invite members to group:', this.group?.name);
    const alert = await this.alertController.create({
      header: 'Invite Members',
      inputs: [
        {
          name: 'email',
          type: 'email',
          placeholder: 'Enter email address',
        },
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Send Invitation',
          handler: (data) => {
            if (data.email) {
              console.log('Invitation sent to:', data.email);
              this.showAlert('Success', `Invitation sent to ${data.email}!`);
              return true;
            } else {
              this.showAlert('Error', 'Please enter a valid email address.');
              return false;
            }
          },
        },
      ],
    });
    await alert.present();
  }

  async manageGroup() {
    const actionSheet = await this.actionSheetCtrl.create({
      header: `Manage ${this.group?.name}`,
      cssClass: 'group-actions-sheet',
      buttons: [
        {
          text: 'Group Settings',
          icon: 'settings',
          cssClass: 'settings-option',
          handler: () => {
            this.openGroupSettings();
          }
        },
        {
          text: 'Invite Members',
          icon: 'person-add',
          cssClass: 'invite-option',
          handler: () => {
            this.inviteMembers();
          }
        },
        {
          text: 'Member Management',
          icon: 'people',
          cssClass: 'members-option',
          handler: () => {
            this.manageMembers();
          }
        },
        {
          text: 'Export Group Data',
          icon: 'download',
          cssClass: 'export-option',
          handler: () => {
            this.exportGroupData();
          }
        },
        {
          text: 'Leave Group',
          icon: 'exit',
          role: 'destructive',
          cssClass: 'leave-option',
          handler: () => {
            this.leaveGroup();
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

  openGroupSettings() {
    console.log('Opening settings for:', this.group?.name);
  }

  manageMembers() {
    console.log('Managing members for:', this.group?.name);
  }

  exportGroupData() {
    console.log('Exporting data for:', this.group?.name);
  }

  async leaveGroup() {
    const alert = await this.alertController.create({
      header: 'Leave Group',
      message: `Are you sure you want to leave ${this.group?.name}? You'll lose access to all group content.`,
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Leave Group',
          role: 'destructive',
          handler: () => {
            if (this.group) {
              this.groupsService.removeGroup(this.group.id);
              this.router.navigate(['/tabs/groups']);
            }
          }
        }
      ]
    });
    await alert.present();
  }

  openNote(note: any) {
    console.log('Opening note:', note.title);
  }

  openDiscussion(discussion: any) {
    console.log('Opening discussion:', discussion.title);
  }

  viewMemberProfile(member: any) {
    console.log('Viewing profile of:', member.name);
  }

  private async showAlert(header: string, message: string) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: ['OK']
    });
    await alert.present();
  }
}
