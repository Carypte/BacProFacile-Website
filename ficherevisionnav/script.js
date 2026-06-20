const subjects = [
    {
        name: "Français", icon: "📖", color: "#fbeaf0",
        lessons: [
            { title: "Fiche – La narration et le récit", pdf: "pdfs/fiche_francais_narration.pdf" },
            { title: "Fiche – L'argumentation", pdf: "pdfs/fiche_francais_argumentation.pdf" },
            { title: "Fiche – Les figures de style", pdf: "pdfs/fiche_francais_figures.pdf" },
            { title: "Fiche – Lecture de l'image", pdf: "pdfs/fiche_francais_image.pdf" },
            { title: "Fiche – La lettre formelle", pdf: "pdfs/fiche_francais_lettre.pdf" },
        ]
    },
    {
        name: "Mathématiques", icon: "📐", color: "#e6f1fb",
        lessons: [
            { title: "Fiche – Fonctions numériques", pdf: "pdfs/fiche_maths_fonctions.pdf" },
            { title: "Fiche – Statistiques", pdf: "pdfs/fiche_maths_stats.pdf" },
            { title: "Fiche – Géométrie dans l'espace", pdf: "pdfs/fiche_maths_geometrie.pdf" },
            { title: "Fiche – Suites numériques", pdf: "pdfs/fiche_maths_suites.pdf" },
            { title: "Fiche – Calcul algébrique", pdf: "pdfs/fiche_maths_algebre.pdf" },
        ]
    },
    {
        name: "Histoire-Géographie", icon: "🌍", color: "#faeeda",
        lessons: [
            { title: "Fiche – La France au XXe siècle", pdf: "pdfs/fiche_hg_france.pdf" },
            { title: "Fiche – La mondialisation", pdf: "pdfs/fiche_hg_mondialisation.pdf" },
            { title: "Fiche – Les grandes puissances", pdf: "pdfs/fiche_hg_puissances.pdf" },
            { title: "Fiche – L'Union Européenne", pdf: "pdfs/fiche_hg_europe.pdf" },
        ]
    },
    {
        name: "Électronique", icon: "⚡", color: "#eeedfe",
        lessons: [
            { title: "Fiche – Loi d'Ohm", pdf: "pdfs/fiche_elec_ohm.pdf" },
            { title: "Fiche – Composants", pdf: "pdfs/fiche_elec_composants.pdf" },
            { title: "Fiche – Amplificateurs", pdf: "pdfs/fiche_elec_ampop.pdf" },
            { title: "Fiche – Signaux et filtres", pdf: "pdfs/fiche_elec_filtres.pdf" },
        ]
    },
    {
        name: "Physique-Chimie", icon: "🔬", color: "#faece7",
        lessons: [
            { title: "Fiche – Les forces", pdf: "pdfs/fiche_phys_forces.pdf" },
            { title: "Fiche – Énergie", pdf: "pdfs/fiche_phys_energie.pdf" },
            { title: "Fiche – Optique", pdf: "pdfs/fiche_phys_optique.pdf" },
            { title: "Fiche – Réactions chimiques", pdf: "pdfs/fiche_chimie_reactions.pdf" },
            { title: "Fiche – Solutions et pH", pdf: "pdfs/fiche_chimie_ph.pdf" },
        ]
    },
    {
        name: "Anglais", icon: "💂", color: "#e1f5ee",
        lessons: [
            { title: "Fiche – Les temps", pdf: "pdfs/fiche_ang_temps.pdf" },
            { title: "Fiche – Compréhension écrite", pdf: "pdfs/fiche_ang_comprehension.pdf" },
            { title: "Fiche – Expression orale", pdf: "pdfs/fiche_ang_oral.pdf" },
        ]
    },
    {
        name: "PSE", icon: "🏥", color: "#fcebeb",
        lessons: [
            { title: "Fiche – Premiers secours", pdf: "pdfs/fiche_pse_secours.pdf" },
            { title: "Fiche – Risques professionnels", pdf: "pdfs/fiche_pse_risques.pdf" },
            { title: "Fiche – Environnement de travail", pdf: "pdfs/fiche_pse_environnement.pdf" },
        ]
    },
    {
        name: "Informatique", icon: "💻", color: "#e6f1fb",
        lessons: [
            { title: "Fiche – Algorithmes", pdf: "pdfs/fiche_info_algo.pdf" },
            { title: "Fiche – Réseaux", pdf: "pdfs/fiche_info_reseaux.pdf" },
            { title: "Fiche – Sécurité numérique", pdf: "pdfs/fiche_info_securite.pdf" },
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

    panelTitle.innerHTML = `<span style="font-size:22px">${s.icon}</span> ${s.name} — ${s.lessons.length} fiche${s.lessons.length > 1 ? 's' : ''}`;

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