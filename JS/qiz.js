    // Quiz Data extracted from the fruit_classification_answers.md document
        const quizData = [
            {
                question: "နေကြာစေ့သည် အသီးခြောက်သီးဖြစ်သည်။",
                answer: "True", // မှန်
                explanation: "နေကြာသီး (နေကြာစေ့) သည် ရုက္ခဗေဒအရ **Achene** ခေါ်သော အစေ့တစ်ခုတည်းပါဝင်ပြီး မာကျောသော အခွံပါသည့် **အသီးခြောက်** အမျိုးအစားဖြစ်ပါသည်။"
            },
            {
                question: "တစ်ပွင့်တစ်သီးတွင် ကပ်စေးနှဲသီးပါဝင်သည်။",
                answer: "False", // မှား
                explanation: "ကပ်စေးနှဲသီး (*Xanthium*) ၏ အခွံမာ (burr) အတွင်းတွင် အစေ့နှစ်စေ့ပါဝင်သော **Achene** အသီးငယ်နှစ်လုံးပါဝင်ပါသည်။ ထို့ကြောင့် ၎င်းကို 'တစ်ပွင့်သီး' (အစေ့တစ်ခုတည်းပါဝင်သော အသီး) ဟု တိတိကျကျ သတ်မှတ်၍ မရပါ။"
            },
            {
                question: "ပဒုမ္မာကြာခွက်သည် ပွင့်ပေါင်းသီးဖြစ်သည်။",
                answer: "False", // မှား
                explanation: "ပဒုမ္မာကြာခွက် (Lotus Receptacle) သည် **ကြာပန်းတစ်ပွင့်တည်း**မှ သီးခြားစီရှိသော သားအိမ် (carpels) များစွာ စုစည်းဖြစ်ပေါ်လာခြင်းကြောင့် **Aggregate Fruit (ပွင့်ဆိုင်သီး/အစုလိုက်သီး)** အမျိုးအစား ဖြစ်ပါသည်။"
            },
             {
                question: "အသီးခြောက်သီးများတွင် ကြက်မောက်သီးလည်းပါဝင်သည်။",
                answer: "False", // မှား
                explanation: " ကြက်မောက်သီးသည် ရုက္ခဗေဒအရ **Nephelium lappaceum ** ခေါ်သော အစေ့တစ်ခုတည်းပါဝင်ပြီး မာကျောသော အခွံပါသည့် **အသီးခြောက်** အမျိုးအစားဖြစ်ပါသည်။"
            },
            {
                question: "ရုံးပတီသီးသည် အခွံများအက်ကွဲသော အသီးမျိုးဖြစ်သည်။",
                answer: "True", // မှန်
                explanation: " ရုံးပတီသီးသည် ရုက္ခဗေဒအရ **Capsule** ခေါ်သော အစေ့များစွာပါဝင်ပြီး အသီးရင့်လာတဲ့အခါ အလိုအလျောက် အက်ကွဲပြီး အစေ့တွေကို ဖြန့်ကျက်ပေးတဲ့ အသီးခြောက် (Dry Dehiscent Fruit) အမျိုးအစားဖြစ်ပါသည်"
            },
        ];

        let currentQuestionIndex = 0;
        let score = 0;
        let isAnswered = false;

        // DOM elements
        const questionText = document.getElementById('question-text');
        const scoreElement = document.getElementById('score');
        const progressElement = document.getElementById('progress');
        const answerButtons = document.getElementById('answer-buttons');
        const feedbackArea = document.getElementById('feedback-area');
        const feedbackText = document.getElementById('feedback-text');
        const explanationText = document.getElementById('explanation-text');
        const nextButton = document.getElementById('next-button');
        const resultScreen = document.getElementById('result-screen');
        const finalScore = document.getElementById('final-score');
        const quizContainer = document.getElementById('quiz-container');
        const restartButton = document.getElementById('restart-button');
        const correctSound = document.getElementById('correctSound');
        const wrongSound = document.getElementById('wrongSound');
        const review = document.getElementById('review');

        
        // --- Initialization and Core Logic ---

        /**
         * Loads the current question onto the screen.
         */
        function loadQuestion() {
            // console.log("currentQuestionIndex - ",currentQuestionIndex);
            // console.log("quizData.length - ",quizData.length);

            
            if (currentQuestionIndex >= quizData.length) {
                showResults();

                return;
            }

            isAnswered = false;
            
            // Reset UI
            review.classList.add('hidden')
            feedbackArea.classList.add('hidden');
            feedbackArea.classList.remove('correct-feedback', 'incorrect-feedback'); // Clear feedback styling
            nextButton.classList.add('hidden');
            answerButtons.classList.remove('hidden');
            resultScreen.classList.add('hidden');
            quizContainer.classList.remove('hidden');
            // finalScore.innerHTML = "";

            // Enable buttons and remove feedback styling
            Array.from(answerButtons.children).forEach(button => {
                button.disabled = false;
                
                // Clear state classes
                button.classList.remove('btn-disabled', 'btn-correct-highlight', 'btn-incorrect-highlight');

                // Re-apply base classes
                if (button.dataset.answer === 'True') {
                    button.classList.add('btn-true');
                    button.classList.remove('btn-false');
                } else {
                    button.classList.add('btn-false');
                    button.classList.remove('btn-true');
                }
            });

            // Set question and progress
            const currentQ = quizData[currentQuestionIndex];
            questionText.innerHTML = currentQ.question;
            progressElement.textContent = `မေးခွန်း: ${currentQuestionIndex + 1} / ${quizData.length}`;
            scoreElement.textContent = `ရမှတ်: ${score}`;
        }

        /**
         * Handles user click on a True/False button.
         * @param {Event} event - The click event.
         */
        function handleAnswer(event) {
            if (isAnswered) return;
            isAnswered = true;

            const selectedAnswer = event.target.dataset.answer;
            const currentQ = quizData[currentQuestionIndex];
            const isCorrect = selectedAnswer === currentQ.answer;

            // Display feedback
            feedbackArea.classList.remove('hidden');
            explanationText.innerHTML = currentQ.explanation;
            
            // Disable all buttons and show Next button
            Array.from(answerButtons.children).forEach(button => {
                button.disabled = true;
                button.classList.add('btn-disabled'); // Apply disabled state
                button.classList.remove('btn-true', 'btn-false'); // Remove default colors
            });
            nextButton.classList.remove('hidden');

            // Apply styling based on correctness
            if (isCorrect) {
                correctSound.play();
                score++;
                feedbackText.textContent = "မှန်ကန်ပါတယ်!";
                
                // Set correct feedback styling
                feedbackArea.classList.remove('incorrect-feedback');
                feedbackArea.classList.add('correct-feedback');
                
                // Highlight the selected (correct) button
                event.target.classList.add('btn-correct-highlight');
                event.target.classList.remove('btn-disabled'); 
            } else {
                wrongSound.play();
                feedbackText.textContent = "မှားယွင်းသွားပါတယ်...";
                
                // Set incorrect feedback styling
                feedbackArea.classList.remove('correct-feedback');
                feedbackArea.classList.add('incorrect-feedback');
                
                // Highlight the selected (incorrect) button
                event.target.classList.add('btn-incorrect-highlight');
                event.target.classList.remove('btn-disabled'); 
                
                // Highlight the correct answer
                const correctButton = Array.from(answerButtons.children).find(b => b.dataset.answer === currentQ.answer);
                if (correctButton) {
                    correctButton.classList.add('btn-correct-highlight');
                    correctButton.classList.remove('btn-disabled');
                }
            }
            scoreElement.textContent = `ရမှတ်: ${score}`;
        }

        /**
         * Moves to the next question.
         */
        function nextQuestion() {
            currentQuestionIndex++;
            loadQuestion();
        }

        /**
         * Displays the final results screen.
         */
        function showResults() {
            quizContainer.classList.add('hidden');
            resultScreen.classList.remove('hidden');
            finalScore.textContent = `${score} / ${quizData.length}`;
            review.classList.remove('hidden')
        }

        /**
         * Restarts the quiz.
         */
        function restartQuiz() {
            currentQuestionIndex = 0;
            score = 0;
            loadQuestion();
        }

        // --- Event Listeners ---

        // Attach listeners to the True/False buttons
        Array.from(answerButtons.children).forEach(button => {
            button.addEventListener('click', handleAnswer);
        });

        // Attach listener to the Next button
        nextButton.addEventListener('click', nextQuestion);
        
        // Attach listener to the Restart button
        restartButton.addEventListener('click', restartQuiz);

        // Start the quiz when the script loads
        loadQuestion();