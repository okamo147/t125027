const quizData = [
  {
    question: "日本列島はいくつのプレートが関わっている？",
    choices: ["2枚", "3枚", "4枚"],
    correctIndex: 2
  },
  {
    question: "恐竜が栄えたのはいつ？",
    choices: ["古生代", "中生代", "新生代"],
    correctIndex: 1
  },
   {
    question: "地震のP波S波について正しいのは？",
    choices: ["S波の2が速い", "両方とも音波", "P波は縦波、S波は横波"],
    correctIndex: 2
  },
   {
    question: "火成岩に分類されるものはどれ？",
    choices: ["花崗岩", "石灰岩", "砂岩"],
    correctIndex: 0
  },
   {
    question: "マグマが地下深くでゆっくり冷えてできる岩石は？",
    choices: ["火山岩", "変成岩", "深成岩"],
    correctIndex: 2
  },
   {
    question: "プレート境界でプレートが沈みこむことでできるものは？",
    choices: ["海溝", "大陸棚", "三角州"],
    correctIndex: 0
  },
   {
    question: "化石が多く含まれる岩石は？",
    choices: ["火成岩", "変成岩", "堆積岩"],
    correctIndex: 2
  },
   {
    question: "震源の真上にある地表の点をなんという？",
    choices: ["震源", "震央", "震点"],
    correctIndex: 1
  },
   {
    question: "「不整合」とは地層においてどのような現象？？",
    choices: ["同じ種類の地層が連続している", "時間の断絶がある地層の境界", "地層が水平に積もっている状態"],
    correctIndex: 1
  },
   {
    question: "「チャート」と呼ばれる堆積岩は主に何によってできている？",
    choices: ["石灰質プランクトンの殻", "粘土鉱物の圧縮", "放散虫などのシリカ質殻"],
    correctIndex: 2
  },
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
