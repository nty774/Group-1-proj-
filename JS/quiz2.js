// Quiz Data in Burmese (Myanmar) with the correct answer key
        const quizData = [
            {
                id: 'q1',
                question: "ဖရဲသီးသည် (တစ်ပွင့်တစ်သီး၊ တစ်ပွင့်သီးစု၊ ပွင့်ပေါင်းသီး) ဖြစ်သည်။",
                options: [ "တစ်ပွင့်တစ်သီး", "တစ်ပွင့်သီးစု", "ပွင့်ပေါင်းသီး" ],
                correctAnswer: "တစ်ပွင့်တစ်သီး",
                explanation: "(ဖရဲသီးသည် ပန်းပွင့်တစ်ပွင့်၊ သားဥအိမ်တစ်ခုတည်းမှ ဖြစ်ပေါ်လာသောကြောင့် **တစ်ပွင့်တစ်သီး** ဖြစ်ပါသည်။)"
            },
            {
                id: 'q2',
                question: "စမုန်စပါးသည် (မအက်ကွဲသီး၊ အက်ကွဲသီး၊ စေ့ကျန်အက်ကွဲသီး) ဖြစ်သည်။",
                options: [ "မအက်ကွဲသီး", "အက်ကွဲသီး", "စေ့ကျန်အက်ကွဲသီး" ],
                correctAnswer: "စေ့ကျန်အက်ကွဲသီး",
                explanation: "(စမုန်စပါးသည် ရင့်မှည့်သောအခါ အစိတ်ပိုင်းများအဖြစ် ကွဲထွက်သွားသော်လည်း အစေ့များ မပွင့်ထွက်ဘဲ အစိတ်အပိုင်းတိုင်းတွင် အစေ့ကျန်နေသောကြောင့် **စေ့ကျန်အက်ကွဲသီး** ဖြစ်ပါသည်။)"
            },
            {
                id: 'q3',
                question: "မာလကာသီးသည် အစေ့ငယ်များစွာပါဝင်သော အသီးဖြစ်ပြီး (အသီးစို၊ အသီးခြောက်၊ ပွင့်ပေါင်းသီး) ဖြစ်သည်။",
                options: [ "အသီးစို", "အသီးခြောက်", "ပွင့်ပေါင်းသီး" ],
                correctAnswer: "အသီးစို",
                explanation: "(မာလကာသီးသည် အပြင်ခွံပျော့ပျောင်းပြီး အတွင်းသား စိုစွတ်၊ အရည်ရွှမ်းသောကြောင့် **အသီးစို** (Fleshy Fruit) အမျိုးအစားဖြစ်သည်။)"
            }
        ];

        const quizForm = document.getElementById('quiz-form');
        const resultsDiv = document.getElementById('results');
        const scoreDisplay = document.getElementById('score-display');
        const checkButton = document.getElementById('check-button');
        const resetButton = document.getElementById('reset-button');

        /**
         * Renders all quiz questions and options into the HTML form.
         */
        function renderQuiz() {
            let html = '';
            quizData.forEach((item, index) => {
                html += `
                    <div id="question-${item.id}" class="question-card">
                        <p>
                            (${String.fromCharCode(0x1000 + index)}) ${item.question}
                        </p>
                        <div class="options-group" id="options-${item.id}">
                `;

                item.options.forEach(option => {
                    html += `
                        <label class="option-label">
                            <input type="radio" name="${item.id}" value="${option}" class="option-radio">
                            <span>${option}</span>
                        </label>
                    `;
                });

                html += `
                        </div>
                        <div id="feedback-${item.id}" class="feedback-box hidden"></div>
                    </div>
                `;
            });
            quizForm.innerHTML = html;
        }

        /**
         * Checks the user's answers, calculates the score, and displays feedback.
         */
        function checkAnswers() {
            let score = 0;
            let totalQuestions = quizData.length;
            
            // Prevent checking multiple times
            checkButton.disabled = true;

            quizData.forEach(item => {
                const selectedOption = document.querySelector(`input[name="${item.id}"]:checked`);
                const feedbackDiv = document.getElementById(`feedback-${item.id}`);
                const questionDiv = document.getElementById(`question-${item.id}`);
                const optionsDiv = document.getElementById(`options-${item.id}`);

                // Reset feedback visibility and classes
                questionDiv.classList.remove('correct-answer-card', 'wrong-answer-card');
                feedbackDiv.classList.remove('hidden', 'feedback-unanswered-text', 'feedback-correct-text', 'feedback-wrong-text');
                feedbackDiv.textContent = '';
                
                // Disable all inputs and reset label styles
                optionsDiv.querySelectorAll('input[type="radio"]').forEach(input => {
                    input.disabled = true;
                    // Reset custom styles (important for next quiz)
                    input.parentElement.classList.remove('highlight-correct');
                    input.parentElement.style.fontWeight = 'normal';
                });

                if (selectedOption) {
                    const userAnswer = selectedOption.value;
                    const isCorrect = userAnswer === item.correctAnswer;

                    if (isCorrect) {
                        score++;
                        feedbackDiv.textContent = `✅ မှန်ကန်ပါတယ်! ${item.explanation}`;
                        feedbackDiv.classList.add('feedback-correct-text');
                        questionDiv.classList.add('correct-answer-card');
                    } else {
                        feedbackDiv.textContent = `❌ မှားယွင်းပါတယ်။ အဖြေမှန်မှာ "${item.correctAnswer}" ဖြစ်ပါတယ်။ ${item.explanation}`;
                        feedbackDiv.classList.add('feedback-wrong-text');
                        questionDiv.classList.add('wrong-answer-card');
                    }

                    // Highlight the correct answer
                    optionsDiv.querySelectorAll('input[type="radio"]').forEach(input => {
                        if (input.value === item.correctAnswer) {
                            // Find the label element for styling
                            const label = input.closest('.option-label');
                            if (label) {
                                label.querySelector('span').classList.add('highlight-correct');
                                label.style.border = '2px solid var(--primary-color)';
                            }
                        }
                    });

                } else {
                    // If no option is selected
                    feedbackDiv.classList.add('feedback-unanswered-text');
                    feedbackDiv.textContent = `❗ အဖြေရွေးချယ်ရန် ကျန်ရှိနေပါတယ်။ အဖြေမှန်မှာ "${item.correctAnswer}" ဖြစ်ပါတယ်။ ${item.explanation}`;
                    
                    // Highlight the correct answer even if unanswered
                    optionsDiv.querySelectorAll('input[type="radio"]').forEach(input => {
                        if (input.value === item.correctAnswer) {
                            const label = input.closest('.option-label');
                            if (label) {
                                label.querySelector('span').classList.add('highlight-correct');
                                label.style.border = '2px solid var(--primary-color)';
                            }
                        }
                    });
                }
            });

            // Display overall score
            scoreDisplay.textContent = `သင့်ရမှတ်: ${score}/${totalQuestions}`;
            resultsDiv.classList.remove('hidden');

            // Show reset button and hide check button
            checkButton.classList.add('hidden');
            resetButton.classList.remove('hidden');
        }

        /**
         * Resets the quiz state to allow the user to try again.
         */
        function resetQuiz() {
            // Re-enable and uncheck all radio buttons
            quizData.forEach(item => {
                const questionDiv = document.getElementById(`question-${item.id}`);
                const feedbackDiv = document.getElementById(`feedback-${item.id}`);
                const optionsDiv = document.getElementById(`options-${item.id}`);

                // Clear feedback and cards
                questionDiv.classList.remove('correct-answer-card', 'wrong-answer-card');
                feedbackDiv.classList.add('hidden');
                
                optionsDiv.querySelectorAll('input[type="radio"]').forEach(input => {
                    input.checked = false;
                    input.disabled = false;
                    
                    // Reset custom styles applied during checking
                    const label = input.closest('.option-label');
                    if (label) {
                        label.querySelector('span').classList.remove('highlight-correct');
                        label.style.border = '1px solid var(--light-gray)';
                    }
                });
            });

            // Hide results
            resultsDiv.classList.add('hidden');
            scoreDisplay.textContent = '';

            // Reset buttons
            checkButton.classList.remove('hidden');
            checkButton.disabled = false;
            resetButton.classList.add('hidden');
        }

        // Initialize the quiz when the page loads
        window.onload = renderQuiz;