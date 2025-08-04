const quizData = [
  {
    question: "夏によく発生する「積乱雲」の別名は？",
    choices: ["ひつじ雲", "すじ雲", "入道雲"],
    correctIndex: 2
  },
  {
    question: "梅雨をもたらす前線はどれ？",
    choices: ["温暖前線", "停滞前線", "閉塞前線"],
    correctIndex: 1
  },
  {
      question: "飛行機の運航に最も影響を与える地上に接する雲は？",
    choices: ["積乱雲", "層雲", "霧"],
    correctIndex: 2
  },
  {
     question: "「エルニーニョ現象」が発生すると、日本の夏はどのような傾向になることが多い？",
    choices: ["とてつもない猛暑", "冷夏・多雨", "台風が激減"],
    correctIndex: 1
  },
  {
        question: "日本の気象庁が使う「アメダス」の正式名称はどれ？",
    choices: ["All-weather Monitoring System", "Automated Meteorological Data Acquisition System", "Atmospheric Meteorology Data System"],
    correctIndex: 1
  },
  {
        question: "「ダウンバースト」とは何？",
    choices: ["台風の目の内部で起きる下降気流", "冷たい気団が地表で停滞する現象", "積乱雲から吹き下ろす激しい下降気流"],
    correctIndex: 2
  },
  {
        question: "冬に日本海側で大雪を降らせる主な気団は？",
    choices: ["小笠原気団", "オホーツク気団", "シベリア気団"],
    correctIndex: 2
  },
  {    question: "積乱雲が急速に発達する際に必要な条件に含まれないものは？",
    choices: ["安定した大気", "地上の高温多湿", "上昇気流"],
    correctIndex: 0
  },
  {
        question: "「雷三日」とは何を意味する？",
    choices: ["雷が鳴ると3日間晴れる", "雷の音は3日間響く", "雷がなると3日間雷が続く"],
    correctIndex: 2
  },
  {
        question: "台風の強さを決める指標は？",
    choices: ["最大瞬間風速", "雨量と移動速度", "中心気圧と最大風速"],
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

retryBtn.addEventListener('click', () => {
  loadQuestion();
});

nextBtn.addEventListener('click', () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showFinalMessage();
  }
});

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

