import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { GroupsService, Group } from '../../services/groups.service';

@Component({
  selector: 'app-create-group-modal',
  templateUrl: './create-group-modal.component.html',
  styleUrls: ['./create-group-modal.component.scss'],
  standalone: false,
})
export class CreateGroupModalComponent implements OnInit {
  groupName: string = '';
  groupSubject: string = '';
  groupDescription: string = '';
  privacy: string = 'public';

  subjects = [
    'Mathematics',
    'Physics',
    'Chemistry',
    'Biology',
    'Computer Science',
    'Engineering',
    'Literature',
    'History',
    'Other'
  ];

  constructor(
    private modalCtrl: ModalController,
    private groupsService: GroupsService
  ) {}

  ngOnInit() {}

  cancel() {
    this.modalCtrl.dismiss();
  }

  createGroup() {
    if (!this.groupName.trim()) {
      return;
    }

    const newGroup: Group = {
      id: Date.now(), // Simple ID generation
      name: this.groupName.trim(),
      subject: this.groupSubject || undefined,
      description: this.groupDescription.trim() || undefined,
      privacy: this.privacy,
      memberCount: 1, // Creator is the first member
      noteCount: 0,
      onlineCount: 1,
      color: this.getRandomColor(),
      recentActivity: 'Group created',
      lastActivity: 'Just now',
      status: 'active',
      onlineMembers: [],
      progress: 0,
      notifications: 0
    };

    this.groupsService.addGroup(newGroup);
    this.modalCtrl.dismiss(newGroup);
  }

  private getRandomColor(): string {
    const colors = [
      '#4361ee', '#7209b7', '#06d6a0', '#4cc9f0', '#ef476f',
      '#ffd166', '#26547c', '#ef8354', '#b388eb', '#81c784'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }
}
