let currentSubject = '';
let questions = [];
let currentQuestionIndex = 0;
let score = 0;

// Sample question bank (you can expand to 50+ per subject)
const questionBank = {
  Maths: [
    { question: "Solve for x: 2x + 3 = 7", options: ["x=1","x=2","x=3","x=0"], answer:"x=2" },
    { question: "Factorize: x² + 5x + 6", options:["(x+2)(x+3)","(x+1)(x+6)","(x+3)(x+2)","(x+6)(x+1)"], answer:"(x+2)(x+3)"},
    { question: "Simplify: 5 + 3 × 2", options:["16","11","10","13"], answer:"11"},
    { question: "The sum of angles in a triangle is?", options:["180°","90°","360°","270°"], answer:"180°"},
    { question: "Solve: x/2 = 6", options:["3","12","6","8"], answer:"12"},
    { question: "Find the square root of 81", options:["7","9","8","6"], answer:"9"},
    { question: "If y = 3x + 5 and x = 2, find y", options:["9","11","10","8"], answer:"11"},
    { question: "What is 5²?", options:["10","15","25","20"], answer:"25"},
    { question: "Simplify: 2(3x + 4)", options:["6x+4","6x+8","5x+4","3x+8"], answer:"6x+8"},
    { question: "Solve: 7x = 21", options:["x=2","x=3","x=4","x=7"], answer:"x=3"}
  ],
  English: [
    { question:"Choose the correct plural form: Child", options:["Childs","Children","Childes","Childrens"], answer:"Children"},
    { question:"Identify the verb: She runs fast", options:["She","runs","fast","None"], answer:"runs"},
    { question:"Synonym of 'Happy'", options:["Sad","Joyful","Angry","Tired"], answer:"Joyful"},
    { question:"Antonym of 'Cold'", options:["Hot","Warm","Freezing","Cool"], answer:"Hot"},
    { question:"Fill in the blank: I ___ to school", options:["go","went","gone","going"], answer:"go"},
    { question:"Choose correct sentence", options:["He don't like apples","He doesn't like apples","He do not like apples","He does likes apples"], answer:"He doesn't like apples"},
    { question:"Identify the adjective: The tall man walks", options:["man","walks","tall","The"], answer:"tall"},
    { question:"Correct spelling", options:["Recieve","Receive","Recive","Receeve"], answer:"Receive"},
    { question:"Choose the correct tense: She ____ yesterday", options:["goes","went","gone","going"], answer:"went"},
    { question:"Choose the correct preposition: He is good ___ Maths", options:["at","on","in","for"], answer:"at"}
  ],
  Chemistry: [
    { question:"H2O is?", options:["Water","Oxygen","Hydrogen","Helium"], answer:"Water"},
    { question:"pH of pure water?", options:["7","0","14","1"], answer:"7"},
    { question:"Atomic number represents?", options:["Protons","Neutrons","Electrons","Mass"], answer:"Protons"},
    { question:"NaCl is?", options:["Salt","Sugar","Baking Soda","Vinegar"], answer:"Salt"},
    { question:"HCl is a?", options:["Acid","Base","Salt","Neutral"], answer:"Acid"},
    { question:"NaOH is a?", options:["Base","Acid","Salt","Neutral"], answer:"Base"},
    { question:"CO2 is?", options:["Carbon Dioxide","Oxygen","Hydrogen","Nitrogen"], answer:"Carbon Dioxide"},
    { question:"Symbol for Gold?", options:["Au","Ag","Go","Gd"], answer:"Au"},
    { question:"The study of reactions is called?", options:["Chemistry","Physics","Biology","Geology"], answer:"Chemistry"},
    { question:"Symbol for Sodium?", options:["Na","S","So","Sd"], answer:"Na"}
  ],
  Biology: [
    { question:"Human heart has how many chambers?", options:["2","4","3","5"], answer:"4"},
    { question:"Basic unit of life?", options:["Cell","Atom","Molecule","Organ"], answer:"Cell"},
    { question:"Which organ produces insulin?", options:["Pancreas","Liver","Kidney","Heart"], answer:"Pancreas"},
    { question:"Plants make food by?", options:["Photosynthesis","Respiration","Digestion","Excretion"], answer:"Photosynthesis"},
    { question:"DNA stands for?", options:["Deoxyribonucleic Acid","Ribonucleic Acid","Deoxyribose Acid","None"], answer:"Deoxyribonucleic Acid"},
    { question:"Blood is pumped by?", options:["Heart","Lungs","Kidney","Liver"], answer:"Heart"},
    { question:"Largest organ in human body?", options:["Skin","Liver","Brain","Heart"], answer:"Skin"},
    { question:"Which blood cells fight infection?", options:["White Blood Cells","Red Blood Cells","Platelets","Plasma"], answer:"White Blood Cells"},
    { question:"Humans have how many chromosomes?", options:["46","23","44","48"], answer:"46"},
    { question:"Site of protein synthesis?", options:["Ribosome","Nucleus","Mitochondria","Chloroplast"], answer:"Ribosome"}
  ],
  Physics: [
    { question:"SI unit of force?", options:["Newton","Joule","Watt","Pascal"], answer:"Newton"},
    { question:"Speed = Distance ÷ ?", options:["Time","Mass","Force","Energy"], answer:"Time"},
    { question:"Acceleration measured in?", options:["m/s²","m/s","N","kg"], answer:"m/s²"},
    { question:"Force opposing motion?", options:["Gravity","Friction","Magnetism","Inertia"], answer:"Friction"},
    { question:"Unit of energy?", options:["Joule","Newton","Watt","Pascal"], answer:"Joule"},
    { question:"Light travels fastest in?", options:["Air","Water","Vacuum","Glass"], answer:"Vacuum"},
    { question:"Which is a vector quantity?", options:["Speed","Velocity","Distance","Time"], answer:"Velocity"},
    { question:"1 Newton = ?", options:["1 kg·m/s²","1 kg·m²/s²","1 kg/s²","1 kg·m/s"], answer:"1 kg·m/s²"},
    { question:"g ≈ ?", options:["9.8 m/s²","10 m/s²","9.0 m/s²","9.5 m/s²"], answer:"9.8 m/s²"},
    { question:"Which law explains F=ma?", options:["Newton's First Law","Newton's Second Law","Newton's Third Law","Law of Gravity"], answer:"Newton's Second Law"}
  ]
};

// Pick random question
function generateAIQuestion(subject){
  const subjectQuestions = questionBank[subject];
  const randomIndex = Math.floor(Math.random() * subjectQuestions.length);
  return subjectQuestions[randomIndex];
}

function startQuiz(subject){
  currentSubject = subject;
  currentQuestionIndex = 0;
  score = 0;
  questions = [];

  const usedIndexes = new Set();
  while(questions.length < 10){
    const q = generateAIQuestion(subject);
    const idx = questionBank[subject].indexOf(q);
    if(!usedIndexes.has(idx)){
      questions.push(q);
      usedIndexes.add(idx);
    }
  }

  document.getElementById('home').classList.add('hidden');
  document.getElementById('quiz').classList.remove('hidden');
  document.getElementById('quiz-subject').innerText = `Subject: ${subject}`;
  showQuestion();
}

function showQuestion(){
  const q = questions[currentQuestionIndex];
  const container = document.getElementById('question-container');
  container.innerHTML = `<h3>Q${currentQuestionIndex+1}: ${q.question}</h3>`;
  q.options.forEach(opt=>{
    const btn = document.createElement('button');
    btn.classList.add('option-btn');
    btn.innerText = opt;
    btn.onclick = ()=> selectAnswer(opt);
    container.appendChild(btn);
  });
}

function selectAnswer(selected){
  if(selected === questions[currentQuestionIndex].answer){
    score++;
  }
  nextQuestion();
}

function nextQuestion(){
  currentQuestionIndex++;
  if(currentQuestionIndex < questions.length){
    showQuestion();
  } else {
    showResult();
  }
}

function showResult(){
  document.getElementById('quiz').classList.add('hidden');
  document.getElementById('result').classList.remove('hidden');
  document.getElementById('score').innerText = `${score} / ${questions.length}`;
}

function restartQuiz(){
  document.getElementById('result').classList.add('hidden');
  document.getElementById('home').classList.remove('hidden');
}