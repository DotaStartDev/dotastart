
import { useState } from "react";

const questions = [
  {
    question: "Какова главная цель игры Dota 2?",
    answers: [
      "Уничтожить всех героев противника",
      "Уничтожить Древний противника",
      "Уничтожить все башни",
      "Собрать больше всего золота",
    ],
    correct: 1,
    explanation:
      "Главная цель — уничтожить Древний (Ancient) противника. Именно это приносит победу команде.",
  },
  {
    question: "Сколько игроков находится в одной команде?",
    answers: ["3 игрока", "4 игрока", "5 игроков", "6 игроков"],
    correct: 2,
    explanation:
      "В стандартном матче Dota 2 две команды по пять игроков.",
  },
  {
    question: "Для чего нужно золото?",
    answers: [
      "Для покупки предметов",
      "Для изменения карты",
      "Для выбора команды",
      "Для увеличения времени матча",
    ],
    correct: 0,
    explanation:
      "Золото используется для покупки предметов, которые усиливают героя и дают ему новые возможности.",
  },
  {
    question: "Что даёт герою опыт?",
    answers: [
      "Дополнительное золото",
      "Повышение уровня",
      "Новые предметы",
      "Изменение внешнего вида",
    ],
    correct: 1,
    explanation:
      "Получая опыт, герой повышает уровень и может улучшать свои способности.",
  },
  {
    question: "Что нужно сделать, чтобы получить золото за вражеского крипа?",
    answers: [
      "Просто находиться рядом",
      "Нанести первый удар",
      "Нанести последний удар",
      "Использовать телепорт",
    ],
    correct: 2,
    explanation:
      "Последний удар (Last Hit) по вражескому крипу позволяет получить за него золото.",
  },
];

function Quiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[current];

  function chooseAnswer(index) {
    if (selected !== null) return;

    setSelected(index);

    if (index === question.correct) {
      setScore((prev) => prev + 1);
    }
  }

  function nextQuestion() {
    if (current === questions.length - 1) {
      setFinished(true);
    } else {
      setCurrent((prev) => prev + 1);
      setSelected(null);
    }
  }

  function restartQuiz() {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  return (
    <section className="quiz-section" id="tests">
      <span className="lesson-number">06 / ПРОВЕРЬ СЕБЯ</span>
      <h2>Проверь свои знания</h2>
      <p className="quiz-description">
        Ответь на пять вопросов и узнай, насколько хорошо
        ты усвоил основы Dota 2.
      </p>

      {!finished ? (
        <div className="quiz-card">
          <div className="quiz-progress">
            <span>
              Вопрос {current + 1} из {questions.length}
            </span>
            <span>{Math.round(((current + 1) / questions.length) * 100)}%</span>
          </div>

          <div className="quiz-progress-bar">
            <div
              style={{
                width: `${((current + 1) / questions.length) * 100}%`,
              }}
            />
          </div>

          <h3>{question.question}</h3>

          <div className="quiz-answers">
            {question.answers.map((answer, index) => {
              let answerClass = "";

              if (selected !== null) {
                if (index === question.correct) {
                  answerClass = "correct";
                } else if (index === selected) {
                  answerClass = "incorrect";
                }
              }

              return (
                <button
                  key={index}
                  className={`quiz-answer ${answerClass}`}
                  onClick={() => chooseAnswer(index)}
                  disabled={selected !== null}
                >
                  <span>{String.fromCharCode(65 + index)}</span>
                  {answer}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <div className="quiz-feedback">
              <strong>
                {selected === question.correct
                  ? "Правильно!"
                  : "Не совсем правильно!"}
              </strong>
              <p>{question.explanation}</p>

              <button className="primary-button" onClick={nextQuestion}>
                {current === questions.length - 1
                  ? "Посмотреть результат"
                  : "Следующий вопрос →"}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="quiz-result">
          <span className="quiz-result-icon">🏆</span>
          <h3>Тест завершён!</h3>
          <p>
            Ты правильно ответил на {score} из {questions.length} вопросов.
          </p>
          <div className="quiz-score">
            {score} / {questions.length}
          </div>
          <p>
            {score === 5
              ? "Отличный результат! Ты хорошо знаешь основы Dota 2."
              : score >= 3
              ? "Хороший результат! Продолжай изучать Dota 2."
              : "Не расстраивайся! Повтори уроки и попробуй ещё раз."}
          </p>
          <button className="primary-button" onClick={restartQuiz}>
            Пройти ещё раз
          </button>
        </div>
      )}
    </section>
  );
}

export default Quiz;
