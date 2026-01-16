document.addEventListener('DOMContentLoaded', function() {
    const ageForm = document.getElementById('ageForm');
    const resultDiv = document.getElementById('result');
    const yearsSpan = document.getElementById('years');
    const monthsSpan = document.getElementById('months');
    const daysSpan = document.getElementById('days');

    ageForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const birthDateInput = document.getElementById('birthDate').value;
        if (!birthDateInput) {
            showError('Please enter a valid birth date.');
            return;
        }

        const birthDate = new Date(birthDateInput);
        const today = new Date();

        if (birthDate > today) {
            showError('Birth date cannot be in the future.');
            return;
        }

        // Calculate age
        let ageYears = today.getFullYear() - birthDate.getFullYear();
        let ageMonths = today.getMonth() - birthDate.getMonth();
        let ageDays = today.getDate() - birthDate.getDate();

        if (ageDays < 0) {
            ageMonths--;
            const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            ageDays += lastMonth.getDate();
        }

        if (ageMonths < 0) {
            ageYears--;
            ageMonths += 12;
        }

        // Animate the result
        animateNumbers(yearsSpan, ageYears);
        animateNumbers(monthsSpan, ageMonths);
        animateNumbers(daysSpan, ageDays);

        resultDiv.classList.remove('hidden');
        resultDiv.style.animation = 'none';
        resultDiv.offsetHeight; // Trigger reflow
        resultDiv.style.animation = 'slideIn 0.5s ease-out';
    });

    function animateNumbers(element, target) {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 20);
    }

    function showError(message) {
        // Simple error display - you could enhance this
        alert(message);
    }
});