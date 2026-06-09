document.addEventListener("DOMContentLoaded", () => {
  let score = 0;
  let isGameOver = false;
  let isGameStarted = false;
  const scoreDisplay = document.getElementById("score");
  const messageDisplay = document.getElementById("message");
  const clickButton = document.getElementById("clickButton");
  const countdownDisplay = document.getElementById("countdown");

  const gameTimeInSeconds = 10; // Игра длится 10 секунд
  let timeLeft = gameTimeInSeconds;

  // Функция для обновления отображения времени
  function updateCountdown() {
    countdownDisplay.textContent = `Осталось времени: ${timeLeft} сек.`;
  }

  // Обработчик клика по кнопке
  clickButton.addEventListener("click", () => {
    if (!isGameStarted) {
      isGameStarted = true;
      // Начало игры: запускаем отсчет времени
      const countdownInterval = setInterval(() => {
        if (!isGameOver) {
          timeLeft--;
          updateCountdown();
          if (timeLeft <= 0) {
            clearInterval(countdownInterval);
            isGameOver = true;
            messageDisplay.textContent = "Игра закончена! Ваш рекорд: " + score;
          }
        }
      }, 1000); 
    }

    if (!isGameOver) {
      score++;
      scoreDisplay.textContent = `Счет: ${score}`;
    }
  });

  // Начальное отображение времени
  updateCountdown();
});
