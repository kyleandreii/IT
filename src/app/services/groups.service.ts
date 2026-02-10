import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Group {
  id: number;
  name: string;
  subject?: string;
  description?: string;
  privacy?: string;
  memberCount: number;
  noteCount?: number;
  onlineCount?: number;
  color: string;
  recentActivity?: string;
  lastActivity?: string;
  status?: string;
  onlineMembers?: any[];
  progress?: number;
  notifications?: number;
}

@Injectable({
  providedIn: 'root'
})
export class GroupsService {
  private groupsSubject = new BehaviorSubject<Group[]>([
    {
      id: 1,
      name: 'Quantum Mechanics',
      subject: 'Physics',
      description: 'Advanced quantum theory and applications study group. Weekly discussions and problem solving.',
      privacy: 'private',
      memberCount: 24,
      noteCount: 45,
      onlineCount: 3,
      color: '#4361ee',
      recentActivity: 'Sarah uploaded new notes on Wave Functions',
      lastActivity: '2h ago',
      status: 'active',
      onlineMembers: [
        { name: 'Sarah', color: '#ef476f' },
        { name: 'Mike', color: '#06d6a0' },
        { name: 'Alex', color: '#7209b7' }
      ],
      progress: 75,
      notifications: 3
    },
    {
      id: 2,
      name: 'Advanced Calculus',
      subject: 'Mathematics',
      description: 'Multivariable calculus and differential equations study group.',
      privacy: 'public',
      memberCount: 18,
      noteCount: 32,
      onlineCount: 1,
      color: '#7209b7',
      recentActivity: 'New discussion started: Integration Techniques',
      lastActivity: '5h ago',
      status: 'active',
      onlineMembers: [
        { name: 'John', color: '#4cc9f0' }
      ],
      progress: 60,
      notifications: 1
    },
    {
      id: 3,
      name: 'Organic Chemistry',
      subject: 'Chemistry',
      description: 'Reaction mechanisms and synthesis strategies for organic compounds.',
      privacy: 'private',
      memberCount: 15,
      noteCount: 28,
      onlineCount: 0,
      color: '#06d6a0',
      recentActivity: 'Group study session scheduled',
      lastActivity: '1d ago',
      status: 'active',
      onlineMembers: [],
      progress: 45,
      notifications: 0
    },
    {
      id: 4,
      name: 'Machine Learning Basics',
      subject: 'Computer Science',
      description: 'Introduction to machine learning algorithms and applications.',
      privacy: 'public',
      memberCount: 32,
      noteCount: 67,
      onlineCount: 2,
      color: '#4cc9f0',
      recentActivity: 'Project collaboration started',
      lastActivity: '3h ago',
      status: 'active',
      onlineMembers: [
        { name: 'Emma', color: '#ffd166' },
        { name: 'David', color: '#ef476f' }
      ],
      progress: 80,
      notifications: 2
    }
  ]);

  groups$: Observable<Group[]> = this.groupsSubject.asObservable();

  constructor() { }

  getGroups(): Group[] {
    return this.groupsSubject.value;
  }

  addGroup(group: Group): void {
    const currentGroups = this.groupsSubject.value;
    this.groupsSubject.next([...currentGroups, group]);
  }

  removeGroup(groupId: number): void {
    const currentGroups = this.groupsSubject.value;
    this.groupsSubject.next(currentGroups.filter(group => group.id !== groupId));
  }

  updateGroup(updatedGroup: Group): void {
    const currentGroups = this.groupsSubject.value;
    const index = currentGroups.findIndex(group => group.id === updatedGroup.id);
    if (index !== -1) {
      currentGroups[index] = updatedGroup;
      this.groupsSubject.next([...currentGroups]);
    }
  }

  getGroupCount(): number {
    return this.groupsSubject.value.length;
  }
}
