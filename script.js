/* =====================================================
            TESOURO MATEMÁTICO
            SCRIPT.JS - PARTE 1
===================================================== */

/* =========================
        ELEMENTOS HTML
========================= */

const home = document.getElementById("home");

const game = document.getElementById("game");

const winScreen = document.getElementById("winScreen");

const loseScreen = document.getElementById("loseScreen");

const startButton =
document.getElementById("startButton");

const restartButton =
document.getElementById("restartButton");

const tryAgainButton =
document.getElementById("tryAgainButton");

const questionText =
document.getElementById("questionText");

const answerButtons =
document.querySelectorAll(".answerButton");

const lifeCount =
document.getElementById("lifeCount");

const coinCount =
document.getElementById("coinCount");

const timerDisplay =
document.getElementById("timer");

const mapProgress =
document.getElementById("mapProgress");

const traveler =
document.getElementById("traveler");

const progressText =
document.getElementById("progressText");

const feedback =
document.getElementById("feedback");

const mascotMessage =
document.getElementById("mascotMessage");

/* =========================
        VARIÁVEIS
========================= */

let lives = 3;

let coins = 0;

let correctAnswers = 0;

let currentQuestion = 0;

let timer;

let timeLeft = 60;


let questions = [];

const totalQuestions = 10;

/* =========================
        PERGUNTAS
========================= */

const questionBank = [

{
question:"Quanto é 25 + 18?",

options:[
"43",
"35",
"53",
"40"
],

answer:"43"

},

{
question:"Quanto é 70 - 35?",

options:[
"45",
"35",
"25",
"55"
],

answer:"35"

},

{
question:"Quanto é 6 × 7?",

options:[
"36",
"42",
"48",
"56"
],

answer:"42"

},

{
question:"Maria tinha R$20 e gastou R$8. Quanto sobrou?",

options:[
"R$10",
"R$12",
"R$15",
"R$18"
],

answer:"R$12"

},

{
question:"1 metro possui quantos centímetros?",

options:[
"10 cm",
"50 cm",
"100 cm",
"1000 cm"
],

answer:"100 cm"

},

{
question:"Quanto é 45 + 27?",

options:[
"62",
"72",
"82",
"52"
],

answer:"72"

},

{
question:"Quanto é 8 × 9?",

options:[
"64",
"72",
"81",
"56"
],

answer:"72"

},

{
question:"Pedro tinha R$50 e comprou um brinquedo de R$32. Quanto sobrou?",

options:[
"R$18",
"R$28",
"R$22",
"R$12"
],

answer:"R$18"

},

{
question:"Uma fita mede 2 metros. Quantos centímetros ela possui?",

options:[
"20 cm",
"200 cm",
"120 cm",
"100 cm"
],

answer:"200 cm"

},

{
question:"Quanto é 100 ÷ 5?",

options:[
"10",
"15",
"20",
"25"
],

answer:"20"

}

];

/* =========================
        COMEÇAR JOGO
========================= */

startButton.addEventListener(
"click",
()=>{

    startGame();

});

function startGame(){

    home.classList.add("hidden");

    game.classList.remove("hidden");

    lives = 3;

    coins = 0;

    correctAnswers = 0;

    currentQuestion = 0;

    timeLeft = 60;

    chooseQuestions();

    updateHUD();

    showQuestion();

    startTimer();

    mascotMessage.innerHTML =
    "Vamos encontrar o tesouro! 🦜";
}
/* =====================================================
            ESCOLHER PERGUNTAS
===================================================== */


function chooseQuestions(){


    questions = [...questionBank]

    .sort(
        ()=>Math.random()-0.5
    )

    .slice(0,totalQuestions);

}

/* =====================================================
            MOSTRAR PERGUNTA
===================================================== */
function showQuestion(){

    let question =

    questions[currentQuestion];

    questionText.innerHTML =

    question.question;

    answerButtons.forEach(

    (button,index)=>{


        button.innerHTML =

        question.options[index];

        button.disabled = false;

        button.classList.remove(

            "correct",

            "wrong"

        );


    });

    feedback.innerHTML = "";

}

/* =====================================================
            BOTÕES DE RESPOSTA
===================================================== */

answerButtons.forEach(

button=>{


    button.addEventListener(

    "click",()=>{


        checkAnswer(

            button.innerHTML

        );


    });


});

/* =====================================================
            VERIFICAR RESPOSTA
===================================================== */

function checkAnswer(selected){

    let question =

    questions[currentQuestion];

    answerButtons.forEach(

    button=>{


        button.disabled = true;

    });

    if(selected === question.answer){

        correctAnswer();

    }

    else{


        wrongAnswer();

    }

}

/* =====================================================
            RESPOSTA CORRETA
===================================================== */

function correctAnswer(){

    correctAnswers++;

    coins += 10;

    coinCount.innerHTML =

    coins;

    feedback.innerHTML =

    "✨ Muito bem! Você ganhou moedas! 🪙";

    feedback.className =

    "correct";

    mascotMessage.innerHTML =

    "Excelente! Continue assim! 🦜";

    updateProgress();

    setTimeout(()=>{

        nextQuestion();

    },1200);

}

/* =====================================================
            RESPOSTA ERRADA
===================================================== */

function wrongAnswer(){

    lives--;

    lifeCount.innerHTML =

    lives;

    feedback.innerHTML =

    "❌ Ops! Resposta errada!";

    feedback.className =

    "wrong";

    mascotMessage.innerHTML =

    "Não desista! Tente novamente! 🦜";

    if(lives <= 0){

        setTimeout(()=>{

            gameOver();

        },1000);

        return;

    }

    setTimeout(()=>{


        nextQuestion();

    },1200);


}

/* =====================================================
            PRÓXIMA PERGUNTA
===================================================== */

function nextQuestion(){

    currentQuestion++;

    if(currentQuestion >= questions.length){


        victory();


        return;


    }

    showQuestion();

}

/* =====================================================
            ATUALIZAR HUD
===================================================== */

function updateHUD(){

    lifeCount.innerHTML =

    lives;

    coinCount.innerHTML =

    coins;

    timerDisplay.innerHTML =

    "01:00";

}

/* =====================================================
            ATUALIZAR MAPA
===================================================== */
function updateProgress(){

    let percent =


    (correctAnswers / totalQuestions)

    *100;

    mapProgress.style.width =

    percent + "%";

    traveler.style.left =

    percent + "%";

    progressText.innerHTML =

    Math.floor(percent)

    + "%";

}
/* =====================================================
            CRONÔMETRO
===================================================== */


function startTimer(){


    clearInterval(timer);



    timer = setInterval(()=>{


        timeLeft--;



        let seconds =

        timeLeft

        .toString()

        .padStart(2,"0");




        timerDisplay.innerHTML =

        "00:" + seconds;

        if(timeLeft <= 0){

            clearInterval(timer);

            gameOver();

        }

    },1000)

}
/* =====================================================
            VITÓRIA
===================================================== */

function victory(){


    clearInterval(timer);


    game.classList.add("hidden");


    winScreen.classList.remove("hidden");

    document.getElementById(

        "finalCoins"

    ).innerHTML = coins;

    document.getElementById(

        "finalCorrect"

    ).innerHTML = correctAnswers;


    let title;



    if(correctAnswers >= 9){


        title =

        "👑 Mestre da Matemática";


    }

    else if(correctAnswers >= 6){


        title =

        "⭐ Caçador de Tesouros";


    }

    else{


        title =

        "🏝️ Aventureiro Iniciante";


    }


    document.getElementById(

        "finalTitle"

    ).innerHTML = title;

    createConfetti();

}

/* =====================================================
            DERROTA
===================================================== */

function gameOver(){

    clearInterval(timer);

    game.classList.add("hidden");

    loseScreen.classList.remove("hidden");

    document.getElementById(

        "loseCoins"

    ).innerHTML = coins;

    document.getElementById(

        "loseCorrect"

    ).innerHTML = correctAnswers;

}

/* =====================================================
            CONFETES
===================================================== */

function createConfetti(){

    const container =

    document.getElementById(

        "confettiContainer"

    );

    container.innerHTML = "";

    for(let i = 0; i < 80; i++){

        let confetti =

        document.createElement(

            "div"

        );


        confetti.className =

        "confetti";

        confetti.style.left =

        Math.random()*100 + "%";

        confetti.style.animationDelay =

        Math.random()*3 + "s";

        container.appendChild(

            confetti

        );

    }

}


/* =====================================================
            REINICIAR
===================================================== */

restartButton.addEventListener(

"click",()=>{

    restartGame();


});

tryAgainButton.addEventListener(

"click",()=>{


    restartGame();


});

function restartGame(){

    winScreen.classList.add(

        "hidden"

    );

    loseScreen.classList.add(

        "hidden"

    );

    home.classList.remove(

        "hidden"

    );

    mapProgress.style.width =

    "0%";

    traveler.style.left =

     "0%";
    progressText.innerHTML =

    "0%";

}

console.log(

"🏝️ Tesouro Matemático iniciado!"

);