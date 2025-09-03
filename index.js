const welcomeScreen = document.getElementById("welcomeScreen");
const quizArea = document.getElementById("quizArea");
const resultScreen = document.getElementById("resultScreen");
const timerText = document.getElementById("timer")

const levels = [
    '₹ 1,000,000',
    '₹ 5,00,000',
    '₹ 2,50,000',
    '₹ 1,25,000',
    '₹ 64,000',
    '₹ 32,000',
    '₹ 16,000',
    '₹ 8,000',
    '₹ 4,000',
    '₹ 2,000',
    '₹ 1,000',
    '₹ 500',
    '₹ 300',
    '₹ 200',
    '₹ 100'  
];
 
 const questions = [
  {
    question: "What is the capital of India?",
    options: ["Mumbai", "Delhi", "Kolkata", "Chennai"],
    answer: 2  // Delhi is option 2
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: 2  // Mars is option 2
  },
  {
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["William Wordsworth", "William Shakespeare", "Charles Dickens", "Mark Twain"],
    answer: 2  // William Shakespeare is option 2
  },
  {
    question: "Which is the largest mammal?",
    options: ["Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
    answer: 2  // Blue Whale is option 2
  },
  {
    question: "Which is the smallest prime number?",
    options: ["0", "1", "2", "3"],
    answer: 3  // 2 is option 3
  },
  {
    question: "What is the chemical symbol for Gold?",
    options: ["Au", "Ag", "Gd", "Go"],
    answer: 1  // Au is option 1
  },
  {
    question: "Which language is used for web apps?",
    options: ["Python", "JavaScript", "C++", "Java"],
    answer: 2  // JavaScript is option 2
  },
  {
    question: "Which country gifted the Statue of Liberty to the USA?",
    options: ["France", "England", "Germany", "Italy"],
    answer: 1  // France is option 1
  },
  {
    question: "What is the square root of 144?",
    options: ["10", "11", "12", "14"],
    answer: 3  // 12 is option 3
  },
  {
    question: "Which is the fastest land animal?",
    options: ["Lion", "Cheetah", "Tiger", "Leopard"],
    answer: 2 // Cheetah is option 2
  },
  {
    question: "Which gas do plants absorb from the atmosphere?",
    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
    answer: 2  // Carbon Dioxide is option 2
},
{
    question: "What is the hardest natural substance on Earth?",
    options: ["Gold", "Iron", "Diamond", "Platinum"],
    answer: 3 // Diamond is option 3
},
{
    question: "Who painted the Mona Lisa?",
    options: ["Pablo Picasso", "Vincent Van Gogh", "Leonardo da Vinci", "Michelangelo"],
    answer: 3  // Leonardo da Vinci is option 3
},
{
    question: "Which element has the atomic number 1?",
    options: ["Helium", "Hydrogen", "Oxygen", "Carbon"],
    answer: 2  // Hydrogen is option 2
},
{
    question: "Which is the longest river in the world?",
    options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
    answer: 2  // Nile is opt
}
];

let currentLevelIndex = levels.length-1;
let currentQuestionIndex = 0;
let winningAmount =  "₹ 0";
let timeInterval=30;
let interval;


function startGame(){
    const username = document.getElementById("username").value;
    const error = document.getElementById("usernameError");

    if(username.trim() === ""){
        error.innerHTML = "Please enter username";
        return;
    }
    error.innerHTML = "";
    welcomeScreen.classList.add("hide");
    quizArea.classList.remove("hide");
    loadLevels()
    loadQuestion();
}

 function loadLevels() {
   const levelList = document.getElementById("levelList");
   levelList.innerHTML = "";
   levels.forEach((level, index) =>{
    const levelDiv = document.createElement("li");
    levelDiv.classList.add("level");
    levelDiv.innerHTML= `
      <span class="levelNumber">${levels.length-index}</span>
      <span class="levelAmount">${level}</span>
    `;
    if(currentLevelIndex === index){
        levelDiv.classList.add("active");
    }
    levelList.appendChild(levelDiv);
   })
 }


function loadQuestion(){
    const questionStatement = document.getElementById("questionStatement")
    const answers = document.getElementById("answers");
    answers.innerHTML = "";

    const currentQuestion = questions[currentQuestionIndex];

    questionStatement.innerHTML = currentQuestion.question;
    currentQuestion.options.forEach((option,index)=>{
        const answerDiv = document.createElement("div");
        answerDiv.classList.add("answer");
        answerDiv.innerHTML = option;
        answerDiv.setAttribute("onclick", `checkAnswer(${index+1})`)
        answers.appendChild(answerDiv);
    })

   timeInterval=30;
   interval =setInterval(timer,1000)

}

function timer(){

      if(timeInterval <= 0){
        clearInterval(interval);
        manageResult();
      }
      timerText.innerHTML=timeInterval;
      timeInterval--;
    }

function checkAnswer(option){
    clearInterval(interval);
    const currentQuestion = questions[currentQuestionIndex];
    const priceMoney = document.getElementById("priceMoney");
    const message = document.getElementById("message");

    if(option !== currentQuestion.answer){
        manageResult(false);
        return;
    }

    currentQuestionIndex++;
    winningAmount=levels[currentLevelIndex];
    currentLevelIndex--;
    clearInterval(interval);
    if(currentLevelIndex < 0){
       manageResult(true);
       return;
    }
    loadLevels();
    loadQuestion();

}


function manageResult(userWon = false){
  const priceMoney = document.getElementById("priceMoney");
  const message = document.getElementById("message");
  if(userWon){
    priceMoney.innerHTML = `You won : ${winningAmount}` ;
    message.innerHTML="COngratulations";
    quizArea.classList.add("hide");
    resultScreen.classList.remove("hide");
    return;
  }
   priceMoney.innerHTML = `You won : ${winningAmount}` ;
   message.innerHTML="COngratulations"
   quizArea.classList.add("hide");
   resultScreen.classList.remove("hide");
}