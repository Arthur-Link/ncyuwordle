// 可供遊戲隨機選擇的英文答案清單
var answers = ["APPLE", "BEACH", "CHAIR", "DANCE", "EARTH", "FRUIT", "GRAPE", "HOUSE", "LIGHT", "MOUSE"];

// 隨機選出一個答案
var answer = answers[Math.floor(Math.random() * answers.length)];

// 記錄目前猜測的列數、目前輸入的單字，以及遊戲是否結束
var currentRow = 0;
var currentWord = "";
var gameOver = false;

// 取得 HTML 中用來顯示棋盤與提示文字的元素
var board = document.getElementById("board");
var message = document.getElementById("message");

// 建立 30 個方格：每列 5 格，共有 6 列
for (var i = 0; i < 30; i++) {
  var tile = document.createElement("div");
  tile.className = "tile";
  board.appendChild(tile);
}

// 在目前列的下一格加入一個字母
function addLetter(letter) {
  // 遊戲結束或目前單字已滿 5 個字母時，不再加入字母
  if (gameOver || currentWord.length >= 5) {
    return;
  }

  currentWord += letter;

  // 將「列數」和「列內位置」換算成棋盤中的方格索引
  var tileIndex = currentRow * 5 + currentWord.length - 1;
  board.children[tileIndex].textContent = letter;
}

// 刪除目前單字的最後一個字母
function removeLetter() {
  // 遊戲結束或目前沒有字母可刪除時，不執行刪除
  if (gameOver || currentWord.length === 0) {
    return;
  }

  var tileIndex = currentRow * 5 + currentWord.length - 1;
  board.children[tileIndex].textContent = "";

  // 移除字串中的最後一個字母
  currentWord = currentWord.slice(0, -1);
}

// 按下 Enter 後送出目前的單字並進行判定
function submitWord() {
  // 遊戲結束後不能再送出
  if (gameOver) {
    return;
  }

  // 單字必須剛好有 5 個字母
  if (currentWord.length !== 5) {
    message.textContent = "請輸入 5 個字母";
    return;
  }

  // 將答案拆成字母陣列，用來追蹤尚未配對的字母
  var remainingAnswer = answer.split("");

  // 第一輪：先找出字母和位置都正確的綠色格
  for (var i = 0; i < 5; i++) {
    var tile = board.children[currentRow * 5 + i];

    // 位置相同且字母相同
    if (currentWord[i] === answer[i]) {
      tile.classList.remove("present", "absent");
      tile.classList.add("correct");

      // 設為 null，避免此字母在第二輪被重複配對
      remainingAnswer[i] = null;
    }
  }

  // 第二輪：處理黃色格和灰色格
  for (var i = 0; i < 5; i++) {
    var tile = board.children[currentRow * 5 + i];

    // 綠色格已經判定過，直接跳到下一格
    if (tile.classList.contains("correct")) {
      continue;
    }

    // 搜尋目前字母是否存在於尚未配對的答案中
    var foundIndex = remainingAnswer.indexOf(currentWord[i]);

    // 找到字母代表答案中有此字母，但位置不正確
    if (foundIndex !== -1) {
      tile.classList.remove("correct", "absent");
      tile.classList.add("present");

      // 消耗已配對的答案字母
      remainingAnswer[foundIndex] = null;
    } else {
      // 找不到字母代表答案中不存在此字母
      tile.classList.remove("correct", "present");
      tile.classList.add("absent");
    }
  }

  // 完整單字與答案相同時，遊戲勝利
  if (currentWord === answer) {
    message.textContent = "答對了！";
    gameOver = true;
    return;
  }

  // 沒有答對：前往下一列並清除目前輸入的單字
  currentRow++;
  currentWord = "";
  message.textContent = "";

  // 猜完第 6 列仍未答對時，顯示答案並結束遊戲
  if (currentRow === 6) {
    message.textContent = "答案是 " + answer;
    gameOver = true;
  }
}

// 監聽實體鍵盤的按鍵事件
document.addEventListener("keydown", function (event) {
  // 取得按鍵並轉成大寫，方便與英文答案比較
  var key = event.key.toUpperCase();

  // Enter：送出目前單字
  if (key === "ENTER") {
    submitWord();
  // Backspace：刪除最後一個字母
  } else if (key === "BACKSPACE") {
    removeLetter();
  // 正規表達式只接受單一的英文字母 A 到 Z
  } else if (/^[A-Z]$/.test(key)) {
    addLetter(key);
  }
});

