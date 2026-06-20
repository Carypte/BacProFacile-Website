const subjects = [
    {
        name: "Français", icon: "📖", color: "#fbeaf0",
        lessons: [
            { title: "La narration et le récit", pdf: "pdfs/francais_narration.pdf" },
            { title: "L'argumentation", pdf: "pdfs/francais_argumentation.pdf" },
            { title: "Les figures de style", pdf: "pdfs/francais_figures_style.pdf" },
            { title: "Lecture de l'image", pdf: "pdfs/francais_image.pdf" },
            { title: "Expression écrite – la lettre", pdf: "pdfs/francais_lettre.pdf" },
        ]
    },
    {
        name: "Mathématiques", icon: "📐", color: "#e6f1fb",
        lessons: [
            { title: "Fonctions numériques", pdf: "pdfs/maths_fonctions.pdf" },
            { title: "Statistiques et probabilités", pdf: "pdfs/maths_stats.pdf" },
            { title: "Géométrie dans l'espace", pdf: "pdfs/maths_geometrie.pdf" },
            { title: "Suites numériques", pdf: "pdfs/maths_suites.pdf" },
            { title: "Calcul algébrique", pdf: "pdfs/maths_algebre.pdf" },
        ]
    },
    {
        name: "Histoire-Géographie", icon: "🌍", color: "#faeeda",
        lessons: [
            { title: "La France au XXe siècle", pdf: "pdfs/hg_france_xxe.pdf" },
            { title: "La mondialisation", pdf: "pdfs/hg_mondialisation.pdf" },
            { title: "Les grandes puissances", pdf: "pdfs/hg_puissances.pdf" },
            { title: "Aménagement du territoire", pdf: "pdfs/hg_amenagement.pdf" },
            { title: "L'Union Européenne", pdf: "pdfs/hg_europe.pdf" },
        ]
    },
    {
        name: "Électronique", icon: "⚡", color: "#eeedfe",
        lessons: [
            { title: "Loi d'Ohm et circuits", pdf: "pdfs/elec_ohm.pdf" },
            { title: "Composants électroniques", pdf: "pdfs/elec_composants.pdf" },
            { title: "Amplificateurs opérationnels", pdf: "pdfs/elec_ampop.pdf" },
            { title: "Signaux et filtres", pdf: "pdfs/elec_filtres.pdf" },
        ]
    },
    {
        name: "Physique-Chimie", icon: "🔬", color: "#faece7",
        lessons: [
            { title: "Mécanique – les forces", pdf: "pdfs/phys_forces.pdf" },
            { title: "Énergie et transferts", pdf: "pdfs/phys_energie.pdf" },
            { title: "Optique géométrique", pdf: "pdfs/phys_optique.pdf" },
            { title: "Réactions chimiques", pdf: "pdfs/chimie_reactions.pdf" },
            { title: "Solutions et pH", pdf: "pdfs/chimie_ph.pdf" },
        ]
    },
    {
        name: "Anglais", icon: "💂", color: "#e1f5ee",
        lessons: [
            { title: "Grammaire – les temps", pdf: "pdfs/ang_temps.pdf" },
            { title: "Vocabulaire professionnel", pdf: "pdfs/ang_vocab_pro.pdf" },
            { title: "Compréhension écrite", pdf: "pdfs/ang_comprehension.pdf" },
            { title: "Expression orale", pdf: "pdfs/ang_oral.pdf" },
        ]
    },
    {
        name: "PSE", icon: "🏥", color: "#fcebeb",
        lessons: [
            { title: "Risques professionnels", pdf: "pdfs/pse_risques.pdf" },
            { title: "Environnement de travail", pdf: "pdfs/pse_environnement.pdf" },
        ]
    },
    {
        name: "Informatique", icon: "💻", color: "#e6f1fb",
        lessons: [
            { title: "Algorithmes de base", pdf: "pdfs/info_algo.pdf" },
            { title: "Réseaux informatiques", pdf: "pdfs/info_reseaux.pdf" },
            { title: "Sécurité numérique", pdf: "pdfs/info_securite.pdf" },
        ]
    },
];

let active = null;
const grid = document.getElementById('grid');
const panel = document.getElementById('panel');
const panelTitle = document.getElementById('panel-title');
const lessonsList = document.getElementById('lessons-list');

subjects.forEach((s, i) => {
    const card = document.createElement('div');
    card.className = 'subject-card';
    card.innerHTML = `
        <div class="subject-icon" style="background:${s.color}">${s.icon}</div>
        <p>${s.name}</p>
    `;
    card.addEventListener('click', () => toggleSubject(i, card, s));
    grid.appendChild(card);
});

function toggleSubject(i, card, s) {
    const cards = [...document.querySelectorAll('.subject-card')];

    if (active === i) {
        active = null;
        cards.forEach(c => c.classList.remove('active'));
        panel.classList.remove('open');
        return;
    }

    active = i;
    cards.forEach(c => c.classList.remove('active'));
    card.classList.add('active');

    panelTitle.innerHTML = `<span style="font-size:22px">${s.icon}</span> ${s.name} — ${s.lessons.length} leçon${s.lessons.length > 1 ? 's' : ''}`;

    lessonsList.innerHTML = '';
    s.lessons.forEach((l, j) => {
        const div = document.createElement('div');
        div.className = 'lesson-item';
        div.innerHTML = `
            <div class="lesson-left">
                <div class="lesson-num">${j + 1}</div>
                <span class="lesson-name">${l.title}</span>
            </div>
            <button class="pdf-btn">📄 Ouvrir PDF</button>
        `;
        div.querySelector('.pdf-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            window.open(l.pdf, '_blank');
        });
        lessonsList.appendChild(div);
    });

    panel.classList.add('open');
    setTimeout(() => {
        panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
}