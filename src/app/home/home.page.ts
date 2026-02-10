import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController, ModalController } from '@ionic/angular';
import { GroupsService, Group } from '../services/groups.service';
import { QuizService } from '../services/quiz.service';
import { QuizPage } from '../quiz/quiz.page';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit, OnDestroy {
  activeGroups: Group[] = [];
  private groupsSubscription!: Subscription;

  // AI Analysis state
  isAnalyzing: boolean = false;
  analysisResults = {
    notesAnalyzed: 0,
    gapsFound: 0,
    suggestionsCount: 0,
    completionPercentage: 0,
    knowledgeGaps: [] as string[],
    smartSuggestions: [] as string[],
    masterDocGenerated: false
  };

  // Sample data for recent activities
  recentActivities = [
    {
      type: 'note',
      title: 'Notes Uploaded',
      description: 'You uploaded 3 new notes to Quantum Mechanics',
      time: '2 hours ago',
      group: 'Quantum Mechanics'
    },
    {
      type: 'member',
      title: 'New Member',
      description: 'Sarah Chen joined Advanced Calculus group',
      time: '5 hours ago',
      group: 'Advanced Calculus'
    },
    {
      type: 'quiz',
      title: 'Quiz Completed',
      description: 'You scored 85% on Derivatives quiz',
      time: '1 day ago',
      group: 'Advanced Calculus'
    },
    {
      type: 'ai',
      title: 'AI Analysis Complete',
      description: 'Master document generated for Physics topics',
      time: '2 days ago',
      group: 'Quantum Mechanics'
    }
  ];

  constructor(
    private router: Router,
    private alertController: AlertController,
    private toastController: ToastController,
    private modalController: ModalController,
    private groupsService: GroupsService,
    private quizService: QuizService
  ) {}

  ngOnInit() {
    this.groupsSubscription = this.groupsService.groups$.subscribe(groups => {
      this.activeGroups = groups;
    });
  }

  ngOnDestroy() {
    if (this.groupsSubscription) {
      this.groupsSubscription.unsubscribe();
    }
  }

  getTimeBasedGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  }

  refreshData() {
    console.log('Refreshing home data...');
    this.showAlert('Refreshed', 'Home data updated successfully!');
  }

  async uploadNotes() {
    const alert = await this.alertController.create({
      header: 'Upload Notes',
      message: 'Please select a file to upload as a note.',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Select File',
          handler: () => {
            this.triggerFileInput();
          },
        },
      ],
    });
    await alert.present();
  }

  triggerFileInput() {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*,application/pdf';
    fileInput.style.display = 'none';

    fileInput.addEventListener('change', (event: Event) => {
      const input = event.target as HTMLInputElement;
      if (input.files && input.files.length > 0) {
        const file = input.files[0];
        console.log('File selected:', file.name);
        this.showToast(`File "${file.name}" uploaded successfully!`);
      } else {
        this.showToast('No file selected.');
      }
    });

    document.body.appendChild(fileInput);
    fileInput.click();
    document.body.removeChild(fileInput);
  }

  async createGroup() {
    const alert = await this.alertController.create({
      header: 'New Study Group',
      inputs: [
        {
          name: 'groupName',
          type: 'text',
          placeholder: 'Enter group name',
        },
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Create',
          handler: (data) => {
            if (data.groupName) {
              // Add the new group using the service
              const newGroup: Group = {
                id: Date.now(), // Use timestamp for unique ID
                name: data.groupName,
                color: this.generateRandomColor(),
                memberCount: 0,
                progress: 0,
                notifications: 0,
                recentActivity: 'Group created',
                status: 'active'
              };
              this.groupsService.addGroup(newGroup);

              // Show a toast message
              this.showToast(`Group "${data.groupName}" created successfully!`);
            } else {
              this.showToast('Group name is required.');
            }
          },
        },
      ],
    });
    await alert.present();
  }

  async generateQuiz() {
    if (this.activeGroups.length === 0) {
      this.showToast('No study groups available. Create a group first!');
      return;
    }

    const alert = await this.alertController.create({
      header: 'Select Study Group',
      message: 'Choose a group to generate a quiz from:',
      inputs: this.activeGroups.map(group => ({
        name: 'selectedGroup',
        type: 'radio',
        label: group.name,
        value: group,
        checked: false
      })),
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Generate Quiz',
          handler: async (data) => {
            if (data) {
              const selectedGroup = data as Group;
              const quizData = this.quizService.generateQuizForGroup(
                selectedGroup.name,
                selectedGroup.subject || 'General'
              );

              const modal = await this.modalController.create({
                component: QuizPage,
                componentProps: {
                  quizData: quizData
                },
                cssClass: 'quiz-modal'
              });

              modal.onDidDismiss().then((result) => {
                if (result.data) {
                  this.showToast(`Quiz completed! Score: ${result.data.percentage}%`);
                }
              });

              await modal.present();
            }
          },
        },
      ],
    });
    await alert.present();
  }

  async aiAnalysis() {
    this.isAnalyzing = true;
    this.showToast('Starting comprehensive AI analysis...');

    try {
      // Run all AI analysis functions sequentially
      await this.analyzeNotes();
      await this.findKnowledgeGaps();
      await this.showSmartSuggestions();
      await this.generateMasterDoc();

      // Calculate completion percentage based on results
      this.analysisResults.completionPercentage = Math.min(100,
        Math.round((this.analysisResults.notesAnalyzed / 25) * 100)
      );

      this.isAnalyzing = false;
      this.showToast('AI analysis completed successfully!');

      // Update recent activities
      this.addRecentActivity('ai', 'AI Analysis Complete', 'Comprehensive analysis of all study materials completed', 'All Groups');

    } catch (error) {
      this.isAnalyzing = false;
      this.showToast('AI analysis encountered an error. Please try again.');
      console.error('AI Analysis error:', error);
    }
  }

  viewAllGroups() {
    console.log('Navigate to all groups');
    this.router.navigate(['/tabs/groups']);
  }

  openGroup(group: any) {
    console.log('Opening group:', group.name);
    this.router.navigate(['/tabs/group-details', group.id]);
  }

  viewAllActivity() {
    console.log('Navigate to all activity');
    this.showNotImplementedAlert('Activity feed page');
  }

  async analyzeNotes() {
    console.log('Starting AI note analysis');

    // Simulate AI processing of notes
    const mockNotes = [
      { title: 'Quantum Mechanics Basics', aiScore: 85, tags: ['Physics', 'Quantum'] },
      { title: 'Calculus Derivatives', aiScore: 92, tags: ['Mathematics', 'Calculus'] },
      { title: 'Organic Chemistry Reactions', aiScore: 78, tags: ['Chemistry', 'Organic'] },
      { title: 'Group Study Notes - Physics', aiScore: 88, tags: ['Physics', 'Group'] },
      { title: 'Lab Report Analysis', aiScore: 91, tags: ['Chemistry', 'Lab'] }
    ];

    // Simulate processing time
    await this.delay(1500);

    this.analysisResults.notesAnalyzed = mockNotes.length;

    // Calculate average AI score and provide feedback
    const avgScore = mockNotes.reduce((sum, note) => sum + note.aiScore, 0) / mockNotes.length;
    const feedback = avgScore >= 85 ? 'Excellent note quality!' :
                    avgScore >= 75 ? 'Good note quality with room for improvement.' :
                    'Consider improving note organization and detail.';

    this.showAlert('Notes Analysis Complete',
      `Analyzed ${mockNotes.length} notes. Average quality score: ${avgScore.toFixed(1)}/100.\n\n${feedback}`);
  }

  async findKnowledgeGaps() {
    console.log('Finding knowledge gaps');

    // Simulate AI analysis of study patterns and group progress
    const groups = this.activeGroups;
    const gaps: string[] = [];

    // Analyze group progress and identify gaps
    groups.forEach(group => {
      if ((group.progress || 0) < 50) {
        gaps.push(`${group.subject || group.name} fundamentals need more focus`);
      }
      if ((group.notifications || 0) > 2) {
        gaps.push(`Address ${group.notifications} pending discussions in ${group.name}`);
      }
    });

    // Add some mock gaps based on common study patterns
    if (groups.some(g => g.subject === 'Physics')) {
      gaps.push('Mathematical foundations for physics equations');
    }
    if (groups.some(g => g.subject === 'Chemistry')) {
      gaps.push('Organic reaction mechanisms understanding');
    }

    // Simulate processing time
    await this.delay(1200);

    this.analysisResults.gapsFound = gaps.length;
    this.analysisResults.knowledgeGaps = gaps;

    this.showAlert('Knowledge Gaps Found',
      `Identified ${gaps.length} areas for improvement:\n\n${gaps.map(gap => `• ${gap}`).join('\n')}`);
  }

  async showSmartSuggestions() {
    console.log('Showing smart suggestions');

    // Generate suggestions based on analysis results
    const suggestions: string[] = [];
    const groups = this.activeGroups;

    // Suggestions based on group progress
    const lowProgressGroups = groups.filter(g => (g.progress || 0) < 60);
    if (lowProgressGroups.length > 0) {
      suggestions.push(`Focus on ${lowProgressGroups[0].name} - progress is at ${lowProgressGroups[0].progress}%`);
    }

    // Suggestions based on recent activities
    if (this.recentActivities.some(a => a.type === 'quiz' && a.time.includes('day'))) {
      suggestions.push('Review quiz performance and practice weak areas');
    }

    // Time-based suggestions
    const hour = new Date().getHours();
    if (hour >= 20 || hour <= 6) {
      suggestions.push('Consider lighter review sessions during late hours');
    } else if (hour >= 9 && hour <= 12) {
      suggestions.push('Morning is ideal for complex problem-solving');
    }

    // Add general AI-powered suggestions
    suggestions.push('Create mind maps for complex topics');
    suggestions.push('Schedule regular group study sessions');
    suggestions.push('Review notes weekly to reinforce learning');

    // Simulate processing time
    await this.delay(1000);

    this.analysisResults.suggestionsCount = suggestions.length;
    this.analysisResults.smartSuggestions = suggestions;

    this.showAlert('Smart Suggestions',
      `Here are ${suggestions.length} personalized recommendations:\n\n${suggestions.map(s => `• ${s}`).join('\n')}`);
  }

  async generateMasterDoc() {
    console.log('Generating master document');

    // Simulate master document generation
    const groups = this.activeGroups;
    const totalNotes = groups.reduce((sum, group) => sum + (group.noteCount || 0), 0);
    const subjects = [...new Set(groups.map(g => g.subject || g.name))];

    // Simulate processing time
    await this.delay(2000);

    this.analysisResults.masterDocGenerated = true;

    this.showAlert('Master Document Generated',
      `Successfully created comprehensive study guide!\n\n` +
      `📚 ${totalNotes} notes consolidated\n` +
      `📖 ${subjects.length} subjects covered\n` +
      `🎯 ${groups.length} study groups integrated\n\n` +
      `Your master document is ready for download.`);
  }

  getActivityIcon(type: string): string {
    const icons: { [key: string]: string } = {
      'note': 'document',
      'member': 'person-add',
      'quiz': 'help-circle',
      'ai': 'sparkles'
    };
    return icons[type] || 'notifications';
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

  private async showToast(message: string) {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      position: 'bottom',
    });
    await toast.present();
  }

  private generateRandomColor(): string {
    const colors = ['#4361ee', '#7209b7', '#06d6a0', '#ff6b6b', '#f4a261'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private addRecentActivity(type: string, title: string, description: string, group: string = ''): void {
    const newActivity = {
      type,
      title,
      description,
      time: 'Just now',
      group
    };
    this.recentActivities.unshift(newActivity);
    // Keep only the last 6 activities
    if (this.recentActivities.length > 6) {
      this.recentActivities = this.recentActivities.slice(0, 6);
    }
  }
}
