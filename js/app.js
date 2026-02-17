/* ============================================
   WALL STREET ACADEMY - Main Application
   ============================================ */

(function () {
    'use strict';

    // ---- State ----
    const state = {
        currentPage: 'home',
        currentModule: null,
        currentChapter: null,
        quizState: null,
    };

    // ---- LocalStorage Keys ----
    const STORAGE_KEY = 'wsa_progress';

    // ---- Progress Management ----
    function getProgress() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : { completedChapters: {}, quizScores: {} };
        } catch {
            return { completedChapters: {}, quizScores: {} };
        }
    }

    function saveProgress(progress) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }

    function markChapterComplete(moduleId, chapterId) {
        const progress = getProgress();
        if (!progress.completedChapters[moduleId]) {
            progress.completedChapters[moduleId] = [];
        }
        if (!progress.completedChapters[moduleId].includes(chapterId)) {
            progress.completedChapters[moduleId].push(chapterId);
        }
        saveProgress(progress);
    }

    function saveQuizScore(moduleId, chapterId, score, total) {
        const progress = getProgress();
        const key = moduleId + '-' + chapterId;
        progress.quizScores[key] = { score, total, date: new Date().toISOString() };
        saveProgress(progress);
    }

    function isChapterComplete(moduleId, chapterId) {
        const progress = getProgress();
        return (progress.completedChapters[moduleId] || []).includes(chapterId);
    }

    function getQuizScore(moduleId, chapterId) {
        const progress = getProgress();
        return progress.quizScores[moduleId + '-' + chapterId] || null;
    }

    // ---- Navigation ----
    window.navigateTo = function (page, id, subId) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

        // Update nav links
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

        state.currentPage = page;

        switch (page) {
            case 'home':
                document.getElementById('page-home').classList.add('active');
                document.querySelector('[onclick="navigateTo(\'home\')"]').classList.add('active');
                break;
            case 'curriculum':
                renderCurriculum();
                document.getElementById('page-curriculum').classList.add('active');
                document.querySelector('[onclick="navigateTo(\'curriculum\')"]').classList.add('active');
                break;
            case 'module':
                state.currentModule = id;
                renderModule(id);
                document.getElementById('page-module').classList.add('active');
                document.querySelector('[onclick="navigateTo(\'curriculum\')"]').classList.add('active');
                break;
            case 'chapter':
                state.currentModule = id;
                state.currentChapter = subId;
                renderChapter(id, subId);
                document.getElementById('page-chapter').classList.add('active');
                document.querySelector('[onclick="navigateTo(\'curriculum\')"]').classList.add('active');
                break;
            case 'quiz':
                state.currentModule = id;
                state.currentChapter = subId;
                renderQuiz(id, subId);
                document.getElementById('page-quiz').classList.add('active');
                document.querySelector('[onclick="navigateTo(\'curriculum\')"]').classList.add('active');
                break;
            case 'progress':
                renderProgress();
                document.getElementById('page-progress').classList.add('active');
                document.querySelector('[onclick="navigateTo(\'progress\')"]').classList.add('active');
                break;
        }

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Close mobile nav
        document.getElementById('nav-links').classList.remove('open');
    };

    // ---- Mobile Nav Toggle ----
    window.toggleMobileNav = function () {
        document.getElementById('nav-links').classList.toggle('open');
    };

    // ---- Get Module/Chapter Data ----
    function getModule(moduleId) {
        return window.COURSE_DATA.modules.find(m => m.id === moduleId);
    }

    function getChapter(moduleId, chapterId) {
        const mod = getModule(moduleId);
        if (!mod) return null;
        return mod.chapters.find(c => c.id === chapterId);
    }

    // ---- Render: Curriculum Page ----
    function renderCurriculum() {
        const container = document.getElementById('curriculum-list');
        const modules = window.COURSE_DATA.modules;
        const progress = getProgress();

        let html = '';
        modules.forEach(mod => {
            const completedCount = (progress.completedChapters[mod.id] || []).length;
            const totalCount = mod.chapters.length;

            html += '<div class="curriculum-module">';
            html += '<div class="curriculum-module-header" onclick="toggleCurriculumModule(this)">';
            html += '<div class="curriculum-module-title">';
            html += '<span class="curriculum-module-num">Module ' + mod.id + '</span>';
            html += '<span class="curriculum-module-name">' + escHtml(mod.title) + '</span>';
            html += '</div>';
            html += '<span class="curriculum-module-meta" style="font-size:13px;color:#9898a6;margin-right:12px;">' + completedCount + '/' + totalCount + ' complete</span>';
            html += '<span class="curriculum-toggle">&#9660;</span>';
            html += '</div>';
            html += '<div class="curriculum-chapters">';

            mod.chapters.forEach((ch, idx) => {
                const done = isChapterComplete(mod.id, ch.id);
                const score = getQuizScore(mod.id, ch.id);
                html += '<div class="curriculum-chapter" onclick="navigateTo(\'chapter\',' + mod.id + ',' + ch.id + ')">';
                html += '<div class="chapter-info">';
                html += '<span class="chapter-num">' + (idx + 1) + '.</span>';
                html += '<span class="chapter-name">' + escHtml(ch.title) + '</span>';
                html += '</div>';
                if (done) {
                    html += '<span class="chapter-status completed">';
                    if (score) {
                        html += score.score + '/' + score.total;
                    } else {
                        html += 'Complete';
                    }
                    html += '</span>';
                } else {
                    html += '<span class="chapter-status">Start</span>';
                }
                html += '</div>';
            });

            html += '</div></div>';
        });

        container.innerHTML = html;
    }

    window.toggleCurriculumModule = function (header) {
        const chapters = header.nextElementSibling;
        const toggle = header.querySelector('.curriculum-toggle');
        chapters.classList.toggle('open');
        toggle.classList.toggle('open');
    };

    // ---- Render: Module Page ----
    function renderModule(moduleId) {
        const mod = getModule(moduleId);
        if (!mod) return;

        let html = '<div class="module-page-header">';
        html += '<div class="module-label">Module ' + mod.id + '</div>';
        html += '<h1>' + escHtml(mod.title) + '</h1>';
        html += '<p>' + escHtml(mod.description) + '</p>';
        html += '</div>';

        html += '<div class="module-chapters-list">';
        mod.chapters.forEach((ch, idx) => {
            const done = isChapterComplete(mod.id, ch.id);
            const score = getQuizScore(mod.id, ch.id);
            html += '<div class="module-chapter-item" onclick="navigateTo(\'chapter\',' + mod.id + ',' + ch.id + ')">';
            html += '<div class="module-chapter-num">' + (idx + 1) + '</div>';
            html += '<div class="module-chapter-info">';
            html += '<h3>' + escHtml(ch.title) + '</h3>';
            html += '<p>' + escHtml(ch.subtitle || '') + '</p>';
            if (done && score) {
                html += '<p style="color: var(--accent-green); font-size: 12px; margin-top: 4px;">Quiz Score: ' + score.score + '/' + score.total + '</p>';
            }
            html += '</div>';
            if (done) {
                html += '<span class="module-chapter-arrow" style="color: var(--accent-green);">&#10003;</span>';
            } else {
                html += '<span class="module-chapter-arrow">&#8594;</span>';
            }
            html += '</div>';
        });
        html += '</div>';

        document.getElementById('module-content').innerHTML = html;
    }

    // ---- Render: Chapter Page ----
    function renderChapter(moduleId, chapterId) {
        const mod = getModule(moduleId);
        const ch = getChapter(moduleId, chapterId);
        if (!mod || !ch) return;

        const chapterIdx = mod.chapters.findIndex(c => c.id === chapterId);

        let html = '<div class="chapter-page">';

        // Breadcrumb
        html += '<div class="chapter-breadcrumb">';
        html += '<a href="#" onclick="navigateTo(\'home\'); return false;">Home</a> / ';
        html += '<a href="#" onclick="navigateTo(\'module\',' + mod.id + '); return false;">Module ' + mod.id + ': ' + escHtml(mod.title) + '</a> / ';
        html += 'Chapter ' + (chapterIdx + 1);
        html += '</div>';

        // Title
        html += '<div class="chapter-title-area">';
        html += '<div class="chapter-label">Module ' + mod.id + ' &bull; Chapter ' + (chapterIdx + 1) + '</div>';
        html += '<h1>' + escHtml(ch.title) + '</h1>';
        html += '</div>';

        // Video
        if (ch.videoId) {
            html += '<div class="video-label">Recommended Video</div>';
            html += '<div class="video-container">';
            html += '<iframe src="https://www.youtube.com/embed/' + ch.videoId + '" title="' + escHtml(ch.videoTitle || ch.title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
            html += '</div>';
        }

        // Content
        html += '<div class="chapter-body">';
        html += ch.content;
        html += '</div>';

        // Mark as read button & Navigation
        html += '<div class="chapter-nav">';

        // Previous chapter
        if (chapterIdx > 0) {
            const prev = mod.chapters[chapterIdx - 1];
            html += '<button class="chapter-nav-btn" onclick="navigateTo(\'chapter\',' + mod.id + ',' + prev.id + ')">&#8592; Previous</button>';
        } else if (mod.id > 1) {
            // Go to previous module's last chapter
            const prevMod = getModule(mod.id - 1);
            if (prevMod) {
                const lastCh = prevMod.chapters[prevMod.chapters.length - 1];
                html += '<button class="chapter-nav-btn" onclick="navigateTo(\'chapter\',' + prevMod.id + ',' + lastCh.id + ')">&#8592; Prev Module</button>';
            }
        } else {
            html += '<div></div>';
        }

        // Take Quiz button
        html += '<button class="chapter-nav-btn quiz-btn" onclick="markAndQuiz(' + mod.id + ',' + ch.id + ')">Take Quiz &#8594;</button>';

        // Next chapter (skip quiz)
        if (chapterIdx < mod.chapters.length - 1) {
            const next = mod.chapters[chapterIdx + 1];
            html += '<button class="chapter-nav-btn" onclick="navigateTo(\'chapter\',' + mod.id + ',' + next.id + ')">Skip to Next &#8594;</button>';
        } else if (mod.id < window.COURSE_DATA.modules.length) {
            const nextMod = getModule(mod.id + 1);
            if (nextMod) {
                html += '<button class="chapter-nav-btn" onclick="navigateTo(\'module\',' + nextMod.id + ')">Next Module &#8594;</button>';
            }
        }

        html += '</div>';
        html += '</div>';

        document.getElementById('chapter-content').innerHTML = html;
    }

    window.markAndQuiz = function (moduleId, chapterId) {
        markChapterComplete(moduleId, chapterId);
        navigateTo('quiz', moduleId, chapterId);
    };

    // ---- Render: Quiz Page ----
    function renderQuiz(moduleId, chapterId) {
        const quizKey = moduleId + '-' + chapterId;
        const quizData = window.QUIZ_DATA[quizKey];
        const mod = getModule(moduleId);
        const ch = getChapter(moduleId, chapterId);

        if (!quizData || !mod || !ch) {
            document.getElementById('quiz-content').innerHTML =
                '<div class="quiz-page"><div class="quiz-header"><h1>Quiz Not Available</h1><p>This quiz is coming soon.</p></div>' +
                '<div style="text-align:center;margin-top:32px;"><button class="btn-primary" onclick="navigateTo(\'chapter\',' + moduleId + ',' + chapterId + ')">Back to Chapter</button></div></div>';
            return;
        }

        // Initialize quiz state
        state.quizState = {
            moduleId,
            chapterId,
            currentQuestion: 0,
            answers: new Array(quizData.questions.length).fill(-1),
            submitted: new Array(quizData.questions.length).fill(false),
            score: 0,
            finished: false
        };

        renderQuizQuestion();
    }

    function renderQuizQuestion() {
        const qs = state.quizState;
        const quizKey = qs.moduleId + '-' + qs.chapterId;
        const quizData = window.QUIZ_DATA[quizKey];
        const mod = getModule(qs.moduleId);
        const q = quizData.questions[qs.currentQuestion];
        const total = quizData.questions.length;
        const idx = qs.currentQuestion;

        let html = '<div class="quiz-page">';

        // Header
        html += '<div class="quiz-header">';
        html += '<div class="quiz-label">Module ' + qs.moduleId + ' Quiz</div>';
        html += '<h1>' + escHtml(quizData.title) + '</h1>';
        html += '<p>Question ' + (idx + 1) + ' of ' + total + '</p>';
        html += '</div>';

        // Progress bar
        html += '<div class="quiz-progress-bar">';
        for (let i = 0; i < total; i++) {
            let cls = 'quiz-progress-segment';
            if (qs.submitted[i]) {
                cls += qs.answers[i] === quizData.questions[i].correct ? ' correct' : ' incorrect';
            } else if (i === idx) {
                cls += ' active';
            }
            html += '<div class="' + cls + '"></div>';
        }
        html += '</div>';

        // Question card
        html += '<div class="quiz-question-card">';
        html += '<div class="quiz-question-num">Question ' + (idx + 1) + '</div>';
        html += '<div class="quiz-question-text">' + escHtml(q.question) + '</div>';

        // Options
        html += '<div class="quiz-options">';
        const letters = ['A', 'B', 'C', 'D'];
        q.options.forEach((opt, optIdx) => {
            let cls = 'quiz-option';
            if (qs.submitted[idx]) {
                cls += ' disabled';
                if (optIdx === q.correct) cls += ' correct';
                else if (optIdx === qs.answers[idx] && optIdx !== q.correct) cls += ' incorrect';
            } else if (qs.answers[idx] === optIdx) {
                cls += ' selected';
            }
            html += '<div class="' + cls + '" onclick="selectQuizOption(' + optIdx + ')">';
            html += '<div class="quiz-option-letter">' + letters[optIdx] + '</div>';
            html += '<div class="quiz-option-text">' + escHtml(opt) + '</div>';
            html += '</div>';
        });
        html += '</div>';

        // Explanation
        html += '<div class="quiz-explanation' + (qs.submitted[idx] ? ' show' : '') + '">';
        html += '<h4>Explanation</h4>';
        html += '<p>' + escHtml(q.explanation) + '</p>';
        html += '</div>';

        html += '</div>';

        // Controls
        html += '<div class="quiz-controls">';
        if (!qs.submitted[idx]) {
            html += '<div></div>';
            html += '<button class="quiz-submit-btn" onclick="submitQuizAnswer()" ' + (qs.answers[idx] === -1 ? 'disabled' : '') + '>Submit Answer</button>';
        } else {
            html += '<div style="font-size:14px;color:var(--text-muted);">' +
                (qs.answers[idx] === q.correct ? '<span style="color:var(--accent-green);font-weight:700;">Correct!</span>' : '<span style="color:var(--accent-red);font-weight:700;">Incorrect</span>') +
                '</div>';
            if (idx < total - 1) {
                html += '<button class="quiz-next-btn" onclick="nextQuizQuestion()">Next Question &#8594;</button>';
            } else {
                html += '<button class="quiz-submit-btn" onclick="finishQuiz()">See Results</button>';
            }
        }
        html += '</div>';

        html += '</div>';

        document.getElementById('quiz-content').innerHTML = html;
    }

    window.selectQuizOption = function (optIdx) {
        const qs = state.quizState;
        if (qs.submitted[qs.currentQuestion]) return;
        qs.answers[qs.currentQuestion] = optIdx;
        renderQuizQuestion();
    };

    window.submitQuizAnswer = function () {
        const qs = state.quizState;
        const idx = qs.currentQuestion;
        if (qs.answers[idx] === -1) return;
        qs.submitted[idx] = true;

        const quizKey = qs.moduleId + '-' + qs.chapterId;
        const quizData = window.QUIZ_DATA[quizKey];
        if (qs.answers[idx] === quizData.questions[idx].correct) {
            qs.score++;
        }

        renderQuizQuestion();
    };

    window.nextQuizQuestion = function () {
        state.quizState.currentQuestion++;
        renderQuizQuestion();
    };

    window.finishQuiz = function () {
        const qs = state.quizState;
        const quizKey = qs.moduleId + '-' + qs.chapterId;
        const quizData = window.QUIZ_DATA[quizKey];
        const total = quizData.questions.length;
        const pct = Math.round((qs.score / total) * 100);

        // Save score
        saveQuizScore(qs.moduleId, qs.chapterId, qs.score, total);
        markChapterComplete(qs.moduleId, qs.chapterId);

        let scoreClass = 'needs-work';
        let label = 'Keep Studying';
        if (pct >= 80) { scoreClass = 'excellent'; label = 'Excellent Work!'; }
        else if (pct >= 60) { scoreClass = 'good'; label = 'Good Effort!'; }

        let html = '<div class="quiz-page">';
        html += '<div class="quiz-header">';
        html += '<div class="quiz-label">Quiz Complete</div>';
        html += '<h1>' + escHtml(quizData.title) + '</h1>';
        html += '</div>';

        html += '<div class="quiz-results">';
        html += '<div class="quiz-results-score ' + scoreClass + '">' + pct + '%</div>';
        html += '<div class="quiz-results-label">' + label + '</div>';
        html += '<div class="quiz-results-detail">You scored ' + qs.score + ' out of ' + total + ' questions correctly.</div>';

        html += '<div class="quiz-results-actions">';
        html += '<button class="btn-primary" onclick="navigateTo(\'quiz\',' + qs.moduleId + ',' + qs.chapterId + ')">Retake Quiz</button>';

        // Find next chapter
        const mod = getModule(qs.moduleId);
        const chIdx = mod.chapters.findIndex(c => c.id === qs.chapterId);
        if (chIdx < mod.chapters.length - 1) {
            const next = mod.chapters[chIdx + 1];
            html += '<button class="btn-secondary" onclick="navigateTo(\'chapter\',' + qs.moduleId + ',' + next.id + ')">Next Chapter &#8594;</button>';
        } else {
            // Next module
            const nextMod = getModule(qs.moduleId + 1);
            if (nextMod) {
                html += '<button class="btn-secondary" onclick="navigateTo(\'module\',' + nextMod.id + ')">Next Module &#8594;</button>';
            } else {
                html += '<button class="btn-secondary" onclick="navigateTo(\'progress\')">View Progress</button>';
            }
        }

        html += '<button class="btn-outline" onclick="navigateTo(\'module\',' + qs.moduleId + ')">Back to Module</button>';
        html += '</div>';

        // Breakdown
        html += '<div class="quiz-results-breakdown">';
        html += '<h3>Question Review</h3>';
        quizData.questions.forEach((q, i) => {
            const wasCorrect = qs.answers[i] === q.correct;
            html += '<div class="quiz-review-item ' + (wasCorrect ? 'was-correct' : 'was-incorrect') + '">';
            html += '<div class="quiz-review-question">Q' + (i + 1) + ': ' + escHtml(q.question) + '</div>';
            html += '<div class="quiz-review-answer">';
            if (wasCorrect) {
                html += '<span class="correct-answer">Your answer: ' + escHtml(q.options[qs.answers[i]]) + '</span>';
            } else {
                html += '<span class="wrong-answer">Your answer: ' + escHtml(q.options[qs.answers[i]]) + '</span>';
                html += '<span class="correct-answer">Correct: ' + escHtml(q.options[q.correct]) + '</span>';
            }
            html += '</div>';
            html += '</div>';
        });
        html += '</div>';

        html += '</div>';
        html += '</div>';

        document.getElementById('quiz-content').innerHTML = html;
    };

    // ---- Render: Progress Page ----
    function renderProgress() {
        const progress = getProgress();
        const modules = window.COURSE_DATA.modules;

        let totalChapters = 0;
        let totalCompleted = 0;
        let totalQuizzes = 0;
        let totalQuizScore = 0;
        let totalQuizMax = 0;

        modules.forEach(mod => {
            totalChapters += mod.chapters.length;
            totalCompleted += (progress.completedChapters[mod.id] || []).length;
            mod.chapters.forEach(ch => {
                const score = getQuizScore(mod.id, ch.id);
                if (score) {
                    totalQuizzes++;
                    totalQuizScore += score.score;
                    totalQuizMax += score.total;
                }
            });
        });

        const overallPct = totalChapters > 0 ? Math.round((totalCompleted / totalChapters) * 100) : 0;
        const avgScore = totalQuizMax > 0 ? Math.round((totalQuizScore / totalQuizMax) * 100) : 0;

        let html = '';

        // Overview stats
        html += '<div class="progress-overview">';
        html += '<div class="progress-stat-card"><div class="progress-stat-value">' + overallPct + '%</div><div class="progress-stat-label">Course Complete</div></div>';
        html += '<div class="progress-stat-card"><div class="progress-stat-value">' + totalCompleted + '/' + totalChapters + '</div><div class="progress-stat-label">Chapters Done</div></div>';
        html += '<div class="progress-stat-card"><div class="progress-stat-value">' + totalQuizzes + '</div><div class="progress-stat-label">Quizzes Taken</div></div>';
        html += '<div class="progress-stat-card"><div class="progress-stat-value">' + avgScore + '%</div><div class="progress-stat-label">Avg Quiz Score</div></div>';
        html += '</div>';

        // Per-module breakdown
        modules.forEach(mod => {
            const completedCount = (progress.completedChapters[mod.id] || []).length;
            const pct = Math.round((completedCount / mod.chapters.length) * 100);

            let quizInfo = [];
            mod.chapters.forEach(ch => {
                const score = getQuizScore(mod.id, ch.id);
                if (score) {
                    quizInfo.push(score.score + '/' + score.total);
                }
            });

            html += '<div class="progress-module-card">';
            html += '<div class="progress-module-header">';
            html += '<span class="progress-module-name">Module ' + mod.id + ': ' + escHtml(mod.title) + '</span>';
            html += '<span class="progress-module-pct">' + pct + '%</span>';
            html += '</div>';
            html += '<div class="progress-bar-bg"><div class="progress-bar-fill" style="width:' + pct + '%"></div></div>';
            if (quizInfo.length > 0) {
                html += '<div class="progress-quiz-scores">Quiz scores: ' + quizInfo.join(', ') + '</div>';
            } else {
                html += '<div class="progress-quiz-scores">No quizzes taken yet</div>';
            }
            html += '</div>';
        });

        // Reset button
        html += '<div style="text-align:center;margin-top:48px;">';
        html += '<button class="btn-outline" onclick="resetProgress()" style="color:var(--accent-red);border-color:var(--accent-red);">Reset All Progress</button>';
        html += '</div>';

        document.getElementById('progress-content').innerHTML = html;
    }

    window.resetProgress = function () {
        if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
            localStorage.removeItem(STORAGE_KEY);
            renderProgress();
        }
    };

    // ---- Utility: HTML Escape ----
    function escHtml(str) {
        if (!str) return '';
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    // ---- Scroll-based nav styling ----
    window.addEventListener('scroll', function () {
        const nav = document.getElementById('main-nav');
        if (window.scrollY > 20) {
            nav.style.boxShadow = '0 2px 20px rgba(0,0,0,0.3)';
        } else {
            nav.style.boxShadow = 'none';
        }
    });

    // ---- Initialize ----
    document.addEventListener('DOMContentLoaded', function () {
        // Check if URL has hash
        if (window.location.hash) {
            const hash = window.location.hash.substring(1);
            const parts = hash.split('/');
            if (parts[0] === 'module' && parts[1]) {
                navigateTo('module', parseInt(parts[1]));
            } else if (parts[0] === 'chapter' && parts[1] && parts[2]) {
                navigateTo('chapter', parseInt(parts[1]), parseInt(parts[2]));
            } else if (parts[0] === 'curriculum') {
                navigateTo('curriculum');
            } else if (parts[0] === 'progress') {
                navigateTo('progress');
            }
        }
    });

})();
