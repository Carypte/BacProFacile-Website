const questions = [
    {
        "question": "Qu'est-ce que le merchandising ?",
        "answers": [
            "La gestion des stocks",
            "L'ensemble des techniques de présentation des produits en magasin",
            "La publicité en ligne",
            "La négociation avec les fournisseurs"
        ],
        "correct": 1
    },
    {
        "question": "Qu'est-ce qu'un argumentaire de vente ?",
        "answers": [
            "Une liste de prix",
            "Un document présentant les avantages d'un produit pour convaincre le client",
            "Un contrat de vente",
            "Un bon de commande"
        ],
        "correct": 1
    },
    {
        "question": "Que signifie CAP dans la méthode de vente ?",
        "answers": [
            "Caractéristiques, Avantages, Preuves",
            "Client, Achat, Prix",
            "Commercial, Action, Performance",
            "Catalogue, Article, Produit"
        ],
        "correct": 0
    },
    {
        "question": "Qu'est-ce que la fidélisation client ?",
        "answers": [
            "Attirer de nouveaux clients",
            "Garder les clients existants et les faire revenir",
            "Faire des promotions",
            "Réduire les prix"
        ],
        "correct": 1
    },
    {
        "question": "Qu'est-ce qu'un linéaire en magasin ?",
        "answers": [
            "La caisse enregistreuse",
            "L'espace de présentation des produits sur les rayons",
            "Le stock en réserve",
            "L'entrée du magasin"
        ],
        "correct": 1
    },
    {
        "question": "Qu'est-ce que la marge commerciale ?",
        "answers": [
            "Le chiffre d'affaires total",
            "La différence entre le prix de vente et le prix d'achat",
            "Les charges fixes",
            "Le bénéfice net"
        ],
        "correct": 1
    },
    {
        "question": "Qu'est-ce qu'un devis ?",
        "answers": [
            "Une facture définitive",
            "Un document estimant le coût d'une prestation avant commande",
            "Un bon de livraison",
            "Un contrat signé"
        ],
        "correct": 1
    },
    {
        "question": "Que signifie B2C ?",
        "answers": [
            "Business to Competitor",
            "Business to Client (entreprise vers particulier)",
            "Business to Company",
            "Budget to Cost"
        ],
        "correct": 1
    },
    {
        "question": "Qu'est-ce que la segmentation clientèle ?",
        "answers": [
            "Diviser les produits en catégories",
            "Diviser les clients en groupes selon leurs caractéristiques",
            "Calculer les parts de marché",
            "Organiser les rayons"
        ],
        "correct": 1
    },
    {
        "question": "Qu'est-ce qu'un bon de commande ?",
        "answers": [
            "Un document récapitulant les achats effectués",
            "Un document officialisant une commande auprès d'un fournisseur",
            "Une facture payée",
            "Un devis accepté"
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
