// Elf Movie Trivia Questions Database (fact-checked; see sources in PR)
const triviaQuestions = [
  {
    id: 1,
    category: "General",
    difficulty: "easy",
    question: "What does Papa Elf give Buddy before he leaves the North Pole to find his father?",
    options: ["A snow globe of the Empire State Building", "A pair of mittens", "A sausage roll", "A new pair of shoes"],
    answer: 0,
    explanation: "Before Buddy leaves, Papa Elf gives him a snow globe of the Empire State Building, where his father works."
  },
  {
    id: 2,
    category: "Characters",
    difficulty: "easy",
    question: "Who plays Buddy the Elf?",
    options: ["Steve Carell", "Adam Sandler", "Will Ferrell", "Ben Stiller"],
    answer: 2,
    explanation: "Will Ferrell stars as Buddy in the 2003 comedy."
  },
  {
    id: 3,
    category: "Characters",
    difficulty: "easy",
    question: "Who plays Buddy's love interest, Jovie?",
    options: ["Christina Hendricks", "Zooey Deschanel", "Anne Hathaway", "Jennifer Lawrence"],
    answer: 1,
    explanation: "Zooey Deschanel plays Jovie, the Gimbels employee Buddy falls for."
  },
  {
    id: 4,
    category: "General",
    difficulty: "easy",
    question: "What is Buddy's favorite food topping?",
    options: ["Maple syrup", "Mayonnaise", "Hot sauce", "Ketchup"],
    answer: 0,
    explanation: "Buddy loves maple syrup and pours it on his spaghetti."
  },
  {
    id: 5,
    category: "General",
    difficulty: "easy",
    question: "What are the four main elf food groups?",
    options: ["Meat, dairy, eggs, bread", "Chocolate, ice cream, popcorn, soda", "Fruits, vegetables, grains, protein", "Candy, candy canes, candy corn, and syrup"],
    answer: 3,
    explanation: "Buddy says, \"We elves try to stick to the four main food groups: candy, candy canes, candy corn, and syrup.\""
  },
  {
    id: 6,
    category: "Plot",
    difficulty: "easy",
    question: "How does baby Buddy end up at the North Pole?",
    options: ["He was kidnapped by an elf", "He won a contest", "He crawled into Santa's sack at an orphanage", "He was mailed by his parents"],
    answer: 2,
    explanation: "On Christmas Eve, a baby in an orphanage crawls into Santa's sack and is taken to the North Pole."
  },
  {
    id: 7,
    category: "General",
    difficulty: "easy",
    question: "What does Buddy shout when the Gimbels manager announces that Santa is coming to the store?",
    options: ["That is amazing!", "Santa here?! I know him!", "Where is he?", "I do not believe it!"],
    answer: 1,
    explanation: "When the manager announces Santa's visit, Buddy yells, \"Santa here?! I know him!\""
  },
  {
    id: 8,
    category: "Characters",
    difficulty: "medium",
    question: "What kind of company does Buddy's father, Walter, work for?",
    options: ["A publishing company", "A bank", "A movie studio", "A toy company"],
    answer: 0,
    explanation: "Walter Hobbs works for Greenway Press, a children's book publishing company."
  },
  {
    id: 9,
    category: "Locations",
    difficulty: "easy",
    question: "In which building does Buddy's father work?",
    options: ["One World Trade Center", "The Chrysler Building", "The Empire State Building", "30 Rockefeller Plaza"],
    answer: 2,
    explanation: "Walter Hobbs works for a publishing company in the Empire State Building."
  },
  {
    id: 10,
    category: "Locations",
    difficulty: "easy",
    question: "At which department store does Buddy get a job?",
    options: ["Gimbels", "Saks Fifth Avenue", "Bloomingdale's", "Macy's"],
    answer: 0,
    explanation: "Buddy ends up working in the toy department at Gimbels."
  },
  {
    id: 11,
    category: "Behind the Scenes",
    difficulty: "easy",
    question: "Who directed Elf?",
    options: ["Jon Favreau", "Peter Farrelly", "David Frankel", "Adam McKay"],
    answer: 0,
    explanation: "Jon Favreau directed Elf. He also plays the doctor who gives Buddy his DNA test."
  },
  {
    id: 12,
    category: "Characters",
    difficulty: "easy",
    question: "Who plays Papa Elf?",
    options: ["Bob Newhart", "John Lithgow", "Tim Allen", "Ed Asner"],
    answer: 0,
    explanation: "Bob Newhart plays Papa Elf, Buddy's adoptive father and the film's narrator."
  },
  {
    id: 13,
    category: "Characters",
    difficulty: "easy",
    question: "Who plays Santa Claus?",
    options: ["Robin Williams", "John Ritter", "Jim Carrey", "Ed Asner"],
    answer: 3,
    explanation: "Ed Asner (credited as Edward Asner) plays Santa Claus."
  },
  {
    id: 14,
    category: "Characters",
    difficulty: "easy",
    question: "Who plays Walter Hobbs, Buddy's biological father?",
    options: ["Al Pacino", "Jack Nicholson", "James Caan", "Robert De Niro"],
    answer: 2,
    explanation: "James Caan plays Walter Hobbs. Garry Shandling was offered the role but declined."
  },
  {
    id: 15,
    category: "Plot",
    difficulty: "easy",
    question: "What song is Jovie singing in the shower when Buddy joins in?",
    options: ["Baby, It's Cold Outside", "Rockin' Around the Christmas Tree", "Jingle Bell Rock", "Last Christmas"],
    answer: 0,
    explanation: "Buddy hears Jovie singing \"Baby, It's Cold Outside\" in the staff locker room shower and sings along."
  },
  {
    id: 16,
    category: "Plot",
    difficulty: "medium",
    question: "According to Buddy, what does the mailroom smell like?",
    options: ["Paper", "Mushrooms", "Garbage", "Coffee"],
    answer: 1,
    explanation: "Buddy says the mailroom \"smells like mushrooms, and everyone looks like they wanna hurt me.\""
  },
  {
    id: 17,
    category: "General",
    difficulty: "medium",
    question: "What is rule number one of the \"Code of the Elves\"?",
    options: ["There's room for everyone on the nice list.", "Never eat yellow snow.", "Treat every day like Christmas.", "Always check the Claus-o-meter."],
    answer: 2,
    explanation: "The teacher elf recites the Code of the Elves: number one, \"Treat every day like Christmas.\""
  },
  {
    id: 18,
    category: "Locations",
    difficulty: "easy",
    question: "Where does Santa's sleigh crash-land?",
    options: ["The Brooklyn Bridge", "Rockefeller Center", "Times Square", "Central Park"],
    answer: 3,
    explanation: "Santa's sleigh comes down in Central Park, where the Central Park Rangers pursue him."
  },
  {
    id: 19,
    category: "Plot",
    difficulty: "easy",
    question: "Why can't Santa's sleigh fly properly?",
    options: ["Engine failure", "Bad weather", "The wrong reindeer were hitched", "Not enough people believe in Santa"],
    answer: 3,
    explanation: "Papa Elf explains that fewer and fewer people believe in Santa, creating an \"energy crisis.\" In the finale, the sleigh is powered by Christmas spirit."
  },
  {
    id: 20,
    category: "Plot",
    difficulty: "medium",
    question: "What does Buddy buy for his father, Walter, as a gift \"for that special someone\"?",
    options: ["A teddy bear", "A sausage roll", "A snow globe", "A red nightie (lingerie)"],
    answer: 3,
    explanation: "Buddy sees a nightie display under a sign reading \"For that special someone\" and gives Walter the lingerie set. Walter unwraps a red slinky nightie at his desk."
  },
  {
    id: 21,
    category: "Behind the Scenes",
    difficulty: "medium",
    question: "Which Rankin/Bass Christmas special heavily influenced Elf's North Pole design?",
    options: ["Santa Claus Is Comin' to Town", "Frosty the Snowman", "Rudolph the Red-Nosed Reindeer", "How the Grinch Stole Christmas!"],
    answer: 2,
    explanation: "Elf's production design was heavily influenced by the 1964 stop-motion special Rudolph the Red-Nosed Reindeer."
  },
  {
    id: 22,
    category: "Characters",
    difficulty: "medium",
    question: "After failing to keep up as a toy maker, what job is Buddy given at the North Pole?",
    options: ["Toy tester", "Cookie baker", "Shoe cobbler", "Reindeer trainer"],
    answer: 0,
    explanation: "Buddy is sent to work where the \"special\" elves work, testing toys such as jack-in-the-boxes."
  },
  {
    id: 23,
    category: "Behind the Scenes",
    difficulty: "easy",
    question: "In what year was Elf released in U.S. theaters?",
    options: ["2004", "2001", "2003", "2002"],
    answer: 2,
    explanation: "Elf was released in the United States on November 7, 2003, by New Line Cinema."
  },
  {
    id: 24,
    category: "Behind the Scenes",
    difficulty: "medium",
    question: "Which of these comedians was an early candidate to play Buddy when the script was written in 1993?",
    options: ["Jim Carrey", "Adam Sandler", "Ben Stiller", "Steve Carell"],
    answer: 0,
    explanation: "David Berenbaum wrote the script in 1993, with Chris Farley and Jim Carrey as early candidates for Buddy."
  },
  {
    id: 25,
    category: "General",
    difficulty: "easy",
    question: "How does Buddy answer the phone at his father's office?",
    options: ["Merry Christmas!", "How can I help you?", "Hello!", "Buddy the Elf, what's your favorite color?"],
    answer: 3,
    explanation: "Buddy answers the phone, \"Buddy the Elf, what's your favorite color?\""
  },
  {
    id: 26,
    category: "Plot",
    difficulty: "easy",
    question: "Which toy frightens Buddy while he is testing toys?",
    options: ["Jack-in-the-box", "Robot", "Mr. Potato Head", "Teddy bear"],
    answer: 0,
    explanation: "As a toy tester, Buddy is scared by jack-in-the-boxes that pop up unexpectedly."
  },
  {
    id: 27,
    category: "Characters",
    difficulty: "medium",
    question: "Who plays Deb, Walter Hobbs's executive assistant?",
    options: ["Amy Sedaris", "Jane Lynch", "Phyllis Smith", "Maya Rudolph"],
    answer: 0,
    explanation: "Amy Sedaris plays Deb, Walter's executive assistant."
  },
  {
    id: 28,
    category: "Plot",
    difficulty: "medium",
    question: "When Buddy is home alone, which household object does he call \"the evil box underneath the window\"?",
    options: ["The television", "The vacuum cleaner", "The dishwasher", "The radiator"],
    answer: 3,
    explanation: "Buddy calls Emily about \"a horrible noise coming from the evil box underneath the window.\" She explains it is the radiator."
  },
  {
    id: 29,
    category: "Plot",
    difficulty: "medium",
    question: "What is printed on baby Buddy's diaper, which gives the elves his name?",
    options: ["Buddy the Elf", "Little Buddy Diapers", "Buddy Hobbs", "Property of Santa"],
    answer: 1,
    explanation: "The elves name him Buddy after his diaper's brand label, \"Little Buddy Diapers.\""
  },
  {
    id: 30,
    category: "Behind the Scenes",
    difficulty: "hard",
    question: "What were the cotton balls Buddy eats in the doctor's office actually made of?",
    options: ["Spun sugar wool", "Cotton candy", "Real cotton", "Marshmallow"],
    answer: 1,
    explanation: "The cotton ball props were made of cotton candy."
  },
  {
    id: 31,
    category: "Characters",
    difficulty: "medium",
    question: "Who plays the children's book author Miles Finch?",
    options: ["Chris Rock", "Ricky Gervais", "Peter Dinklage", "Bill Hader"],
    answer: 2,
    explanation: "Peter Dinklage portrays children's book author Miles Finch, whom Buddy mistakes for an elf."
  },
  {
    id: 32,
    category: "Plot",
    difficulty: "medium",
    question: "What does Buddy yell after accidentally pulling off the Gimbels Santa's beard?",
    options: ["That's my dad!", "You smell like beef and cheese!", "Santa, I love you!", "HE'S AN IMPOSTER!!! HE'S NOT SANTA!!!"],
    answer: 3,
    explanation: "After the beard comes off, Buddy shouts, \"HE'S AN IMPOSTER!!! HE'S NOT SANTA!!!\""
  },
  {
    id: 33,
    category: "General",
    difficulty: "medium",
    question: "Which of these is NOT one of the toppings on Buddy's breakfast spaghetti?",
    options: ["Chocolate syrup", "M&M's", "Mini marshmallows", "Peanut butter"],
    answer: 3,
    explanation: "Buddy's breakfast spaghetti is topped with maple syrup, chocolate syrup, mini marshmallows, M&M's, Pop-Tarts and sprinkles."
  },
  {
    id: 34,
    category: "Plot",
    difficulty: "easy",
    question: "What does Buddy tell the Gimbels Santa he smells like?",
    options: ["Beef and cheese", "Garbage", "Tobacco", "Coffee"],
    answer: 0,
    explanation: "Buddy tells the fake Santa, \"You smell like beef and cheese. You don't smell like Santa.\""
  },
  {
    id: 35,
    category: "Characters",
    difficulty: "easy",
    question: "What is the name of Buddy's younger half-brother?",
    options: ["Michael", "James", "Thomas", "Daniel"],
    answer: 0,
    explanation: "Michael Hobbs, played by Daniel Tay, is Walter and Emily's son and Buddy's paternal half-brother."
  },
  {
    id: 36,
    category: "Behind the Scenes",
    difficulty: "hard",
    question: "Which actress was the first choice to play Jovie but turned the role down?",
    options: ["Reese Witherspoon", "Katie Holmes", "Cameron Diaz", "Kirsten Dunst"],
    answer: 1,
    explanation: "Katie Holmes was the first choice for Jovie; when she turned it down, the role went to Zooey Deschanel."
  },
  {
    id: 37,
    category: "Plot",
    difficulty: "hard",
    question: "At the end of the film, what is the title of the first book from Walter's new publishing company?",
    options: ["Santa's Surprise", "The Christmas Secret", "The Puppy and the Pigeon", "Elf"],
    answer: 3,
    explanation: "Walter starts his own publishing company; its first book, written about Buddy's story, is called \"Elf.\""
  },
  {
    id: 38,
    category: "Behind the Scenes",
    difficulty: "medium",
    question: "Who composed the score for Elf?",
    options: ["Hans Zimmer", "John Debney", "James Newton Howard", "Alan Silvestri"],
    answer: 1,
    explanation: "John Debney composed the film's score."
  },
  {
    id: 39,
    category: "Plot",
    difficulty: "medium",
    question: "What does Buddy drink in one go at dinner, right after describing his trip to New York?",
    options: ["A carton of eggnog", "A two-liter bottle of Coca-Cola", "A gallon of maple syrup", "A mug of hot cocoa"],
    answer: 1,
    explanation: "Buddy finishes describing his journey and then drinks an entire two-liter bottle of Coca-Cola in one go."
  },
  {
    id: 40,
    category: "General",
    difficulty: "easy",
    question: "Where is Buddy raised?",
    options: ["The North Pole", "New York City", "Brooklyn", "An orphanage in New Jersey"],
    answer: 0,
    explanation: "Buddy is raised at the North Pole by Papa Elf and the other elves."
  },
  {
    id: 41,
    category: "Plot",
    difficulty: "medium",
    question: "What does Buddy try to put on top of the Christmas tree before he knocks it over?",
    options: ["A red nightie", "A star", "An angel", "A snowman"],
    answer: 1,
    explanation: "When Michael asks how they will get the star on top, Buddy tries to reach the top and brings the tree down."
  },
  {
    id: 42,
    category: "Behind the Scenes",
    difficulty: "medium",
    question: "Besides New York City, in which Canadian province were much of Elf's interiors and North Pole scenes filmed?",
    options: ["British Columbia", "Ontario", "Quebec", "Alberta"],
    answer: 0,
    explanation: "Filming took place in New York City, as well as in Vancouver and at Riverview Hospital in Coquitlam, British Columbia."
  },
  {
    id: 43,
    category: "General",
    difficulty: "easy",
    question: "According to Buddy, what is the best way to spread Christmas cheer?",
    options: ["Baking cookies", "Decorating your home", "Giving gifts", "Singing loud for all to hear"],
    answer: 3,
    explanation: "Buddy says, \"The best way to spread Christmas cheer is singing loud for all to hear.\""
  },
  {
    id: 44,
    category: "Plot",
    difficulty: "medium",
    question: "In the finale, who starts the crowd singing \"Santa Claus Is Comin' to Town\" to power Santa's sleigh?",
    options: ["Michael", "Jovie", "Walter", "Buddy"],
    answer: 1,
    explanation: "Jovie leads the crowd and TV audience in singing \"Santa Claus Is Comin' to Town,\" generating enough Christmas spirit to power the sleigh."
  },
  {
    id: 45,
    category: "Characters",
    difficulty: "medium",
    question: "What is the name of the Gimbels manager?",
    options: ["Carolyn", "Emily", "Wanda", "Deb"],
    answer: 2,
    explanation: "Wanda, played by Faizon Love, is the manager of Gimbels and Jovie's boss."
  },
  {
    id: 46,
    category: "Plot",
    difficulty: "medium",
    question: "After Buddy is arrested for fighting the Gimbels Santa, who bails him out of jail?",
    options: ["Papa Elf", "Jovie", "Emily", "Walter"],
    answer: 3,
    explanation: "Walter reluctantly bails Buddy out, and a DNA test then confirms Buddy is his son."
  },
  {
    id: 47,
    category: "Plot",
    difficulty: "easy",
    question: "What animal attacks Buddy in the park when he offers it a hug?",
    options: ["A squirrel", "A dog", "A pigeon", "A raccoon"],
    answer: 3,
    explanation: "Buddy asks a raccoon, \"Does someone need a hug?\" and it attacks him."
  },
  {
    id: 48,
    category: "Behind the Scenes",
    difficulty: "medium",
    question: "What stage adaptation of Elf opened on Broadway in 2010?",
    options: ["A documentary", "Elf: The Musical", "A TV movie remake", "A sequel film"],
    answer: 1,
    explanation: "A Broadway musical based on the film, Elf: The Musical, ran on Broadway during the 2010 Christmas season."
  },
  {
    id: 49,
    category: "Plot",
    difficulty: "medium",
    question: "According to his apology note, how many cookies did Buddy cram into the VCR?",
    options: ["5", "15", "11", "7"],
    answer: 2,
    explanation: "Buddy's note reads, \"I'm sorry I ruined your lives and crammed 11 cookies into the VCR.\""
  },
  {
    id: 50,
    category: "Characters",
    difficulty: "easy",
    question: "Who plays Emily Hobbs, Buddy's stepmother?",
    options: ["Annette Bening", "Mary Steenburgen", "Sigourney Weaver", "Diane Keaton"],
    answer: 1,
    explanation: "Mary Steenburgen plays Emily Hobbs, Walter's wife and Michael's mother."
  },
  {
    id: 51,
    category: "Quotes",
    difficulty: "easy",
    question: "What does Buddy shout when he is hit by a snowball?",
    options: ["Sugar plums!", "Holy snowballs!", "Son of a... nutcracker!", "Son of a... biscuit!"],
    answer: 2,
    explanation: "After a snowball hits him in the face, Buddy cries, \"Ow! Son of a... nutcracker!\""
  },
  {
    id: 52,
    category: "Quotes",
    difficulty: "medium",
    question: "What does Buddy call the store Santa after confronting him?",
    options: ["A fake", "A phony", "A phony baloney", "A wannabe"],
    answer: 0,
    explanation: "During the fight, Buddy shouts, \"He's a fake!\""
  },
  {
    id: 53,
    category: "Quotes",
    difficulty: "medium",
    question: "Buddy tells the store Santa, \"You sit on a _____ of lies.\"",
    options: ["bed", "throne", "pile", "mountain"],
    answer: 1,
    explanation: "Buddy tells the store Santa, \"You sit on a throne of lies.\""
  },
  {
    id: 54,
    category: "Quotes",
    difficulty: "medium",
    question: "What does Buddy call himself when he falls behind on his Etch A Sketch quota?",
    options: ["A snow-brained knucklehead", "A candy-coated nincompoop", "A syrup-brained silly goose", "A cotton-headed ninny-muggins"],
    answer: 3,
    explanation: "Behind on his quota, Buddy says, \"I'm the worst toy maker in the world. I'm a cotton-headed ninny-muggins.\""
  },
  {
    id: 55,
    category: "Quotes",
    difficulty: "easy",
    question: "What does Buddy exclaim when he sees the toilets in New York?",
    options: ["They're humongous!", "They're gi-normous!", "They're gigantic!", "They're enormous!"],
    answer: 1,
    explanation: "Buddy looks over a bathroom stall and says, \"Hey! Have you seen these toilets?! They're gi-normous!\""
  },
  {
    id: 56,
    category: "Quotes",
    difficulty: "medium",
    question: "What does Buddy shout when he walks into a coffee shop with a \"World's Best Cup of Coffee\" sign?",
    options: ["This is the best coffee in the world!", "Who made this coffee?", "You did it! Congratulations! World's best cup of coffee!", "Free coffee for everyone!"],
    answer: 2,
    explanation: "Buddy bursts into the coffee shop shouting, \"You did it! Congratulations! World's best cup of coffee!\""
  },
  {
    id: 57,
    category: "Quotes",
    difficulty: "medium",
    question: "What does the snowman Leon warn Buddy about before he leaves the North Pole?",
    options: ["Don't talk to strangers.", "Don't eat the yellow snow.", "Never trust a walrus.", "Watch out for dogs."],
    answer: 1,
    explanation: "Leon the Snowman tells Buddy, \"Oh, by the way, don't eat the yellow snow.\""
  },
  {
    id: 58,
    category: "Quotes",
    difficulty: "medium",
    question: "What does Buddy tell Jovie about the yellow taxis?",
    options: ["The yellow ones are the fastest.", "The yellow ones don't stop.", "The yellow ones honk the loudest.", "The yellow ones are free."],
    answer: 1,
    explanation: "As a cab skids to a halt, Buddy says, \"Yellow ones don't stop. The yellow ones don't stop.\""
  },
  {
    id: 59,
    category: "Quotes",
    difficulty: "hard",
    question: "What does Miles Finch demand the temperature inside his car be?",
    options: ["68 degrees", "72 degrees", "71 degrees", "75 degrees"],
    answer: 2,
    explanation: "Miles Finch asks for a black S500 and says, \"I need the interior of that car to be 71 degrees exactly.\""
  },
  {
    id: 60,
    category: "Quotes",
    difficulty: "medium",
    question: "What does Miles Finch say he has in each of his houses in L.A., Paris, and Vail?",
    options: ["A sleigh", "A home theater", "A hot tub", "A 70-inch plasma screen"],
    answer: 3,
    explanation: "Miles Finch says, \"I've got houses in L.A., Paris, and Vail, each one of them with a 70-inch plasma screen.\""
  },
  {
    id: 61,
    category: "Quotes",
    difficulty: "hard",
    question: "What does Buddy whisper after Miles Finch yells at him?",
    options: ["He's a lost elf.", "He's an angry elf.", "He's a sad elf.", "He's a mean elf."],
    answer: 1,
    explanation: "After Finch's rant, Buddy whispers, \"He's an angry elf.\""
  },
  {
    id: 62,
    category: "Quotes",
    difficulty: "hard",
    question: "After Miles Finch leaves, what does Buddy say he must be?",
    options: ["A dentist elf", "A Canadian elf", "A retired elf", "A South Pole elf"],
    answer: 3,
    explanation: "After Finch storms out, Buddy says, \"He must be a South Pole elf.\""
  },
  {
    id: 63,
    category: "Quotes",
    difficulty: "hard",
    question: "What code word does the Gimbels manager give the staff to use on the radio?",
    options: ["Santa's little helper", "Jingle all the way", "Elf down", "Santa's got a brand new bag"],
    answer: 3,
    explanation: "The manager says, \"Call me on my radio. Channel three. Code word is 'Santa's got a brand new bag.'\""
  },
  {
    id: 64,
    category: "Quotes",
    difficulty: "hard",
    question: "How long are the ribbon curls the Gimbels manager demands from Jovie?",
    options: ["Four inches", "Eight inches", "Twelve inches", "Six inches"],
    answer: 3,
    explanation: "The manager tells Jovie, \"Six inch ribbon curls, honey,\" then shouts, \"SIX... inches!\""
  },
  {
    id: 65,
    category: "Characters",
    difficulty: "easy",
    question: "Who plays the Gimbels manager, Wanda?",
    options: ["Cedric the Entertainer", "Tracy Morgan", "Bernie Mac", "Faizon Love"],
    answer: 3,
    explanation: "Faizon Love portrays Wanda, the manager of Gimbels."
  },
  {
    id: 66,
    category: "Characters",
    difficulty: "hard",
    question: "Who plays Fulton Greenway, Walter's boss and the CEO of Greenway Press?",
    options: ["Rip Torn", "Brian Cox", "Ned Beatty", "Michael Lerner"],
    answer: 3,
    explanation: "Michael Lerner portrays Fulton Greenway, the CEO of Greenway Press and Walter's boss."
  },
  {
    id: 67,
    category: "Characters",
    difficulty: "hard",
    question: "Who plays the department store Santa whom Buddy fights at Gimbels?",
    options: ["Artie Lange", "Kevin Nealon", "Chris Kattan", "Horatio Sanz"],
    answer: 0,
    explanation: "Artie Lange plays the department store Santa with whom Buddy gets into a fight."
  },
  {
    id: 68,
    category: "Characters",
    difficulty: "hard",
    question: "Who plays Walter's writers Morris and Eugene?",
    options: ["David Spade and Rob Schneider", "Andy Richter and Kyle Gass", "Bob Odenkirk and David Cross", "Fred Armisen and Bill Hader"],
    answer: 1,
    explanation: "Andy Richter and Kyle Gass play Walter's two writers, Morris and Eugene."
  },
  {
    id: 69,
    category: "Characters",
    difficulty: "hard",
    question: "Which actor, famous for playing Ralphie in A Christmas Story, has an uncredited role as the head Christmas elf Ming Ming?",
    options: ["Peter Billingsley", "Zack Ward", "Scott Schwartz", "Ian Petrella"],
    answer: 0,
    explanation: "Producer Peter Billingsley (Ralphie in A Christmas Story) is uncredited as head Christmas elf Ming Ming."
  },
  {
    id: 70,
    category: "Characters",
    difficulty: "hard",
    question: "Who provides the voice of Leon the Snowman?",
    options: ["Maurice LaMarche", "Ray Harryhausen", "Leon Redbone", "Jim Cummings"],
    answer: 2,
    explanation: "Leon Redbone voices Leon the Snowman."
  },
  {
    id: 71,
    category: "Characters",
    difficulty: "hard",
    question: "Which voice actor dubbed Buddy's long belch after he drinks the bottle of Coca-Cola?",
    options: ["Billy West", "Maurice LaMarche", "Frank Welker", "Rob Paulsen"],
    answer: 1,
    explanation: "Maurice LaMarche is uncredited for providing Buddy's extended belch."
  },
  {
    id: 72,
    category: "Characters",
    difficulty: "hard",
    question: "Who plays the mailroom worker who shares his flask with Buddy and says he is \"26 years old\"?",
    options: ["Stephen Root", "David Koechner", "Mark Acheson", "John C. Reilly"],
    answer: 2,
    explanation: "Mark Acheson portrays the mailroom worker who shares his liquor with Buddy and says he is 26."
  },
  {
    id: 73,
    category: "Characters",
    difficulty: "medium",
    question: "What is the name of the little girl Buddy meets in the doctor's waiting room?",
    options: ["Susie", "Cindy", "Jovie", "Carolyn"],
    answer: 3,
    explanation: "The little girl in the waiting room introduces herself: \"I'm Carolyn.\""
  },
  {
    id: 74,
    category: "Characters",
    difficulty: "medium",
    question: "What does the little girl in the waiting room tell Buddy she wants for Christmas?",
    options: ["A Barbie doll", "A Suzy Talks-A-Lot doll", "A pony", "A teddy bear"],
    answer: 1,
    explanation: "Asked what she wants for Christmas, Carolyn answers, \"A Suzy-talks-a-lot.\""
  },
  {
    id: 75,
    category: "Characters",
    difficulty: "medium",
    question: "What is the name of Buddy's birth mother?",
    options: ["Susan Wells", "Emily Hobbs", "Sarah Wells", "Mary Hobbs"],
    answer: 0,
    explanation: "Papa Elf explains that Buddy's mother was \"a beautiful girl named Susan Wells.\""
  },
  {
    id: 76,
    category: "Characters",
    difficulty: "medium",
    question: "What is the name of Buddy and Jovie's daughter, seen at the end of the film?",
    options: ["Carolyn", "Emily", "Holly", "Susie"],
    answer: 3,
    explanation: "By the next Christmas, Buddy and Jovie are married and have a daughter, Susie."
  },
  {
    id: 77,
    category: "Characters",
    difficulty: "hard",
    question: "At what age did Papa Elf become a Master Tinker, according to Buddy?",
    options: ["290", "390", "590", "490"],
    answer: 3,
    explanation: "Buddy tells the mailroom worker, \"My Papa, he didn't make Master Tinker till he was 490.\""
  },
  {
    id: 78,
    category: "Plot",
    difficulty: "medium",
    question: "How many Etch A Sketches does Buddy say he finished, putting him \"915 off the pace\"?",
    options: ["50", "75", "85", "95"],
    answer: 2,
    explanation: "Buddy says he made 85 Etch A Sketches, and Ming Ming says that puts him \"915 off the pace.\""
  },
  {
    id: 79,
    category: "Plot",
    difficulty: "hard",
    question: "Besides changing the batteries in the smoke detector, what special talent do the elves mention Buddy has?",
    options: ["He is the fastest gift wrapper.", "He makes the best cocoa.", "He can juggle candy canes.", "He is the only baritone in the elf choir."],
    answer: 3,
    explanation: "The elves mention Buddy changed the smoke detector batteries and is \"the only baritone in the elf choir.\""
  },
  {
    id: 80,
    category: "Plot",
    difficulty: "medium",
    question: "According to Papa Elf, which creatures were tried in Santa's workshop before, but \"weren't toilet trained\"?",
    options: ["Trolls", "Goblins", "Pixies", "Gnomes"],
    answer: 0,
    explanation: "Papa Elf says they tried gnomes and trolls, but \"the trolls weren't toilet trained.\""
  },
  {
    id: 81,
    category: "Plot",
    difficulty: "hard",
    question: "What does the mailroom worker say when Buddy asks him how he got there?",
    options: ["The subway.", "Work release.", "I walked.", "It's a long story."],
    answer: 1,
    explanation: "When Buddy asks his mailroom colleague how he got there, the answer is \"Work release.\""
  },
  {
    id: 82,
    category: "Plot",
    difficulty: "medium",
    question: "What does Gimbels give Buddy after the fight with the store Santa, as he tells Jovie?",
    options: ["An apology letter", "His job back", "A restraining order", "A gift card"],
    answer: 2,
    explanation: "Buddy tells Jovie, \"They gave me a restraining order.\""
  },
  {
    id: 83,
    category: "Plot",
    difficulty: "hard",
    question: "According to Papa Elf, who puts the toys under the tree, according to a rumor \"down south\"?",
    options: ["The Easter Bunny", "The neighbors", "The parents", "The elves"],
    answer: 2,
    explanation: "Papa Elf says there is a rumor that the parents put the toys under the tree."
  },
  {
    id: 84,
    category: "Plot",
    difficulty: "medium",
    question: "How does Buddy win Michael over?",
    options: ["By building him a rocking horse", "By defeating a gang of bullies in a snowball fight", "By buying him a video game", "By taking him ice skating"],
    answer: 1,
    explanation: "Buddy wins Michael over by defeating a gang of bullies in a snowball fight."
  },
  {
    id: 85,
    category: "Plot",
    difficulty: "hard",
    question: "How long does Buddy say he waited for Michael after school?",
    options: ["All day", "Thirty minutes", "Five hours", "Two hours"],
    answer: 2,
    explanation: "Buddy tells Michael, \"I waited five hours for you.\""
  },
  {
    id: 86,
    category: "Locations",
    difficulty: "easy",
    question: "What Christmas tree do Buddy and Jovie admire on their date?",
    options: ["The Rockefeller Center Christmas tree", "The Times Square Christmas tree", "The Macy's Christmas tree", "The Central Park Christmas tree"],
    answer: 0,
    explanation: "On their date, Buddy and Jovie stop to admire the Rockefeller Center Christmas tree."
  },
  {
    id: 87,
    category: "Locations",
    difficulty: "medium",
    question: "Where do Buddy and Jovie go ice skating on their date?",
    options: ["Prospect Park", "Central Park", "Rockefeller Center", "Bryant Park"],
    answer: 2,
    explanation: "Buddy and Jovie go ice skating at Rockefeller Center."
  },
  {
    id: 88,
    category: "Locations",
    difficulty: "medium",
    question: "Which tunnel does Buddy say he walked through on his way to New York?",
    options: ["The Lincoln Tunnel", "The Queens-Midtown Tunnel", "The Brooklyn-Battery Tunnel", "The Holland Tunnel"],
    answer: 0,
    explanation: "Buddy says he \"walked through the Lincoln Tunnel.\""
  },
  {
    id: 89,
    category: "Locations",
    difficulty: "medium",
    question: "Through how many \"levels of the Candy Cane Forest\" does Buddy say he traveled?",
    options: ["9", "5", "7", "12"],
    answer: 2,
    explanation: "Buddy says he \"traveled through the 7 levels of the candy cane forest.\""
  },
  {
    id: 90,
    category: "Behind the Scenes",
    difficulty: "medium",
    question: "Who wrote the original screenplay for Elf?",
    options: ["Adam McKay", "David Berenbaum", "Will Ferrell", "Jon Favreau"],
    answer: 1,
    explanation: "Elf was written by David Berenbaum."
  },
  {
    id: 91,
    category: "Behind the Scenes",
    difficulty: "hard",
    question: "Which director was asked to direct Elf but turned it down to make Bad Santa?",
    options: ["Terry Zwigoff", "Barry Sonnenfeld", "Harold Ramis", "Tim Burton"],
    answer: 0,
    explanation: "Terry Zwigoff was asked to direct Elf but turned it down in favor of Bad Santa (2003)."
  },
  {
    id: 92,
    category: "Behind the Scenes",
    difficulty: "hard",
    question: "Which actress was originally cast as the Gimbels manager, Wanda, before dropping out?",
    options: ["Queen Latifah", "Mo'Nique", "Whoopi Goldberg", "Wanda Sykes"],
    answer: 3,
    explanation: "Wanda Sykes was originally cast as the Gimbels manager, Wanda, but she dropped out."
  },
  {
    id: 93,
    category: "Behind the Scenes",
    difficulty: "hard",
    question: "Which actor was offered the role of Walter Hobbs but declined?",
    options: ["Chevy Chase", "Garry Shandling", "Bill Murray", "Dan Aykroyd"],
    answer: 1,
    explanation: "Garry Shandling was offered the role of Walter Hobbs, but he declined."
  },
  {
    id: 94,
    category: "Behind the Scenes",
    difficulty: "medium",
    question: "Which camera technique does Elf use heavily to make Buddy look huge next to the other elves?",
    options: ["Slow motion", "Tilt-shift", "Forced perspective", "Split screen"],
    answer: 2,
    explanation: "The film makes heavy use of forced perspective to exaggerate Buddy's size compared to the other elves."
  },
  {
    id: 95,
    category: "Behind the Scenes",
    difficulty: "hard",
    question: "Which real department store's exterior was digitally altered to become Gimbels?",
    options: ["Macy's", "Bloomingdale's", "Lord & Taylor", "Saks Fifth Avenue"],
    answer: 0,
    explanation: "Macy's stood in for Gimbels; the building was digitally altered to become Gimbels."
  },
  {
    id: 96,
    category: "Behind the Scenes",
    difficulty: "hard",
    question: "Which former hospital in Coquitlam, British Columbia, was used for interior sets such as the Hobbs apartment and Gimbels?",
    options: ["Riverview Hospital", "Coquitlam General", "Essondale Clinic", "Riverview Asylum"],
    answer: 0,
    explanation: "Interior sets, including the Hobbs apartment and Gimbels toy department, were built at Riverview Hospital in Coquitlam."
  },
  {
    id: 97,
    category: "Behind the Scenes",
    difficulty: "medium",
    question: "What was Elf's production budget?",
    options: ["$50 million", "$75 million", "$33 million", "$20 million"],
    answer: 2,
    explanation: "Elf had a production budget of $33 million."
  },
  {
    id: 98,
    category: "Behind the Scenes",
    difficulty: "hard",
    question: "Which film kept Elf from the number one spot at the U.S. box office on its opening weekend?",
    options: ["The Matrix Revolutions", "Master and Commander", "Brother Bear", "Love Actually"],
    answer: 0,
    explanation: "Elf opened at number two, finishing behind The Matrix Revolutions."
  },
  {
    id: 99,
    category: "Behind the Scenes",
    difficulty: "hard",
    question: "At which Broadway theater did Elf: The Musical open in November 2010?",
    options: ["The Gershwin Theatre", "The Majestic Theatre", "The Lunt-Fontanne Theatre", "The Al Hirschfeld Theatre"],
    answer: 3,
    explanation: "The musical officially opened at the Al Hirschfeld Theatre on November 10, 2010."
  },
  {
    id: 100,
    category: "Behind the Scenes",
    difficulty: "hard",
    question: "Who played Buddy in the 2010 Broadway production of Elf: The Musical?",
    options: ["Matthew Morrison", "Norbert Leo Butz", "Sebastian Arcelus", "Aaron Tveit"],
    answer: 2,
    explanation: "The Broadway cast included Sebastian Arcelus as Buddy."
  },
  {
    id: 101,
    category: "Quotes",
    difficulty: "hard",
    question: "According to Santa, where is \"the real one\" among the roughly 30 Ray's Pizzas in New York?",
    options: ["In Brooklyn", "On 42nd Street", "On the 11th", "In Queens"],
    answer: 2,
    explanation: "Santa says, \"there are, like, 30 Ray's Pizzas. They all claim to be the original, but the real one's on the 11th.\""
  },
  {
    id: 102,
    category: "Quotes",
    difficulty: "medium",
    question: "What does Santa warn Buddy about gum on the street?",
    options: ["It's good luck.", "Save it for later.", "Leave it there. It's not free candy.", "Only eat the green ones."],
    answer: 2,
    explanation: "Santa tells Buddy, \"you see gum on the street, leave it there. It's not free candy.\""
  },
  {
    id: 103,
    category: "Quotes",
    difficulty: "medium",
    question: "What news does Santa give Buddy about his father before Buddy leaves for New York?",
    options: ["His father has moved away.", "His father works for the elves.", "His father is on the Naughty List.", "His father does not like Christmas presents."],
    answer: 2,
    explanation: "Santa tells Buddy, \"your father... well... he's on the Naughty List.\""
  },
  {
    id: 104,
    category: "Quotes",
    difficulty: "hard",
    question: "What does Santa say when Buddy asks why the Central Park Rangers are chasing them?",
    options: ["They want my autograph.", "I put them on the Naughty List and they never forgave me.", "They are racing us to the North Pole.", "They think I stole the sleigh."],
    answer: 1,
    explanation: "Santa explains, \"I put them on the Naughty List and they never forgave me.\""
  },
  {
    id: 105,
    category: "Plot",
    difficulty: "hard",
    question: "What is the name of the sleigh engine Papa Elf says he invented in the '60s?",
    options: ["The North Star 500", "The Sleigh-o-Matic", "The Kringle 3000", "The Claus 2000"],
    answer: 2,
    explanation: "Papa Elf calls it \"a Kringle 3000... A 500-reindeer power jet turbine engine.\""
  },
  {
    id: 106,
    category: "Plot",
    difficulty: "hard",
    question: "What gauge does Papa Elf point to, saying it is \"shocking\" how low it is?",
    options: ["The cheer-o-meter", "The Claus meter", "The snow meter", "The spirit gauge"],
    answer: 1,
    explanation: "Papa Elf says, \"just see how low the, uh Claus meter is.\" Buddy replies, \"That's shocking.\""
  },
  {
    id: 107,
    category: "Plot",
    difficulty: "medium",
    question: "What flavor of spray does Buddy squirt into his mouth from a sample lady at Gimbels?",
    options: ["Passion fruit", "Peppermint", "Cotton candy", "Cherry"],
    answer: 0,
    explanation: "The sample lady offers, \"Passion fruit spray?\" and Buddy sprays it in his mouth."
  },
  {
    id: 108,
    category: "Plot",
    difficulty: "hard",
    question: "What does Walter's secretary Deb mistake Buddy for when he first arrives at the office?",
    options: ["A delivery man", "A toy salesman", "A Christmas-gram messenger", "A Santa impersonator"],
    answer: 2,
    explanation: "Deb says, \"I think someone sent you a Christmas-gram.\""
  },
  {
    id: 109,
    category: "Plot",
    difficulty: "hard",
    question: "Which recent children's book does Greenway complain is \"tanking hard\"?",
    options: ["The Kitten and the Crow", "The Duck and the Dog", "The Puppy and the Pigeon", "The Bunny and the Bear"],
    answer: 2,
    explanation: "Greenway says, \"That frigging puppy and pigeon are tanking hard, Hobbs.\""
  },
  {
    id: 110,
    category: "Plot",
    difficulty: "hard",
    question: "What nickname do Morris and Eugene use for Miles Finch?",
    options: ["The Christmas King", "The Silver Pen", "The Book Wizard", "The Golden Ghost"],
    answer: 3,
    explanation: "Morris says, \"The Golden Ghost. We bring him in!\""
  },
  {
    id: 111,
    category: "Plot",
    difficulty: "hard",
    question: "Which of Miles Finch's books does Morris call his favorite, describing it as \"existential, yet so accessible\"?",
    options: ["Asparagus Children", "The Lonely Tomato", "Gus' Pickles", "Peach on the Farm"],
    answer: 2,
    explanation: "Morris says, \"My favorite book of yours has gotta be Gus' pickles. It's existential, yet it's so accessible.\""
  },
  {
    id: 112,
    category: "Plot",
    difficulty: "hard",
    question: "What does Michael shout right after Walter tells Greenway \"up yours\"?",
    options: ["You're fired!", "Up yours!", "Goodbye!", "Merry Christmas!"],
    answer: 1,
    explanation: "Walter says, \"Well, up yours.\" Michael adds, \"Yeah, up yours.\""
  },
  {
    id: 113,
    category: "Plot",
    difficulty: "medium",
    question: "On what day of the week does Jovie say she is free to go on a date with Buddy?",
    options: ["Tuesday", "Friday", "Thursday", "Saturday"],
    answer: 2,
    explanation: "Jovie tells Buddy, \"But I'm free on Thursday.\""
  },
  {
    id: 114,
    category: "Plot",
    difficulty: "medium",
    question: "Where does Buddy get the Christmas tree he and Michael put up in the apartment?",
    options: ["He chopped it down in the park.", "He took it from the lobby.", "He brought it from the North Pole.", "He bought it at Gimbels."],
    answer: 0,
    explanation: "Michael tells Walter, \"Buddy chopped it down in the park.\""
  },
  {
    id: 115,
    category: "Plot",
    difficulty: "hard",
    question: "How much sleep does Buddy say he got, adding that he had time to build a rocking horse?",
    options: ["A full 40 minutes", "Eight hours", "Ten minutes", "Two hours"],
    answer: 0,
    explanation: "Buddy says, \"Great. I got a full 40 minutes and I had time to build that rocking horse.\""
  },
  {
    id: 116,
    category: "Plot",
    difficulty: "hard",
    question: "On whom does Buddy faint and fall after learning he is not keeping up?",
    options: ["Ming Ming", "Papa Elf", "Pom Pom", "Foom Foom"],
    answer: 2,
    explanation: "Buddy faints, falling on Pom Pom."
  },
  {
    id: 117,
    category: "Characters",
    difficulty: "hard",
    question: "Who plays Walter's family doctor, who gives Buddy his DNA test?",
    options: ["Peter Billingsley", "James Caan's stand-in", "Bob Newhart", "Jon Favreau"],
    answer: 3,
    explanation: "Jon Favreau makes a cameo appearance as Walter's family doctor who does a DNA test on Buddy."
  },
  {
    id: 118,
    category: "Behind the Scenes",
    difficulty: "medium",
    question: "Besides Jim Carrey, which comedian was an early candidate to play Buddy when the script was written in 1993?",
    options: ["Mike Myers", "Chris Farley", "Jim Belushi", "Adam Sandler"],
    answer: 1,
    explanation: "David Berenbaum wrote the script in 1993, with Chris Farley and Jim Carrey being early candidates to play Buddy."
  },
  {
    id: 119,
    category: "Behind the Scenes",
    difficulty: "hard",
    question: "Who played Jovie in the 2010 Broadway production of Elf: The Musical?",
    options: ["Sutton Foster", "Laura Bell Bundy", "Kerry Butler", "Amy Spanger"],
    answer: 3,
    explanation: "The Broadway cast included Amy Spanger as Jovie."
  },
  {
    id: 120,
    category: "Behind the Scenes",
    difficulty: "hard",
    question: "Who played Santa in the 2010 Broadway production of Elf: The Musical?",
    options: ["John Goodman", "Kelsey Grammer", "George Wendt", "Nathan Lane"],
    answer: 2,
    explanation: "The Broadway cast included George Wendt as Santa."
  },
  {
    id: 121,
    category: "Behind the Scenes",
    difficulty: "hard",
    question: "Who directed Elf: The Musical on Broadway?",
    options: ["Susan Stroman", "Casey Nicholaw", "Jack O'Brien", "Jerry Mitchell"],
    answer: 1,
    explanation: "The musical was directed by Casey Nicholaw."
  },
  {
    id: 122,
    category: "Behind the Scenes",
    difficulty: "hard",
    question: "Who voiced Buddy in the 2014 stop-motion TV special Elf: Buddy's Musical Christmas?",
    options: ["Will Ferrell", "Neil Patrick Harris", "Jim Parsons", "Johnny Galecki"],
    answer: 2,
    explanation: "The special's cast includes Jim Parsons as Buddy."
  },
  {
    id: 123,
    category: "Behind the Scenes",
    difficulty: "hard",
    question: "Which cast member from the film reprised their role in the 2014 stop-motion special Elf: Buddy's Musical Christmas?",
    options: ["Will Ferrell", "Ed Asner", "Zooey Deschanel", "James Caan"],
    answer: 1,
    explanation: "Ed Asner is the only cast member from the film to reprise his role in the special."
  },
  {
    id: 124,
    category: "Behind the Scenes",
    difficulty: "hard",
    question: "Who voiced Walter Hobbs in the 2014 stop-motion special Elf: Buddy's Musical Christmas?",
    options: ["James Caan", "Mark Hamill", "Bryan Cranston", "Harrison Ford"],
    answer: 1,
    explanation: "The special's cast includes Mark Hamill as Walter Hobbs."
  },
  {
    id: 125,
    category: "Behind the Scenes",
    difficulty: "hard",
    question: "Which studio created most of the film's CGI, apart from the snow?",
    options: ["Rhythm & Hues Studios", "Weta Digital", "Digital Domain", "Industrial Light & Magic"],
    answer: 0,
    explanation: "Apart from snow, most of the CGI in the film was created by Rhythm & Hues Studios."
  },
  {
    id: 126,
    category: "Behind the Scenes",
    difficulty: "medium",
    question: "About how long is Elf?",
    options: ["85 minutes", "97 minutes", "110 minutes", "120 minutes"],
    answer: 1,
    explanation: "Elf has a running time of 97 minutes."
  },
  {
    id: 127,
    category: "Behind the Scenes",
    difficulty: "hard",
    question: "What was the job Will Ferrell held years before SNL, with Chris Kattan as his elf?",
    options: ["Toy store elf", "Christmas tree seller", "Department store greeter", "Mall Santa"],
    answer: 3,
    explanation: "Years before SNL or Elf, Will Ferrell worked as a mall Santa, and Chris Kattan was his elf."
  },
  {
    id: 128,
    category: "Behind the Scenes",
    difficulty: "hard",
    question: "Which scene of Buddy causing chaos at the North Pole was shot but cut from the finished film?",
    options: ["Buddy playing hockey on a frozen pond", "Buddy racing reindeer", "Buddy skiing off a roof", "Buddy baking cookies"],
    answer: 0,
    explanation: "A scene of Buddy playing hockey on a frozen pond was shot but ended up cut."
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

// Number of random questions played per round (drawn from the full bank)
const ROUND_SIZE = 25;

// Play modes
const DIFFICULTY_MODES = ['all', 'easy', 'medium', 'hard'];
const COUNT_OPTIONS = [10, 25, 50, 'all'];
const PLAY_STYLES = ['play', 'study'];
const DEFAULT_COUNT = 25;
const SETTINGS_KEY = 'elfTriviaSettings';

function modeLabel(mode) {
  return mode === 'all' ? 'All' : mode.charAt(0).toUpperCase() + mode.slice(1);
}

function loadSettings() {
  const settings = { mode: 'all', count: DEFAULT_COUNT, style: 'play' };
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null');
    if (saved && DIFFICULTY_MODES.includes(saved.mode)) settings.mode = saved.mode;
    if (saved && COUNT_OPTIONS.includes(saved.count)) settings.count = saved.count;
    if (saved && PLAY_STYLES.includes(saved.style)) settings.style = saved.style;
  } catch (e) { /* storage unavailable: use defaults */ }
  return settings;
}

function saveSettings(mode, count, style) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ mode, count, style }));
  } catch (e) { /* storage unavailable: selection still kept in memory */ }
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
  mode: 'all',
  countChoice: DEFAULT_COUNT,
  lastRound: null,
  playStyle: 'play',
  studying: false,

  init() {
    const saved = loadSettings();
    this.mode = saved.mode;
    this.countChoice = saved.count;
    this.playStyle = saved.style;
    this.questions = [];
    this.render();
    
  },

  render() {
    const appDiv = document.getElementById('app');
    appDiv.innerHTML = this.getHTML();
    const startBtn = document.getElementById('start-btn');
    if (startBtn) {
      startBtn.addEventListener('click', () => this.startQuiz());
    }
  },

  getHTML() {
    const startScreen = !this.started ? this.getStartScreenHTML() : '';
    const studyScreen = this.started && this.studying ? this.getStudyScreenHTML() : '';
    const endScreen = this.started && !this.studying && this.questions.length > 0 && this.currentQuestion === this.questions.length ? this.getEndScreenHTML() : '';
    
    return `
      ${startScreen}
      ${studyScreen}
      ${endScreen}
      ${!startScreen && !studyScreen && !endScreen ? this.getMainScreenHTML() : ''}
    `;
  },

  getPool() {
    return this.mode === 'all' ? [...triviaQuestions] : triviaQuestions.filter(q => q.difficulty === this.mode);
  },

  getEffectiveCount() {
    const poolSize = this.getPool().length;
    if (this.countChoice === 'all') return poolSize;
    return Math.min(this.countChoice, poolSize);
  },

  setMode(mode) {
    if (!DIFFICULTY_MODES.includes(mode)) return;
    this.mode = mode;
    saveSettings(this.mode, this.countChoice, this.playStyle);
    this.render();
  },

  setCount(count) {
    count = count === 'all' ? 'all' : Number(count);
    if (!COUNT_OPTIONS.includes(count)) return;
    this.countChoice = count;
    saveSettings(this.mode, this.countChoice, this.playStyle);
    this.render();
  },

  setPlayStyle(style) {
    if (!PLAY_STYLES.includes(style)) return;
    this.playStyle = style;
    saveSettings(this.mode, this.countChoice, this.playStyle);
    this.render();
  },

  getStartScreenHTML() {
    const pool = this.getPool();
    const poolCategories = [...new Set(pool.map(q => q.category))];
    const effective = this.getEffectiveCount();
    const modeButtons = DIFFICULTY_MODES.map(m => {
      return `<button type="button" class="seg-btn ${this.mode === m ? 'active' : ''}" aria-pressed="${this.mode === m}" data-mode="${m}" onclick="app.setMode('${m}')">${modeLabel(m)}</button>`;
    }).join('');
    const countButtons = COUNT_OPTIONS.map(c => `
            <button type="button" class="seg-btn ${this.countChoice === c ? 'active' : ''}" aria-pressed="${this.countChoice === c}" data-count="${c}" onclick="app.setCount('${c}')">${c === 'all' ? 'All' : c}</button>`).join('');
    const capped = this.countChoice !== 'all' && effective < this.countChoice;
    return `
      <div class="start-screen">
        <h1 style="font-size: 4em; margin-bottom: 30px;">Elf Trivia Challenge</h1>
        <p class="subtitle-text" style="font-size: 1.3em; margin-bottom: 20px;">Test your knowledge of the classic holiday movie!</p>
        <p class="mobile-summary" id="mobile-summary"><strong>${pool.length}</strong> in bank &middot; <strong>${effective}</strong> per round &middot; <strong>${poolCategories.length}</strong> categories</p>
        <div class="stats">
          <div class="stat-box">
            <div class="stat-label">Question Bank</div>
            <div class="stat-value" id="stat-bank">${pool.length}</div>
          </div>
          <div class="stat-box">
            <div class="stat-label">Questions per Round</div>
            <div class="stat-value" id="stat-round">${effective}</div>
          </div>
          <div class="stat-box">
            <div class="stat-label">Categories</div>
            <div class="stat-value" id="stat-categories">${poolCategories.length}</div>
          </div>
        </div>
        <div class="category-chips">
          ${poolCategories.map(c => `<span class="category-chip">${c}</span>`).join('')}
        </div>
        <div class="picker" role="group" aria-label="Mode">
          <div class="picker-label">Mode</div>
          <div class="seg" id="style-picker">
            <button type="button" class="seg-btn ${this.playStyle === 'play' ? 'active' : ''}" aria-pressed="${this.playStyle === 'play'}" data-style="play" onclick="app.setPlayStyle('play')">Play</button>
            <button type="button" class="seg-btn ${this.playStyle === 'study' ? 'active' : ''}" aria-pressed="${this.playStyle === 'study'}" data-style="study" onclick="app.setPlayStyle('study')">Study: Correct Answers Only</button>
          </div>
        </div>
        <div class="picker" role="group" aria-label="Difficulty">
          <div class="picker-label">Difficulty</div>
          <div class="seg" id="mode-picker">${modeButtons}</div>
        </div>
        <div class="picker" role="group" aria-label="Number of questions">
          <div class="picker-label">Questions</div>
          <div class="seg" id="count-picker">${countButtons}</div>
        </div>
        <p class="round-summary" id="round-summary"><strong>${effective} question${effective === 1 ? '' : 's'}</strong> &middot; ${modeLabel(this.mode)} difficulty${capped ? ` (only ${pool.length} ${this.mode} questions available)` : ''}${this.playStyle === 'study' ? ' &middot; Study mode' : ''}</p>
        <button class="btn" id="start-btn">${this.playStyle === 'study' ? 'Start Study' : 'Start Quiz'}</button>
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
        <div class="mode-played" id="mode-played">${this.lastRound ? `${modeLabel(this.lastRound.mode)} difficulty &middot; ${this.questions.length} question${this.questions.length === 1 ? '' : 's'}` : ''}</div>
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
        <button class="btn" id="play-again-btn" onclick="app.playAgain()">Play Again</button>
      </div>
    `;
  },

  getStudyScreenHTML() {
    const question = this.questions[this.currentQuestion];
    const total = this.questions.length;
    const n = this.currentQuestion + 1;
    const progress = (n / total) * 100;
    const isLast = n === total;
    return `
      <div class="container study-screen">
        <div class="mobile-topbar">
          <button type="button" class="exit-btn" aria-label="Exit to title screen" onclick="app.backToTitle()">&larr;</button>
          <span class="mobile-topbar-title">Study</span>
          <span class="mobile-topbar-meta"><span>Q ${n}/${total}</span></span>
        </div>
        <header>
          <h1>Elf Trivia</h1>
          <p class="subtitle" id="study-progress-text">Question ${n} of ${total}</p>
        </header>

        <div class="study-banner"><span class="study-tag">Study mode &middot; Correct answers only &middot; ${modeLabel(this.lastRound ? this.lastRound.mode : this.mode)} difficulty</span></div>

        <div class="progress-bar" role="progressbar" aria-valuemin="1" aria-valuemax="${total}" aria-valuenow="${n}">
          <div class="progress-fill" style="width: ${progress}%"></div>
        </div>

        <div class="category-badge">${question.category}</div>
        ${question.difficulty ? `<div class="category-badge difficulty-badge">${question.difficulty}</div>` : ''}

        <div class="question-card">
          <div class="question">${question.question}</div>
          <div class="study-answer-label">Correct answer</div>
          <div class="options">
            ${question.options.map((option, index) => `
              <button type="button" class="option ${index === question.answer ? 'study-correct' : 'study-dim'}" aria-disabled="true"${index === question.answer ? ' aria-label="Correct answer"' : ''}>
                ${option}
              </button>
            `).join('')}
          </div>
        </div>

        ${question.explanation ? `
        <div class="feedback correct feedback show study-explanation" role="status" aria-live="polite">${question.explanation}</div>` : ''}

        <div class="study-nav">
          <button class="btn btn-secondary" id="study-prev" onclick="app.studyPrev()" ${this.currentQuestion === 0 ? 'disabled' : ''}>&larr; Previous</button>
          ${isLast
            ? `<button class="btn" id="study-next" onclick="app.backToTitle()">Finish</button>`
            : `<button class="btn" id="study-next" onclick="app.studyNext()">Next &rarr;</button>`}
        </div>

        <div class="study-exit">
          <button type="button" class="link-btn" id="study-back" onclick="app.backToTitle()">&larr; Back to Title</button>
        </div>
      </div>
    `;
  },

  getMainScreenHTML() {
    const question = this.questions[this.currentQuestion];
    const progress = ((this.currentQuestion + 1) / this.questions.length) * 100;
    const feedback = this.isAnswered ? this.getFeedbackHTML(question) : '';
    
    return `
      <div class="container quiz-screen">
        <div class="mobile-topbar">
          <button type="button" class="exit-btn" aria-label="Exit to title screen" onclick="app.backToTitle()">&larr;</button>
          <span class="mobile-topbar-title">Elf Trivia</span>
          <span class="mobile-topbar-meta"><span>Q ${this.currentQuestion + 1}/${this.questions.length}</span><span>Score <strong>${this.score}</strong></span></span>
        </div>
        <header>
          <h1>Elf Trivia</h1>
          <p class="subtitle">Question ${this.currentQuestion + 1} of ${this.questions.length}</p>
        </header>
        
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${progress}%"></div>
        </div>
        
        <div class="category-badge">${question.category}</div>
        ${question.difficulty ? `<div class="category-badge difficulty-badge">${question.difficulty}</div>` : ''}
        
        <div class="question-card">
          <div class="question">${question.question}</div>
          <div class="options">
            ${question.options.map((option, index) => `
              <button type="button" class="option ${this.isAnswered && index === question.answer ? 'correct' : ''} ${this.isAnswered && this.selectedAnswer === index && index !== question.answer ? 'incorrect' : ''}" 
                   onclick="app.selectAnswer(${index})"${this.isAnswered ? ' disabled' : ''}>
                ${option}
              </button>
            `).join('')}
          </div>
        </div>
        
        ${feedback}
        
        <div class="answer-actions" style="text-align: center; margin-top: 20px;">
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
      <div class="feedback ${isCorrect ? 'correct' : 'incorrect'} feedback show" role="status" aria-live="polite">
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
    window.scrollTo(0, 0);
    this.isAnswered = false;
    this.selectedAnswer = null;
    this.render();
  },

  playAgain() {
    // Back to the start screen, keeping the last difficulty and count selection
    this.started = false;
    this.studying = false;
    this.questions = [];
    this.currentQuestion = 0;
    this.score = 0;
    this.selectedAnswer = null;
    this.isAnswered = false;
    this.render();
  },

  studyNext() {
    if (!this.studying) return;
    if (this.currentQuestion < this.questions.length - 1) {
      this.currentQuestion++;
      this.render();
      window.scrollTo(0, 0);
    }
  },

  studyPrev() {
    if (!this.studying) return;
    if (this.currentQuestion > 0) {
      this.currentQuestion--;
      this.render();
      window.scrollTo(0, 0);
    }
  },

  backToTitle() {
    this.started = false;
    this.studying = false;
    this.questions = [];
    this.currentQuestion = 0;
    this.score = 0;
    this.selectedAnswer = null;
    this.isAnswered = false;
    this.render();
    window.scrollTo(0, 0);
  },

  startQuiz() {
    this.started = true;
    this.studying = this.playStyle === 'study';
    // Each round: random questions from the selected difficulty pool, capped at the pool size
    this.lastRound = { mode: this.mode, count: this.countChoice };
    this.questions = shuffleArray(this.getPool()).slice(0, this.getEffectiveCount());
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
