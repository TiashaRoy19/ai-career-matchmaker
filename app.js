const uploadCard = document.getElementById('uploadCard');
const loader = document.getElementById('loader');
const resultCard = document.getElementById('resultCard');
const analyzeBtn = document.getElementById('analyzeBtn');
const resetBtn = document.getElementById('resetBtn');

analyzeBtn.addEventListener('click', () => {
    uploadCard.hidden = true;
    loader.hidden = false;

    setTimeout(() => {
        loader.hidden = true;
        resultCard.hidden = false;
    }, 1400);
});

resetBtn.addEventListener('click', () => {
    resultCard.hidden = true;
    uploadCard.hidden = false;
});
