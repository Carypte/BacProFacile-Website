const subjects = [
    {
        name: "Français", icon: "📖", color: "#fbeaf0",
        lessons: [
            { title: "Bac – Français", annee: "2023", pdf: "pdfs/bac_francais_2023.pdf" },
            { title: "Bac – Français", annee: "2022", pdf: "pdfs/bac_francais_2022.pdf" },
            { title: "Bac – Français", annee: "2021", pdf: "pdfs/bac_francais_2021.pdf" },
            { title: "Bac – Français", annee: "2019", pdf: "pdfs/bac_francais_2019.pdf" },
        ]
    },
    {
        name: "Histoire-Géographie", icon: "🌍", color: "#faeeda",
        lessons: [
            { title: "Bac – Histoire-Géographie", annee: "2023", pdf: "pdfs/bac_hg_2023.pdf" },
            { title: "Bac – Histoire-Géographie", annee: "2022", pdf: "pdfs/bac_hg_2022.pdf" },
            { title: "Bac – Histoire-Géographie", annee: "2021", pdf: "pdfs/bac_hg_2021.pdf" },
            { title: "Bac – Histoire-Géographie", annee: "2019", pdf: "pdfs/bac_hg_2019.pdf" },
        ]
    },
    {
        name: "Economie Gestion", icon: "💰", color: "#e1f5ee",
        lessons: [
            { title: "Bac – Economie Gestion", annee: "2023", pdf: "pdfs/bac_eco_2023.pdf" },
            { title: "Bac – Economie Gestion", annee: "2022", pdf: "pdfs/bac_eco_2022.pdf" },
            { title: "Bac – Economie Gestion", annee: "2021", pdf: "pdfs/bac_eco_2021.pdf" },
            { title: "Bac – Economie Gestion", annee: "2019", pdf: "pdfs/bac_eco_2019.pdf" },
        ]
    },
    {
        name: "PSE", icon: "🏥", color: "#fcebeb",
        lessons: [
            { title: "Bac – PSE", annee: "2023", pdf: "pdfs/bac_pse_2023.pdf" },
            { title: "Bac – PSE", annee: "2022", pdf: "pdfs/bac_pse_2022.pdf" },
            { title: "Bac – PSE", annee: "2021", pdf: "pdfs/bac_pse_2021.pdf" },
            { title: "Bac – PSE", annee: "2019", pdf: "pdfs/bac_pse_2019.pdf" },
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

    panelTitle.innerHTML = `<span style="font-size:22px">${s.icon}</span> ${s.name} — ${s.lessons.length} annales${s.lessons.length > 1 ? 's' : ''}`;

    lessonsList.innerHTML = '';
    s.lessons.forEach((l, j) => {
        const div = document.createElement('div');
        div.className = 'lesson-item';
        div.innerHTML = `
            <div class="lesson-left">
                <div class="lesson-num">${j + 1}</div>
                <span class="lesson-name">${l.title}</span>
            </div>
            <div class="lesson-right">
                <span class="annee-badge">📅 ${l.annee}</span>
                <button class="pdf-btn">📄 Ouvrir PDF</button>
            </div>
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