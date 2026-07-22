// 1. DYNAMIC COMPONENT INTERFACES (Theme, Units, Genders)
document.querySelector('.mode-btn').addEventListener('click', (e) => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    e.target.textContent = isDark ? '🌙' : '☀️';
});

const unitBtn = document.querySelectorAll('.unit-btn');
unitBtn.forEach(btn => {
    btn.addEventListener('click', () => {
        unitBtn.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const isMetric = btn.textContent === 'Metric';
        document.querySelector('label[for="height-input"]').textContent = isMetric ? 'Height (cm)' : 'Height (inches)';
        document.querySelector('label[for="wt-input"]').textContent = isMetric ? 'Weight (kg)' : 'Weight (lbs)';
    });
});

const genderButtons = document.querySelectorAll('.gender-btn');
genderButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        genderButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});


const historyList = document.getElementById('history-list');
let historyData = JSON.parse(localStorage.getItem('vitalityHistory')) || [];

function displayHistory() {
    historyList.innerHTML = historyData.map(item => `
        <li class="history-item">
            <div class = "history_items">
                <strong>${item.bmi} (${item.cat})</strong> 
                <div class="history-items">${item.gen} | H: ${item.h} | W: ${item.w}</div>
            </div>
            <div class="history-items">${item.date}</div>
        </li>
    `).join('');
}

document.getElementById('clear-history-btn').addEventListener('click', () => {
    historyData = [];
    localStorage.removeItem('vitalityHistory');
    displayHistory();
});


displayHistory();


document.querySelector('.bmi-form').addEventListener('submit', (e) => {
    e.preventDefault();

    
    document.getElementById('height-error').textContent = '';
    document.getElementById('wt-error').textContent = '';

    const height = parseFloat(document.getElementById('height-input').value);
    const weight = parseFloat(document.getElementById('wt-input').value);
    const isMetric = document.querySelector('.unit-btn.active').textContent === 'Metric';
    const activeGender = document.querySelector('.gender-btn.active').textContent;

    
    if (height <= 0 || !height) return document.getElementById('height-error').textContent = 'Invalid height entered';
    if (weight <= 0 || !weight) return document.getElementById('wt-error').textContent = 'Invalid weight entered';

    
    let bmi = isMetric ? (weight / ((height / 100) ** 2)) : ((weight / (height ** 2)) * 703);
    bmi = bmi.toFixed(1);

    
    let category = 'Obese';
    if (bmi < 18.5) category = 'Underweight';
    else if (bmi < 25.0) category = 'Normal';
    else if (bmi < 30.0) category = 'Overweight';

    
    document.getElementById('result-bmi').textContent = bmi;
    document.getElementById('result-category').textContent = category;
    document.querySelector('.result-display').style.display = 'block';

    
    historyData.unshift({
        bmi: bmi, cat: category, gen: activeGender,
        h: isMetric ? `${height}cm` : `${height}in`,
        w: isMetric ? `${weight}kg` : `${weight}lbs`,
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
    });

    localStorage.setItem('vitalityHistory', JSON.stringify(historyData));
    displayHistory();
});
