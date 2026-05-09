const subjects = [
  "ハイレバ",
  "無理ロット",
  "全力ロット",
  "取り返し注文",
  "深夜のポジション",
  "連敗後の注文",
  "指標前の大ロット",
  "雑なナンピン",
  "焦ったポジション",
  "退屈なポジション",
  "一撃狙い",
  "損切り逃げ",
  "熱いロット",
  "寝不足トレード",
  "介入前の油断",
  "フルレバ",
  "感情トレード",
  "予定外の追加",
  "祈るだけのポジション",
  "雑なエントリー"
];

const endings = [
  "カッコ悪い",
  "だいたい危ない",
  "口座に悪い",
  "冷静じゃない",
  "退場に近い",
  "利益より怖い",
  "今日は休もう",
  "今日は見送ろう",
  "ロットを下げよう",
  "深呼吸しよう",
  "資金を削る",
  "反射になりやすい",
  "判断をにぶらせる",
  "明日を削る",
  "損切りを遅らせる",
  "ルールを壊す",
  "口座より気分を優先している",
  "サイズを下げる場面",
  "今日は避けたい",
  "生き残りにくい"
];

const fixedQuotes = [
  "ハイレバ、カッコ悪い",
  "ロット下げろ",
  "退場が一番ダサい",
  "介入は容赦ない",
  "100pipsは普通に来る",
  "一回見送れ",
  "今日は守れ",
  "勝つ前に残れ",
  "取り返すな",
  "焦るな",
  "入るな、待て",
  "小さく張れ",
  "明日も相場はある",
  "注文前に止まれ",
  "負けを追うな",
  "証拠金は命綱",
  "ロットは軽く",
  "休むのも技術",
  "欲張るな",
  "今日は飛ばすな"
];

function buildQuotes() {
  const quotes = [...fixedQuotes];

  for (const subject of subjects) {
    for (const ending of endings) {
      const quote = `${subject}\n${ending}`;
      if (!quotes.includes(quote)) {
        quotes.push(quote);
      }
      if (quotes.length === 365) {
        return quotes;
      }
    }
  }

  return quotes;
}

const quotes = buildQuotes();
const todayQuote = document.querySelector("#todayQuote");
const nextButton = document.querySelector("#nextButton");
let currentIndex = quoteIndexForDate();

function dayOfYear(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start + (start.getTimezoneOffset() - date.getTimezoneOffset()) * 60000;
  return Math.floor(diff / 86400000);
}

function quoteIndexForDate(date = new Date()) {
  return (dayOfYear(date) - 1) % quotes.length;
}

function showQuote(index) {
  todayQuote.textContent = quotes[index % quotes.length];
}

nextButton.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % quotes.length;
  showQuote(currentIndex);
});

showQuote(currentIndex);
