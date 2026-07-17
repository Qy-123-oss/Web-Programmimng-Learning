document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('surveyForm');
    const thankYouMessage = document.getElementById('thankYouMessage');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const answers = {};

        for (const [key, value] of formData.entries()) {
            if (key === 'frameworks') {
                if (!answers[key]) {
                    answers[key] = [];
                }
                answers[key].push(value);
            } else {
                answers[key] = value;
            }
        }

        // Store answers in local storage
        const storedAnswers = JSON.parse(localStorage.getItem('surveyAnswers')) || [];
        storedAnswers.push(answers);
        localStorage.setItem('surveyAnswers', JSON.stringify(storedAnswers));

        // Show thank you message and hide form
        form.style.display = 'none';
        thankYouMessage.style.display = 'block';
    });
});
