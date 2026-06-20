const questions = [
    {
        "question": "Qu'est-ce que la maintenance préventive ?",
        "answers": [
            "Réparer après une panne",
            "Intervenir avant qu'une panne survienne",
            "Remplacer tout le matériel",
            "Acheter de nouveaux équipements"
        ],
        "correct": 1
    },
    {
        "question": "Qu'est-ce que la maintenance corrective ?",
        "answers": [
            "Entretien régulier planifié",
            "Intervention après une panne ou défaillance",
            "Vérification annuelle",
            "Nettoyage des machines"
        ],
        "correct": 1
    },
    {
        "question": "Que signifie GMAO ?",
        "answers": [
            "Gestion de la Maintenance Assistée par Ordinateur",
            "Gestion des Matériaux et des Outils",
            "Guide de Maintenance des Ateliers Ouverts",
            "Gestion Manuelle des Appareils et Outillage"
        ],
        "correct": 0
    },
    {
        "question": "Qu'est-ce qu'un plan de maintenance ?",
        "answers": [
            "Un document listant les équipements à acheter",
            "Un document planifiant les opérations d'entretien à réaliser",
            "Un contrat avec un prestataire",
            "Une liste de pièces de rechange"
        ],
        "correct": 1
    },
    {
        "question": "Que signifie MTBf ?",
        "answers": [
            "Méthode de Travail en Bonne forme",
            "Mean Time Between Failures (durée moyenne entre pannes)",
            "Maintenance Totale des Bâtiments en France",
            "Mise en Temps de Bon Fonctionnement"
        ],
        "correct": 1
    },
    {
        "question": "Qu'est-ce qu'un ordre de travail ?",
        "answers": [
            "Un document autorisant et décrivant une intervention de maintenance",
            "Une facture de réparation",
            "Un bon de commande de pièces",
            "Un rapport de panne"
        ],
        "correct": 0
    },
    {
        "question": "Que signifie TPM ?",
        "answers": [
            "Travaux de Petite Maintenance",
            "Total Productive Maintenance",
            "Technique de Prévention des Machines",
            "Temps de Production Maximale"
        ],
        "correct": 1
    },
    {
        "question": "Qu'est-ce qu'un diagnostic de panne ?",
        "answers": [
            "Remplacer les pièces défectueuses",
            "Identifier la cause d'une défaillance",
            "Nettoyer les machines",
            "Commander des pièces"
        ],
        "correct": 1
    },
    {
        "question": "Qu'est-ce que la lubrification ?",
        "answers": [
            "Nettoyer une pièce avec de l'eau",
            "Appliquer un produit pour réduire les frottements",
            "Repeindre une machine",
            "Changer un filtre à air"
        ],
        "correct": 1
    },
    {
        "question": "Que signifie EPI dans le contexte maintenance ?",
        "answers": [
            "Équipement de Protection Individuelle",
            "Entretien Préventif d'Installation",
            "Évaluation des Pannes Industrielles",
            "Équipe de Performance Interne"
        ],
        "correct": 0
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
