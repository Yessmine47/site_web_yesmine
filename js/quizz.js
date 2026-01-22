// ===== DONNÉES DU QUIZZ =====
const questions = [
    { 
        q: "HTML signifie :", 
        a: ["HyperText Markup Language", "HighText Machine Language", "Hyperlink Text Mode"], 
        r: 0 
    },
    { 
        q: "Quel langage gère le style d'une page web ?", 
        a: ["HTML", "CSS", "JavaScript"], 
        r: 1 
    },
    { 
        q: "JavaScript est :", 
        a: ["Un système de gestion de base de données", "Un langage de programmation", "Un système d'exploitation"], 
        r: 1 
    },
    { 
        q: "Quelle balise HTML est utilisée pour créer un lien ?", 
        a: ["a", "link", "href"], 
        r: 0 
    },
    { 
        q: "CSS signifie :", 
        a: ["Creative Style System", "Cascading Style Sheets", "Computer Style Sheet"], 
        r: 1 
    },
    { 
        q: "Quelle est l'extension d'un fichier JavaScript ?", 
        a: [".js", ".java", ".script"], 
        r: 0 
    },
    { 
        q: "Quelle balise HTML est utilisée pour afficher une image ?", 
        a: ["img", "src", "image"], 
        r: 0 
    },
    { 
        q: "Bootstrap est :", 
        a: ["Un framework CSS", "Un navigateur web", "Un langage de programmation"], 
        r: 0 
    },
    { 
        q: "Quel mot-clé JavaScript déclare une constante ?", 
        a: ["var", "let", "const"], 
        r: 2 
    },
    { 
        q: "PostgreSQL est :", 
        a: ["Un système d'exploitation", "Un système de gestion de base de données", "Un langage de programmation"], 
        r: 1 
    },
    { 
        q: "Comment afficher une alerte en JavaScript ?", 
        a: ["alert()", "prompt()", "log()"], 
        r: 0 
    },
    { 
        q: "Spring Boot est :", 
        a: ["Un framework Java", "Un environnement de développement", "Un système d'exploitation"], 
        r: 0 
    },
    { 
        q: "CAN (Controller Area Network) est :", 
        a: ["Un protocole de communication", "Un langage de programmation", "Un framework web"], 
        r: 0 
    },
    { 
        q: "Ethernet est :", 
        a: ["Un protocole réseau", "Un système de gestion de base de données", "Un compilateur"], 
        r: 0 
    },
    { 
        q: "GitHub sert principalement à :", 
        a: ["Stocker et versionner du code", "Compiler du code", "Exécuter des applications"], 
        r: 0 
    }
];

// ===== VARIABLES GLOBALES =====
const questionContainer = document.getElementById("questions");
const quizForm = document.getElementById("quizForm");
const resultDiv = document.getElementById("result");
const errorMessage = document.getElementById("errorMessage");
const progressBar = document.getElementById("progressBar");
const answeredCount = document.getElementById("answeredCount");

// ===== GÉNÉRATION DES QUESTIONS =====
function generateQuiz() {
    let html = '';
    
    questions.forEach((q, index) => {
        html += `
            <div class="question" id="question-${index}">
                <h3>
                    <span class="question-number">${index + 1}</span>
                    ${q.q}
                </h3>
                <div class="answers">
        `;
        
        q.a.forEach((answer, ansIndex) => {
            html += `
                <label>
                    <input type="radio" name="q${index}" value="${ansIndex}" onchange="updateProgress()">
                    ${answer}
                </label>
            `;
        });
        
        html += `
                </div>
            </div>
        `;
    });
    
    questionContainer.innerHTML = html;
}

// ===== MISE À JOUR DE LA PROGRESSION =====
function updateProgress() {
    let answered = 0;
    
    questions.forEach((q, index) => {
        const answer = document.querySelector(`input[name="q${index}"]:checked`);
        const questionCard = document.getElementById(`question-${index}`);
        
        if (answer) {
            answered++;
            questionCard.classList.add('answered');
            questionCard.classList.remove('error');
        } else {
            questionCard.classList.remove('answered');
        }
    });
    
    // Mise à jour de la barre de progression
    const percentage = (answered / questions.length) * 100;
    progressBar.style.width = percentage + '%';
    answeredCount.textContent = answered;
    
    // Masquer le message d'erreur si toutes les questions sont répondues
    if (answered === questions.length) {
        errorMessage.classList.remove('show');
    }
}

// ===== VALIDATION DU FORMULAIRE =====
function validateForm() {
    let unansweredQuestions = [];
    
    questions.forEach((q, index) => {
        const answer = document.querySelector(`input[name="q${index}"]:checked`);
        const questionCard = document.getElementById(`question-${index}`);
        
        if (!answer) {
            unansweredQuestions.push(index + 1);
            questionCard.classList.add('error');
        } else {
            questionCard.classList.remove('error');
        }
    });
    
    if (unansweredQuestions.length > 0) {
        // Afficher le message d'erreur
        errorMessage.innerHTML = `
            <strong>⚠️ Attention !</strong><br>
            Vous devez répondre à toutes les questions avant de soumettre le quizz.<br>
            Questions non répondues : ${unansweredQuestions.join(', ')}
        `;
        errorMessage.classList.add('show');
        
        // Scroller vers la première question non répondue
        const firstUnanswered = document.getElementById(`question-${unansweredQuestions[0] - 1}`);
        firstUnanswered.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        return false;
    }
    
    errorMessage.classList.remove('show');
    return true;
}

// ===== CALCUL DU SCORE =====
function calculateScore() {
    let score = 0;
    
    questions.forEach((q, index) => {
        const answer = document.querySelector(`input[name="q${index}"]:checked`);
        if (answer && parseInt(answer.value) === q.r) {
            score++;
        }
    });
    
    return score;
}

// ===== AFFICHAGE DU RÉSULTAT =====
function displayResult(score) {
    const percentage = (score / questions.length) * 100;
    let emoji = '';
    let message = '';
    let resultClass = '';
    
    if (percentage >= 90) {
        emoji = '🏆';
        message = 'Excellent ! Vous maîtrisez parfaitement le sujet !';
        resultClass = 'excellent';
    } else if (percentage >= 70) {
        emoji = '🎉';
        message = 'Très bien ! Vous avez de bonnes connaissances !';
        resultClass = 'good';
    } else if (percentage >= 50) {
        emoji = '👍';
        message = 'Bien ! Continuez à apprendre !';
        resultClass = 'average';
    } else {
        emoji = '📚';
        message = 'Il faut encore réviser un peu !';
        resultClass = 'low';
    }
    
    resultDiv.innerHTML = `
        <span class="emoji">${emoji}</span>
        <h2>Résultat du Quizz</h2>
        <div class="score">${score} / ${questions.length}</div>
        <p><strong>${percentage.toFixed(0)}%</strong> de bonnes réponses</p>
        <p>${message}</p>
        <div class="result-actions">
            <button class="btn-retry" onclick="location.reload()">Refaire le Quizz</button>
        </div>
    `;
    
    resultDiv.classList.add('show', resultClass);
    
    // Scroller vers le résultat
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ===== GESTION DE LA SOUMISSION =====
quizForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Valider que toutes les questions sont répondues
    if (!validateForm()) {
        return;
    }
    
    // Calculer et afficher le score
    const score = calculateScore();
    displayResult(score);
    
    // Désactiver le formulaire
    const inputs = quizForm.querySelectorAll('input');
    inputs.forEach(input => input.disabled = true);
    
    // Masquer le bouton de soumission
    const submitBtn = quizForm.querySelector('.quiz-btn');
    submitBtn.style.display = 'none';
});

// ===== INITIALISATION =====
generateQuiz();
updateProgress();