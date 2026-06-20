const questions = [
    {
        "question": "En quelle année a débuté la Première Guerre mondiale ?",
        "answers": [
            "1912",
            "1914",
            "1916",
            "1918"
        ],
        "correct": 1
    },
    {
        "question": "Qu'est-ce que la mondialisation ?",
        "answers": [
            "L'unification politique des pays",
            "L'intégration économique mondiale",
            "La création d'une monnaie unique",
            "La disparition des frontières"
        ],
        "correct": 1
    },
    {
        "question": "Quel pays est le plus peuplé du monde ?",
        "answers": [
            "États-Unis",
            "Inde",
            "Chine",
            "Russie"
        ],
        "correct": 1
    },
    {
        "question": "En quelle année a été créée l'Union Européenne ?",
        "answers": [
            "1957",
            "1973",
            "1993",
            "2004"
        ],
        "correct": 2
    },
    {
        "question": "Qu'est-ce qu'une métropole ?",
        "answers": [
            "Un village rural",
            "Une grande ville dominant une région",
            "Une zone industrielle",
            "Un port maritime"
        ],
        "correct": 1
    },
    {
        "question": "Quand s'est terminée la Seconde Guerre mondiale ?",
        "answers": [
            "1943",
            "1944",
            "1945",
            "1946"
        ],
        "correct": 2
    },
    {
        "question": "Quel est le continent le plus peuplé du monde ?",
        "answers": [
            "Amérique",
            "Europe",
            "Afrique",
            "Asie"
        ],
        "correct": 3
    }
];

let current = 0, score = 0, userAnswers = [];

const questionText = document.getElementById('question-text');
const answersGrid = document.getElementById('answers-grid');
const progressText = document.getElementById('progress-text');
const progressBar = document.getElementById('progress-bar');
const screenQuiz = document.getElementById('screen-quiz');
const screenResults = document.getElementById('screen-results');
const scoreCircle = document.getElementById('score-circle');
const resultTitle = document.getElementById('result-title');
const resultSubtitle = document.getElementById('result-subtitle');
const corrections = document.getElementById('corrections');
const retryBtn = document.getElementById('retry-btn');

function loadQuestion() {
    const q = questions[current];
    progressText.textContent = `Question ${current + 1} / ${questions.length}`;
    progressBar.style.width = `${(current / questions.length) * 100}%`;
    questionText.textContent = q.question;
    answersGrid.innerHTML = '';
    q.answers.forEach((answer, i) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer;
        btn.addEventListener('click', () => selectAnswer(i, btn));
        answersGrid.appendChild(btn);
    });
}

function selectAnswer(index, btn) {
    const q = questions[current];
    const allBtns = answersGrid.querySelectorAll('.answer-btn');
    allBtns.forEach(b => b.disabled = true);
    userAnswers.push(index);
    if (index === q.correct) { btn.classList.add('correct'); score++; }
    else { btn.classList.add('wrong'); allBtns[q.correct].classList.add('correct'); }
    setTimeout(() => {
        current++;
        if (current < questions.length) loadQuestion();
        else showResults();
    }, 1200);
}

function showResults() {
    progressBar.style.width = '100%';
    screenQuiz.style.display = 'none';
    screenResults.style.display = 'block';
    scoreCircle.textContent = `${score}/${questions.length}`;
    const percent = (score / questions.length) * 100;
    if (percent === 100) { resultTitle.textContent = '🎉 Parfait !'; resultSubtitle.textContent = 'Toutes les réponses sont correctes, bravo !'; }
    else if (percent >= 60) { resultTitle.textContent = '👍 Bien joué !'; resultSubtitle.textContent = 'Encore un peu de travail et tu seras au top !'; }
    else { resultTitle.textContent = '📖 Continue à réviser !'; resultSubtitle.textContent = 'Relis ton cours et réessaie, tu vas y arriver !'; }
    corrections.innerHTML = '';
    questions.forEach((q, i) => {
        const ok = userAnswers[i] === q.correct;
        const div = document.createElement('div');
        div.className = `correction-item ${ok ? 'ok' : 'ko'}`;
        div.innerHTML = `
            <div class="c-question">${ok ? '✅' : '❌'} ${q.question}</div>
            ${!ok ? `<div class="c-your">Ta réponse : ${q.answers[userAnswers[i]]}</div>` : ''}
            <div class="c-good">Bonne réponse : ${q.answers[q.correct]}</div>
        `;
        corrections.appendChild(div);
    });
}

retryBtn.addEventListener('click', () => {
    current = 0; score = 0; userAnswers = [];
    screenResults.style.display = 'none';
    screenQuiz.style.display = 'block';
    loadQuestion();
});

loadQuestion();
