const quizData = [
  {
    question: "ブラックホールの「事象の地平線」とは何を示す？",
    choices: ["重力が最も強い場所", "光さえ脱出できない境界", "ブラックホールの中心"],
    correctIndex: 0
  },
  {
    question: "現在公式に定められている、全天の星座の数はいくつ？",
    choices: ["88","135","1024"],
    correctIndex: 0
  },
  {
    question: "地球から月まで時速4kmで歩いていくとどのくらいかかる？",
    choices: ["およそ1週間","およそ1年","およそ10年"],
    correctIndex: 2
  },
  {
     question: "月食が起きる時の位置関係は？",
    choices: ["地球ー太陽ー月","地球ー月ー太陽","太陽ー地球ー月"],
    correctIndex: 2
  },
  {
     question: "太陽系で最も大きい惑星は？",
    choices: ["金星","木星","火星"],
    correctIndex: 1
  },
  {
     question: "月の満ち欠けが一周するのにかかる日数は？",
    choices: ["約24日","約29.5日","約31日"],
    correctIndex: 1
  },
  {
     question: "地球の自転が一回転するのにかかる時間は？",
    choices: ["24時間ちょうど","約23時間56分","約24時間4分"],
    correctIndex: 1
  },
  {
     question: "太陽の寿命の最終段階でなる天体はどれ？",
    choices: ["ブラックホール","赤色巨星","白色矮星"],
    correctIndex: 2
  },
  {
    question: "北極星(ポラリス)はどの星座の一部？",
    choices: ["オリオン座","カシオペア座","こぐま座"],
    correctIndex: 2
  }
];

let currentQuestion = 0;

const questionEl = document.getElementById('question');
const buttons = document.querySelectorAll('.choice');
const feedback = document.getElementById('feedback');
const retryBtn = document.getElementById('retry-btn');
const nextBtn = document.getElementById('next-btn');
const afterButtons = document.querySelector('.after-buttons');
const title = document.getElementById('quiz-title');
const backBtn = document.getElementById('back-to-top');

loadQuestion();

function loadQuestion() {
  const q = quizData[currentQuestion];
  title.textContent = `問題 ${currentQuestion + 1}`;
  questionEl.textContent = q.question;
  buttons.forEach((btn, i) => {
    btn.textContent = q.choices[i];
    btn.disabled = false;
  });
  feedback.textContent = '';
  afterButtons.style.display = 'none';
}

// 回答処理
buttons.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    const correct = quizData[currentQuestion].correctIndex;
    if (index === correct) {
      feedback.textContent = '正解！';
      feedback.style.color = 'green';
    } else {
      feedback.textContent = '不正解…';
      feedback.style.color = 'red';
    }
    buttons.forEach(b => b.disabled = true);
    afterButtons.style.display = 'flex';
  });
});

// やり直しボタン
retryBtn.addEventListener('click', () => {
  loadQuestion(); // 同じ問題を再読込
});

// 次の問題ボタン
nextBtn.addEventListener('click', () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showFinalMessage();
  }
});

// 最初は表示しない（念のためJS側でも）
backBtn.style.display = 'none';

// 最後の問題後に表示
function showFinalMessage() {
  title.textContent = "クイズ終了！";
  questionEl.textContent = "おつかれさまでした！";
  feedback.textContent = '';

  buttons.forEach(btn => {
    btn.style.display = 'none';
  });

  afterButtons.style.display = 'none';

  // トップに戻るボタンを表示
  backBtn.style.display = 'block';

  // ページ遷移処理
  backBtn.addEventListener('click', () => {
    window.location.href = "top.html";
  });
}

