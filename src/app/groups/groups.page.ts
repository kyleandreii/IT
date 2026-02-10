import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController, ActionSheetController, AlertController } from '@ionic/angular';
import { GroupsService, Group } from '../services/groups.service';
import { Subscription } from 'rxjs';
import { CreateGroupModalComponent } from '../modals/create-group-modal/create-group-modal.component';

@Component({
  selector: 'app-groups',
  templateUrl: 'groups.page.html',
  styleUrls: ['groups.page.scss'],
  standalone: false,
})
export class GroupsPage implements OnInit, OnDestroy {
  currentSegment: string = 'myGroups';
  activeFilter: string = '';
  activeCategory: string = '';
  searchQuery: string = '';

  myGroups: Group[] = [];
  private groupsSubscription!: Subscription;

  // Sample data for Discover Groups
  discoveredGroups = [
    {
      id: 5,
      name: 'Neural Networks Deep Dive',
      subject: 'Computer Science',
      university: 'Stanford University',
      description: 'Advanced neural network architectures and training techniques.',
      memberCount: 142,
      noteCount: 89,
      discussionCount: 23,
      popularity: 'High',
      color: '#4cc9f0',
      tags: ['AI', 'Deep Learning', 'Python'],
      dailyGrowth: 12
    },
    {
      id: 6,
      name: 'Cell Biology Research',
      subject: 'Biology',
      university: 'MIT',
      description: 'Cellular structures and molecular biology research group.',
      memberCount: 89,
      noteCount: 45,
      discussionCount: 15,
      popularity: 'Medium',
      color: '#06d6a0',
      tags: ['Biology', 'Research', 'Molecular'],
      dailyGrowth: 8
    },
    {
      id: 7,
      name: 'Classical Mechanics',
      subject: 'Physics',
      university: 'Caltech',
      description: 'Newtonian mechanics and Lagrangian dynamics study group.',
      memberCount: 67,
      noteCount: 34,
      discussionCount: 12,
      popularity: 'Medium',
      color: '#4361ee',
      tags: ['Physics', 'Mechanics', 'Dynamics'],
      dailyGrowth: 5
    }
  ];

  trendingGroups = [
    {
      id: 8,
      name: 'AI Ethics Discussion',
      subject: 'Computer Science',
      university: 'Harvard University',
      rank: 1,
      dailyGrowth: 25
    },
    {
      id: 9,
      name: 'Quantum Computing',
      subject: 'Physics',
      university: 'MIT',
      rank: 2,
      dailyGrowth: 18
    },
    {
      id: 10,
      name: 'Bioinformatics',
      subject: 'Biology',
      university: 'Stanford University',
      rank: 3,
      dailyGrowth: 15
    }
  ];

  userSubjects = ['Physics', 'Mathematics', 'Chemistry', 'Computer Science', 'Biology'];
  
  popularCategories = [
    { name: 'Physics', icon: 'nuclear', color: '#4361ee', count: 45 },
    { name: 'Mathematics', icon: 'calculator', color: '#7209b7', count: 38 },
    { name: 'Chemistry', icon: 'flask', color: '#06d6a0', count: 29 },
    { name: 'Computer Science', icon: 'code', color: '#4cc9f0', count: 67 },
    { name: 'Biology', icon: 'leaf', color: '#06d6a0', count: 34 },
    { name: 'Engineering', icon: 'build', color: '#ffd166', count: 42 }
  ];

  get filteredGroups() {
    let groups = this.myGroups;
    
    if (this.activeFilter) {
      groups = groups.filter(group => group.subject === this.activeFilter);
    }
    
    if (this.searchQuery) {
      groups = groups.filter(group =>
        group.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        (group.description && group.description.toLowerCase().includes(this.searchQuery.toLowerCase()))
      );
    }
    
    return groups;
  }

  constructor(
    private router: Router,
    private modalCtrl: ModalController,
    private actionSheetCtrl: ActionSheetController,
    private alertController: AlertController,
    private groupsService: GroupsService
  ) {}

  ngOnInit() {
    this.groupsSubscription = this.groupsService.groups$.subscribe(groups => {
      this.myGroups = groups;
    });
  }

  ngOnDestroy() {
    if (this.groupsSubscription) {
      this.groupsSubscription.unsubscribe();
    }
  }

  segmentChanged(event: any) {
    this.currentSegment = event.detail.value;
    this.activeFilter = '';
    this.activeCategory = '';
  }

  searchGroups(event: any) {
    this.searchQuery = event.detail.value;
  }

  filterBySubject(subject: string) {
    this.activeFilter = this.activeFilter === subject ? '' : subject;
  }

  filterByCategory(category: any) {
    this.activeCategory = this.activeCategory === category.name ? '' : category.name;
    // Filter discovered groups by category
    if (this.activeCategory) {
      this.discoveredGroups = this.discoveredGroups.filter(group =>
        group.subject.toLowerCase() === this.activeCategory.toLowerCase()
      );
    } else {
      // Reset to original data if no category selected
      this.discoveredGroups = [
        {
          id: 5,
          name: 'Neural Networks Deep Dive',
          subject: 'Computer Science',
          university: 'Stanford University',
          description: 'Advanced neural network architectures and training techniques.',
          memberCount: 142,
          noteCount: 89,
          discussionCount: 23,
          popularity: 'High',
          color: '#4cc9f0',
          tags: ['AI', 'Deep Learning', 'Python'],
          dailyGrowth: 12
        },
        {
          id: 6,
          name: 'Cell Biology Research',
          subject: 'Biology',
          university: 'MIT',
          description: 'Cellular structures and molecular biology research group.',
          memberCount: 89,
          noteCount: 45,
          discussionCount: 15,
          popularity: 'Medium',
          color: '#06d6a0',
          tags: ['Biology', 'Research', 'Molecular'],
          dailyGrowth: 8
        },
        {
          id: 7,
          name: 'Classical Mechanics',
          subject: 'Physics',
          university: 'Caltech',
          description: 'Newtonian mechanics and Lagrangian dynamics study group.',
          memberCount: 67,
          noteCount: 34,
          discussionCount: 12,
          popularity: 'Medium',
          color: '#4361ee',
          tags: ['Physics', 'Mechanics', 'Dynamics'],
          dailyGrowth: 5
        }
      ];
    }
  }

  filterByStatus(status: string) {
    // Implement status-based filtering
    console.log('Filter by status:', status);
  }

  getActiveGroupsCount(): number {
    return this.myGroups.filter(group => group.status === 'active').length;
  }

  getRecentActivityCount(): number {
    return this.myGroups.filter(group => group.lastActivity && group.lastActivity.includes('h')).length;
  }

  showAllGroups() {
    this.activeFilter = '';
  }

  getGroupStatusClass(group: any): string {
    return group.onlineCount > 0 ? 'group-active' : 'group-inactive';
  }

  getPrivacyColor(privacy: string): string {
    return privacy === 'private' ? 'primary' : 'success';
  }

  getPrivacyIcon(privacy: string): string {
    return privacy === 'private' ? 'lock-closed' : 'globe';
  }

  async createGroup() {
    const modal = await this.modalCtrl.create({
      component: CreateGroupModalComponent,
      cssClass: 'create-group-modal'
    });

    await modal.present();

    const { data } = await modal.onWillDismiss();
    if (data) {
      console.log('New group created:', data);
    }
  }

  openGroup(group: any) {
    console.log('Opening group:', group.name);
    this.router.navigate(['/tabs/group-details', group.id]);
  }

  async manageGroup(event: Event, group: any) {
    event.stopPropagation();
    
    const actionSheet = await this.actionSheetCtrl.create({
      header: `Manage ${group.name}`,
      cssClass: 'group-actions-sheet',
      buttons: [
        {
          text: 'Group Settings',
          icon: 'settings',
          cssClass: 'settings-option',
          handler: () => {
            this.openGroupSettings(group);
          }
        },
        {
          text: 'Invite Members',
          icon: 'person-add',
          cssClass: 'invite-option',
          handler: () => {
            this.inviteMembers(group);
          }
        },
        {
          text: 'Member Management',
          icon: 'people',
          cssClass: 'members-option',
          handler: () => {
            this.manageMembers(group);
          }
        },
        {
          text: 'Export Group Data',
          icon: 'download',
          cssClass: 'export-option',
          handler: () => {
            this.exportGroupData(group);
          }
        },
        {
          text: 'Leave Group',
          icon: 'exit',
          role: 'destructive',
          cssClass: 'leave-option',
          handler: () => {
            this.leaveGroup(group);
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

  quickAction(event: Event, group: any, action: string) {
    event.stopPropagation();
    
    switch (action) {
      case 'chat':
        this.openGroupChat(group);
        break;
      case 'notes':
        this.addNoteToGroup(group);
        break;
      default:
        console.log('Quick action:', action, 'on group:', group.name);
    }
  }

  previewGroup(group: any) {
    console.log('Previewing group:', group.name);
    this.showAlert('Group Preview', `Previewing ${group.name} - ${group.university}`);
  }

  requestJoin(group: any) {
    console.log('Requesting to join:', group.name);
    this.showAlert('Join Request', `Request sent to join ${group.name}`);
  }

  refreshRecommendations() {
    console.log('Refreshing recommendations');
    this.showAlert('Refreshed', 'Recommendations updated');
  }

  quickCreateNote() {
    console.log('Quick create note');
    // Navigate to notes page with group context
    this.router.navigate(['/tabs/notes'], { queryParams: { action: 'create' } });
  }

  inviteToGroup() {
    console.log('Invite to group');
    this.inviteToGroupAlert();
  }

  async inviteToGroupAlert() {
    const alert = await this.alertController.create({
      header: 'Invite to Group',
      inputs: [
        {
          name: 'email',
          type: 'email',
          placeholder: 'Enter email address',
        },
        {
          name: 'group',
          type: 'text',
          placeholder: 'Group name (optional)',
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
              console.log('Invitation sent to:', data.email, 'for group:', data.group || 'any group');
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

  // Group Management Methods
  openGroupSettings(group: any) {
    console.log('Opening settings for:', group.name);
  }

  inviteMembers(group: any) {
    console.log('Inviting members to:', group.name);
    this.inviteMembersAlert(group);
  }

  async inviteMembersAlert(group: any) {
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

  manageMembers(group: any) {
    console.log('Managing members for:', group.name);
  }

  exportGroupData(group: any) {
    console.log('Exporting data for:', group.name);
  }

  openGroupChat(group: any) {
    console.log('Opening chat for:', group.name);
  }

  addNoteToGroup(group: any) {
    console.log('Adding note to:', group.name);
    this.router.navigate(['/tabs/notes'], { queryParams: { action: 'create', groupId: group.id } });
  }

  async leaveGroup(group: Group) {
    const alert = await this.alertController.create({
      header: 'Leave Group',
      message: `Are you sure you want to leave ${group.name}? You'll lose access to all group content.`,
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Leave Group',
          role: 'destructive',
          handler: () => {
            console.log('Leaving group:', group.name);
            // Remove group using the service
            this.groupsService.removeGroup(group.id);
          }
        }
      ]
    });
    await alert.present();
  }

  private async showAlert(header: string, message: string) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: ['OK']
    });
    await alert.present();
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