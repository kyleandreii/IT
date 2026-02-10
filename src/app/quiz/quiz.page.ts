import { Component, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface QuizData {
  title: string;
  questions: QuizQuestion[];
}

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.page.html',
  styleUrls: ['./quiz.page.scss'],
  standalone: false,
})
export class QuizPage {
  @Input() quizData!: QuizData;

  currentQuestionIndex = 0;
  selectedAnswers: number[] = [];
  showResults = false;
  score = 0;

  constructor(private modalController: ModalController) {}

  selectAnswer(answerIndex: number) {
    this.selectedAnswers[this.currentQuestionIndex] = answerIndex;
  }

  nextQuestion() {
    if (this.currentQuestionIndex < this.quizData.questions.length - 1) {
      this.currentQuestionIndex++;
    } else {
      this.calculateScore();
      this.showResults = true;
    }
  }

  previousQuestion() {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--;
    }
  }

  calculateScore() {
    this.score = 0;
    this.quizData.questions.forEach((question, index) => {
      if (this.selectedAnswers[index] === question.correctAnswer) {
        this.score++;
      }
    });
  }

  getScorePercentage(): number {
    return Math.round((this.score / this.quizData.questions.length) * 100);
  }

  getScoreMessage(): string {
    const percentage = this.getScorePercentage();
    if (percentage >= 90) return 'Excellent! 🎉';
    if (percentage >= 80) return 'Great job! 👍';
    if (percentage >= 70) return 'Good work! 👏';
    if (percentage >= 60) return 'Not bad! Keep studying! 📚';
    return 'Keep practicing! 💪';
  }

  getScoreColor(): string {
    const percentage = this.getScorePercentage();
    if (percentage >= 90) return '#10dc60'; // success green
    if (percentage >= 80) return '#ffd534'; // warning yellow
    if (percentage >= 70) return '#ff8c00'; // orange
    if (percentage >= 60) return '#ff6b6b'; // danger red
    return '#f04141'; // dark red
  }

  closeQuiz() {
    this.modalController.dismiss({
      score: this.score,
      totalQuestions: this.quizData.questions.length,
      percentage: this.getScorePercentage()
    });
  }

  restartQuiz() {
    this.currentQuestionIndex = 0;
    this.selectedAnswers = [];
    this.showResults = false;
    this.score = 0;
  }
}
