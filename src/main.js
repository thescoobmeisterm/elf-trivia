// Elf Movie Trivia Questions Database
const triviaQuestions = [
  {
    id: 1,
    category: 'General',
    question: 'What gift does Buddy receive before leaving for the North Pole?',
    options: ['A sausage roll', 'A snow globe', 'New shoes', 'Mittens'],
    answer: 0,
    explanation: "Santa gives Buddy a sausage roll, which becomes a famous scene."
  },
  {
    id: 2,
    category: 'Characters',
    question: 'Who plays the lead role of Buddy the Elf?',
    options: ['Adam Sandler', 'Ben Stiller', 'Will Ferrell', 'Steve Carell'],
    answer: 2,
    explanation: "Will Ferrell stars as Buddy the Elf in this 2003 comedy."
  },
  {
    id: 3,
    category: 'Characters',
    question: 'Who plays Buddy love interest, Jovie?',
    options: ['Christina Hendricks', 'Anne Hathaway', 'Zooey Deschanel', 'Jennifer Lawrence'],
    answer: 2,
    explanation: "Zooey Deschanel plays Jovie, the Gimbels employee Buddy falls for."
  },
  {
    id: 4,
    category: 'General',
    question: 'What is Buddy favorite food topping?',
    options: ['Ketchup', 'Maple syrup', 'Hot sauce', 'Mayonnaise'],
    answer: 1,
    explanation: "Buddy tops everything with maple syrup, especially his spaghetti."
  },
  {
    id: 5,
    category: 'General',
    question: 'What are the four main elf food groups?',
    options: ['Fruits, vegetables, grains, protein', 'Candy, candy canes, candy corn, syrup', 'Meat, dairy, eggs, bread', 'Chocolate, ice cream, popcorn, soda'],
    answer: 1,
    explanation: "According to elves, the food groups are candy, candy canes, candy corn, and syrup."
  },
  {
    id: 6,
    category: 'Plot',
    question: 'How does baby Buddy end up at the North Pole?',
    options: ['He was mailed by his parents', 'He crawled into Santa sack', 'He was kidnapped by an elf', 'He won a contest'],
    answer: 1,
    explanation: "Baby Buddy crawls into Santa sack at an orphanage on Christmas morning."
  },
  {
    id: 7,
    category: 'General',
    question: 'What does Buddy say when he is told that Santa will be visiting the mall?',
    options: ['I do not believe it', 'Santa? I know him!', 'That is amazing!', 'Where is he?'],
    answer: 1,
    explanation: "Buddy shouts 'Santa? I know him!' excitedly."
  },
  {
    id: 8,
    category: 'Characters',
    question: 'Who does Buddy say his dad works for?',
    options: ['A toy company', 'A publishing company', 'A bank', 'A movie studio'],
    answer: 1,
    explanation: "Buddy father Walter Hobbs works for Greenway Press, a publishing company."
  },
  {
    id: 9,
    category: 'Locations',
    question: 'In which building does Buddy father work?',
    options: ['The Empire State Building', 'One World Trade Center', 'The Chrysler Building', 'The Brooklyn Bridge'],
    answer: 0,
    explanation: "Walter Hobbs works in the Empire State Building."
  },
  {
    id: 10,
    category: 'Locations',
    question: 'At which department store does Buddy get a job?',
    options: ['Macys', 'Gimbels', 'Bloomingdales', 'Saks Fifth Avenue'],
    answer: 1,
    explanation: "Buddy gets a job in the mailroom at Gimbels department store."
  },
  {
    id: 11,
    category: 'Behind the Scenes',
    question: 'Who directed the movie Elf?',
    options: ['Jon Favreau', 'Peter Farrelly', 'David Frankel', 'Boyd Holbrook'],
    answer: 0,
    explanation: "Jon Favreau directed Elf and also appears as the security guard."
  },
  {
    id: 12,
    category: 'Behind the Scenes',
    question: 'Who plays Papa Elf in the movie?',
    options: ['Bob Newhart', 'John Lithgow', 'Tim Allen', 'Ed Asner'],
    answer: 0,
    explanation: "Bob Newhart voices Papa Elf, the narrator and Buddy adoptive father."
  },
  {
    id: 13,
    category: 'Behind the Scenes',
    question: 'Who plays Santa Claus in the movie?',
    options: ['Ed Asner', 'John Ritter', 'Jim Carrey', 'Robin Williams'],
    answer: 0,
    explanation: "Ed Asner plays Santa Claus in a memorable cameo."
  },
  {
    id: 14,
    category: 'Behind the Scenes',
    question: 'Who plays Walter Hobbs, Buddy biological father?',
    options: ['James Caan', 'Robert De Niro', 'Jack Nicholson', 'Al Pacino'],
    answer: 0,
    explanation: "James Caan plays Walter Hobbs, who was originally supposed to be Garry Shandling."
  },
  {
    id: 15,
    category: 'Plot',
    question: 'What song does Buddy sing with Jovie in the locker room shower scene?',
    options: ['Baby, It is Cold Outside', 'Jingle Bell Rock', 'Rockin Around the Christmas Tree', 'Last Christmas'],
    answer: 0,
    explanation: "Buddy joins Jovie singing 'Baby, It is Cold Outside' in the shower scene."
  },
  {
    id: 16,
    category: 'Plot',
    question: 'What does the mailroom smell like, according to Buddy?',
    options: ['Coffee', 'Paper', 'Garbage', 'Citrus'],
    answer: 2,
    explanation: "Buddy famously says the mailroom smells like garbage."
  },
  {
    id: 17,
    category: 'General',
    question: 'What is Buddy first line in the movie?',
    options: ['Treat every day like Christmas', 'Hi mom!', 'I do not think I can do this', 'I am the worst elf in the world'],
    answer: 0,
    explanation: "The first rule of the elves is to 'treat every day like Christmas'."
  },
  {
    id: 18,
    category: 'General',
    question: 'Where did Santa sleigh break down?',
    options: ['Central Park', 'Times Square', 'The Brooklyn Bridge', 'The Lincoln Tunnel'],
    answer: 0,
    explanation: "Santa sleigh breaks down in Central Park because there is not enough Christmas cheer."
  },
  {
    id: 19,
    category: 'General',
    question: 'Why can not Santa sleigh fly?',
    options: ['Engine failure', 'Not enough Christmas cheer', 'Wrong reindeer', 'Weather conditions'],
    answer: 1,
    explanation: "The sleigh will not fly because there is not enough Christmas spirit in New York."
  },
  {
    id: 20,
    category: 'Plot',
    question: 'What does Buddy mistakenly put on the Christmas tree?',
    options: ['A teddy bear', 'A snow globe', 'His father nightie', 'A sausage roll'],
    answer: 2,
    explanation: "Buddy thinks Walter Hobbs nightie should be the tree topper."
  },
  {
    id: 21,
    category: 'Behind the Scenes',
    question: 'What stop motion classic influenced the movies aesthetic?',
    options: ['Rudolph the Red Nose Reindeer', 'The Grinch', 'Frosty the Snowman', 'Santa Claus is Comin to Town'],
    answer: 0,
    explanation: "Elf is based on the aesthetic of Rankin Bass Rudolph the Red Nose Reindeer."
  },
  {
    id: 22,
    category: 'Characters',
    question: 'What is Buddy job at the North Pole?',
    options: ['Toy maker', 'Toy tester', 'Santa PA', 'Cookie decorator'],
    answer: 1,
    explanation: "Buddy works as a toy tester, but struggles to keep up with the elves."
  },
  {
    id: 23,
    category: 'General',
    question: 'What year was the movie Elf released?',
    options: ['2001', '2002', '2003', '2004'],
    answer: 2,
    explanation: "Elf was released in 2003 by New Line Cinema."
  },
  {
    id: 24,
    category: 'Behind the Scenes',
    question: 'Who was originally suggested to play Buddy the Elf?',
    options: ['Jim Carrey', 'Adam Sandler', 'Ben Stiller', 'Steve Carell'],
    answer: 0,
    explanation: "Jim Carrey was originally considered for the role before Will Ferrell."
  },
  {
    id: 25,
    category: 'General',
    question: 'What is Buddy phone greeting?',
    options: ['Hello!', 'Buddy the Elf, what is your favorite color?', 'Merry Christmas!', 'How can I help you?'],
    answer: 1,
    explanation: "Buddy answers every phone call with 'Buddy the Elf, what is your favorite color?'"
  },
  {
    id: 26,
    category: 'Plot',
    question: 'What toy does Buddy not like?',
    options: ['Teddy bear', 'Mr Potato Head', 'Jack in a Box', 'Robot'],
    answer: 2,
    explanation: "Buddy does not like the Jack in a Box, calling it a mean toy."
  },
  {
    id: 27,
    category: 'General',
    question: 'Who plays Walter Hobbs secretary, Deb?',
    options: ['Amy Sedaris', 'Jane Lynch', 'Phyllis Smith', 'Maya Rudolph'],
    answer: 0,
    explanation: "Amy Sedaris plays Deb, Walter Hobbs executive assistant."
  },
  {
    id: 28,
    category: 'Plot',
    question: 'What does Buddy write on the Etch A Sketch for his dad?',
    options: ['Happy Holidays', 'I love you', 'Merry Christmas', 'You are a great dad'],
    answer: 2,
    explanation: "Buddy writes 'Merry Christmas' on the Etch A Sketch."
  },
  {
    id: 29,
    category: 'Characters',
    question: 'What is Buddy full name on his diaper?',
    options: ['Buddy Hobbs', 'Little Buddy Diapers', 'Buddy the Elf', 'Buddy the Toy Maker'],
    answer: 1,
    explanation: "His diaper is labeled Little Buddy Diapers, which is how they get his name."
  },
  {
    id: 30,
    category: 'General',
    question: 'How many cotton balls does Buddy eat?',
    options: ['1', '4', '40', '4000'],
    answer: 2,
    explanation: "Buddy eats 40 cotton balls in a famous scene."
  },
  {
    id: 31,
    category: 'Behind the Scenes',
    question: 'Who plays Miles Finch, Buddy boss?',
    options: ['Peter Dinklage', 'Ricky Gervais', 'Bill Hader', 'Chris Rock'],
    answer: 0,
    explanation: "Peter Dinklage plays Miles Finch, who is angry at Walter Hobbs for his book."
  },
  {
    id: 32,
    category: 'Plot',
    question: 'What does Buddy shout when he finds Santa in the store?',
    options: ['Santa, I love you!', 'Santa? I know him!', 'You smell like beef and cheese', 'That is my dad!'],
    answer: 1,
    explanation: "Buddy yells 'Santa? I know him!' upon seeing Santa in the store."
  },
  {
    id: 33,
    category: 'General',
    question: 'What does Buddy put on his spaghetti for breakfast?',
    options: ['Ketchup and mustard', 'Maple syrup, sprinkles, marshmallows, chocolate syrup, MMs, PopTarts', 'Honey and cinnamon', 'Cheese and pepperoni'],
    answer: 1,
    explanation: "Buddys spaghetti is covered in candy, syrup, sprinkles, marshmallows, MMs and PopTarts."
  },
  {
    id: 34,
    category: 'Plot',
    question: 'What does the mall Santa smell like, according to Buddy?',
    options: ['Garbage', 'Beef and cheese', 'Coffee', 'Tobacco'],
    answer: 1,
    explanation: "Buddy says the mall Santa smells like beef and cheese."
  },
  {
    id: 35,
    category: 'General',
    question: 'What is the name of Buddys half brother?',
    options: ['Thomas', 'Michael', 'James', 'Daniel'],
    answer: 1,
    explanation: "Walter Hobbs has a half brother named Michael."
  },
  {
    id: 36,
    category: 'Characters',
    question: 'What instrument does Jovie play?',
    options: ['Piano', 'Guitar', 'Violin', 'Drums'],
    answer: 1,
    explanation: "Jovie plays the guitar in the movie."
  },
  {
    id: 37,
    category: 'General',
    question: 'What is the name of the childrens book Walter Hobbs must publish?',
    options: ['Santas Secret', 'The Secret of Santa Claus', 'The Christmas Secret', 'Santas Surprise'],
    answer: 1,
    explanation: "Walter Hobbs needs to publish his book The Secret of Santa Claus."
  },
  {
    id: 38,
    category: 'Behind the Scenes',
    question: 'Who composed the score for Elf?',
    options: ['John Debney', 'Alan Silvestri', 'James Newton Howard', 'Hans Zimmer'],
    answer: 0,
    explanation: "John Debney composed the music for Elf."
  },
  {
    id: 39,
    category: 'Characters',
    question: 'What does Buddy say is his favorite color?',
    options: ['Green', 'Blue', 'Red', 'Orange'],
    answer: 2,
    explanation: "Buddys favorite color is red."
  },
  {
    id: 40,
    category: 'General',
    question: 'Where is Buddy raised?',
    options: ['New York City', 'The North Pole', 'Santas Workshop', 'Brooklyn'],
    answer: 1,
    explanation: "Buddy is raised at the North Pole by Papa Elf and the other elves."
  },
  {
    id: 41,
    category: 'Plot',
    question: 'What does Buddy put on the Christmas tree that turns out to be his father nightie?',
    options: ['A star', 'An angel', 'His father nightie', 'A snowman'],
    answer: 2,
    explanation: "Buddy hangs his father nightie on the tree thinking it is a topper."
  },
  {
    id: 42,
    category: 'Behind the Scenes',
    question: 'Where were the North Pole scenes filmed?',
    options: ['Vancouver BC', 'Alaska', 'Hollywood', 'New York'],
    answer: 0,
    explanation: "The North Pole scenes were filmed at the PNE Agrodome ice rink in Vancouver, British Columbia."
  },
  {
    id: 43,
    category: 'General',
    question: 'What does Buddy say is the best way to spread Christmas cheer?',
    options: ['Give gifts', 'Bake cookies', 'Sing loudly enough for all to hear', 'Decorate your home'],
    answer: 2,
    explanation: "Buddy believes the best way to spread Christmas cheer is singing loudly enough for all to hear."
  },
  {
    id: 44,
    category: 'Plot',
    question: 'What helps Santa sleigh finally lift off in the final scene?',
    options: ['A magical spell', 'The combined singing of all the elves', 'A powerful wind', 'The North Pole elves joining in'],
    answer: 3,
    explanation: "Santa sleigh lifts off when the North Pole elves join in singing Christmas songs."
  },
  {
    id: 45,
    category: 'General',
    question: 'What is the name of the department store manager at Gimbels?',
    options: ['Wanda', 'Mrs Claus', 'The Elf Queen', 'Jovies mom'],
    answer: 0,
    explanation: "Wanda is the store manager at Gimbels."
  },
  {
    id: 46,
    category: 'Characters',
    question: 'What does Buddy say when he answers the phone?',
    options: ['Hello!', 'Merry Christmas!', 'Buddy the Elf, what is your favorite color?', 'How can I help you?'],
    answer: 2,
    explanation: "Buddys signature greeting is 'Buddy the Elf, what is your favorite color?'"
  },
  {
    id: 47,
    category: 'General',
    question: 'What animal attacks Buddy when he tries to hug it?',
    options: ['A raccoon', 'A squirrel', 'A snowman', 'A reindeer'],
    answer: 0,
    explanation: "A raccoon attacks Buddy when he tries to hug it in Central Park."
  },
  {
    id: 48,
    category: 'Behind the Scenes',
    question: 'What stage version followed the movie?',
    options: ['A Broadway musical 2010', 'A TV movie', 'A sequel', 'A documentary'],
    answer: 0,
    explanation: "A Broadway musical adaptation of Elf opened in 2010."
  },
  {
    id: 49,
    category: 'General',
    question: 'What does Buddy write on the Etch A Sketch before giving it to his dad?',
    options: ['Merry Christmas', 'I love you', 'Happy Holidays', 'You are a great dad'],
    answer: 0,
    explanation: "Buddy writes 'Merry Christmas' on the Etch A Sketch for his father."
  },
  {
    id: 50,
    category: 'Plot',
    question: 'What does Buddy call his father nightie?',
    options: ['A tree topper', 'A Santa hat', 'A reindeer', 'A stocking'],
    answer: 0,
    explanation: "Buddy thinks the nightie should be the tree topper."
  }
];

// Shuffle array
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Main application
const app = {
  questions: [],
  currentQuestion: 0,
  score: 0,
  selectedAnswer: null,
  isAnswered: false,
  categoryFilter: 'all',
  showExplanations: true,

  init() {
    this.questions = shuffleArray([...triviaQuestions]);
    this.render();
    
    // Start button is already in the DOM, just bind it
    const startBtn = document.getElementById('start-btn');
    if (startBtn) {
      startBtn.addEventListener('click', () => this.startQuiz());
    }
  },

  render() {
    const appDiv = document.getElementById('app');
    appDiv.innerHTML = this.getHTML();
  },

  getHTML() {
    const startScreen = !this.started ? this.getStartScreenHTML() : '';
    const endScreen = this.currentQuestion === this.questions.length ? this.getEndScreenHTML() : '';
    
    return `
      ${startScreen}
      ${endScreen}
      ${!startScreen && !endScreen ? this.getMainScreenHTML() : ''}
    `;
  },

  getStartScreenHTML() {
    return `
      <div class="start-screen">
        <h1 style="font-size: 4em; margin-bottom: 30px;">Elf Trivia Challenge</h1>
        <p style="font-size: 1.3em; margin-bottom: 20px;">Test your knowledge of the classic holiday movie!</p>
        <div class="stats">
          <div class="stat-box">
            <div class="stat-label">Questions</div>
            <div class="stat-value">${this.questions.length}</div>
          </div>
          <div class="stat-box">
            <div class="stat-label">Categories</div>
            <div class="stat-value">${[...new Set(triviaQuestions.map(q => q.category))].join(', ')}</div>
          </div>
        </div>
        <button class="btn" id="start-btn">Start Quiz</button>
      </div>
    `;
  },

  getEndScreenHTML() {
    const percentage = Math.round((this.score / this.questions.length) * 100);
    let message = '';
    if (percentage >= 90) message = 'You are a certified Elf! You are almost ready for the North Pole!';
    else if (percentage >= 70) message = 'Great job! You know your Elf trivia!';
    else if (percentage >= 50) message = 'Not bad, but maybe watch the movie again!';
    else message = 'Keep practicing even Buddy learned a lot!';
    
    return `
      <div class="end-screen">
        <h1 style="font-size: 3em; margin-bottom: 20px;">Quiz Complete!</h1>
        <div class="score-board">
          <div style="font-size: 2em; margin-bottom: 10px;">Your Score: ${this.score} / ${this.questions.length}</div>
          <div style="font-size: 1.5em; color: #00ff00;">${percentage}%</div>
        </div>
        <p style="font-size: 1.3em; margin: 30px 0;">${message}</p>
        <div class="stats">
          <div class="stat-box">
            <div class="stat-label">Correct Answers</div>
            <div class="stat-value">${this.score}</div>
          </div>
          <div class="stat-box">
            <div class="stat-label">Incorrect</div>
            <div class="stat-value">${this.questions.length - this.score}</div>
          </div>
        </div>
        <button class="btn" onclick="location.reload()">Play Again</button>
      </div>
    `;
  },

  getMainScreenHTML() {
    const question = this.questions[this.currentQuestion];
    const progress = ((this.currentQuestion + 1) / this.questions.length) * 100;
    const feedback = this.isAnswered ? this.getFeedbackHTML(question) : '';
    
    return `
      <div class="container">
        <header>
          <h1>Elf Trivia</h1>
          <p class="subtitle">Question ${this.currentQuestion + 1} of ${this.questions.length}</p>
        </header>
        
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${progress}%"></div>
        </div>
        
        <div class="category-badge">${question.category}</div>
        
        <div class="question-card">
          <div class="question">${question.question}</div>
          <div class="options">
            ${question.options.map((option, index) => `
              <div class="option ${this.isAnswered && index === question.answer ? 'correct' : ''} ${this.isAnswered && this.selectedAnswer === index && index !== question.answer ? 'incorrect' : ''}" 
                   onclick="app.selectAnswer(${index})">
                ${option}
              </div>
            `).join('')}
          </div>
        </div>
        
        ${feedback}
        
        <div style="text-align: center; margin-top: 20px;">
          ${!this.isAnswered ? '' : `
            <button class="btn" onclick="app.nextQuestion()">${this.currentQuestion === this.questions.length - 1 ? 'See Results' : 'Next Question'}</button>
          `}
        </div>
      </div>
    `;
  },

  getFeedbackHTML(question) {
    const isCorrect = this.selectedAnswer === question.answer;
    return `
      <div class="feedback ${isCorrect ? 'correct' : 'incorrect'} feedback show">
        <strong>${isCorrect ? 'Correct!' : 'Wrong!'}</strong> ${isCorrect ? ' ' : ' '}${question.explanation || ''}
      </div>
    `;
  },

  selectAnswer(index) {
    if (this.isAnswered) return;
    
    this.selectedAnswer = index;
    this.isAnswered = true;
    if (index === this.questions[this.currentQuestion].answer) {
      this.score++;
    }
    this.render();
  },

  nextQuestion() {
    this.currentQuestion++;
    this.isAnswered = false;
    this.selectedAnswer = null;
    this.render();
  },

  startQuiz() {
    this.started = true;
    this.currentQuestion = 0;
    this.score = 0;
    this.selectedAnswer = null;
    this.isAnswered = false;
    this.render();
  }
};

// Expose app globally so inline onclick="app..." handlers work (module scope is not global)
window.app = app;

// Start the app
app.init();
