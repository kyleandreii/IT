import { Injectable } from '@angular/core';
import { QuizQuestion, QuizData } from '../quiz/quiz.page';

@Injectable({
  providedIn: 'root'
})
export class QuizService {

  constructor() { }

  generateQuizForGroup(groupName: string, subject: string): QuizData {
    const questions = this.getQuestionsForSubject(subject);
    return {
      title: `${groupName} Quiz`,
      questions: questions
    };
  }

  private getQuestionsForSubject(subject: string): QuizQuestion[] {
    const questionBanks: { [key: string]: QuizQuestion[] } = {
      'Physics': [
        {
          question: 'What is the SI unit of force?',
          options: ['Newton', 'Joule', 'Watt', 'Pascal'],
          correctAnswer: 0,
          explanation: 'Newton (N) is the SI unit of force, named after Sir Isaac Newton.'
        },
        {
          question: 'Which principle states that energy cannot be created or destroyed?',
          options: ['Newton\'s First Law', 'Conservation of Energy', 'Thermodynamics', 'Quantum Theory'],
          correctAnswer: 1,
          explanation: 'The Law of Conservation of Energy states that energy can neither be created nor destroyed, only transformed.'
        },
        {
          question: 'What is the speed of light in vacuum?',
          options: ['3 × 10^6 m/s', '3 × 10^8 m/s', '3 × 10^10 m/s', '3 × 10^12 m/s'],
          correctAnswer: 1,
          explanation: 'The speed of light in vacuum is approximately 3 × 10^8 meters per second.'
        },
        {
          question: 'Which particle is responsible for mediating the strong nuclear force?',
          options: ['Photon', 'Gluon', 'W Boson', 'Graviton'],
          correctAnswer: 1,
          explanation: 'Gluons are the force carriers for the strong nuclear force that binds quarks together.'
        },
        {
          question: 'What is the name of the effect where light bends due to gravity?',
          options: ['Doppler Effect', 'Gravitational Lensing', 'Photoelectric Effect', 'Compton Effect'],
          correctAnswer: 1,
          explanation: 'Gravitational lensing is the bending of light by gravity, predicted by Einstein\'s theory of general relativity.'
        }
      ],
      'Mathematics': [
        {
          question: 'What is the derivative of sin(x)?',
          options: ['cos(x)', '-sin(x)', 'tan(x)', 'sec(x)'],
          correctAnswer: 0,
          explanation: 'The derivative of sin(x) is cos(x).'
        },
        {
          question: 'What is the integral of 1/x dx?',
          options: ['x^2/2', 'ln|x| + C', 'e^x', '1/x^2'],
          correctAnswer: 1,
          explanation: 'The integral of 1/x is ln|x| + C, where C is the constant of integration.'
        },
        {
          question: 'What is the sum of the interior angles of a triangle?',
          options: ['180°', '360°', '90°', '270°'],
          correctAnswer: 0,
          explanation: 'The sum of the interior angles of any triangle is always 180 degrees.'
        },
        {
          question: 'What is the Pythagorean theorem?',
          options: ['a + b = c', 'a × b = c', 'a^2 + b^2 = c^2', 'a^2 - b^2 = c^2'],
          correctAnswer: 2,
          explanation: 'The Pythagorean theorem states that in a right triangle, a^2 + b^2 = c^2, where c is the hypotenuse.'
        },
        {
          question: 'What is the limit of (sin(x))/x as x approaches 0?',
          options: ['0', '1', '∞', 'undefined'],
          correctAnswer: 1,
          explanation: 'The limit of sin(x)/x as x approaches 0 is 1, which is fundamental in calculus.'
        }
      ],
      'Chemistry': [
        {
          question: 'What is the atomic number of carbon?',
          options: ['4', '6', '8', '12'],
          correctAnswer: 1,
          explanation: 'Carbon has atomic number 6, meaning it has 6 protons in its nucleus.'
        },
        {
          question: 'Which type of bond involves the sharing of electrons?',
          options: ['Ionic bond', 'Covalent bond', 'Hydrogen bond', 'Metallic bond'],
          correctAnswer: 1,
          explanation: 'Covalent bonds involve the sharing of electrons between atoms.'
        },
        {
          question: 'What is the pH of pure water at 25°C?',
          options: ['0', '7', '14', '1'],
          correctAnswer: 1,
          explanation: 'Pure water has a pH of 7, which is neutral.'
        },
        {
          question: 'Which gas is produced during photosynthesis?',
          options: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Hydrogen'],
          correctAnswer: 1,
          explanation: 'Oxygen is produced as a byproduct during photosynthesis.'
        },
        {
          question: 'What is Avogadro\'s number?',
          options: ['6.022 × 10^22', '6.022 × 10^23', '6.022 × 10^24', '6.022 × 10^25'],
          correctAnswer: 1,
          explanation: 'Avogadro\'s number is 6.022 × 10^23, representing the number of particles in one mole.'
        }
      ],
      'Computer Science': [
        {
          question: 'What does CPU stand for?',
          options: ['Central Processing Unit', 'Computer Processing Unit', 'Central Program Unit', 'Computer Program Unit'],
          correctAnswer: 0,
          explanation: 'CPU stands for Central Processing Unit, the main processor of a computer.'
        },
        {
          question: 'Which data structure follows LIFO (Last In, First Out)?',
          options: ['Queue', 'Stack', 'Array', 'Linked List'],
          correctAnswer: 1,
          explanation: 'A stack follows LIFO principle - the last element added is the first one to be removed.'
        },
        {
          question: 'What is the time complexity of binary search?',
          options: ['O(n)', 'O(log n)', 'O(n^2)', 'O(1)'],
          correctAnswer: 1,
          explanation: 'Binary search has O(log n) time complexity as it divides the search space in half each time.'
        },
        {
          question: 'Which language is primarily used for web development?',
          options: ['Python', 'JavaScript', 'C++', 'Java'],
          correctAnswer: 1,
          explanation: 'JavaScript is the primary language for web development, running in browsers.'
        },
        {
          question: 'What does SQL stand for?',
          options: ['Simple Query Language', 'Structured Query Language', 'Standard Query Language', 'System Query Language'],
          correctAnswer: 1,
          explanation: 'SQL stands for Structured Query Language, used for managing relational databases.'
        }
      ]
    };

    // Return questions for the subject, or default to Physics if subject not found
    return questionBanks[subject] || questionBanks['Physics'];
  }
}
