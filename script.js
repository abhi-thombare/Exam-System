// Application State
        let currentUser = null;
        
        // Student credentials for different programming languages
        const studentCredentials = {
            'C Programming': [
                { id: 'C001', password: 'c123', name: 'Student C1' },
                { id: 'C002', password: 'c124', name: 'Student C2' },
                { id: 'C003', password: 'c125', name: 'Student C3' },
                { id: 'C004', password: 'c126', name: 'Student C4' },
                { id: 'C005', password: 'c127', name: 'Student C5' }
            ],
            'C++': [
                { id: 'CPP001', password: 'cpp123', name: 'Student CPP1' },
                { id: 'CPP002', password: 'cpp124', name: 'Student CPP2' },
                { id: 'CPP003', password: 'cpp125', name: 'Student CPP3' },
                { id: 'CPP004', password: 'cpp126', name: 'Student CPP4' },
                { id: 'CPP005', password: 'cpp127', name: 'Student CPP5' }
            ],
            'HTML': [
                { id: 'HTML001', password: 'html123', name: 'Student HTML1' },
                { id: 'HTML002', password: 'html124', name: 'Student HTML2' },
                { id: 'HTML003', password: 'html125', name: 'Student HTML3' },
                { id: 'HTML004', password: 'html126', name: 'Student HTML4' },
                { id: 'HTML005', password: 'html127', name: 'Student HTML5' }
            ],
            'CSS': [
                { id: 'CSS001', password: 'css123', name: 'Student CSS1' },
                { id: 'CSS002', password: 'css124', name: 'Student CSS2' },
                { id: 'CSS003', password: 'css125', name: 'Student CSS3' },
                { id: 'CSS004', password: 'css126', name: 'Student CSS4' },
                { id: 'CSS005', password: 'css127', name: 'Student CSS5' }
            ],
            'JavaScript': [
                { id: 'JS001', password: 'js123', name: 'Student JS1' },
                { id: 'JS002', password: 'js124', name: 'Student JS2' },
                { id: 'JS003', password: 'js125', name: 'Student JS3' },
                { id: 'JS004', password: 'js126', name: 'Student JS4' },
                { id: 'JS005', password: 'js127', name: 'Student JS5' }
            ]
        };

        // Store student results
        let studentResults = {};

        let questions = [
            {
                id: 1,
                text: "What is the correct syntax to declare a variable in C?",
                options: ["int x;", "variable int x;", "declare int x;", "x as int;"],
                correct: 0,
                category: "C Programming"
            },
            {
                id: 2,
                text: "Which of the following is used to include header files in C++?",
                options: ["#import", "#include", "#add", "#header"],
                correct: 1,
                category: "C++"
            },
            {
                id: 3,
                text: "Which HTML tag is used to create a hyperlink?",
                options: ["<link>", "<a>", "<href>", "<url>"],
                correct: 1,
                category: "HTML"
            },
            {
                id: 4,
                text: "Which CSS property is used to change background color?",
                options: ["bg-color", "background-color", "bgcolor", "color-background"],
                correct: 1,
                category: "CSS"
            },
            {
                id: 5,
                text: "How do you declare a variable in JavaScript?",
                options: ["var x;", "variable x;", "v x;", "declare x;"],
                correct: 0,
                category: "JavaScript"
            },
            {
                id: 6,
                text: "Which function is used to print output in C?",
                options: ["print()", "printf()", "cout", "write()"],
                correct: 1,
                category: "C Programming"
            },
            {
                id: 7,
                text: "What is the correct way to create an object in C++?",
                options: ["ClassName obj;", "new ClassName obj;", "object ClassName obj;", "create ClassName obj;"],
                correct: 0,
                category: "C++"
            },
            {
                id: 8,
                text: "Which HTML tag is used for the largest heading?",
                options: ["<h6>", "<h1>", "<head>", "<header>"],
                correct: 1,
                category: "HTML"
            },
            {
                id: 9,
                text: "How do you select an element with id 'myDiv' in CSS?",
                options: [".myDiv", "#myDiv", "myDiv", "*myDiv"],
                correct: 1,
                category: "CSS"
            },
            {
                id: 10,
                text: "Which method is used to add an element to an array in JavaScript?",
                options: ["add()", "push()", "insert()", "append()"],
                correct: 1,
                category: "JavaScript"
            }
        ];
        
        let currentQuestionIndex = 0;
        let userAnswers = [];
        let examTimer = null;
        let timeLeft = 1800; // 30 minutes
        let selectedExamCategory = null;
        let currentExamQuestions = [];

        // Camera related variables
        let cameraStream = null;
        let isCameraEnabled = false;
        let violationCount = 0;
        let isMonitoring = false;
        let lastFocusTime = Date.now();
        let focusWarningTimeout = null;

        // Save/Load data from memory
        function saveData() {
            console.log('Questions saved to memory');
        }

        function loadData() {
            console.log('Questions loaded from memory');
        }

        // Login Functions
        function switchTab(type) {
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');
            
            document.getElementById('studentLogin').style.display = type === 'student' ? 'block' : 'none';
            document.getElementById('adminLogin').style.display = type === 'admin' ? 'block' : 'none';
        }

        function loginStudent() {
            const studentName = document.getElementById('studentName').value.trim();
            const studentId = document.getElementById('studentId').value;
            const password = document.getElementById('studentPassword').value;
            
            if (!studentName) {
                alert('⚠️ Please enter your full name');
                return;
            }
            
            if (!studentId || !password) {
                alert('⚠️ Please enter both Student ID and Password');
                return;
            }
            
            // Find the student in any programming language
            let foundStudent = null;
            let assignedLanguage = null;
            
            for (const [language, students] of Object.entries(studentCredentials)) {
                const student = students.find(s => s.id === studentId && s.password === password);
                if (student) {
                    foundStudent = student;
                    assignedLanguage = language;
                    break;
                }
            }
            
            if (foundStudent) {
                currentUser = { 
                    type: 'student', 
                    id: studentId,
                    name: studentName, // Use the entered name instead of default
                    assignedLanguage: assignedLanguage
                };
                
                document.getElementById('studentWelcome').innerHTML = `Welcome ${studentName}! 👨‍🎓<br><small>Assigned Subject: ${getCategoryIcon(assignedLanguage)} ${assignedLanguage}</small>`;
                showSection('examSelection');
                loadExamSelection();
                
                // Show success message with assigned language
                alert(`✅ Login Successful!\nWelcome ${studentName}\nAssigned Subject: ${assignedLanguage}`);
            } else {
                showLoginHelp();
            }
        }

        function showLoginHelp() {
            let helpMessage = '❌ Invalid credentials!\n\n📚 Available Student Accounts:\n\n';
            
            for (const [language, students] of Object.entries(studentCredentials)) {
                helpMessage += `${getCategoryIcon(language)} ${language}:\n`;
                students.forEach(student => {
                    helpMessage += `   ID: ${student.id} | Password: ${student.password}\n`;
                });
                helpMessage += '\n';
            }
            
            helpMessage += '🔧 Admin Login: admin / admin123';
            alert(helpMessage);
        }

        function loginAdmin() {
            const username = document.getElementById('adminUsername').value;
            const password = document.getElementById('adminPassword').value;
            
            if (!username || !password) {
                alert('⚠️ Please enter both Username and Password');
                return;
            }
            
            // Simple validation
            if (username === 'admin' && password === 'admin123') {
                currentUser = { type: 'admin', username: username };
                showSection('adminDashboard');
                loadQuestions();
                updateAdminStats();
            } else {
                alert('❌ Invalid credentials! Try username: admin, password: admin123');
            }
        }

        function logout() {
            currentUser = null;
            currentQuestionIndex = 0;
            userAnswers = [];
            selectedExamCategory = null;
            currentExamQuestions = [];
            violationCount = 0;
            clearInterval(examTimer);
            timeLeft = 1800;
            
            // Stop camera and monitoring
            stopCamera();
            stopMonitoring();
            
            
            showSection('loginSection');
            
            // Clear forms
            document.getElementById('studentName').value = '';
            document.getElementById('studentId').value = '';
            document.getElementById('studentPassword').value = '';
            document.getElementById('adminUsername').value = '';
            document.getElementById('adminPassword').value = '';
        }

        function showSection(sectionId) {
            document.querySelectorAll('.login-section, .dashboard').forEach(section => {
                section.style.display = 'none';
            });
            document.getElementById(sectionId).style.display = 'block';
        }

        // Exam Selection Functions
        function loadExamSelection() {
            const examGrid = document.getElementById('examGrid');
            examGrid.innerHTML = '';
            
            // Group questions by category
            const categories = {};
            questions.forEach(q => {
                if (!categories[q.category]) {
                    categories[q.category] = [];
                }
                categories[q.category].push(q);
            });

            // For regular students, show only their assigned language
            let availableCategories = categories;
            
            if (currentUser && currentUser.assignedLanguage) {
                // Show only the assigned language exam
                const assignedLang = currentUser.assignedLanguage;
                if (categories[assignedLang]) {
                    availableCategories = { [assignedLang]: categories[assignedLang] };
                } else {
                    availableCategories = {};
                }
                
                // Add notification about assigned subject
                const notification = document.createElement('div');
                notification.innerHTML = `
                    <div style="background: #e3f2fd; border: 2px solid #2196f3; border-radius: 15px; padding: 20px; margin-bottom: 20px; text-align: center;">
                        <h3 style="color: #1976d2; margin-bottom: 10px;">📋 Your Assigned Subject</h3>
                        <p style="color: #1565c0; font-size: 1.1rem;">You are registered for <strong>${getCategoryIcon(assignedLang)} ${assignedLang}</strong> exam only.</p>
                        <small style="color: #1976d2;">If you need to take a different exam, please contact your administrator.</small>
                    </div>
                `;
                examGrid.appendChild(notification);
            }

            // Create exam cards for available categories
            Object.keys(availableCategories).forEach(category => {
                const questionCount = availableCategories[category].length;
                const estimatedTime = Math.max(15, questionCount * 2); // 2 min per question, min 15 min
                
                const examCard = document.createElement('div');
                examCard.className = 'exam-card';
                examCard.onclick = () => selectExam(category);
                examCard.innerHTML = `
                    <h3>${getCategoryIcon(category)} ${category}</h3>
                    <div class="exam-info">
                        <div>
                            <strong>${questionCount}</strong>
                            <span>Questions</span>
                        </div>
                        <div>
                            <strong>${estimatedTime}</strong>
                            <span>Minutes</span>
                        </div>
                        <div>
                            <strong>${getDifficultyLevel(category)}</strong>
                            <span>Level</span>
                        </div>
                    </div>
                    <p>Click to select this exam</p>
                `;
                examGrid.appendChild(examCard);
            });

            // Update stats for available exams only
            const availableCategoriessCount = Object.keys(availableCategories).length;
            const totalQuestionsCount = Object.values(availableCategories).flat().length;
            
            document.getElementById('totalExamsCount').textContent = availableCategoriessCount;
            document.getElementById('totalQuestionsCount').textContent = totalQuestionsCount;
            document.getElementById('avgQuestionsCount').textContent = availableCategoriessCount > 0 ? 
                Math.round(totalQuestionsCount / availableCategoriessCount) : 0;

            if (availableCategoriessCount === 0) {
                examGrid.innerHTML = '<div style="text-align: center; padding: 40px; color: #666;"><h3>🔭 No Exams Available</h3><p>No questions available for your assigned subject. Please contact admin.</p></div>';
            }
        }

        function getCategoryIcon(category) {
            const icons = {
                'C Programming': '🔤',
                'C++': '➕',
                'HTML': '🌐',
                'CSS': '🎨',
                'JavaScript': '⚡'
            };
            return icons[category] || '💻';
        }

        function getDifficultyLevel(category) {
            const levels = {
                'C Programming': 'Medium',
                'C++': 'Hard',
                'HTML': 'Easy',
                'CSS': 'Easy',
                'JavaScript': 'Medium'
            };
            return levels[category] || 'Medium';
        }

        function selectExam(category) {
            selectedExamCategory = category;
            
            // Remove selected class from all cards
            document.querySelectorAll('.exam-card').forEach(card => {
                card.classList.remove('selected');
            });
            
            // Add selected class to clicked card
            event.currentTarget.classList.add('selected');
            
            // Update start button based on camera status
            updateExamStartButton();
        }

        function startSelectedExam() {
            if (!selectedExamCategory) {
                alert('⚠️ Please select an exam first!');
                return;
            }
            
            // Check if student is taking their assigned exam
            if (currentUser && currentUser.assignedLanguage && 
                currentUser.assignedLanguage !== selectedExamCategory) {
                alert(`❌ You can only take ${currentUser.assignedLanguage} exam.\nPlease select the correct exam for your subject.`);
                return;
            }
            
            if (!isCameraEnabled) {
                document.getElementById('examStartWarning').style.display = 'block';
                alert('🚫 Camera must be enabled before starting the exam!');
                return;
            }
            
            // Check if student has already taken this exam
            const studentId = currentUser.id;
            const examKey = `${studentId}_${selectedExamCategory}`;
            
            if (studentResults[examKey]) {
                const previousResult = studentResults[examKey];
                if (confirm(`📊 You have already taken this exam and scored ${previousResult.percentage}%.\n\nDo you want to take it again? Your previous result will be overwritten.`)) {
                    // Continue with new attempt
                } else {
                    return; // Cancel exam start
                }
            }
            
            // Filter questions by selected category
            currentExamQuestions = questions.filter(q => q.category === selectedExamCategory);
            
            if (currentExamQuestions.length === 0) {
                alert('⚠️ No questions available for this exam!');
                return;
            }
            
            // Shuffle questions for randomization
            currentExamQuestions = shuffleArray([...currentExamQuestions]);
            
            showSection('studentExam');
            startExam();
            startMonitoring();
        }

        function shuffleArray(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
            return array;
        }

        // Admin Functions
        function addQuestion() {
            const text = document.getElementById('questionText').value;
            const option1 = document.getElementById('option1').value;
            const option2 = document.getElementById('option2').value;
            const option3 = document.getElementById('option3').value;
            const option4 = document.getElementById('option4').value;
            const correct = document.getElementById('correctAnswer').value;
            const category = document.getElementById('questionCategory').value;
            
            if (!text || !option1 || !option2 || !option3 || !option4 || correct === '') {
                alert('⚠️ Please fill all fields and select correct answer');
                return;
            }
            
            const newQuestion = {
                id: Date.now(),
                text: text,
                options: [option1, option2, option3, option4],
                correct: parseInt(correct),
                category: category
            };
            
            questions.push(newQuestion);
            saveData();
            
            // Clear form
            document.getElementById('questionText').value = '';
            document.getElementById('option1').value = '';
            document.getElementById('option2').value = '';
            document.getElementById('option3').value = '';
            document.getElementById('option4').value = '';
            document.getElementById('correctAnswer').value = '';
            
            loadQuestions();
            updateAdminStats();
            alert('✅ Question added successfully!');
        }

        function loadQuestions() {
            const container = document.getElementById('questionsList');
            container.innerHTML = '';
            
            if (questions.length === 0) {
                container.innerHTML = '<div style="text-align: center; padding: 20px; color: #666;"><p>No questions added yet</p></div>';
                document.getElementById('questionsCount').textContent = '0';
                return;
            }
            
            questions.forEach((q, index) => {
                const questionDiv = document.createElement('div');
                questionDiv.className = 'question-item';
                questionDiv.innerHTML = `
                    <h4>${getCategoryIcon(q.category)} Q${index + 1}: ${q.text}</h4>
                    <div class="question-options">
                        ${q.options.map((opt, i) => `
                            <div ${i === q.correct ? 'class="correct-answer"' : ''}>${String.fromCharCode(65 + i)}. ${opt} ${i === q.correct ? '✅' : ''}</div>
                        `).join('')}
                    </div>
                    <small><strong>Category:</strong> ${q.category} | <strong>Added:</strong> ${new Date(q.id).toLocaleDateString()}</small>
                    <button class="delete-btn" onclick="deleteQuestion(${q.id})">🗑️ Delete</button>
                `;
                container.appendChild(questionDiv);
            });
            
            document.getElementById('questionsCount').textContent = questions.length;
        }

        function deleteQuestion(id) {
            if (confirm('🗑️ Are you sure you want to delete this question?')) {
                questions = questions.filter(q => q.id !== id);
                saveData();
                loadQuestions();
                updateAdminStats();
                alert('✅ Question deleted successfully!');
            }
        }

        function updateAdminStats() {
            const totalQuestions = questions.length;
            const cQuestions = questions.filter(q => q.category === 'C Programming').length;
            const cppQuestions = questions.filter(q => q.category === 'C++').length;
            const htmlQuestions = questions.filter(q => q.category === 'HTML').length;
            const cssQuestions = questions.filter(q => q.category === 'CSS').length;
            const jsQuestions = questions.filter(q => q.category === 'JavaScript').length;
            
            document.getElementById('adminTotalQuestions').textContent = totalQuestions;
            
            // Count total students and results
            const totalStudents = Object.values(studentCredentials).flat().length;
            const completedExams = Object.keys(studentResults).length;
            
            // Update the stats display
            const statsGrid = document.querySelector('#adminDashboard .stats-grid');
            statsGrid.innerHTML = `
                <div class="stat-card">
                    <h4>${totalQuestions}</h4>
                    <p>Total Questions</p>
                </div>
                <div class="stat-card">
                    <h4>${totalStudents}</h4>
                    <p>👥 Total Students</p>
                </div>
                <div class="stat-card">
                    <h4>${completedExams}</h4>
                    <p>📊 Completed Exams</p>
                </div>
                <div class="stat-card">
                    <h4>${cQuestions}</h4>
                    <p>🔤 C Programming</p>
                </div>
                <div class="stat-card">
                    <h4>${cppQuestions}</h4>
                    <p>➕ C++</p>
                </div>
                <div class="stat-card">
                    <h4>${htmlQuestions}</h4>
                    <p>🌐 HTML</p>
                </div>
                <div class="stat-card">
                    <h4>${cssQuestions}</h4>
                    <p>🎨 CSS</p>
                </div>
                <div class="stat-card">
                    <h4>${jsQuestions}</h4>
                    <p>⚡ JavaScript</p>
                </div>
            `;
            
            // Add student results section to admin dashboard if there are results
            if (completedExams > 0) {
                showStudentResultsInAdmin();
            }
        }

        function showStudentResultsInAdmin() {
            // Check if results section already exists
            let resultsSection = document.getElementById('adminResultsSection');
            if (!resultsSection) {
                resultsSection = document.createElement('div');
                resultsSection.id = 'adminResultsSection';
                resultsSection.className = 'questions-list';
                resultsSection.style.gridColumn = '1 / -1'; // Span full width
                
                // Insert after admin controls
                const adminControls = document.querySelector('#adminDashboard .admin-controls');
                adminControls.parentNode.insertBefore(resultsSection, adminControls.nextSibling);
            }
            
            let resultsHTML = '<h3>📊 Student Exam Results</h3><div style="max-height: 400px; overflow-y: auto;">';
            
            Object.values(studentResults).forEach(result => {
                const gradeColor = result.percentage >= 80 ? '#27ae60' : 
                                 result.percentage >= 60 ? '#f39c12' : '#e74c3c';
                
                resultsHTML += `
                    <div class="question-item" style="border-left: 4px solid ${gradeColor};">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <h4 style="color: ${gradeColor};">${result.studentName} (${result.studentId})</h4>
                                <p><strong>${getCategoryIcon(result.subject)} ${result.subject}</strong> - ${result.percentage}% Score</p>
                            </div>
                            <div style="text-align: right;">
                                <span style="font-size: 1.5rem; font-weight: bold; color: ${gradeColor};">${result.correct}/${result.totalQuestions}</span><br>
                                <small style="color: #666;">${result.completedAt}</small>
                            </div>
                        </div>
                        <div style="margin-top: 10px; font-size: 14px; color: #666;">
                            <span>📝 Attempted: ${result.attempted} | ✅ Correct: ${result.correct} | ❌ Wrong: ${result.incorrect} | ⏰ Time: ${result.timeSpent}</span>
                            ${result.violations > 0 ? `<br><span style="color: #e74c3c;">⚠️ Violations: ${result.violations}</span>` : ''}
                        </div>
                    </div>
                `;
            });
            
            resultsHTML += '</div>';
            resultsSection.innerHTML = resultsHTML;
        }

        // Exam Functions
        function startExam() {
            if (currentExamQuestions.length === 0) {
                alert('⚠️ No questions available for the exam!');
                return;
            }
            
            currentQuestionIndex = 0;
            userAnswers = new Array(currentExamQuestions.length).fill(null);
            
            // Set exam time based on number of questions (2 minutes per question, minimum 15 minutes)
            timeLeft = Math.max(900, currentExamQuestions.length * 120); // 15 min minimum, 2 min per question
            
            document.getElementById('examTitle').innerHTML = `${getCategoryIcon(selectedExamCategory)} ${selectedExamCategory} Exam`;
            document.getElementById('totalQuestions').textContent = currentExamQuestions.length;
            document.getElementById('currentQuestionNum').textContent = 1;
            document.getElementById('answeredCount').textContent = 0;
            
            displayQuestion();
            startTimer();
        }

        function displayQuestion() {
            if (currentExamQuestions.length === 0) return;
            
            const question = currentExamQuestions[currentQuestionIndex];
            const questionNumber = document.getElementById('questionNumber');
            const questionText = document.getElementById('currentQuestion');
            const optionsContainer = document.getElementById('questionOptions');
            
            questionNumber.textContent = `Question ${currentQuestionIndex + 1} of ${currentExamQuestions.length}`;
            questionText.textContent = question.text;
            
            optionsContainer.innerHTML = '';
            question.options.forEach((option, index) => {
                const optionDiv = document.createElement('div');
                optionDiv.className = 'option';
                if (userAnswers[currentQuestionIndex] === index) {
                    optionDiv.classList.add('selected');
                }
                optionDiv.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
                optionDiv.onclick = () => selectOption(index);
                optionsContainer.appendChild(optionDiv);
            });
            
            // Update navigation buttons
            document.getElementById('prevBtn').style.display = currentQuestionIndex === 0 ? 'none' : 'inline-block';
            document.getElementById('nextBtn').style.display = currentQuestionIndex === currentExamQuestions.length - 1 ? 'none' : 'inline-block';
            document.getElementById('submitBtn').style.display = currentQuestionIndex === currentExamQuestions.length - 1 ? 'inline-block' : 'none';
            
            // Update answered count
            const answeredCount = userAnswers.filter(answer => answer !== null).length;
            document.getElementById('answeredCount').textContent = answeredCount;
        }

        function selectOption(index) {
            userAnswers[currentQuestionIndex] = index;
            document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
            document.querySelectorAll('.option')[index].classList.add('selected');
            
            // Update answered count
            const answeredCount = userAnswers.filter(answer => answer !== null).length;
            document.getElementById('answeredCount').textContent = answeredCount;
        }

        function nextQuestion() {
            if (currentQuestionIndex < currentExamQuestions.length - 1) {
                currentQuestionIndex++;
                document.getElementById('currentQuestionNum').textContent = currentQuestionIndex + 1;
                displayQuestion();
            }
        }

        function previousQuestion() {
            if (currentQuestionIndex > 0) {
                currentQuestionIndex--;
                document.getElementById('currentQuestionNum').textContent = currentQuestionIndex + 1;
                displayQuestion();
            }
        }

        function startTimer() {
            examTimer = setInterval(() => {
                timeLeft--;
                const minutes = Math.floor(timeLeft / 60);
                const seconds = timeLeft % 60;
                document.getElementById('timeRemaining').textContent = 
                    `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
                
                if (timeLeft <= 0) {
                    alert('⏰ Time\'s up! Submitting exam automatically...');
                    submitExam();
                }
            }, 1000);
        }

        function submitExam() {
            // Calculate results for answered questions only
            let correctCount = 0;
            let attemptedCount = 0;
            
            currentExamQuestions.forEach((question, index) => {
                if (userAnswers[index] !== null) {
                    attemptedCount++;
                    if (userAnswers[index] === question.correct) {
                        correctCount++;
                    }
                }
            });
            
            const incorrectCount = attemptedCount - correctCount;
            const unansweredCount = currentExamQuestions.length - attemptedCount;
            const percentage = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;
            const overallPercentage = Math.round((correctCount / currentExamQuestions.length) * 100);
            
            // Store student result
            const studentId = currentUser.id;
            const examKey = `${studentId}_${selectedExamCategory}`;
            const examResult = {
                studentId: studentId,
                studentName: currentUser.name,
                subject: selectedExamCategory,
                totalQuestions: currentExamQuestions.length,
                attempted: attemptedCount,
                correct: correctCount,
                incorrect: incorrectCount,
                unanswered: unansweredCount,
                percentage: overallPercentage,
                attemptedPercentage: percentage,
                timeSpent: formatTimeSpent(),
                completedAt: new Date().toLocaleString(),
                violations: violationCount,
                certificateId: generateCertificateId()
            };
            
            studentResults[examKey] = examResult;
            console.log('Result saved:', examResult);
            
            clearInterval(examTimer);
            
            // Update result display and generate certificate
            showResultsAndCertificate(examResult);
        }

        function generateCertificateId() {
            const prefix = 'ITC';
            const year = new Date().getFullYear();
            const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
            const suffix = 'T'; // T for Technology
            return `${prefix}${year}${suffix}${random}`;
        }

        function showResultsAndCertificate(result) {
            // Update result metrics
            document.getElementById('scorePercentage').textContent = `${result.percentage}%`;
            document.getElementById('correctAnswers').textContent = result.correct;
            document.getElementById('incorrectAnswers').textContent = result.incorrect;
            document.getElementById('attemptedQuestions').textContent = result.attempted;
            document.getElementById('timeSpentMetric').textContent = result.timeSpent;
            
            // Update progress bar
            document.getElementById('progressFill').style.width = `${result.percentage}%`;
            
            // Update performance summary
            document.getElementById('examSubject').textContent = `${getCategoryIcon(result.subject)} ${result.subject}`;
            document.getElementById('attemptedCount').textContent = result.attempted;
            document.getElementById('totalQuestionsCount').textContent = result.totalQuestions;
            document.getElementById('timeTaken').textContent = result.timeSpent;
            document.getElementById('accuracyRate').textContent = `${result.attemptedPercentage}%`;
            document.getElementById('overallScore').textContent = `${result.percentage}%`;
            document.getElementById('gradeEarned').textContent = getGrade(result.percentage);
            
            // Generate certificate
            generateCertificate(result);
            
            showSection('resultSection');
            stopMonitoring();
        }

        function generateCertificate(result) {
            const currentDate = new Date();
            const day = currentDate.getDate();
            const monthNames = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
                              "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
            const month = monthNames[currentDate.getMonth()];
            const year = currentDate.getFullYear();
            const formattedDate = `${day} ${month} ${year}`;
            
            // Map exam subjects to IT Corner course names
            const courseMap = {
                'HTML': 'FULLSTACK WEB DEVELOPMENT',
                'CSS': 'FULLSTACK WEB DEVELOPMENT', 
                'JavaScript': 'FULLSTACK WEB DEVELOPMENT',
                'C Programming': 'C PROGRAMMING FUNDAMENTALS',
                'C++': 'ADVANCED C++ PROGRAMMING'
            };
            
            const courseName = courseMap[result.subject] || 'FULLSTACK WEB DEVELOPMENT';
            const academicYear = `${year}-${(year + 1).toString().substr(-2)}`;
            
            // Update certificate content
            document.getElementById('certificateStudentName').textContent = result.studentName;
            document.getElementById('certificateExamSubject').textContent = courseName;
            document.getElementById('certificateGrade').textContent = getITCornerGrade(result.percentage);
            document.getElementById('certificateYear').textContent = academicYear;
            document.getElementById('certificateDate').textContent = formattedDate;
            document.getElementById('certificateId').textContent = generateITCornerCertId();
            
            // Update result card color based on performance
            const resultCard = document.querySelector('.result-card');
            if (result.percentage >= 80) {
                resultCard.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
            } else if (result.percentage >= 60) {
                resultCard.style.background = 'linear-gradient(135deg, #f39c12, #e67e22)';
            } else {
                resultCard.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
            }
        }

        function getITCornerGrade(percentage) {
            if (percentage >= 85) return 'A+';
            if (percentage >= 75) return 'A';
            if (percentage >= 65) return 'B+';
            if (percentage >= 35) return 'B';
            return 'F';
        }

        function generateITCornerCertId() {
            const prefix = 'ITC';
            const year = new Date().getFullYear();
            const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
            const suffix = 'T'; // T for Technology
            return `${prefix}${year}${suffix}${random}`;
        }

        function formatTimeSpent() {
            const originalTime = Math.max(900, currentExamQuestions.length * 120);
            const timeSpent = originalTime - timeLeft;
            const minutes = Math.floor(timeSpent / 60);
            const seconds = timeSpent % 60;
            return `${minutes}:${seconds.toString().padStart(2, '0')}`;
        }

        function getGrade(percentage) {
            if (percentage >= 90) return 'A+ (Excellent)';
            if (percentage >= 80) return 'A (Very Good)';
            if (percentage >= 70) return 'B+ (Good)';
            if (percentage >= 60) return 'B (Average)';
            if (percentage >= 50) return 'C (Below Average)';
            return 'F (Fail)';
        }

        function downloadCertificate() {
            // Create a temporary link element for download
            window.print();
            alert('📄 Use your browser\'s print function to save as PDF or print the certificate.');
        }

        function printCertificate() {
            window.print();
        }

        function shareCertificate() {
            const certificateData = {
                studentName: currentUser.name,
                subject: selectedExamCategory,
                score: document.getElementById('scorePercentage').textContent,
                certificateId: document.getElementById('certificateId').textContent,
                date: document.getElementById('certificateDate').textContent
            };
            
            const shareText = `🎓 I just completed the ${certificateData.subject} exam with a score of ${certificateData.score}!\n\nCertificate ID: ${certificateData.certificateId}\nIssued: ${certificateData.date}\n\n#Education #Certification #Programming`;
            
            if (navigator.share) {
                navigator.share({
                    title: 'IT Corner Certificate',
                    text: shareText,
                    url: window.location.href
                });
            } else {
                // Fallback for browsers that don't support Web Share API
                navigator.clipboard.writeText(shareText).then(() => {
                    alert('📤 Certificate details copied to clipboard! You can now share it on social media.');
                }).catch(() => {
                    alert('📤 Share text:\n\n' + shareText);
                });
            }
        }

        function exitExam() {
            const answeredCount = userAnswers.filter(answer => answer !== null).length;
            
            if (answeredCount > 0) {
                if (confirm(`🚪 You have answered ${answeredCount} questions. Do you want to submit your current progress and see results?`)) {
                    submitExam();
                } else if (confirm('Are you sure you want to exit without submitting? All progress will be lost.')) {
                    clearInterval(examTimer);
                    stopMonitoring();
                    backToExamSelection();
                }
            } else {
                if (confirm('🚪 No questions answered yet. Are you sure you want to exit the exam?')) {
                    clearInterval(examTimer);
                    stopMonitoring();
                    backToExamSelection();
                }
            }
        }

        function backToExamSelection() {
            currentQuestionIndex = 0;
            userAnswers = [];
            selectedExamCategory = null;
            currentExamQuestions = [];
            timeLeft = 1800;
            stopMonitoring();
            showSection('examSelection');
            loadExamSelection();
        }

        // Camera Functions
        async function enableCamera() {
            try {
                const constraints = {
                    video: {
                        width: { ideal: 640 },
                        height: { ideal: 480 },
                        facingMode: 'user'
                    },
                    audio: false
                };

                cameraStream = await navigator.mediaDevices.getUserMedia(constraints);
                
                const preview = document.getElementById('cameraPreview');
                const placeholder = document.getElementById('cameraPlaceholder');
                
                preview.srcObject = cameraStream;
                preview.style.display = 'block';
                placeholder.style.display = 'none';
                
                isCameraEnabled = true;
                updateCameraStatus('success', '✅ Camera Enabled Successfully', 'Your camera is now active and ready for exam monitoring.');
                
                document.getElementById('enableCameraBtn').style.display = 'none';
                document.getElementById('testCameraBtn').style.display = 'inline-block';
                document.getElementById('stopCameraBtn').style.display = 'inline-block';
                
                document.getElementById('examStartWarning').style.display = 'none';
                updateExamStartButton();
                
            } catch (error) {
                console.error('Camera access failed:', error);
                let errorMessage = 'Failed to access camera. ';
                
                if (error.name === 'NotAllowedError') {
                    errorMessage += 'Please allow camera access in your browser settings.';
                } else if (error.name === 'NotFoundError') {
                    errorMessage += 'No camera device found.';
                } else if (error.name === 'NotSupportedError') {
                    errorMessage += 'Camera not supported by your browser.';
                } else {
                    errorMessage += 'Please check your camera settings.';
                }
                
                updateCameraStatus('error', '❌ Camera Access Failed', errorMessage);
                isCameraEnabled = false;
            }
        }

        function testCamera() {
            if (cameraStream) {
                alert('📹 Camera is working properly! You can see yourself in the preview window above.');
            } else {
                alert('❌ Camera not properly initialized. Please try enabling it again.');
            }
        }

        function stopCamera() {
            if (cameraStream) {
                cameraStream.getTracks().forEach(track => track.stop());
                cameraStream = null;
            }
            
            const preview = document.getElementById('cameraPreview');
            const placeholder = document.getElementById('cameraPlaceholder');
            
            preview.style.display = 'none';
            placeholder.style.display = 'flex';
            
            isCameraEnabled = false;
            updateCameraStatus('warning', '⚠️ Camera Disabled', 'Please enable your camera to take exams.');
            
            document.getElementById('enableCameraBtn').style.display = 'inline-block';
            document.getElementById('testCameraBtn').style.display = 'none';
            document.getElementById('stopCameraBtn').style.display = 'none';
            
            updateExamStartButton();
        }

        function updateCameraStatus(type, title, message) {
            const statusDiv = document.getElementById('cameraStatus');
            statusDiv.className = `camera-status ${type}`;
            statusDiv.innerHTML = `<strong>${title}</strong><br>${message}`;
        }

        function updateExamStartButton() {
            const startButton = document.getElementById('startSelectedExam');
            if (isCameraEnabled && selectedExamCategory) {
                startButton.disabled = false;
                startButton.textContent = `Start ${selectedExamCategory} Exam`;
            } else if (!isCameraEnabled) {
                startButton.disabled = true;
                startButton.textContent = 'Enable Camera First';
            } else {
                startButton.disabled = true;
                startButton.textContent = 'Start Selected Exam';
            }
        }

        // Monitoring Functions
        function startMonitoring() {
            if (!cameraStream) return;
            
            isMonitoring = true;
            violationCount = 0;
            lastFocusTime = Date.now();
            
            const monitoringVideo = document.getElementById('monitoringCamera');
            monitoringVideo.srcObject = cameraStream;
            
            document.addEventListener('visibilitychange', handleVisibilityChange);
            window.addEventListener('focus', handleWindowFocus);
            window.addEventListener('blur', handleWindowBlur);
            
            startSuspiciousActivityDetection();
        }

        function stopMonitoring() {
            isMonitoring = false;
            
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            window.removeEventListener('focus', handleWindowFocus);
            window.removeEventListener('blur', handleWindowBlur);
            
            if (focusWarningTimeout) {
                clearTimeout(focusWarningTimeout);
            }
            
            hideAlert();
        }

        function handleVisibilityChange() {
            if (!isMonitoring) return;
            
            if (document.hidden) {
                showAlert('🚨 WARNING: Tab switched detected! Stay on the exam page.', 'tab-switch');
                logViolation('Tab/Window switched');
            } else {
                hideAlert();
            }
        }

        function handleWindowFocus() {
            if (!isMonitoring) return;
            lastFocusTime = Date.now();
            hideAlert();
        }

        function handleWindowBlur() {
            if (!isMonitoring) return;
            
            showAlert('🚨 WARNING: Window lost focus! Return to the exam immediately.', 'window-blur');
            logViolation('Window lost focus');
            
            if (violationCount >= 5) {
                alert('🚫 Too many violations detected! Exam will be auto-submitted.');
                submitExam();
            }
        }

        function startSuspiciousActivityDetection() {
            const checkInterval = setInterval(() => {
                if (!isMonitoring) {
                    clearInterval(checkInterval);
                    return;
                }
                
                const timeSinceFocus = Date.now() - lastFocusTime;
                if (timeSinceFocus > 30000) {
                    showAlert('⚠️ ATTENTION: Please stay focused on the exam!', 'unfocused');
                }
            }, 30000);
        }

        function showAlert(message, type) {
            const alertDiv = document.getElementById('proctoringAlert');
            const messageSpan = document.getElementById('alertMessage');
            
            messageSpan.textContent = message;
            alertDiv.classList.add('show');
            
            if (type === 'unfocused') {
                setTimeout(() => hideAlert(), 5000);
            }
        }

        function hideAlert() {
            const alertDiv = document.getElementById('proctoringAlert');
            alertDiv.classList.remove('show');
        }

        function logViolation(type) {
            violationCount++;
            document.getElementById('violations').textContent = `Violations: ${violationCount}`;
            console.log(`Violation logged: ${type} (Total: ${violationCount})`);
            
            if (violationCount >= 3) {
                showAlert('🚨 FINAL WARNING: Multiple violations detected! Exam may be terminated.', 'final-warning');
            }
        }

        // Initialize the application
        document.addEventListener('DOMContentLoaded', function() {
            loadData();
            showSection('loginSection');
        });