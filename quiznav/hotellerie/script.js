const questions = [
    {
        "question": "Qu'est-ce que la mise en place en restauration ?",
        "answers": [
            "Le nettoyage de la cuisine",
            "La préparation de la salle avant le service",
            "La commande des denrées",
            "L'accueil des clients"
        ],
        "correct": 1
    },
    {
        "question": "Que signifie HACCP ?",
        "answers": [
            "Hygiène Alimentaire et Contrôle des Cuisines Professionnelles",
            "Hazard Analysis Critical Control Points (analyse des risques alimentaires)",
            "Haute Autorité de Contrôle des Cuisines Publiques",
            "Hygiène et Assainissement des Cuisines Collectives Professionnelles"
        ],
        "correct": 1
    },
    {
        "question": "Qu'est-ce que la chaîne du froid ?",
        "answers": [
            "Le système de climatisation d'un restaurant",
            "Le maintien continu des aliments à basse température",
            "La commande de produits surgelés",
            "Le stockage des boissons fraîches"
        ],
        "correct": 1
    },
    {
        "question": "Qu'est-ce qu'un couvert en restauration ?",
        "answers": [
            "Une serviette de table",
            "L'ensemble assiette, couverts et verre pour un client",
            "Un plat principal",
            "Le menu du jour"
        ],
        "correct": 1
    },
    {
        "question": "À quelle température doit être conservé un réfrigérateur alimentaire ?",
        "answers": [
            "Entre 0°C et 4°C",
            "Entre 5°C et 10°C",
            "Entre -5°C et 0°C",
            "Entre 10°C et 15°C"
        ],
        "correct": 0
    },
    {
        "question": "Qu'est-ce que le taux d'occupation en hôtellerie ?",
        "answers": [
            "Le nombre d'employés présents",
            "Le pourcentage de chambres occupées par rapport au total disponible",
            "Le chiffre d'affaires journalier",
            "Le nombre de clients par nuit"
        ],
        "correct": 1
    },
    {
        "question": "Que signifie DLC sur un produit alimentaire ?",
        "answers": [
            "Date Limite de Commande",
            "Date Limite de Consommation",
            "Délai de Livraison en Cuisine",
            "Date de Livraison Certifiée"
        ],
        "correct": 1
    },
    {
        "question": "Qu'est-ce que la brigade de cuisine ?",
        "answers": [
            "Un équipement de cuisine professionnel",
            "L'ensemble du personnel travaillant en cuisine",
            "Une technique de découpe",
            "Un type de fourneau"
        ],
        "correct": 1
    },
    {
        "question": "Qu'est-ce que le room service ?",
        "answers": [
            "Le service de nettoyage des chambres",
            "Le service de restauration livré directement en chambre",
            "La réception de l'hôtel",
            "Le service de conciergerie"
        ],
        "correct": 1
    },
    {
        "question": "Qu'est-ce qu'un menu à la carte ?",
        "answers": [
            "Un menu fixe avec entrée, plat et dessert",
            "Un menu où le client choisit librement chaque plat",
            "Un menu du jour à prix fixe",
            "Un menu pour enfants"
        ],
        "correct": 1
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
