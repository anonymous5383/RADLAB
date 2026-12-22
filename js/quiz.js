/* RADLAB quiz */
(function () {
  'use strict';

  /* ---------- Quiz ---------- */
  const quizData = [
    {
      q: "Which interaction between X-ray photons and the patient mainly creates image contrast?",
      options: ["Photoelectric absorption", "Compton scatter", "Coherent scatter", "Bremsstrahlung"],
      answer: 0,
      why: "Photoelectric absorption depends strongly on tissue atomic number and density. Bone absorbs more photons than soft tissue, so the detector receives different exposures and the image gets contrast. Compton scatter mostly adds fog."
    },
    {
      q: "What is the main source of radiation dose to the radiographer in general radiography?",
      options: ["Scatter radiation from the patient", "Leakage radiation through the tube housing", "The primary beam after it passes through the patient", "Characteristic radiation from the image receptor"],
      answer: 0,
      why: "Compton scatter leaving the patient is the main occupational source. The housing shields leakage, and collimation limits the primary beam."
    },
    {
      q: "You raise kVp by 15%, from 80 kVp to 92 kVp. What should you do to mAs to keep the exposure similar?",
      options: ["Halve it", "Double it", "Keep it the same", "Multiply it by 4"],
      answer: 0,
      why: "The 15% rule: a 15% rise in kVp roughly doubles the exposure at the detector, so halve the mAs. It is a starting estimate; check EI or DI."
    },
    {
      q: "Which change makes the X-ray beam more penetrating?",
      options: ["Raising kVp", "Raising mAs", "Moving the tube closer to the patient", "Using a larger focal spot"],
      answer: 0,
      why: "kVp sets the maximum and average photon energy, so it controls beam quality and penetration. Raising mAs only adds more photons of the same energies."
    },
    {
      q: "What SID is standard for an adult PA erect chest radiograph?",
      options: ["180 cm (72 in)", "100 cm (40 in)", "60 cm (24 in)", "250 cm (98 in)"],
      answer: 0,
      why: "A long SID of 180 cm reduces magnification of the heart and improves sharpness. Most other adult projections use 100 cm."
    },
    {
      q: "A deviation index (DI) of +3 means what?",
      options: ["Receptor exposure is about twice the target", "Receptor exposure is 3% above the target", "Receptor exposure is 30% below the target", "Receptor exposure matches the target"],
      answer: 0,
      why: "DI = 10 log10(EI received ÷ EI target). At +3, 10^(3/10) = 2, so the receptor got about twice the target exposure."
    },
    {
      q: "A trauma patient cannot stand. Which abdomen projection can show air–fluid levels?",
      options: ["Left lateral decubitus with a horizontal beam", "Supine AP abdomen", "Prone PA abdomen", "AP abdomen with a vertical beam"],
      answer: 0,
      why: "Air–fluid levels need gravity and a beam that runs horizontally along the boundary. A left lateral decubitus view with a horizontal central ray lets air rise and fluid settle."
    },
    {
      q: "You double the SID from 100 cm to 200 cm. What mAs keeps the same exposure at the detector?",
      options: ["Multiply by 4", "Multiply by 2", "Keep it the same", "Divide by 4"],
      answer: 0,
      why: "The direct square law: mAs2 = mAs1 × (d2/d1)². Doubling the distance gives a factor of 4."
    },
    {
      q: "Which action best reduces the amount of scatter reaching the image receptor?",
      options: ["Collimate tightly to the anatomy of interest", "Increase the field size", "Raise kVp and remove the grid", "Move the receptor farther from the patient"],
      answer: 0,
      why: "A smaller field means less irradiated tissue, so fewer Compton interactions. A grid also absorbs scatter, but collimation is the first step."
    },
    {
      q: "With one dosimeter badge and a lead apron, where should the badge be worn during fluoroscopy?",
      options: ["At collar level, outside the lead apron", "Under the apron at the waist only", "On the wrist", "On the X-ray tube housing"],
      answer: 0,
      why: "The apron protects the torso, not the head, neck and eyes. A collar-level badge outside the apron estimates that dose. If a second badge is used, it goes at the waist under the apron."
    }
  ];

  const quizList = document.getElementById('quiz-list');
  const quizProgress = document.getElementById('quiz-progress');
  const quizScoreEl = document.getElementById('quiz-score');
  const quizSummary = document.getElementById('quiz-summary');
  const quizRestart = document.getElementById('quiz-restart');

  if (quizList && quizProgress && quizScoreEl && quizSummary) {
    let answered = 0;
    let correct = 0;
    const letters = ['A', 'B', 'C', 'D'];

    function updateQuizBar() {
      quizProgress.textContent = answered + ' of ' + quizData.length + ' answered';
      quizScoreEl.textContent = 'Correct: ' + correct;
    }

    function finishQuiz() {
      let note;
      if (correct === quizData.length) note = 'Perfect score. You can explain the beam to a classmate.';
      else if (correct >= 8) note = 'Strong work. Read the explanations for the ones you missed.';
      else if (correct >= 6) note = 'Good start. Review physics and image quality, then try again.';
      else note = 'Take another pass through the sections above, then reset and try again.';
      quizSummary.textContent = 'You scored ' + correct + ' / ' + quizData.length + '. ' + note;
      quizSummary.hidden = false;
    }

    function renderQuiz() {
      answered = 0;
      correct = 0;
      quizSummary.hidden = true;
      quizSummary.textContent = '';
      quizList.innerHTML = '';

      quizData.forEach((item, qi) => {
        const article = document.createElement('article');
        article.className = 'quiz-q card';

        const head = document.createElement('div');
        head.className = 'q-head';
        const num = document.createElement('span');
        num.className = 'q-num';
        num.textContent = 'Q' + String(qi + 1).padStart(2, '0');
        const title = document.createElement('h3');
        title.textContent = item.q;
        head.append(num, title);

        const optionsWrap = document.createElement('div');
        optionsWrap.className = 'options';
        const buttons = item.options.map((text, oi) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'opt';
          const letter = document.createElement('span');
          letter.className = 'opt-letter';
          letter.textContent = letters[oi];
          const label = document.createElement('span');
          label.textContent = text;
          btn.append(letter, label);
          optionsWrap.appendChild(btn);
          return btn;
        });

        const explain = document.createElement('p');
        explain.className = 'explain';
        explain.hidden = true;
        const whyStrong = document.createElement('strong');
        whyStrong.textContent = 'Why: ';
        explain.append(whyStrong, document.createTextNode(item.why));

        buttons.forEach((btn, oi) => {
          btn.addEventListener('click', () => {
            if (article.dataset.answered === '1') return;
            article.dataset.answered = '1';
            buttons.forEach((b) => { b.disabled = true; });
            buttons[item.answer].classList.add('correct');
            if (oi === item.answer) {
              correct += 1;
            } else {
              btn.classList.add('wrong');
            }
            explain.hidden = false;
            answered += 1;
            updateQuizBar();
            if (answered === quizData.length) finishQuiz();
          });
        });

        article.append(head, optionsWrap, explain);
        quizList.appendChild(article);
      });

      updateQuizBar();
    }

    if (quizRestart) quizRestart.addEventListener('click', renderQuiz);
    renderQuiz();
  }
})();
