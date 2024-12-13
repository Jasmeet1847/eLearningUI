import { Injectable } from '@angular/core';
import { Question } from '../interfaces/question';

@Injectable({
  providedIn: 'root'
})
export class QuestionService {

  constructor() { }

   subjects = {
    MATH: 'Math',
    SCIENCE: 'Science',
    PROGRAMMING: 'Programming',
    PUBLIC_SPEAKING: 'PublicSpeaking'
  };
  
    ageGroups = {
    GROUP_1:'5-10',
    GROUP_2: '10-15',
    GROUP_3: '16-20',
    GROUP_4: '21-25',
    GROUP_5: '26+'
  };

    questions: Question[] = [
    // Math questions for age group1
    { id: 1, text: 'What is 5 + 3?', options: ['7', '8', '9', '10'], correctAnswer: '8', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_1 },
    { id: 2, text: 'Which of these is an even number?', options: ['5', '7', '8', '9'], correctAnswer: '8', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_1 },
    { id: 3, text: 'What is 10 - 4?', options: ['5', '6', '7', '8'], correctAnswer: '6', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_1 },
    { id: 4, text: 'Solve 2 + 2 * 1', options: ['2', '3', '4', '5'], correctAnswer: '4', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_1 },
    { id: 5, text: 'How many sides does a triangle have?', options: ['3', '4', '5', '6'], correctAnswer: '3', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_1 },

    // Agegroup-2
    { id: 6, text: 'What is 15 - 6?', options: ['8', '9', '10', '11'], correctAnswer: '9', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_2 },
    { id: 7, text: 'Solve 5 * 6', options: ['25', '30', '35', '40'], correctAnswer: '30', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_2 },
    { id: 8, text: 'What is 36 ÷ 6?', options: ['5', '6', '7', '8'], correctAnswer: '6', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_2 },
    { id: 9, text: 'What is the square of 4?', options: ['8', '12', '16', '20'], correctAnswer: '16', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_2 },
    { id: 10, text: 'What is the perimeter of a square with side 5?', options: ['10', '15', '20', '25'], correctAnswer: '20', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_2 },

    //Agegroup-3
    { id: 11, text: 'Solve for x: 2x + 4 = 12', options: ['2', '3', '4', '5'], correctAnswer: '4', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_3 },
    { id: 12, text: 'What is 3^3?', options: ['6', '9', '27', '81'], correctAnswer: '27', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_3 },
    { id: 13, text: 'If a triangle has sides 3, 4, and 5, what type of triangle is it?', options: ['Equilateral', 'Isosceles', 'Right-angled', 'Scalene'], correctAnswer: 'Right-angled', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_3 },
    { id: 14, text: 'What is the area of a circle with radius 3? (π ≈ 3.14)', options: ['9.42', '18.84', '28.26', '37.68'], correctAnswer: '28.26', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_3 },
    { id: 15, text: 'Solve: √49', options: ['5', '6', '7', '8'], correctAnswer: '7', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_3 },

    //Agegroup-4
    { id: 16, text: 'What is the derivative of x^2?', options: ['1', 'x', '2x', 'x^2'], correctAnswer: '2x', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_4 },
    { id: 17, text: 'What is the integral of 1/x?', options: ['x', 'ln(x)', 'x^2', '1/x^2'], correctAnswer: 'ln(x)', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_4 },
    { id: 18, text: 'Solve: 2x^2 - 8 = 0', options: ['x = ±2', 'x = ±4', 'x = ±8', 'x = ±16'], correctAnswer: 'x = ±2', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_4 },
    { id: 19, text: 'What is the sum of the interior angles of a pentagon?', options: ['360°', '540°', '720°', '900°'], correctAnswer: '540°', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_4 },
    { id: 20, text: 'What is the probability of flipping two heads in two coin flips?', options: ['0.25', '0.5', '0.75', '1'], correctAnswer: '0.25', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_4 },

    //Agegroup-5
    { id: 21, text: 'Evaluate the limit: lim(x→0) (sin(x)/x)', options: ['0', '1', '∞', 'Does not exist'], correctAnswer: '1', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_5 },
    { id: 22, text: 'What is the value of e^0?', options: ['0', '1', 'e', 'Undefined'], correctAnswer: '1', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_5 },
    { id: 23, text: 'If A = [1, 2; 3, 4], what is the determinant of A?', options: ['-2', '0', '2', '6'], correctAnswer: '-2', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_5 },
    { id: 24, text: 'Find the derivative of ln(x)', options: ['1', '1/x', 'ln(x)', 'e^x'], correctAnswer: '1/x', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_5 },
    { id: 25, text: 'What is the solution to the equation x^2 - 4x + 4 = 0?', options: ['x = 2', 'x = -2', 'x = ±2', 'No solution'], correctAnswer: 'x = 2', subject: this.subjects.MATH, ageGroup: this.ageGroups.GROUP_5 },

    // Public-Speaking Age Group 5-10
    { id: 26, text: 'What should you do if you feel nervous before speaking?', options: ['Take a deep breath', 'Speak quickly', 'Look away', 'Close your eyes'], correctAnswer: 'Take a deep breath', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_1 },
    { id: 27, text: 'Why is it important to speak clearly?', options: ['To be understood', 'To impress others', 'To talk faster', 'To avoid eye contact'], correctAnswer: 'To be understood', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_1 },
    { id: 28, text: 'What should you do if you forget what to say?', options: ['Pause and think', 'Run away', 'Ask for help', 'Restart'], correctAnswer: 'Pause and think', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_1 },
    { id: 29, text: 'How can you make a speech more interesting?', options: ['Use stories', 'Read notes', 'Look away', 'Speak quietly'], correctAnswer: 'Use stories', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_1 },
    { id: 30, text: 'What is a good way to practice for a speech?', options: ['Practice in front of a mirror', 'Skip practice', 'Read silently', 'Memorize only'], correctAnswer: 'Practice in front of a mirror', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_1 },

    // Public-Speaking Age Group 10-15
    { id: 31, text: 'Why is it important to understand your audience?', options: ['To connect better', 'To speak longer', 'To impress them', 'To fill time'], correctAnswer: 'To connect better', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_2 },
    { id: 32, text: 'How can body language improve a speech?', options: ['Shows confidence', 'Makes you taller', 'Avoids speaking', 'Confuses others'], correctAnswer: 'Shows confidence', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_2 },
    { id: 33, text: 'What should you do if the audience loses interest?', options: ['Add a story', 'Speak softer', 'End immediately', 'Ignore it'], correctAnswer: 'Add a story', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_2 },
    { id: 34, text: 'Why is vocal variety important?', options: ['Engages the audience', 'Makes you louder', 'Fills time', 'Slows speech'], correctAnswer: 'Engages the audience', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_2 },
    { id: 35, text: 'What should you do before a big speech?', options: ['Prepare and practice', 'Skip rehearsal', 'Read once', 'Ask a friend to speak'], correctAnswer: 'Prepare and practice', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_2 },

    // Public-Speaking Age Group 16-20
    { id: 36, text: 'How can you handle nervousness on stage?', options: ['Visualize success', 'Avoid eye contact', 'Speak faster', 'Read notes only'], correctAnswer: 'Visualize success', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_3 },
    { id: 37, text: 'Why is structuring a speech important?', options: ['Helps audience follow', 'Makes it longer', 'Avoids audience questions', 'Makes you faster'], correctAnswer: 'Helps audience follow', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_3 },
    { id: 38, text: 'How can pauses help your speech?', options: ['Emphasize points', 'Let you rest', 'Show you are nervous', 'Fill silence'], correctAnswer: 'Emphasize points', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_3 },
    { id: 39, text: 'What is the benefit of eye contact?', options: ['Builds trust', 'Helps you memorize', 'Shows shyness', 'Lowers voice'], correctAnswer: 'Builds trust', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_3 },
    { id: 40, text: 'How can you end a speech effectively?', options: ['Summarize key points', 'Look away', 'End abruptly', 'Say “That’s all”'], correctAnswer: 'Summarize key points', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_3 },

    // Public-Speaking Age Group 21-25
    { id: 41, text: 'How does storytelling improve your speech?', options: ['Connects with the audience', 'Fills time', 'Lengthens it', 'Avoids eye contact'], correctAnswer: 'Connects with the audience', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_4 },
    { id: 42, text: 'What should you avoid in visual aids?', options: ['Too much text', 'Bold titles', 'Clear images', 'Supporting visuals'], correctAnswer: 'Too much text', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_4 },
    { id: 43, text: 'How can you help the audience remember key points?', options: ['Reiterate them', 'Add jargon', 'Speak quickly', 'Avoid repeating'], correctAnswer: 'Reiterate them', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_4 },
    { id: 44, text: 'Why is feedback valuable after a speech?', options: ['Improves future presentations', 'Shortens the talk', 'Confirms audience agreement', 'Limits preparation'], correctAnswer: 'Improves future presentations', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_4 },
    { id: 45, text: 'How to respond to a disagreeing audience member?', options: ['Acknowledge and respond', 'Ignore', 'Argue back', 'Ask them to leave'], correctAnswer: 'Acknowledge and respond', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_4 },

    // Public-Speaking Age Group 26+
    { id: 46, text: 'Why is knowing your audience essential?', options: ['Tailors your message', 'Speeds up talk', 'Limits questions', 'Shortens prep time'], correctAnswer: 'Tailors your message', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_5 },
    { id: 47, text: 'How does using examples improve persuasion?', options: ['Gives real-life context', 'Fills time', 'Distracts audience', 'Complicates speech'], correctAnswer: 'Gives real-life context', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_5 },
    { id: 48, text: 'What is a strong persuasive structure?', options: ['Hook, arguments, call to action', 'Only technical details', 'Use complex vocabulary', 'Repeat introduction'], correctAnswer: 'Hook, arguments, call to action', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_5 },
    { id: 49, text: 'Why consider counterarguments in a persuasive talk?', options: ['Strengthens your position', 'Shows you doubt your view', 'Fills extra time', 'Disrupts flow'], correctAnswer: 'Strengthens your position', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_5 },
    { id: 50, text: 'How can rhetorical questions engage an audience?', options: ['Provokes thought', 'Confuses them', 'Lengthens the talk', 'Avoids direct answers'], correctAnswer: 'Provokes thought', subject: this.subjects.PUBLIC_SPEAKING, ageGroup: this.ageGroups.GROUP_5 },

      // Science Age Group 5-10
    { id: 51, text: 'What planet do we live on?', options: ['Mars', 'Earth', 'Jupiter', 'Venus'], correctAnswer: 'Earth', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_1 },
    { id: 52, text: 'What do plants need to grow?', options: ['Water', 'Rocks', 'Metal', 'Plastic'], correctAnswer: 'Water', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_1 },
    { id: 53, text: 'Which part of the body helps us see?', options: ['Eyes', 'Nose', 'Ears', 'Mouth'], correctAnswer: 'Eyes', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_1 },
    { id: 54, text: 'What is the largest animal on Earth?', options: ['Elephant', 'Blue whale', 'Giraffe', 'Lion'], correctAnswer: 'Blue whale', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_1 },
    { id: 55, text: 'What color is the sky on a clear day?', options: ['Blue', 'Green', 'Red', 'Purple'], correctAnswer: 'Blue', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_1 },

    // Science Age Group 10-15
    { id: 56, text: 'What gas do humans need to breathe?', options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Helium'], correctAnswer: 'Oxygen', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_2 },
    { id: 57, text: 'What force keeps us on the ground?', options: ['Gravity', 'Magnetism', 'Electricity', 'Friction'], correctAnswer: 'Gravity', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_2 },
    { id: 58, text: 'What is the boiling point of water?', options: ['50°C', '100°C', '200°C', '150°C'], correctAnswer: '100°C', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_2 },
    { id: 59, text: 'What planet is known as the Red Planet?', options: ['Mars', 'Venus', 'Earth', 'Saturn'], correctAnswer: 'Mars', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_2 },
    { id: 60, text: 'What type of animal is a frog?', options: ['Mammal', 'Bird', 'Amphibian', 'Fish'], correctAnswer: 'Amphibian', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_2 },

    // Science Age Group 16-20
    { id: 61, text: 'What is the chemical symbol for water?', options: ['H2O', 'CO2', 'O2', 'NaCl'], correctAnswer: 'H2O', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_3 },
    { id: 62, text: 'What organ pumps blood through the body?', options: ['Brain', 'Liver', 'Heart', 'Kidneys'], correctAnswer: 'Heart', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_3 },
    { id: 63, text: 'What is the study of living organisms called?', options: ['Chemistry', 'Physics', 'Biology', 'Geology'], correctAnswer: 'Biology', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_3 },
    { id: 64, text: 'What part of the cell contains DNA?', options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Cytoplasm'], correctAnswer: 'Nucleus', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_3 },
    { id: 65, text: 'Which element is most abundant in Earth’s atmosphere?', options: ['Oxygen', 'Hydrogen', 'Carbon', 'Nitrogen'], correctAnswer: 'Nitrogen', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_3 },

    // Sciece Age Group 21-25
    { id: 66, text: 'What is Newton\'s third law of motion?', options: ['For every action, there is an equal and opposite reaction', 'An object in motion stays in motion', 'Energy cannot be created or destroyed', 'Force equals mass times acceleration'], correctAnswer: 'For every action, there is an equal and opposite reaction', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_4 },
    { id: 67, text: 'What is the powerhouse of the cell?', options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Cytoplasm'], correctAnswer: 'Mitochondria', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_4 },
    { id: 68, text: 'What is the chemical formula for table salt?', options: ['NaCl', 'KCl', 'CaCl2', 'MgCl2'], correctAnswer: 'NaCl', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_4 },
    { id: 69, text: 'What type of electromagnetic radiation has the longest wavelength?', options: ['Radio waves', 'Microwaves', 'Infrared', 'Ultraviolet'], correctAnswer: 'Radio waves', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_4 },
    { id: 70, text: 'Who proposed the theory of general relativity?', options: ['Newton', 'Einstein', 'Bohr', 'Galileo'], correctAnswer: 'Einstein', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_4 },

    // Science Age Group 26+
    { id: 71, text: 'What is the second law of thermodynamics?', options: ['Energy disperses or spreads out if it is not hindered', 'An object at rest stays at rest', 'Energy cannot be created or destroyed', 'Every action has an equal and opposite reaction'], correctAnswer: 'Energy disperses or spreads out if it is not hindered', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_5 },
    { id: 72, text: 'What does DNA stand for?', options: ['Deoxyribonucleic acid', 'Dinucleic acid', 'Deoxynucleic amine', 'Dioxyacetate'], correctAnswer: 'Deoxyribonucleic acid', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_5 },
    { id: 73, text: 'What is the pH level of pure water?', options: ['7', '5', '8', '10'], correctAnswer: '7', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_5 },
    { id: 74, text: 'What is the main gas found in the air we breathe?', options: ['Nitrogen', 'Oxygen', 'Carbon dioxide', 'Hydrogen'], correctAnswer: 'Nitrogen', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_5 },
    { id: 75, text: 'What process do plants use to convert sunlight into food?', options: ['Photosynthesis', 'Respiration', 'Metabolism', 'Transpiration'], correctAnswer: 'Photosynthesis', subject: this.subjects.SCIENCE, ageGroup: this.ageGroups.GROUP_5 },

    // Programming Age Group 5-10
    { id: 76, text: 'What is a computer?', options: ['A type of animal', 'A machine that processes information', 'A type of game', 'A musical instrument'], correctAnswer: 'A machine that processes information', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_1 },
    { id: 77, text: 'Which of these is used to type on a computer?', options: ['Mouse', 'Keyboard', 'Screen', 'Camera'], correctAnswer: 'Keyboard', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_1 },
    { id: 78, text: 'What does "coding" mean?', options: ['Drawing pictures', 'Writing instructions for computers', 'Singing songs', 'Playing games'], correctAnswer: 'Writing instructions for computers', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_1 },
    { id: 79, text: 'Which of these is NOT a computer?', options: ['Laptop', 'Desktop', 'Smartphone', 'Tree'], correctAnswer: 'Tree', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_1 },
    { id: 80, text: 'What shape is often used to represent an "on" button?', options: ['Circle', 'Square', 'Triangle', 'Hexagon'], correctAnswer: 'Circle', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_1 },

    // Programming Age Group 10-15
    { id: 81, text: 'Which language is commonly used to create websites?', options: ['Python', 'JavaScript', 'Java', 'C++'], correctAnswer: 'JavaScript', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_2 },
    { id: 82, text: 'Which symbol is commonly used to start a comment in code?', options: ['#', '&', '*', '%'], correctAnswer: '#', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_2 },
    { id: 83, text: 'What is HTML used for?', options: ['Creating games', 'Styling text', 'Structuring web pages', 'Handling databases'], correctAnswer: 'Structuring web pages', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_2 },
    { id: 84, text: 'Which one is NOT a programming language?', options: ['Python', 'HTML', 'JavaScript', 'Rocket'], correctAnswer: 'Rocket', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_2 },
    { id: 85, text: 'In coding, what is a "loop"?', options: ['A repeating set of instructions', 'A code error', 'A way to stop code', 'A place to store data'], correctAnswer: 'A repeating set of instructions', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_2 },

    // Programming Age Group 16-20
    { id: 86, text: 'What does "API" stand for?', options: ['Application Process Interface', 'Application Programming Interface', 'Advanced Programming Internet', 'Automated Program Interface'], correctAnswer: 'Application Programming Interface', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_3 },
    { id: 87, text: 'What does the "if" statement do in programming?', options: ['Creates a variable', 'Repeats code', 'Checks a condition', 'Stops code from running'], correctAnswer: 'Checks a condition', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_3 },
    { id: 88, text: 'Which programming language is known for its use in data analysis?', options: ['Ruby', 'Python', 'Java', 'C++'], correctAnswer: 'Python', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_3 },
    { id: 89, text: 'In web development, CSS is used for:', options: ['Data storage', 'Web page layout and styling', 'Server setup', 'Database connections'], correctAnswer: 'Web page layout and styling', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_3 },
    { id: 90, text: 'What is "Git" commonly used for?', options: ['Game development', 'Source code management', 'Database management', 'UI design'], correctAnswer: 'Source code management', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_3 },

    // Programming Age Group 21-25
    { id: 91, text: 'What is the purpose of a function in programming?', options: ['To store data', 'To repeat code', 'To define reusable code blocks', 'To organize files'], correctAnswer: 'To define reusable code blocks', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_4 },
    { id: 92, text: 'What does SQL stand for?', options: ['Sequential Query Language', 'Structured Query Language', 'Simple Query Language', 'Secure Query Language'], correctAnswer: 'Structured Query Language', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_4 },
    { id: 93, text: 'Which keyword is used to define a constant in JavaScript?', options: ['let', 'var', 'const', 'define'], correctAnswer: 'const', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_4 },
    { id: 94, text: 'Which data structure uses "LIFO" (Last In, First Out)?', options: ['Queue', 'Stack', 'Array', 'Dictionary'], correctAnswer: 'Stack', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_4 },
    { id: 95, text: 'What is inheritance in object-oriented programming?', options: ['A data storage technique', 'A way to define constants', 'A way for one class to inherit methods and properties from another', 'A looping mechanism'], correctAnswer: 'A way for one class to inherit methods and properties from another', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_4 },

    // Programming Age Group 26+
    { id: 96, text: 'In Python, which symbol is used for exponentiation?', options: ['*', '**', '^', '^^'], correctAnswer: '**', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_5 },
    { id: 97, text: 'What is polymorphism in programming?', options: ['A process for managing data', 'A mechanism to reuse code', 'A way to create multiple forms of a method', 'A method for accessing data in a database'], correctAnswer: 'A way to create multiple forms of a method', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_5 },
    { id: 98, text: 'What is the purpose of a foreign key in databases?', options: ['To represent the main entry', 'To define relationships between tables', 'To store large files', 'To handle transactions'], correctAnswer: 'To define relationships between tables', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_5 },
    { id: 99, text: 'What does the term "asynchronous" mean in programming?', options: ['Code that runs in the main thread', 'Code that runs simultaneously', 'Code that runs at scheduled times', 'Code that runs independently and doesn’t block other tasks'], correctAnswer: 'Code that runs independently and doesn’t block other tasks', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_5 },
    { id: 100, text: 'In C#, what is LINQ used for?', options: ['Creating GUIs', 'Database queries and data manipulation', 'Network operations', 'Memory management'], correctAnswer: 'Database queries and data manipulation', subject: this.subjects.PROGRAMMING, ageGroup: this.ageGroups.GROUP_5 },
];

  getQuestions(age: number, subject: string): Question[] {
    const ageGroup = this.getAgeGroupByAge((age));
    if (!ageGroup) {
      return []; // No questions for age outside defined groups
    }
    return this.questions.filter(q => q.subject === subject && q.ageGroup === ageGroup);
  }

  // Helper function to find the age group based on a specific age
  private getAgeGroupByAge(age: number): string | null {
    if (age >= 5 && age <= 10) return this.ageGroups.GROUP_1;
    if (age > 10 && age <= 15) return this.ageGroups.GROUP_2;
    if (age > 15 && age <= 20) return this.ageGroups.GROUP_3;
    if (age > 20 && age <= 25) return this.ageGroups.GROUP_4;
    if (age > 25) return this.ageGroups.GROUP_5;
    return null;
  }
}
