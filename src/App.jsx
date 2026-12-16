
import { useEffect, useState } from "react";
import "./App.css";

const sections = [
  {
    number: "01",
    icon: "📖",
    title: "Обучение с нуля",
    description: "Разберись в основах Dota 2: карта, линии, золото, опыт и механики.",
    link: "#learning",
  },
  {
    number: "02",
    icon: "⚔️",
    title: "Герои",
    description: "Изучай способности героев, их роли, сильные стороны и слабости.",
    link: "#heroes",
  },
  {
    number: "03",
    icon: "🎒",
    title: "Предметы",
    description: "Узнай, что делает каждый предмет и в каких ситуациях он нужен.",
    link: "#items",
  },
  {
    number: "04",
    icon: "🧠",
    title: "Конструктор сборок",
    description: "Научись самостоятельно выбирать предметы против врагов.",
    link: "#builder",
  },
  {
    number: "05",
    icon: "📚",
    title: "Словарь Dota 2",
    description: "Разбирайся в игровом сленге, сокращениях и выражениях.",
    link: "#dictionary",
  },
  {
    number: "06",
    icon: "🎯",
    title: "Проверь себя",
    description: "Закрепляй знания с помощью небольших тестов и заданий.",
    link: "#tests",
  },
];


function MapGuide() {
  const [selected, setSelected] = useState("mid");

  



const areas = {
  top: {
    title: "Верхняя линия (Top)",
    description:
      "Для Radiant это сложная линия, а для Dire — лёгкая линия. На лёгкой линии обычно играют керри и поддержка, на сложной — оффлейнер и поддержка.",
  },
  mid: {
    title: "Центральная линия",
    description:
      "Центральная линия (Mid). Здесь обычно играет один герой от каждой команды. Их задача — получать золото и опыт, побеждать соперника и помогать союзникам.",
  },
  bot: {
    title: "Нижняя линия (Bot)",
    description:
      "Для Radiant это лёгкая линия, а для Dire — сложная линия. На лёгкой линии обычно играют керри и поддержка, на сложной — оффлейнер и поддержка.",
  },
  jungle: {
    title: "Лес (Jungle)",
    description:
      "В лесу находятся лагеря нейтральных крипов. За их убийство герои получают золото и опыт. Через лес также можно перемещаться между линиями.",
  },
};




  return (
    <div className="map-guide">
      <h3>Интерактивная карта Dota 2</h3>
      <p>Нажимай на разные области карты, чтобы изучать их.</p>

      <div className="real-map">
        <img
  src="/images/dota-map.png"
  alt="Мини-карта Dota 2 версии 7.42"
/>

<div className={`map-area-highlight ${selected}`} />
<button
  className={`map-hotspot top ${selected === "top" ? "active" : ""}`}
  onClick={() => setSelected("top")}
>
  TOP
</button>

<button
  className={`map-hotspot mid ${selected === "mid" ? "active" : ""}`}
  onClick={() => setSelected("mid")}
>
  MID
</button>

<button
  className={`map-hotspot bot ${selected === "bot" ? "active" : ""}`}
  onClick={() => setSelected("bot")}
>
  BOT
</button>

<button
  className={`map-hotspot jungle ${selected === "jungle" ? "active" : ""}`}
  onClick={() => setSelected("jungle")}
>
  ЛЕС
</button>
</div>

      <div className="map-info">
        <h4>{areas[selected].title}</h4>
        <p>{areas[selected].description}</p>
      </div>
    </div>
  );
}


function BasicsQuiz() {
  const questions = [
    {
      question: "Какова главная цель матча в Dota 2?",
      options: [
        "Уничтожить вражеского Древнего",
        "Убить всех героев противника",
        "Собрать больше предметов",
        "Уничтожить все башни"
      ],
      correct: 0,
      explanation: "Главная цель — разрушить Древнего (Ancient) противника."
    },
    {
      question: "Сколько игроков в одной стандартной команде?",
      options: ["3", "4", "5", "6"],
      correct: 2,
      explanation: "В стандартном матче в каждой команде по пять игроков."
    },
    {
      question: "Для чего нужно золото?",
      options: [
        "Для открытия новых карт",
        "Для покупки предметов",
        "Для смены героя",
        "Для увеличения времени матча"
      ],
      correct: 1,
      explanation: "Золото позволяет покупать предметы, усиливающие героя."
    },
    {
      question: "Что получает герой при повышении уровня?",
      options: [
        "Дополнительные способности и очки для их улучшения",
        "Новую карту",
        "Дополнительного союзника",
        "Автоматическую победу"
      ],
      correct: 0,
      explanation: "Опыт повышает уровень героя и даёт очки для улучшения способностей."
    },
    {
      question: "Какова основная задача поддержки (саппорта)?",
      options: [
        "Играть только в лесу",
        "Помогать союзникам",
        "Не участвовать в командных сражениях",
        "Забирать всё золото команды"
      ],
      correct: 1,
      explanation: "Поддержка помогает команде: обеспечивает обзор, использует полезные способности и помогает союзникам."
    }
  ];

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
const [bestScore, setBestScore] = useState(() => {
  return Number(localStorage.getItem("dotastart-best-score")) || 0;
});
  const question = questions[current];

  function chooseAnswer(index) {
    if (selected !== null) return;

    setSelected(index);

    if (index === question.correct) {
      setScore(score + 1);
    }
  }

 function nextQuestion() {
  if (current === questions.length - 1) {
    if (score > bestScore) {
      setBestScore(score);
      localStorage.setItem("dotastart-best-score", String(score));
    }

    setFinished(true);
  } else {
    setCurrent(current + 1);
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
    <section className="quiz-section">
      <h2>Проверь свои знания</h2>
      <p>Ответь на 5 вопросов и проверь, насколько хорошо ты усвоил основы Dota 2.</p>

  




{finished ? (
  <div className="quiz-result">
    <h3>Тест завершён!</h3>

    <p>Твой результат: {score} из {questions.length}</p>
    <p>Лучший результат: {bestScore} из {questions.length}</p>

    <h3>
      {score === 5
        ? "Отлично!"
        : score === 4
        ? "Очень хорошо!"
        : score >= 2
        ? "Неплохо!"
        : "Стоит повторить основы"}
    </h3>

    <p>
      {score === 5
        ? "Ты отлично усвоил основы Dota 2. Продолжай изучать игру!"
        : score === 4
        ? "Ты хорошо знаешь основы. Повтори темы, в которых допустил ошибки."
        : score >= 2
        ? "Рекомендуем ещё раз изучить основные механики, роли и ресурсы."
        : "Вернись к урокам для начинающих, а затем попробуй пройти тест ещё раз."}
    </p>

    <div className="quiz-actions">
      <button onClick={restartQuiz}>Пройти ещё раз</button>
    </div>
  </div>
) : (
        <>
          <p className="quiz-progress">
            Вопрос {current + 1} из {questions.length}
          </p>

          <div className="quiz-question">{question.question}</div>

          <div className="quiz-options">
            {question.options.map((option, index) => (
              <button
                key={index}
                className={`quiz-option ${
                  selected !== null && index === question.correct
                    ? "correct"
                    : selected === index
                    ? "incorrect"
                    : ""
                }`}
                onClick={() => chooseAnswer(index)}
                disabled={selected !== null}
              >
                {option}
              </button>
            ))}
          </div>

          {selected !== null && (
            <>
              <div className="quiz-feedback">
                <strong>
                  {selected === question.correct
                    ? "Правильно!"
                    : "Неверно!"}
                </strong>
                <p>{question.explanation}</p>
              </div>

              <div className="quiz-actions">
                <button onClick={nextQuestion}>
                  {current === questions.length - 1
                    ? "Посмотреть результат"
                    : "Следующий вопрос"}
                </button>
              </div>
            </>
          )}
        </>
      )}
    </section>
  );
}
function LearningPage() {
  const lessons = [
  "intro",
  "map",
  "roles",
  "resources",
  "first-matches"
];

const [completedLessons, setCompletedLessons] = useState(() => {
  return JSON.parse(
    localStorage.getItem("dotastart-completed-lessons") || "[]"
  );
});

function toggleLesson(id) {
  const updatedLessons = completedLessons.includes(id)
    ? completedLessons.filter(lesson => lesson !== id)
    : [...completedLessons, id];

  setCompletedLessons(updatedLessons);

  localStorage.setItem(
    "dotastart-completed-lessons",
    JSON.stringify(updatedLessons)
  );
}

const progress = Math.round(
  (completedLessons.length / lessons.length) * 100
);
const lessonNames = {
  intro: "Знакомство с игрой",
  map: "Игровая карта",
  roles: "Роли героев",
  resources: "Ресурсы",
  "first-matches": "Первые матчи"
};

const nextLesson = lessons.find(
  lesson => !completedLessons.includes(lesson)
);
  return (
    <div className="app">
      <header className="header">
        <a href="#" className="logo">
          <span className="logo-icon">D</span>
          <span>Dota<span className="red">Start</span></span>
        </a>

        <nav className="navigation">
          <a href="#learning">Обучение</a>
          <a href="#heroes">Герои</a>
          <a href="#items">Предметы</a>
          <a href="#dictionary">Словарь</a>
        </nav>

        <a href="#" className="header-button">
          На главную
        </a>
      </header>

      <main className="learning-page">
        <div className="learning-intro">
          <span className="section-label">ПЕРВЫЕ ШАГИ В DOTA 2</span>
          <h1>

            Обучение <span>с нуля</span>
          </h1>
          <div className="learning-progress">
  <div className="progress-info">
    <h3>Мой прогресс</h3>
    <span>{progress}%</span>
  </div>

  <div className="progress-track">
    <div
      className="progress-fill"
      style={{ width: `${progress}%` }}
    />
  </div>
<div className="next-steps">
  <h3>Твои следующие шаги</h3>

  {nextLesson ? (
    <>
      <p>Рекомендуем продолжить обучение:</p>

      <div className="next-lesson-card">
        <span>Следующий урок</span>
        <h4>{lessonNames[nextLesson]}</h4>
        <p>
          Изучи этот раздел, чтобы постепенно освоить основы Dota 2.
        </p>
      </div>
    </>
  ) : (
    <div className="next-lesson-card completed">
      <h4>Поздравляем! Все уроки пройдены!</h4>
      <p>Ты освоил основные темы обучения. Теперь можешь проверить свои знания в тесте.</p>
    </div>
  )}
</div>
  <p>
    Изучено уроков: {completedLessons.length} из {lessons.length}
  </p>
</div>
          <p>
            Не переживай, если ты пока ничего не знаешь об игре.
            Начнём с самых основ и постепенно разберёмся,
            как устроена Dota 2.
          </p>
        </div>

        <section className="lesson-section">
          <span className="lesson-number">01 / ЗНАКОМСТВО С ИГРОЙ</span>
          <h2>Что такое Dota 2?</h2>
          <p>
            Dota 2 — командная стратегическая игра, в которой две команды
            по пять игроков сражаются друг против друга. Каждый игрок
            управляет одним героем с уникальными способностями.
          </p>
          <p>
            Главная задача команды — уничтожить главное строение противника,
            которое называется <strong>Древний</strong> (Ancient).
            Для этого нужно развивать своих героев, получать золото и опыт,
            покупать предметы и действовать сообща.
          </p>
        </section>
<button
  className="lesson-complete-button"
  onClick={() => toggleLesson("intro")}
>
  {completedLessons.includes("intro")
    ? "Урок завершён ✓"
    : "Отметить как завершённый"}
</button>
        <section className="lesson-section">
          <span className="lesson-number">02 / ИГРОВАЯ КАРТА</span>
          <h2>Как устроена карта?</h2>
          
            <MapGuide />

<p>
  На карте есть три основные линии. По ним движутся союзные
  и вражеские существа — крипы. На линиях герои получают золото
  и опыт, сражаясь с противниками и крипами.
</p>

          <div className="learning-cards">
            <article className="learning-card">
              <span className="learning-card-icon">⬆️</span>
              <h3>Верхняя линия</h3>
              <p>
                Верхняя линия (Top) — одна из трёх основных дорог,
                на которой герои сражаются за ресурсы и контроль территории.
              </p>
            </article>

            <article className="learning-card">
              <span className="learning-card-icon">➡️</span>
              <h3>Центральная линия</h3>
              <p>
                Центральная линия (Mid) обычно предназначена для одного
                героя с каждой стороны. Здесь часто происходят важные дуэли.
              </p>
            </article>

            <article className="learning-card">
              <span className="learning-card-icon">⬇️</span>
              <h3>Нижняя линия</h3>
              <p>
                Нижняя линия (Bottom) — ещё одно место для получения
                золота и опыта, обычно здесь играют два героя.
              </p>
            </article>
          </div>
        </section>
<button
  className="lesson-complete-button"
  onClick={() => toggleLesson("map")}
>
  {completedLessons.includes("map")
    ? "Урок завершён ✓"
    : "Отметить как завершённый"}
</button>
        <section className="lesson-section">
          <span className="lesson-number">03 / РОЛИ ГЕРОЕВ</span>
          <h2>Кто за что отвечает?</h2>
          <p>
            У каждого героя есть особенности. Одни лучше наносят урон,
            другие помогают команде или принимают атаки на себя.
          </p>


<div className="learning-cards">
  <article className="learning-card">
    <span className="lesson-number">ПОЗИЦИЯ 1</span>
    <h3>Керри (Carry)</h3>
    <p>
      Главный герой по приоритету получения золота.
      Собирает предметы и становится особенно сильным
      на поздних этапах матча.
    </p>
  </article>

  <article className="learning-card">
    <span className="lesson-number">ПОЗИЦИЯ 2</span>
    <h3>Мидер (Mid)</h3>
    <p>
      Играет на центральной линии. Получает много опыта
      и часто помогает союзникам на других линиях.
    </p>
  </article>

  <article className="learning-card">
    <span className="lesson-number">ПОЗИЦИЯ 3</span>
    <h3>Оффлейнер (Offlane)</h3>
    <p>
      Обычно играет на сложной линии, создаёт пространство
      для команды и помогает начинать сражения.
    </p>
  </article>

  <article className="learning-card">
    <span className="lesson-number">ПОЗИЦИЯ 4</span>
    <h3>Мягкая поддержка (Soft Support)</h3>
    <p>
      Помогает союзникам, создаёт возможности для атак,
      использует контроль и участвует в перемещениях по карте.
    </p>
  </article>

  <article className="learning-card">
    <span className="lesson-number">ПОЗИЦИЯ 5</span>
    <h3>Полная поддержка (Hard Support)</h3>
    <p>
      Помогает команде, обеспечивает обзор карты
      и поддерживает керри на линии.
    </p>
  </article>
</div>

        </section>
        <button
  className="lesson-complete-button"
  onClick={() => toggleLesson("roles")}
>
  {completedLessons.includes("roles")
    ? "Урок завершён ✓"
    : "Отметить как завершённый"}
</button>
<figure className="lesson-image">
  <img
    src="https://steamuserimages-a.akamaihd.net/ugc/880881912436040468/76555D4ADA174B53023BA82C54E479B19898FEF1/"
    alt="Экран выбора героев Dota 2"
  />
  <figcaption>
    Экран выбора героя. Перед матчем игрок выбирает персонажа,
    способности которого ему предстоит изучить.
  </figcaption>
</figure>
        <section className="lesson-section">
          <span className="lesson-number">04 / РЕСУРСЫ</span>
          <h2>Золото, опыт и предметы</h2>
<figure className="lesson-image">
  <img
    src="https://media.esports.gg/uploads/2022/11/Dota-2-Map-Lanes-1-1024x1024.jpg"
    alt="Карта Dota 2 с обозначением линий"
  />
  <figcaption>
    Карта Dota 2: Radiant, Dire, верхняя, центральная и нижняя линии.
  </figcaption>
</figure>
<figure className="lesson-image">
  <img
    src="https://images.ctfassets.net/w5r1fvmogo3f/29Ba7dksuKQd7PmgL55cMB/163659a30692b9a362a5524064671d7d/blogpost_dota_2_viewers_guide_creep_img_15.jpg"
    alt="Крипы сражаются на линии в Dota 2"
  />
  <figcaption>
    Крипы двух команд встречаются на линии. Победа над вражескими крипами
    помогает получать золото и опыт.
  </figcaption>
</figure>
          <div className="resource-list">
          <figure className="lesson-image">
  <img
    src="https://cdn.mos.cms.futurecdn.net/4abe7b8bd331900d78a0bb2b84997729.jpg"
    alt="Игровой интерфейс Dota 2"
  />
  <figcaption>
    Игровой интерфейс: здесь можно увидеть здоровье, ману,
    способности героя, золото и предметы.
  </figcaption>
</figure>
            <div className="resource-item">
              <span>🪙</span>
              <div>
                <h3>Золото</h3>
                <p>
                  Нуждается для покупки предметов. Его можно получать,
                  например, за убийство крипов и героев.
                </p>
              </div>
            </div>

            <div className="resource-item">
              <span>⭐</span>
              <div>
                <h3>Опыт</h3>
                <p>
                  Помогает герою повышать уровень и улучшать способности.
                  Опыт можно получать за участие в событиях рядом с героями
                  и существами, которые дают опыт.
                </p>
              </div>
            </div>

            <div className="resource-item">
              <span>🎒</span>
              <div>
                <h3>Предметы</h3>
                <p>
                  Дают герою дополнительные возможности: увеличивают
                  характеристики, усиливают способности или помогают
                  выжить в сражении.
                </p>
              </div>
            </div>
          </div>
        </section>
<button
  className="lesson-complete-button"
  onClick={() => toggleLesson("resources")}
>
  {completedLessons.includes("resources")
    ? "Урок завершён ✓"
    : "Отметить как завершённый"}
</button>
        <section className="lesson-section">
          <span className="lesson-number">05 / ПЕРВЫЕ МАТЧИ</span>
          <h2>С чего начать новичку?</h2>
          <ol className="beginner-list">
            <li>Познакомься с несколькими героями и их способностями.</li>
            <li>Попробуй сыграть против компьютерных противников.</li>
            <li>Научись получать золото и следить за уровнем героя.</li>
            <li>Постепенно изучай предметы и их назначение.</li>
            <li>Следи за картой и старайся помогать своей команде.</li>
          </ol>
        </section>
<button
  className="lesson-complete-button"
  onClick={() => toggleLesson("first-matches")}
>
  {completedLessons.includes("first-matches")
    ? "Урок завершён ✓"
    : "Отметить как завершённый"}
</button>
<BasicsQuiz />
        <div className="learning-end">
          <h2>Это только начало!</h2>
          <p>
            Теперь ты знаешь основные понятия. Следующий шаг —
            познакомиться с героями Dota 2 и научиться выбирать
            подходящего персонажа.
          </p>
          <a href="#heroes" className="primary-button">
            Перейти к героям <span>→</span>
          </a>
          <p className="learning-back">
            <a href="#">← Вернуться на главную</a>
          </p>
        </div>
      </main>

      <footer className="footer">
        <a href="#" className="logo">
          <span className="logo-icon">D</span>
          <span>Dota<span className="red">Start</span></span>
        </a>
        <p>Учись понимать игру, а не копировать.</p>
        <span>Фанатский образовательный проект. Не связан с Valve.</span>
      </footer>
    </div>
  );
}

function InvokerOrbBuilder() {
  const [orbs, setOrbs] = useState([]);
  const [invokedSpell, setInvokedSpell] = useState(null);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  

const spells = [
  { recipe: "QQQ", name: "Cold Snap", description: "Замораживает противника при получении им урона.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_cold_snap.png" },
  { recipe: "QQW", name: "Ghost Walk", description: "Делает Invoker невидимым и замедляет врагов рядом.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_ghost_walk.png" },
  { recipe: "QQE", name: "Ice Wall", description: "Создаёт ледяную стену, замедляющую противников.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_ice_wall.png" },
  { recipe: "WWW", name: "EMP", description: "Выжигает ману противников в выбранной области.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_emp.png" },
  { recipe: "QWW", name: "Tornado", description: "Поднимает противников в воздух.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_tornado.png" },
  { recipe: "WWE", name: "Alacrity", description: "Увеличивает скорость атаки и урон.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_alacrity.png" },
  { recipe: "EEE", name: "Sun Strike", description: "Вызывает солнечный удар в выбранной точке карты.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_sun_strike.png" },
  { recipe: "QEE", name: "Forge Spirit", description: "Призывает огненного духа.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_forge_spirit.png" },
  { recipe: "WEE", name: "Chaos Meteor", description: "Призывает метеор, который движется вперёд и наносит урон.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_chaos_meteor.png" },
  { recipe: "QWE", name: "Deafening Blast", description: "Выпускает волну, отталкивающую противников.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_deafening_blast.png" }
];


  function addOrb(orb) {
    setOrbs(previous => [...previous, orb].slice(-3));
    setInvokedSpell(null);
  }

  function selectRecipe(recipe) {
  setOrbs(recipe.split(""));
  setSelectedRecipe(recipe);
  setInvokedSpell(null);
}

  function invoke() {
    if (orbs.length !== 3) {
      setInvokedSpell(null);
      return;
    }

    const recipe = [...orbs].sort((a, b) => {
  const order = { Q: 0, W: 1, E: 2 };
  return order[a] - order[b];
}).join("");
console.log("Выбранная комбинация:", recipe);
console.log("Доступные рецепты:", spells.map(spell => spell.recipe));
    const spell = spells.find(item => item.recipe === recipe);
    setInvokedSpell(spell || null);
  }

  function reset() {
    setOrbs([]);
    setInvokedSpell(null);
  }

  return (
    <section className="invoker-builder">
      <h2>Конструктор комбинаций Invoker</h2>
      <p>
        Выбери три сферы или нажми на рецепт заклинания.
      </p>

      <div className="orb-buttons">
        <button onClick={() => addOrb("Q")}>
          ❄️ Quas (Q)
        </button>
        <button onClick={() => addOrb("W")}>
          ⚡ Wex (W)
        </button>
        <button onClick={() => addOrb("E")}>
          🔥 Exort (E)
        </button>
      </div>

      <div className="orb-slots">
        {orbs.map((orb, index) => (
          <span className={`orb-slot orb-${orb}`} key={index}>
            {orb}
          </span>
        ))}
        {Array.from({ length: 3 - orbs.length }).map((_, index) => (
          <span className="orb-slot empty" key={`empty-${index}`}>
            ?
          </span>
        ))}
      </div>

      <div className="orb-actions">
        <button onClick={invoke} disabled={orbs.length !== 3}>
          Invoke (R)
        </button>
        <button onClick={reset}>
          Очистить
        </button>
      </div>

      {invokedSpell && (
        <div className="invoked-result">
          <h3>{invokedSpell.name}</h3>
          <p>{invokedSpell.description}</p>
          <span>Комбинация: {invokedSpell.recipe}</span>
        </div>
      )}

      {orbs.length === 3 && !invokedSpell && (
        <p className="invoker-hint">
          Нажми Invoke, чтобы получить заклинание.
        </p>
      )}

      <div className="spell-recipes">
        <h2>Книга заклинаний Invoker</h2>
        <p>Нажми на заклинание, чтобы загрузить его рецепт в конструктор.</p>

        <div className="spell-recipe-grid">
          {spells.map(spell => (
            <button
              className={`spell-recipe-card ${
  selectedRecipe === spell.recipe ? "selected" : ""
}`}
              key={spell.recipe}
              onClick={() => selectRecipe(spell.recipe)}
            >
              <img
  src={spell.image}
  alt={spell.name}
  className="spell-recipe-image"
/>
              <strong>{spell.name}</strong>

              <span className="spell-recipe-orbs">
                {spell.recipe.split("").map((orb, index) => (
                  <span
                    className={`orb-slot orb-${orb}`}
                    key={index}
                  >
                    {orb}
                  </span>
                ))}
              </span>

              <span>{spell.description}</span>
              <small>Выбрать рецепт →</small>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}



function HeroesPage() {
const heroes = [
  
  {
    name: "Axe",
    role: "Оффлейнер",
    description: "Выдерживает атаки противников и начинает командные сражения.",
    positions: [3],
    image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/axe.png",
    abilities: [
      { name: "Berserker's Call", description: "Заставляет ближайших врагов атаковать Axe.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/axe_berserkers_call.png" },
      { name: "Battle Hunger", description: "Наносит урон и замедляет противника.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/axe_battle_hunger.png" },
      { name: "Counter Helix", description: "Axe периодически отвечает на атаки вращением, нанося урон врагам рядом.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/axe_counter_helix.png" },
      { name: "Culling Blade", description: "Мощно атакует противника. Если у него мало здоровья, способность добивает его.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/axe_culling_blade.png" }
    ],
    upgrades: [
      { name: "Aghanim's Scepter — Counter Helix", description: "Улучшает Counter Helix.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/axe_counter_helix.png" },
      { name: "Aghanim's Shard — Berserker's Call и Battle Hunger", description: "Улучшает взаимодействие этих способностей.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/axe_berserkers_call.png" }
    ]
  },
  {
    name: "Juggernaut",
    role: "Керри",
    description: "Наносит большой урон и становится сильнее по ходу матча.",
    positions: [1],
    image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/juggernaut.png",
    abilities: [
      { name: "Blade Fury", description: "Вращается с мечом, нанося урон врагам вокруг.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/juggernaut_blade_fury.png" },
      { name: "Healing Ward", description: "Призывает тотем, который восстанавливает здоровье союзникам.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/juggernaut_healing_ward.png" },
      { name: "Blade Dance", description: "Даёт шанс нанести критический удар.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/juggernaut_blade_dance.png" },
      { name: "Omnislash", description: "Juggernaut стремительно атакует противников один за другим.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/juggernaut_omni_slash.png" }
    ],
    upgrades: [
      { name: "Aghanim's Scepter — Blade Fury", description: "Улучшает способность Blade Fury.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/juggernaut_blade_fury.png" },
      { name: "Aghanim's Shard — Healing Ward", description: "Улучшает Healing Ward.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/juggernaut_healing_ward.png" }
    ]
  },
  {
    name: "Invoker",
    role: "Мидер",
    description: "Использует множество комбинаций заклинаний.",
    positions: [2],
    image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png",
    abilities: [
      { name: "Quas", description: "Сфера, связанная с восстановлением и выживанием.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_quas.png" },
      { name: "Wex", description: "Сфера, связанная со скоростью и мобильностью.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_wex.png" },
      { name: "Exort", description: "Сфера, связанная с силой заклинаний.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_exort.png" },
      { name: "Invoke", description: "Позволяет создавать заклинания из комбинаций сфер.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_invoke.png" },
      { name: "Cold Snap", description: "Замораживает противника при получении им урона.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_cold_snap.png" },
      { name: "Ghost Walk", description: "Позволяет стать невидимым и замедлять врагов поблизости.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_ghost_walk.png" },
      { name: "Tornado", description: "Поднимает противников в воздух и перемещает их.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_tornado.png" },
      { name: "E.M.P.", description: "Создаёт взрыв, который наносит урон мане врагов.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_emp.png" },
      { name: "Alacrity", description: "Увеличивает скорость атаки и урон союзника.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_alacrity.png" },
      { name: "Chaos Meteor", description: "Призывает метеор, который движется по земле и наносит урон.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_chaos_meteor.png" },
      { name: "Sun Strike", description: "Вызывает солнечный удар в выбранной точке карты.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_sun_strike.png" },
      { name: "Forge Spirit", description: "Призывает духов, которые помогают атаковать врагов.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_forge_spirit.png" },
      { name: "Ice Wall", description: "Создаёт ледяную стену, замедляющую противников.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_ice_wall.png" },
      { name: "Deafening Blast", description: "Выпускает волну, отталкивающую противников.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_deafening_blast.png" }
    ],
    upgrades: [
      { name: "Aghanim's Scepter", description: "Улучшает сферы Quas, Wex и Exort, а также некоторые заклинания Invoker.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_invoke.png" },
      { name: "Aghanim's Shard", description: "Улучшает Ghost Walk, E.M.P. и Sun Strike.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_ghost_walk.png" }
    ]
  },
  {
    name: "Crystal Maiden",
    role: "Поддержка",
    description: "Помогает союзникам способностями и контролем противников.",
    positions: [5],
    image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/crystal_maiden.png",
    abilities: [
      { name: "Crystal Nova", description: "Наносит урон и замедляет противников в выбранной области.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/crystal_maiden_crystal_nova.png" },
      { name: "Frostbite", description: "Обездвиживает противника и наносит ему урон.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/crystal_maiden_frostbite.png" },
      { name: "Arcane Aura", description: "Помогает союзникам восстанавливать ману.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/crystal_maiden_brilliance_aura.png" },
      { name: "Freezing Field", description: "Создаёт вокруг героя область ледяных взрывов.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/crystal_maiden_freezing_field.png" }
    ],
    upgrades: [
      { name: "Aghanim's Scepter — Freezing Field", description: "Позволяет двигаться, атаковать и использовать способности во время Freezing Field.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/crystal_maiden_freezing_field.png" },
      { name: "Aghanim's Shard — Crystal Clone", description: "Добавляет способность создавать кристального клона.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/crystal_maiden_frostbite.png" }
    ]
  },
  {
    name: "Drow Ranger",
    role: "Керри",
    description: "Атакует врагов с расстояния и наносит высокий физический урон.",
    positions: [1],
    image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/drow_ranger.png",
    abilities: [
      { name: "Frost Arrows", description: "Добавляет замедляющий эффект к атакам.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/drow_ranger_frost_arrows.png" },
      { name: "Gust", description: "Создаёт волну, которая отталкивает и заставляет врагов замолчать.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/drow_ranger_wave_of_silence.png" },
      { name: "Multishot", description: "Выпускает несколько волн стрел по области перед героем.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/drow_ranger_multishot.png" },
      { name: "Marksmanship", description: "Пассивная способность, усиливающая дальние атаки.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/drow_ranger_marksmanship.png" }
    ],
    upgrades: [
      { name: "Aghanim's Scepter — Frost Arrows", description: "Улучшает Frost Arrows.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/drow_ranger_frost_arrows.png" },
      { name: "Aghanim's Shard — Glacier", description: "Добавляет ледяную платформу, которая усиливает стрельбу Drow Ranger.", image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/drow_ranger_multishot.png" }
    ]
  },

{
  name: "Lion",
  role: "Поддержка",
  description: "Использует способности для контроля противников, оглушения и помощи команде.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lion.png",
  abilities: [
    {
      name: "Earth Spike",
      description: "Создаёт ряд каменных шипов, которые наносят урон и оглушают противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lion_impale.png"
    },
    {
      name: "Hex",
      description: "Превращает противника в безобидное существо, лишая его возможности использовать способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lion_voodoo.png"
    },
    {
      name: "Mana Drain",
      description: "Постепенно забирает ману противника. Также может передавать ману союзникам.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lion_mana_drain.png"
    },
    {
      name: "Finger of Death",
      description: "Наносит огромный урон выбранному противнику. Убийства героев увеличивают силу способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lion_finger_of_death.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Finger of Death",
      description: "Увеличивает урон способности и позволяет ей поражать противников вокруг выбранной цели.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lion_finger_of_death.png"
    },
    {
      name: "Aghanim's Shard — Mana Drain",
      description: "Во время применения Mana Drain Lion получает защиту от большинства эффектов контроля.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lion_mana_drain.png"
    }
  ]
},
{
  name: "Anti-Mage",
  role: "Керри",
  description: "Быстро атакует врагов, сжигает их ману и особенно опасен против героев, зависящих от магии.",
  positions: [1],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/antimage.png",
  abilities: [
    {
      name: "Mana Break",
      description: "Каждая атака сжигает часть маны противника и наносит дополнительный урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/antimage_mana_break.png"
    },
    {
      name: "Blink",
      description: "Позволяет мгновенно переместиться на небольшое расстояние.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/antimage_blink.png"
    },
    {
      name: "Counterspell",
      description: "Пассивно повышает сопротивление магии. При активации блокирует и отражает направленные заклинания.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/antimage_counterspell.png"
    },
    {
      name: "Mana Void",
      description: "Наносит противнику и окружающим его врагам урон в зависимости от количества недостающей у цели маны.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/antimage_mana_void.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Blink",
      description: "После применения Blink следующая атака получает усиленный эффект Mana Break и мешает противнику восстанавливать ману.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/antimage_blink.png"
    },
    {
      name: "Aghanim's Shard — Counterspell",
      description: "Позволяет создавать иллюзию Anti-Mage рядом с противником, чьё направленное заклинание было отражено.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/antimage_counterspell.png"
    }
  ]
},
{
  name: "Pudge",
  role: "Оффлейнер",
  description: "Выдерживает атаки, притягивает противников крюком и контролирует их в сражениях.",
  positions: [3, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/pudge.png",
  abilities: [
    {
      name: "Meat Hook",
      description: "Бросает крюк, который цепляет первую встреченную цель и притягивает её к Pudge.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/pudge_meat_hook.png"
    },
    {
      name: "Rot",
      description: "Создаёт ядовитое облако вокруг Pudge, наносящее урон и замедляющее находящихся рядом существ. Способность также вредит самому Pudge.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/pudge_rot.png"
    },
    {
      name: "Meat Shield",
      description: "Временно уменьшает получаемый Pudge урон от различных источников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/pudge_flesh_heap.png"
    },
    {
      name: "Dismember",
      description: "Удерживает выбранного противника и наносит ему периодический урон. Pudge восстанавливает здоровье.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/pudge_dismember.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Rot",
      description: "Увеличивает радиус и урон Rot, а также уменьшает восстановление здоровья противников в области действия.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/pudge_rot.png"
    },
    {
      name: "Aghanim's Shard — Meat Hook",
      description: "Увеличивает дальность применения крюка и его максимальную дистанцию полёта.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/pudge_meat_hook.png"
    }
  ]
},
{
  name: "Shadow Fiend",
  role: "Мидер",
  description: "Собирает души поверженных противников и использует мощные способности для нанесения большого урона.",
  positions: [2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/nevermore.png",
  abilities: [
    {
  name: "Shadowraze — ближний",
  description: "Поражает противников на небольшой дистанции перед Shadow Fiend.",
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/nevermore_shadowraze1.png"
},
{
  name: "Shadowraze — средний",
  description: "Поражает противников на средней дистанции перед Shadow Fiend.",
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/nevermore_shadowraze2.png"
},
{
  name: "Shadowraze — дальний",
  description: "Поражает противников на большой дистанции перед Shadow Fiend.",
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/nevermore_shadowraze3.png"
},
    {
      name: "Feast of Souls",
      description: "Временно увеличивает скорость атаки и передвижения, собирая души находящихся поблизости противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/nevermore_frenzy.png"
    },
    {
      name: "Presence of the Dark Lord",
      description: "Снижает броню и сопротивление магии ближайших противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/nevermore_dark_lord.png"
    },
    {
      name: "Requiem of Souls",
      description: "Выпускает накопленные души во все стороны, нанося урон и заставляя противников отступать.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/nevermore_requiem.png"
    },
    {
      name: "Necromastery",
      description: "Пассивная способность: Shadow Fiend собирает души погибших существ и получает дополнительный урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/nevermore_necromastery.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Requiem of Souls",
      description: "Улучшает Requiem of Souls: выпущенные души возвращаются к Shadow Fiend, повторно поражая врагов и восстанавливая ему здоровье.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/nevermore_requiem.png"
    },
    {
      name: "Aghanim's Shard — Shadowraze",
      description: "Усиливает Shadowraze: попадания замедляют противников и могут уменьшать время восстановления способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/nevermore_shadowraze1.png"
    }
  ]
},
{
  name: "Lina",
  role: "Мидер",
  description: "Использует огненные способности для нанесения большого магического урона и быстрого уничтожения противников.",
  positions: [2, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lina.png",
  abilities: [
    {
      name: "Dragon Slave",
      description: "Выпускает волну огня, которая наносит урон всем противникам на своём пути.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lina_dragon_slave.png"
    },
    {
      name: "Light Strike Array",
      description: "Создаёт столб пламени, наносящий урон и оглушающий противников в выбранной области.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lina_light_strike_array.png"
    },
    {
      name: "Fiery Soul",
      description: "Попадания способностями по врагам увеличивают скорость атаки и передвижения Lina.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lina_fiery_soul.png"
    },
    {
      name: "Laguna Blade",
      description: "Выпускает мощный разряд молнии в выбранного противника.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lina_laguna_blade.png"
    },
    {
  name: "Slow Burn",
  description: "Встроенная пассивная способность: заклинания Lina дополнительно наносят урон горением.",
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lina_slow_burn.png"
}
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Flame Cloak",
      description: "Открывает Flame Cloak: Lina получает возможность свободно перемещаться над препятствиями, а также усиливает магический урон и сопротивление магии.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lina_flame_cloak.png"
    },
    {
      name: "Aghanim's Shard — Laguna Blade",
      description: "После применения Laguna Blade временно усиливает Lina, предоставляя ей заряды Fiery Soul.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lina_laguna_blade.png"
    }
  ]
},

    {
  name: "Mirana",
  role: "Поддержка",
  description: "Помогает команде дальними атаками, оглушает противников и становится невидимой вместе с союзниками.",
  positions: [2, 4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/mirana.png",
  abilities: [
    {
      name: "Starstorm",
      description: "Призывает метеориты, которые наносят магический урон ближайшим противникам.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/mirana_starfall.png"
    },
    {
      name: "Sacred Arrow",
      description: "Выпускает стрелу на большое расстояние. Попадание по противнику наносит урон и оглушает его.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/mirana_arrow.png"
    },
    {
      name: "Leap",
      description: "Позволяет Mirana совершить прыжок вперёд и временно увеличить скорость атаки и передвижения.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/mirana_leap.png"
    },
    {
      name: "Moonlight Shadow",
      description: "Делает Mirana и всех союзных героев невидимыми на некоторое время.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/mirana_invis.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Sacred Arrow",
      description: "При полёте Sacred Arrow вызывает Starstorm вдоль траектории стрелы и при попадании по цели.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/mirana_arrow.png"
    },
    {
      name: "Aghanim's Shard — Leap",
      description: "Увеличивает количество зарядов Leap и усиливает атаки Mirana во время действия эффекта прыжка.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/mirana_leap.png"
    }
  ]
},
    {
  name: "Puck",
  role: "Мидер",
  description: "Мобильный магический герой, который использует телепортацию, иллюзии и контроль противников.",
  positions: [2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/puck.png",
  abilities: [
    {
      name: "Illusory Orb",
      description: "Запускает магическую сферу, которая наносит урон противникам. Puck может переместиться к её местоположению.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/puck_illusory_orb.png"
    },
    {
      name: "Waning Rift",
      description: "Перемещается в выбранную область и выпускает волну магии, наносящую урон и заставляющую противников замолчать.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/puck_waning_rift.png"
    },
    {
      name: "Phase Shift",
      description: "На короткое время перемещается в другое измерение, становясь неуязвимым для большинства атак и заклинаний.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/puck_phase_shift.png"
    },
    {
      name: "Dream Coil",
      description: "Создаёт магическую связь с вражескими героями. Если противник слишком далеко отойдёт, связь разорвётся и оглушит его.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/puck_dream_coil.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Dream Coil",
      description: "Позволяет Puck автоматически атаковать противников, затронутых Dream Coil. Атаки продолжаются даже после разрыва связи.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/puck_dream_coil.png"
    },
    {
      name: "Aghanim's Shard — Phase Shift",
      description: "Усиливает атаки Puck магическим уроном и позволяет атаковать находящихся рядом противников при использовании Phase Shift.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/puck_phase_shift.png"
    }
  ]
},
    {
  name: "Sven",
  role: "Керри",
  description: "Мощный боец ближнего боя, который оглушает противников и наносит огромный физический урон.",
  positions: [1, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/sven.png",
  abilities: [
    {
      name: "Storm Hammer",
      description: "Бросает магический молот, который наносит урон и оглушает противников в области попадания.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/sven_storm_bolt.png"
    },
    {
      name: "Great Cleave",
      description: "Позволяет атакам Sven наносить дополнительный урон противникам, находящимся за основной целью.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/sven_great_cleave.png"
    },
    {
      name: "Warcry",
      description: "Увеличивает скорость передвижения и предоставляет Sven и союзникам дополнительную защиту.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/sven_warcry.png"
    },
    {
      name: "God's Strength",
      description: "Временно значительно увеличивает физический урон Sven.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/sven_gods_strength.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Storm Hammer",
      description: "Улучшает Storm Hammer, увеличивая дальность и скорость полёта молота.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/sven_storm_bolt.png"
    },
    {
      name: "Aghanim's Shard — Warcry",
      description: "Усиливает Warcry, увеличивая область действия и предоставляя союзникам дополнительную защиту от физического урона.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/sven_warcry.png"
    }
  ]
},
    {
  name: "Tiny",
  role: "Мидер",
  description: "Огромный каменный герой с мощными способностями, способный наносить большой урон и перемещать противников.",
  positions: [1, 2, 3, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tiny.png",
  abilities: [
    {
      name: "Avalanche",
      description: "Обрушивает камни на выбранную область, нанося урон и оглушая противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tiny_avalanche.png"
    },
    {
      name: "Toss",
      description: "Подбрасывает выбранное существо и бросает его в указанную область, нанося урон противникам при приземлении.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tiny_toss.png"
    },
    {
      name: "Tree Grab",
      description: "Подбирает дерево, усиливая атаки и позволяя наносить дополнительный урон противникам вокруг цели.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tiny_tree_grab.png"
    },
    {
      name: "Grow",
      description: "Увеличивает размеры Tiny и усиливает его физические атаки.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tiny_grow.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Tree Volley",
      description: "Открывает новую способность Tree Volley, позволяющую Tiny метать деревья во врагов в выбранной области.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tiny_tree_grab.png"
    },
    {
      name: "Aghanim's Shard — Grow",
      description: "Усиливает Grow: броски Tiny наносят дополнительный урон и замедляют противников в области попадания.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tiny_grow.png"
    }
  ]
},
    {
  name: "Viper",
  role: "Мидер",
  description: "Ослабляет противников ядовитыми атаками, наносит постепенный урон и мешает врагам использовать способности.",
  positions: [2, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/viper.png",
  abilities: [
    {
      name: "Poison Attack",
      description: "Отравляет противников атаками, нанося постепенный урон и замедляя их.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/viper_poison_attack.png"
    },
    {
      name: "Nethertoxin",
      description: "Создаёт ядовитую область, которая наносит урон противникам и ослабляет их.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/viper_nethertoxin.png"
    },
    {
      name: "Corrosive Skin",
      description: "Пассивно защищает Viper и отравляет противников, которые атакуют его или используют способности рядом.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/viper_corrosive_skin.png"
    },
    {
      name: "Viper Strike",
      description: "Поражает выбранного противника сильным ядом, нанося периодический урон и замедляя его.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/viper_viper_strike.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Corrosive Skin и Nosedive",
      description: "Улучшает Corrosive Skin и открывает Nosedive — способность, позволяющую Viper совершить прыжок и ослабить противников в области приземления.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/viper_nose_dive.png"
    },
    {
      name: "Aghanim's Shard — Poison Attack",
      description: "Улучшает Poison Attack, позволяя ядовитым атакам сильнее воздействовать на противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/viper_poison_attack.png"
    }
  ]
},
    
{
  name: "Zeus",
  role: "Мидер",
  description: "Наносит магический урон и может атаковать противников на большом расстоянии.",
  positions: [2, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/zuus.png",

  abilities: [
    {
      name: "Arc Lightning",
      description: "Молния перескакивает между ближайшими противниками.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/zuus_arc_lightning.png"
    },
    {
      name: "Lightning Bolt",
      description: "Призывает молнию на выбранного врага.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/zuus_lightning_bolt.png"
    },
    {
      name: "Heavenly Jump",
      description: "Позволяет Zeus совершить прыжок и замедлить противника.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/zuus_heavenly_jump.png"
    },
    {
      name: "Thundergod's Wrath",
      description: "Поражает всех вражеских героев на карте.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/zuus_thundergods_wrath.png"
    }
  ],

  upgrades: [
    {
      name: "Aghanim's Scepter — Nimbus",
      description: "Создаёт грозовое облако в выбранной точке карты.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/ultimate_scepter.png"
    },
    {
      name: "Aghanim's Shard — Lightning Hands",
      description: "Улучшает обычные атаки Zeus, добавляя цепные молнии.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/aghanims_shard.png"
    }
  ]

},

{
  name: "Abaddon",
  role: "Поддержка / Оффлейнер",
  description: "Защищает союзников, лечит их и превращает получаемый урон в лечение.",
  positions: [3, 4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/abaddon.png",
  abilities: [
    {
      name: "Mist Coil",
      description: "Лечит союзника или наносит урон противнику ценой собственного здоровья.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/abaddon_death_coil.png"
    },
    {
      name: "Aphotic Shield",
      description: "Создаёт защитный барьер на союзнике, который поглощает урон и взрывается после разрушения.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/abaddon_aphotic_shield.png"
    },
    {
      name: "Curse of Avernus",
      description: "Атаки замедляют противника и накладывают эффект, увеличивающий скорость атак по нему.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/abaddon_frostmourne.png"
    },
    {
      name: "Borrowed Time",
      description: "Снимает большинство отрицательных эффектов и превращает получаемый урон в лечение.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/abaddon_borrowed_time.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Mist Coil",
      description: "Mist Coil воздействует на область вокруг выбранной цели и позволяет Абаддону наносить дополнительные атаки по задетым противникам.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/abaddon_death_coil.png"
    },
    {
      name: "Aghanim's Shard — Aphotic Shield",
      description: "Часть урона, поглощённого щитом, наносится окружающим противникам.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/abaddon_aphotic_shield.png"
    }
  ]
},
{
  name: "Alchemist",
  role: "Керри",
  description: "Накапливает дополнительное золото и использует алхимические способности для усиления себя и команды.",
  positions: [1, 2, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/alchemist.png",
  abilities: [
    {
      name: "Acid Spray",
      description: "Распыляет кислоту по области, нанося периодический урон и снижая броню врагов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/alchemist_acid_spray.png"
    },
    {
      name: "Unstable Concoction",
      description: "Готовит взрывное зелье, которое оглушает и наносит урон противнику. Чем дольше готовится зелье, тем сильнее эффект.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/alchemist_unstable_concoction.png"
    },
    {
      name: "Greevil's Greed",
      description: "Позволяет получать дополнительное золото за убийства крипов и других существ.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/alchemist_goblins_greed.png"
    },
    {
      name: "Chemical Rage",
      description: "Алхимик выпивает зелье, увеличивая скорость передвижения и восстановление здоровья.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/alchemist_chemical_rage.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Scepter Synth",
      description: "Алхимик может создавать Aghanim's Scepter для союзников. Сам предмет не даёт ему отдельного улучшения способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/ultimate_scepter.png"
    },
    {
      name: "Aghanim's Shard — Berserk Potion",
      description: "Открывает способность бросать зелье в союзника, снимая с него обычные отрицательные эффекты и усиливая скорость атаки, передвижения и восстановление здоровья.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/alchemist_berserk_potion.png"
    }
  ]
},
{
  name: "Ancient Apparition",
  role: "Поддержка",
  description: "Маг дальнего боя, который замедляет врагов и мешает им восстанавливать здоровье.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/ancient_apparition.png",
  abilities: [
    {
      name: "Cold Feet",
      description: "Накладывает на врага эффект, который оглушает его, если тот не успевает отойти на достаточное расстояние.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ancient_apparition_cold_feet.png"
    },
    {
      name: "Ice Vortex",
      description: "Создаёт ледяную область, замедляющую врагов и увеличивающую получаемый ими магический урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ancient_apparition_ice_vortex.png"
    },
    {
      name: "Chilling Touch",
      description: "Усиливает следующую атаку дополнительным магическим уроном и увеличивает дальность атаки.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ancient_apparition_chilling_touch.png"
    },
    {
      name: "Ice Blast",
      description: "Запускает ледяной снаряд, который взрывается в выбранной области, наносит урон и мешает врагам лечиться.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ancient_apparition_ice_blast.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Chilling Touch",
      description: "Убирает перезарядку Chilling Touch, позволяя использовать усиленные атаки чаще.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ancient_apparition_chilling_touch.png"
    },
    {
      name: "Aghanim's Shard — Ice Blast",
      description: "Ice Blast дополнительно накладывает на поражённых врагов эффект Cold Feet.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ancient_apparition_ice_blast.png"
    }
  ]
},
{
  name: "Arc Warden",
  role: "Керри / Мидер",
  description: "Создаёт магические ловушки и использует двойника, чтобы сражаться сразу в нескольких местах.",
  positions: [1, 2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/arc_warden.png",
  abilities: [
    {
      name: "Flux",
      description: "Наносит периодический магический урон и замедляет изолированного противника.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/arc_warden_flux.png"
    },
    {
      name: "Magnetic Field",
      description: "Создаёт защитное поле, которое помогает союзникам уклоняться от атак на расстоянии.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/arc_warden_magnetic_field.png"
    },
    {
      name: "Spark Wraith",
      description: "Размещает магическую ловушку, которая атакует врага, попавшего в её область действия.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/arc_warden_spark_wraith.png"
    },
    {
      name: "Tempest Double",
      description: "Создаёт копию героя, которая может использовать способности и предметы.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/arc_warden_tempest_double.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Flux",
      description: "Усиливает Flux: способность наносит больше урона и может безмолвить изолированную цель.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/arc_warden_flux.png"
    },
    {
      name: "Aghanim's Shard — Tempest Double",
      description: "Созданный двойник получает усиления от нескольких типов рун на некоторое время.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/arc_warden_tempest_double.png"
    }
  ]
},
{
  name: "Bane",
  role: "Поддержка",
  description: "Контролирует противников мощными заклинаниями и надолго выводит опасные цели из боя.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bane.png",
  abilities: [
    {
      name: "Enfeeble",
      description: "Ослабляет противника, снижая его эффективность в бою.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bane_enfeeble.png"
    },
    {
      name: "Brain Sap",
      description: "Наносит противнику чистый урон и восстанавливает здоровье Бейну.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bane_brain_sap.png"
    },
    {
      name: "Nightmare",
      description: "Погружает противника в сон, временно выводя его из сражения.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bane_nightmare.png"
    },
    {
      name: "Fiend's Grip",
      description: "Удерживает выбранного врага и наносит ему периодический урон, одновременно вытягивая ману.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bane_fiends_grip.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Fiend's Grip",
      description: "Снижает перезарядку Fiend's Grip и создаёт иллюзии, которые также применяют способность к цели.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bane_fiends_grip.png"
    },
    {
      name: "Aghanim's Shard — Brain Sap",
      description: "Brain Sap начинает воздействовать на область вокруг цели и получает уменьшенную перезарядку.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bane_brain_sap.png"
    }
  ]
},
{
  name: "Batrider",
  role: "Мидер / Оффлейнер",
  description: "Мобильный герой, который замедляет противников и способен вытаскивать опасные цели из сражения.",
  positions: [2, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/batrider.png",
  abilities: [
    {
      name: "Sticky Napalm",
      description: "Покрывает область липким веществом, усиливающим последующий урон от атак и способностей Бэтрайдера.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/batrider_sticky_napalm.png"
    },
    {
      name: "Flamebreak",
      description: "Бросает огненный снаряд, который наносит урон и отталкивает противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/batrider_flamebreak.png"
    },
    {
      name: "Firefly",
      description: "Оставляет за героем огненный след, наносящий урон врагам и позволяющий перемещаться над препятствиями.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/batrider_firefly.png"
    },
    {
      name: "Flaming Lasso",
      description: "Привязывает выбранного противника и позволяет Бэтрайдеру перемещать его за собой.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/batrider_flaming_lasso.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Flaming Lasso",
      description: "Flaming Lasso захватывает не только выбранную цель, но и ближайшего союзного ей героя.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/batrider_flaming_lasso.png"
    },
    {
      name: "Aghanim's Shard — Sticky Napalm",
      description: "Sticky Napalm может накапливать больше зарядов и наносить урон строениям.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/batrider_sticky_napalm.png"
    }
  ]
},
{
  name: "Beastmaster",
  role: "Оффлейнер",
  description: "Управляет животными, помогает команде контролировать карту и начинает сражения мощным оглушением.",
  positions: [3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/beastmaster.png",
  abilities: [
    {
      name: "Wild Axes",
      description: "Бросает два топора, которые наносят урон врагам и усиливают последующий урон от Beastmaster и его существ.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/beastmaster_wild_axes.png"
    },
    {
      name: "Call of the Wild",
      description: "Призывает животных, которые помогают разведке и сражениям.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/beastmaster_call_of_the_wild.png"
    },
    {
      name: "Inner Beast",
      description: "Увеличивает скорость атаки Beastmaster и его союзников поблизости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/beastmaster_inner_beast.png"
    },
    {
      name: "Primal Roar",
      description: "Оглушает выбранного противника мощным рёвом и отбрасывает врагов на пути.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/beastmaster_primal_roar.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Summon Ancient Thunderhide",
      description: "Открывает возможность призывать Ancient Thunderhide, который сражается рядом с Beastmaster.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/beastmaster_call_of_the_wild.png"
    },
    {
      name: "Aghanim's Shard — Wild Axes",
      description: "Атаки Beastmaster по вражеским героям дополнительно накладывают эффект Wild Axes.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/beastmaster_wild_axes.png"
    }
  ]
},
{
  name: "Bloodseeker",
  role: "Керри",
  description: "Охотник, который чувствует ослабленных противников и становится быстрее по мере развития сражения.",
  positions: [1, 2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bloodseeker.png",
  abilities: [
    {
      name: "Bloodrage",
      description: "Усиливает атаки и способности выбранного героя, но увеличивает получаемый им урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bloodseeker_bloodrage.png"
    },
    {
      name: "Blood Rite",
      description: "Отмечает область, в которой после задержки враги получают урон и теряют возможность использовать способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bloodseeker_blood_bath.png"
    },
    {
      name: "Thirst",
      description: "Повышает скорость передвижения Bloodseeker, когда здоровье вражеских героев становится низким.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bloodseeker_thirst.png"
    },
    {
      name: "Rupture",
      description: "Наносит урон противнику, когда тот перемещается.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bloodseeker_rupture.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Rupture",
      description: "Увеличивает количество зарядов Rupture, повышает начальный урон и сокращает перезарядку.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bloodseeker_rupture.png"
    },
    {
      name: "Aghanim's Shard — Bloodrage",
      description: "Атаки под действием Bloodrage наносят дополнительный чистый урон, зависящий от максимального здоровья цели.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bloodseeker_bloodrage.png"
    }
  ]
},
{
  name: "Brewmaster",
  role: "Оффлейнер",
  description: "Мастер стихий, который разделяется на духов и использует их разные способности в командных сражениях.",
  positions: [3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/brewmaster.png",
  abilities: [
    {
      name: "Thunder Clap",
      description: "Бьёт по земле, нанося урон и замедляя противников поблизости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/brewmaster_thunder_clap.png"
    },
    {
      name: "Cinder Brew",
      description: "Обливает врагов напитком, который усиливает последующий магический урон и может заставить их загореться.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/brewmaster_cinder_brew.png"
    },
    {
      name: "Drunken Brawler",
      description: "Позволяет переключать боевые стойки, получая разные бонусы.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/brewmaster_drunken_brawler.png"
    },
    {
      name: "Primal Split",
      description: "Разделяется на нескольких духов стихий, каждый из которых обладает собственными способностями.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/brewmaster_primal_split.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Primal Split",
      description: "Улучшает Primal Split и открывает дополнительные возможности управления духами.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/brewmaster_primal_split.png"
    },
    {
      name: "Aghanim's Shard — Liquid Courage",
      description: "Усиливает защитные возможности Brewmaster и помогает ему выдерживать атаки противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/brewmaster_drunken_brawler.png"
    }
  ]
},
{
  name: "Bristleback",
  role: "Оффлейнер",
  description: "Выносливый герой, который наносит урон иглами и становится опаснее, когда противники атакуют его со спины.",
  positions: [3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bristleback.png",
  abilities: [
    {
      name: "Viscous Nasal Goo",
      description: "Покрывает противника слизью, снижая его броню и скорость передвижения.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bristleback_viscous_nasal_goo.png"
    },
    {
      name: "Quill Spray",
      description: "Выпускает вокруг себя иглы, наносящие физический урон. Повторные попадания усиливают урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bristleback_quill_spray.png"
    },
    {
      name: "Bristleback",
      description: "Получает меньше урона от атак со спины и сбоку, а при накоплении урона автоматически выпускает иглы.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bristleback_bristleback.png"
    },
    {
      name: "Warpath",
      description: "Получает усиление урона и скорости передвижения при использовании способностей.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bristleback_warpath.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Bristleback",
      description: "Открывает активную способность, позволяющую выпустить несколько волн игл в выбранном направлении.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bristleback_bristleback.png"
    },
    {
      name: "Aghanim's Shard — Hairball",
      description: "Открывает новую способность: Бристлбэк запускает комок игл, который накладывает Viscous Nasal Goo и Quill Spray на противников в области.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bristleback_quill_spray.png"
    }
  ]
},

{
  name: "Broodmother",
  role: "Керри / Оффлейнер",
  description: "Управляет армией пауков, захватывает территорию паутиной и постепенно усиливает давление на противников.",
  positions: [2, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/broodmother.png",
  abilities: [
    {
      name: "Insatiable Hunger",
      description: "Увеличивает урон от атак и даёт Broodmother и её паукам вампиризм.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/broodmother_insatiable_hunger.png"
    },
    {
      name: "Spin Web",
      description: "Создаёт паутину, которая увеличивает скорость передвижения и позволяет свободно перемещаться по препятствиям.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/broodmother_spin_web.png"
    },
    {
      name: "Incapacitating Bite",
      description: "Атаки замедляют противника и дают ему шанс промахнуться.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/broodmother_incapacitating_bite.png"
    },
    {
      name: "Spawn Spiderlings",
      description: "Наносит урон противнику и создаёт паучков, если цель погибает под действием способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/broodmother_spawn_spiderlings.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Spinner's Snare",
      description: "Позволяет размещать невидимые паутинные ловушки, которые обездвиживают и наносят периодический урон врагам.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/broodmother_spin_web.png"
    },
    {
      name: "Aghanim's Shard — Insatiable Hunger",
      description: "Во время действия способности бонусный урон постепенно увеличивается.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/broodmother_insatiable_hunger.png"
    }
  ]
},
{
  name: "Centaur Warrunner",
  role: "Оффлейнер",
  description: "Выносливый герой, который принимает на себя атаки противников, оглушает врагов и помогает команде быстро вступать в бой.",
  positions: [3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/centaur.png",
  abilities: [
    {
      name: "Hoof Stomp",
      description: "Ударяет копытами по земле, оглушая и нанося урон врагам поблизости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/centaur_hoof_stomp.png"
    },
    {
      name: "Double Edge",
      description: "Наносит большой урон выбранному противнику, но также наносит урон самому Centaur.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/centaur_double_edge.png"
    },
    {
      name: "Retaliate",
      description: "Возвращает часть полученного от атак урона нападающему.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/centaur_return.png"
    },
    {
      name: "Stampede",
      description: "Ускоряет всех союзных героев и позволяет им проходить сквозь существ, нанося урон врагам при столкновении.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/centaur_stampede.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Work Horse",
      description: "Открывает дополнительную способность, позволяющую Centaur перевозить союзного героя на своей спине.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/centaur_work_horse.png"
    },
    {
      name: "Aghanim's Shard — Double Edge",
      description: "Улучшает Double Edge и позволяет способности дополнительно замедлять противников, усиливая Centaur.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/centaur_double_edge.png"
    }
  ]
},
{
  name: "Chaos Knight",
  role: "Керри",
  description: "Мощный боец, который создаёт копии самого себя и наносит большой физический урон.",
  positions: [1, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/chaos_knight.png",
  abilities: [
    {
      name: "Chaos Bolt",
      description: "Оглушает противника на случайное время и наносит случайное количество урона.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/chaos_knight_chaos_bolt.png"
    },
    {
      name: "Reality Rift",
      description: "Перемещает Chaos Knight и выбранного противника друг к другу, снижая броню цели.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/chaos_knight_reality_rift.png"
    },
    {
      name: "Chaos Strike",
      description: "Даёт атакам шанс нанести критический урон и восстановить здоровье.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/chaos_knight_chaos_strike.png"
    },
    {
      name: "Phantasm",
      description: "Создаёт иллюзии Chaos Knight, которые сражаются вместе с настоящим героем.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/chaos_knight_phantasm.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Phantasm",
      description: "Позволяет создавать иллюзии Chaos Knight для союзных героев, помогая им в сражениях.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/chaos_knight_phantasm.png"
    },
    {
      name: "Aghanim's Shard — Chaos Bolt",
      description: "Chaos Bolt создаёт дополнительную иллюзию Chaos Knight, которая атакует поражённую цель.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/chaos_knight_chaos_bolt.png"
    }
  ]
},
{
  name: "Chen",
  role: "Поддержка",
  description: "Управляет нейтральными существами, превращая их в союзников и помогая команде контролировать карту.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/chen.png",
  abilities: [
    {
      name: "Penitence",
      description: "Замедляет противника и заставляет союзников атаковать его быстрее.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/chen_penitence.png"
    },
    {
      name: "Divine Favor",
      description: "Усиливает союзника, предоставляя ему дополнительную защиту и восстановление здоровья.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/chen_divine_favor.png"
    },
    {
      name: "Holy Persuasion",
      description: "Позволяет подчинять нейтральных крипов и управлять ими.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/chen_holy_persuasion.png"
    },
    {
      name: "Hand of God",
      description: "Восстанавливает здоровье всем союзным героям на карте и существам под контролем Chen.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/chen_hand_of_god.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Hand of God",
      description: "Усиливает Hand of God, позволяя способности дополнительно воздействовать на союзников и существ под контролем Chen.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/chen_hand_of_god.png"
    },
    {
      name: "Aghanim's Shard — Holy Persuasion",
      description: "Позволяет подчинять древних крипов и увеличивает возможности армии Chen.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/chen_holy_persuasion.png"
    }
  ]
},
{
  name: "Clinkz",
  role: "Керри",
  description: "Лучник, который использует огненные стрелы, скрытность и скелетов для уничтожения противников.",
  positions: [1, 2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/clinkz.png",
  abilities: [
    {
      name: "Strafe",
      description: "Значительно увеличивает скорость атаки Clinkz и его скелетов поблизости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/clinkz_strafe.png"
    },
    {
      name: "Searing Arrows",
      description: "Усиливает атаки огненным уроном.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/clinkz_searing_arrows.png"
    },
    {
      name: "Death Pact",
      description: "Поглощает выбранное существо, увеличивая здоровье и урон Clinkz.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/clinkz_death_pact.png"
    },
    {
      name: "Skeleton Walk",
      description: "Делает Clinkz невидимым и позволяет ему передвигаться быстрее. Также помогает призывать скелетов-лучников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/clinkz_wind_walk.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Burning Army",
      description: "Открывает способность призывать ряд скелетов-лучников, которые атакуют противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/clinkz_burning_army.png"
    },
    {
      name: "Aghanim's Shard — Burning Barrage",
      description: "Открывает способность выпускать серию пронзающих стрел в выбранном направлении.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/clinkz_burning_barrage.png"
    }
  ]
},
{
  name: "Clockwerk",
  role: "Оффлейнер / Поддержка",
  description: "Инициатор, который ловит противников в ловушки и мешает им свободно перемещаться по карте.",
  positions: [3, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/rattletrap.png",
  abilities: [
    {
      name: "Battery Assault",
      description: "Выпускает вокруг Clockwerk небольшие ракеты, которые наносят урон и прерывают действия противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/rattletrap_battery_assault.png"
    },
    {
      name: "Power Cogs",
      description: "Создаёт вокруг героя кольцо электрических шестерёнок, отталкивающих и повреждающих врагов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/rattletrap_power_cogs.png"
    },
    {
      name: "Rocket Flare",
      description: "Запускает ракету в выбранную область, нанося урон и открывая обзор территории.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/rattletrap_rocket_flare.png"
    },
    {
      name: "Hookshot",
      description: "Выстреливает крюком и притягивает Clockwerk к противнику, оглушая его при попадании.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/rattletrap_hookshot.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Overclocking",
      description: "Открывает усиление всех основных способностей Clockwerk на некоторое время.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/rattletrap_overclocking.png"
    },
    {
      name: "Aghanim's Shard — Jetpack",
      description: "Открывает реактивный ранец, позволяющий Clockwerk летать над препятствиями и получать обзор с высоты.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/rattletrap_jetpack.png"
    }
  ]
},
{
  name: "Dark Seer",
  role: "Оффлейнер",
  description: "Тактический маг, который перемещает противников, усиливает союзников и создаёт копии врагов.",
  positions: [3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dark_seer.png",
  abilities: [
    {
      name: "Vacuum",
      description: "Притягивает противников к выбранной точке и наносит им урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dark_seer_vacuum.png"
    },
    {
      name: "Ion Shell",
      description: "Создаёт вокруг союзника энергетическую оболочку, которая наносит урон врагам поблизости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dark_seer_ion_shell.png"
    },
    {
      name: "Surge",
      description: "Значительно увеличивает скорость передвижения выбранного союзника.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dark_seer_surge.png"
    },
    {
      name: "Wall of Replica",
      description: "Создаёт стену, через которую проходящие вражеские герои оставляют свои иллюзии.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dark_seer_wall_of_replica.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Normal Punch",
      description: "Открывает дополнительную атаку, которая оглушает противника и создаёт его иллюзию.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dark_seer_normal_punch.png"
    },
    {
      name: "Aghanim's Shard — Surge",
      description: "Улучшает Surge, позволяя союзнику оставлять за собой след, который замедляет врагов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dark_seer_surge.png"
    }
  ]
},
{
  name: "Dark Willow",
  role: "Поддержка",
  description: "Маг, который использует ловушки, контроль и магические способности для защиты союзников и нападения на врагов.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dark_willow.png",
  abilities: [
    {
      name: "Bramble Maze",
      description: "Создаёт область с магическими кустами, которые обездвиживают и повреждают противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dark_willow_bramble_maze.png"
    },
    {
      name: "Shadow Realm",
      description: "Скрывается в теневом измерении, избегая атак и накапливая дополнительный урон для следующей атаки.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dark_willow_shadow_realm.png"
    },
    {
      name: "Cursed Crown",
      description: "Накладывает проклятие на противника, которое после задержки оглушает его и ближайших врагов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dark_willow_cursed_crown.png"
    },
    {
      name: "Bedlam",
      description: "Призывает магическую фею, которая быстро атакует ближайших противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dark_willow_bedlam.png"
    },
    {
      name: "Terrorize",
      description: "Отправляет фею в выбранную область, заставляя врагов в страхе убегать.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dark_willow_terrorize.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Shadow Realm",
      description: "Позволяет Dark Willow атаковать противников, не выходя из Shadow Realm.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dark_willow_shadow_realm.png"
    },
    {
      name: "Aghanim's Shard — Cursed Crown",
      description: "После срабатывания Cursed Crown вокруг цели появляются дополнительные магические ловушки.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dark_willow_cursed_crown.png"
    }
  ]
},
{
  name: "Dawnbreaker",
  role: "Оффлейнер / Керри",
  description: "Воительница, которая сражается молотом, лечит союзников и может быстро прибыть на помощь команде.",
  positions: [1, 2, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dawnbreaker.png",
  abilities: [
    {
      name: "Starbreaker",
      description: "Выполняет серию ударов молотом, а затем наносит мощный завершающий удар по области.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dawnbreaker_fire_wreath.png"
    },
    {
      name: "Celestial Hammer",
      description: "Бросает молот, который наносит урон и оставляет огненный след. Dawnbreaker может переместиться к молоту.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dawnbreaker_celestial_hammer.png"
    },
    {
      name: "Luminosity",
      description: "Каждая серия атак усиливается критическим ударом, который также лечит союзников поблизости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dawnbreaker_luminosity.png"
    },
    {
      name: "Solar Guardian",
      description: "Выбирает союзного героя и после подготовки переносится к нему, нанося урон и оглушая врагов в области приземления.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dawnbreaker_solar_guardian.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Break of Dawn / Solar Guardian",
      description: "Улучшает возможности Dawnbreaker и её глобального перемещения с помощью Solar Guardian.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dawnbreaker_solar_guardian.png"
    },
    {
      name: "Aghanim's Shard — Starbreaker",
      description: "Улучшает Starbreaker, добавляя дополнительную защиту и возможности во время применения способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dawnbreaker_fire_wreath.png"
    }
  ]
},
{
  name: "Death Prophet",
  role: "Мидер / Оффлейнер",
  description: "Маг, который ослабляет противников, высасывает их здоровье и призывает духов для разрушения строений.",
  positions: [2, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/death_prophet.png",
  abilities: [
    {
      name: "Crypt Swarm",
      description: "Выпускает стаю летучих мышей, наносящих урон противникам в выбранном направлении.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/death_prophet_carrion_swarm.png"
    },
    {
      name: "Silence",
      description: "Накладывает на область заклинание, которое мешает противникам использовать способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/death_prophet_silence.png"
    },
    {
      name: "Spirit Siphon",
      description: "Создаёт связь с противником, постепенно вытягивая его здоровье и восстанавливая здоровье Death Prophet.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/death_prophet_spirit_siphon.png"
    },
    {
      name: "Exorcism",
      description: "Выпускает духов, которые атакуют ближайших противников и строения, а затем возвращаются к герою, восстанавливая здоровье.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/death_prophet_exorcism.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Spirit Siphon",
      description: "Усиливает Spirit Siphon: способность дополнительно вытягивает максимальное здоровье и скорость атаки противника.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/death_prophet_spirit_siphon.png"
    },
    {
      name: "Aghanim's Shard — Crypt Swarm",
      description: "Даёт Crypt Swarm дополнительные заряды и позволяет ненадолго сильно замедлять поражённых противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/death_prophet_carrion_swarm.png"
    }
  ]
},

{
  name: "Dazzle",
  role: "Поддержка",
  description: "Защищает союзников, лечит их и ослабляет противников с помощью тёмной магии.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dazzle.png",
  abilities: [
    {
      name: "Poison Touch",
      description: "Отравляет противников, нанося периодический урон и замедляя их.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dazzle_poison_touch.png"
    },
    {
      name: "Shallow Grave",
      description: "Защищает союзника от смерти на короткое время, позволяя ему продолжать сражение.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dazzle_shallow_grave.png"
    },
    {
      name: "Shadow Wave",
      description: "Выпускает волну тёмной энергии, которая лечит союзников и наносит урон ближайшим врагам.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dazzle_shadow_wave.png"
    },
    {
      name: "Bad Juju",
      description: "Позволяет Dazzle использовать тёмную магию, сокращающую перезарядки его способностей.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dazzle_bad_juju.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Shadow Wave",
      description: "Shadow Wave может воздействовать и на противников: наносит им урон, лечит союзников поблизости и заставляет Dazzle атаковать задетых врагов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dazzle_shadow_wave.png"
    },
    {
      name: "Aghanim's Shard — Nothl Projection",
      description: "Открывает Nothl Projection — способность, позволяющую Dazzle отделить дух от тела и перемещаться в мире духов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dazzle_nothl_projection.png"
    },
    {
      name: "Aghanim's Shard — Through the Realm",
      description: "Во время Nothl Projection позволяет Dazzle переместить своё тело к духу и завершить действие способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dazzle_nothl_projection.png"
    }
  ]
},
{
  name: "Disruptor",
  role: "Поддержка",
  description: "Контролирует пространство с помощью электрических ловушек, замедлений и мощных заклинаний.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/disruptor.png",
  abilities: [
    {
      name: "Thunder Strike",
      description: "Поражает противника электрическими разрядами, нанося периодический урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/disruptor_thunder_strike.png"
    },
    {
      name: "Glimpse",
      description: "Возвращает вражеского героя в место, где тот находился несколько секунд назад.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/disruptor_glimpse.png"
    },
    {
      name: "Kinetic Field",
      description: "Создаёт энергетическое кольцо, которое не позволяет противникам покинуть его обычным способом.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/disruptor_kinetic_field.png"
    },
    {
      name: "Static Storm",
      description: "Создаёт электрическую бурю, наносящую урон и запрещающую врагам использовать способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/disruptor_static_storm.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Static Storm",
      description: "Static Storm дополнительно запрещает противникам использовать предметы.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/disruptor_static_storm.png"
    },
    {
      name: "Aghanim's Shard — Kinetic Field",
      description: "Противники, соприкасающиеся с Kinetic Field, подвергаются дополнительному электрическому отталкиванию.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/disruptor_kinetic_field.png"
    },
    {
      name: "Aghanim's Shard — Kinetic Fence",
      description: "Открывает новую способность, создающую энергетическую стену, которая мешает противникам пройти через неё.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/disruptor_kinetic_fence.png"
    }
  ]
},
{
  name: "Doom",
  role: "Оффлейнер",
  description: "Мощный боец, который поглощает способности крипов и способен полностью отключить опасного противника.",
  positions: [3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/doom_bringer.png",
  abilities: [
    {
      name: "Devour",
      description: "Поглощает выбранного крипа и получает его особые способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/doom_bringer_devour.png"
    },
    {
      name: "Scorched Earth",
      description: "Покрывает землю огнём, нанося урон врагам и увеличивая скорость передвижения и восстановление здоровья Doom.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/doom_bringer_scorched_earth.png"
    },
    {
      name: "Infernal Blade",
      description: "Атакует противника раскалённым клинком, нанося дополнительный урон и оглушая его.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/doom_bringer_infernal_blade.png"
    },
    {
      name: "Doom",
      description: "Накладывает проклятие, которое наносит периодический урон и запрещает противнику использовать способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/doom_bringer_doom.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Doom",
      description: "Doom дополнительно отключает пассивные способности противника. Эффект также распространяется на его союзников поблизости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/doom_bringer_doom.png"
    },
    {
      name: "Aghanim's Shard — Devour",
      description: "Devour получает дополнительный заряд и позволяет поглощать древних крипов. Полученные способности также становятся сильнее.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/doom_bringer_devour.png"
    }
  ]
},
{
  name: "Dragon Knight",
  role: "Керри / Оффлейнер",
  description: "Выносливый воин, способный превращаться в дракона и наносить мощный урон противникам и строениям.",
  positions: [1, 2, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dragon_knight.png",
  abilities: [
    {
      name: "Breathe Fire",
      description: "Выдыхает огонь перед собой, нанося урон противникам и уменьшая их физический урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dragon_knight_breathe_fire.png"
    },
    {
      name: "Dragon Tail",
      description: "Ударяет противника хвостом щита, нанося урон и оглушая цель.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dragon_knight_dragon_tail.png"
    },
    {
      name: "Dragon Blood",
      description: "Увеличивает восстановление здоровья и броню Dragon Knight, помогая ему выдерживать атаки.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dragon_knight_dragon_blood.png"
    },
    {
      name: "Elder Dragon Form",
      description: "Превращает Dragon Knight в дракона, изменяя его атаки и усиливая боевые возможности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dragon_knight_elder_dragon_form.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Elder Dragon Form",
      description: "Открывает дополнительную усиленную форму дракона с новыми боевыми возможностями.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dragon_knight_elder_dragon_form.png"
    },
    {
      name: "Aghanim's Shard — Fireball",
      description: "Открывает способность создавать огненную область, которая наносит периодический урон противникам.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/dragon_knight_fireball.png"
    }
  ]
},
{
  name: "Earth Spirit",
  role: "Поддержка / Оффлейнер",
  description: "Управляет каменными остатками, перемещает противников и помогает команде контролировать сражения.",
  positions: [3, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/earth_spirit.png",
  abilities: [
    {
      name: "Boulder Smash",
      description: "Ударяет по каменному остатку или существу, отправляя его в выбранном направлении.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/earth_spirit_boulder_smash.png"
    },
    {
      name: "Rolling Boulder",
      description: "Сворачивается в каменный шар и катится вперёд, нанося урон и оглушая противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/earth_spirit_rolling_boulder.png"
    },
    {
      name: "Geomagnetic Grip",
      description: "Притягивает выбранный каменный остаток или союзного героя к Earth Spirit, нанося урон врагам на пути.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/earth_spirit_geomagnetic_grip.png"
    },
    {
      name: "Magnetize",
      description: "Накладывает магнитный эффект на противников поблизости, нанося периодический урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/earth_spirit_magnetize.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Enchant Remnant",
      description: "Открывает способность временно превращать выбранного героя в каменный остаток, после чего тот возвращается в обычное состояние.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/earth_spirit_petrify.png"
    },
    {
      name: "Aghanim's Shard — Geomagnetic Grip",
      description: "Сокращает перезарядку Geomagnetic Grip и улучшает притягивание союзников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/earth_spirit_geomagnetic_grip.png"
    }
  ]
},
{
  name: "Earthshaker",
  role: "Поддержка / Оффлейнер",
  description: "Мощный инициатор, который оглушает врагов и наносит большой урон с помощью землетрясений.",
  positions: [3, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/earthshaker.png",
  abilities: [
    {
      name: "Fissure",
      description: "Создаёт длинную каменную преграду, которая наносит урон и оглушает противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/earthshaker_fissure.png"
    },
    {
      name: "Enchant Totem",
      description: "Усиливает следующую атаку Earthshaker дополнительным физическим уроном.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/earthshaker_enchant_totem.png"
    },
    {
      name: "Aftershock",
      description: "Каждое применение способности вызывает землетрясение вокруг Earthshaker, нанося урон и оглушая врагов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/earthshaker_aftershock.png"
    },
    {
      name: "Echo Slam",
      description: "Создаёт мощную ударную волну, которая поражает врагов и распространяет дополнительный урон через эхо.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/earthshaker_echo_slam.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Enchant Totem",
      description: "Позволяет прыгать в выбранную точку и применять Enchant Totem при приземлении. Усиленная атака также наносит урон по области.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/earthshaker_enchant_totem.png"
    },
    {
      name: "Aghanim's Shard — Fissure",
      description: "Сокращает перезарядку Fissure. При использовании других способностей вдоль трещины проходит дополнительная волна Aftershock.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/earthshaker_fissure.png"
    }
  ]
},
{
  name: "Elder Titan",
  role: "Поддержка / Оффлейнер",
  description: "Управляет духовной энергией, ослабляет защиту противников и наносит мощный урон по области.",
  positions: [3, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/elder_titan.png",
  abilities: [
    {
      name: "Echo Stomp",
      description: "Elder Titan и его дух одновременно ударяют по земле, усыпляя противников поблизости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/elder_titan_echo_stomp.png"
    },
    {
      name: "Astral Spirit",
      description: "Отправляет духовную копию исследовать территорию. При возвращении герой получает бонусы за задетых врагов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/elder_titan_ancestral_spirit.png"
    },
    {
      name: "Natural Order",
      description: "Ослабляет броню и магическую защиту противников поблизости от Elder Titan и его духа.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/elder_titan_natural_order.png"
    },
    {
      name: "Earth Splitter",
      description: "Создаёт огромную трещину в земле, которая после задержки наносит урон и замедляет противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/elder_titan_earth_splitter.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Astral Spirit",
      description: "Когда дух возвращается к Elder Titan, герой на короткое время получает невосприимчивость к отрицательным эффектам и дополнительную магическую защиту.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/elder_titan_ancestral_spirit.png"
    },
    {
      name: "Aghanim's Shard — Echo Stomp",
      description: "Сокращает перезарядку Echo Stomp и позволяет Elder Titan менять своё положение во время завершения удара духа.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/elder_titan_echo_stomp.png"
    }
  ]
},
{
  name: "Ember Spirit",
  role: "Мидер / Керри",
  description: "Подвижный боец, который использует огонь и быстрые перемещения, чтобы атаковать противников с разных направлений.",
  positions: [1, 2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/ember_spirit.png",
  abilities: [
    {
      name: "Searing Chains",
      description: "Опутывает ближайших противников огненными цепями, обездвиживая их и нанося периодический урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ember_spirit_searing_chains.png"
    },
    {
      name: "Sleight of Fist",
      description: "Быстро атакует всех противников в выбранной области, после чего возвращается на исходную позицию.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ember_spirit_sleight_of_fist.png"
    },
    {
      name: "Flame Guard",
      description: "Создаёт огненный щит, который поглощает магический урон и наносит урон врагам поблизости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ember_spirit_flame_guard.png"
    },
    {
      name: "Fire Remnant",
      description: "Оставляет огненные копии в выбранных местах и может быстро перемещаться к ним.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ember_spirit_fire_remnant.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Fire Remnant",
      description: "Увеличивает дальность применения, скорость движения огненных копий и максимальное количество зарядов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ember_spirit_fire_remnant.png"
    },
    {
      name: "Aghanim's Shard — Immolation",
      description: "Усиливает огненные копии: они получают дополнительный эффект Immolation, наносящий урон врагам поблизости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ember_spirit_fire_remnant.png"
    }
  ]
},
{
  name: "Enchantress",
  role: "Поддержка",
  description: "Использует силу природы, управляет лесными существами и наносит дополнительный урон дальними атаками.",
  positions: [3, 4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/enchantress.png",
  abilities: [
    {
      name: "Impetus",
      description: "Усиливает атаки дополнительным чистым уроном, который зависит от расстояния до противника.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/enchantress_impetus.png"
    },
    {
      name: "Enchant",
      description: "Замедляет вражеского героя или подчиняет нейтрального крипа, превращая его в союзника.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/enchantress_enchant.png"
    },
    {
      name: "Nature's Attendants",
      description: "Призывает маленьких духов, которые постепенно восстанавливают здоровье Enchantress и союзников поблизости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/enchantress_natures_attendants.png"
    },
    {
      name: "Untouchable",
      description: "Замедляет скорость атак противников, которые пытаются атаковать Enchantress.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/enchantress_untouchable.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Enchant",
      description: "Позволяет Enchantress одновременно управлять несколькими нейтральными существами и открывает Little Friends.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/enchantress_enchant.png"
    },
    {
      name: "Aghanim's Scepter — Little Friends",
      description: "Открывает способность, которая заставляет существ поблизости атаковать выбранную цель и увеличивает их скорость.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/enchantress_little_friends.png"
    },
    {
      name: "Aghanim's Shard — Sproink",
      description: "Открывает способность, позволяющую Enchantress отпрыгнуть назад, уклониться от снарядов и атаковать нескольких дальних противников.",
      image: "/images/enchantress-sproink.png"
    }
  ]
},
{
  name: "Enigma",
  role: "Оффлейнер / Поддержка",
  description: "Призывает существ, контролирует пространство и способен обездвижить целую команду мощной чёрной дырой.",
  positions: [3, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/enigma.png",
  abilities: [
    {
      name: "Malefice",
      description: "Проклинает противника, периодически оглушая его и нанося магический урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/enigma_malefice.png"
    },
    {
      name: "Demonic Summoning",
      description: "Призывает эйдолонов, которые помогают Enigma атаковать противников и продвигаться по линиям.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/enigma_demonic_conversion.png"
    },
    {
      name: "Midnight Pulse",
      description: "Создаёт область тёмной энергии, которая наносит врагам урон в зависимости от их максимального здоровья.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/enigma_midnight_pulse.png"
    },
    {
      name: "Black Hole",
      description: "Создаёт мощную чёрную дыру, которая притягивает и оглушает противников в большой области.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/enigma_black_hole.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Black Hole",
      description: "Black Hole дополнительно наносит урон, зависящий от максимального здоровья противников, и сильнее притягивает их к центру.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/enigma_black_hole.png"
    },
    {
      name: "Aghanim's Shard — Malefice",
      description: "Увеличивает продолжительность оглушений Malefice и создаёт эйдолонов рядом с поражёнными вражескими героями.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/enigma_malefice.png"
    }
  ]
},
{
  name: "Faceless Void",
  role: "Керри",
  description: "Сильный керри, который управляет временем, уклоняется от атак и может остановить противников в большой области.",
  positions: [1, 2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/faceless_void.png",
  abilities: [
    {
      name: "Time Walk",
      description: "Позволяет быстро переместиться вперёд и восстановить здоровье, потерянное за последние секунды.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/faceless_void_time_walk.png"
    },
    {
      name: "Time Dilation",
      description: "Замедляет перезарядку способностей противников и наносит им периодический урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/faceless_void_time_dilation.png"
    },
    {
      name: "Time Lock",
      description: "Даёт атакам шанс оглушить противника и нанести дополнительный урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/faceless_void_time_lock.png"
    },
    {
      name: "Chronosphere",
      description: "Создаёт сферу, в которой противники останавливаются, а Faceless Void может свободно атаковать.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/faceless_void_chronosphere.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Reverse Time Walk",
      description: "Добавляет возможность повторно использовать Time Walk, чтобы вернуться в точку, из которой герой совершил перемещение.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/faceless_void_time_walk.png"
    },
    {
      name: "Aghanim's Shard — Time Dilation",
      description: "Усиливает Time Dilation: замедление атак противников становится сильнее, а сам Faceless Void получает дополнительную скорость атаки и передвижения.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/faceless_void_time_dilation.png"
    }
  ]
},
{
  name: "Grimstroke",
  role: "Поддержка",
  description: "Поддержка, которая использует чернила и магические способности, чтобы мешать противникам и помогать союзникам.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/grimstroke.png",
  abilities: [
    {
      name: "Stroke of Fate",
      description: "Выпускает волну чернил, которая наносит урон противникам и замедляет их.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/grimstroke_dark_artistry.png"
    },
    {
      name: "Phantom's Embrace",
      description: "Отправляет призрачное существо к противнику. Оно наносит урон и мешает использовать способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/grimstroke_ink_creature.png"
    },
    {
      name: "Ink Swell",
      description: "Окружает союзника чернилами, увеличивая его скорость передвижения. По окончании эффекта чернила наносят урон врагам рядом.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/grimstroke_spirit_walk.png"
    },
    {
      name: "Soulbind",
      description: "Связывает двух вражеских героев, заставляя некоторые направленные способности воздействовать на обоих.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/grimstroke_soul_chain.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Dark Portrait",
      description: "Позволяет создать сильную чернильную иллюзию выбранного вражеского героя.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/grimstroke_dark_portrait.png"
    },
    {
      name: "Aghanim's Shard — Ink Swell",
      description: "Усиливает Ink Swell: способность дополнительно рассеивает некоторые отрицательные эффекты с союзника и восстанавливает ему здоровье.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/grimstroke_spirit_walk.png"
    }
  ]
},
{
  name: "Gyrocopter",
  role: "Керри",
  description: "Дальнобойный керри, который наносит урон сразу нескольким противникам и особенно силён в командных сражениях.",
  positions: [1, 2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/gyrocopter.png",
  abilities: [
    {
      name: "Rocket Barrage",
      description: "Выпускает множество ракет по ближайшим противникам.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/gyrocopter_rocket_barrage.png"
    },
    {
      name: "Homing Missile",
      description: "Запускает ракету, которая преследует выбранного противника и оглушает его при попадании.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/gyrocopter_homing_missile.png"
    },
    {
      name: "Flak Cannon",
      description: "Позволяет атакам Gyrocopter поражать нескольких противников вокруг него.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/gyrocopter_flak_cannon.png"
    },
    {
      name: "Call Down",
      description: "Вызывает ракетный обстрел выбранной области, нанося урон и замедляя противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/gyrocopter_call_down.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Side Gunner",
      description: "Добавляет дополнительную пушку, которая автоматически атакует противников рядом с Gyrocopter.",
      image: "/images/gyrocopter-side-gunner.png"
    },
    {
      name: "Aghanim's Shard — Homing Missile",
      description: "Улучшает Homing Missile: ракета дополнительно выпускает ракеты Rocket Barrage по своей цели.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/gyrocopter_homing_missile.png"
    }
  ]
},
{
  name: "Hoodwink",
  role: "Поддержка",
  description: "Подвижный герой дальнего боя, который использует ловушки и мощные выстрелы, чтобы мешать противникам.",
  positions: [2, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/hoodwink.png",
  abilities: [
    {
      name: "Acorn Shot",
      description: "Выпускает желудь, который отскакивает между противниками и наносит урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/hoodwink_acorn_shot.png"
    },
    {
      name: "Bushwhack",
      description: "Создаёт ловушку возле дерева, которая оглушает противников, оказавшихся рядом.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/hoodwink_bushwhack.png"
    },
    {
      name: "Scurry",
      description: "Позволяет Hoodwink быстрее передвигаться и уклоняться от атак возле деревьев.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/hoodwink_scurry.png"
    },
    {
      name: "Sharpshooter",
      description: "Герой заряжает мощный выстрел, который наносит большой урон и накладывает отрицательный эффект.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/hoodwink_sharpshooter.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Decoy",
      description: "Позволяет создать иллюзию Hoodwink, которая отвлекает противников и использует Sharpshooter.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/hoodwink_decoy.png"
    },
    {
      name: "Aghanim's Shard — Hunter's Boomerang",
      description: "Добавляет способность, которая наносит урон противникам и усиливает получаемый ими магический урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/hoodwink_hunters_boomerang.png"
    }
  ]
},
{
  name: "Huskar",
  role: "Керри",
  description: "Герой, который становится опаснее по мере потери здоровья. Может оказывать сильное давление на противников.",
  positions: [2, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/huskar.png",
  abilities: [
    {
      name: "Inner Fire",
      description: "Отталкивает противников вокруг Huskar и временно запрещает им атаковать.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/huskar_inner_fire.png"
    },
    {
      name: "Burning Spear",
      description: "Добавляет к атакам эффект горения, который наносит противнику периодический урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/huskar_burning_spear.png"
    },
    {
      name: "Berserker's Blood",
      description: "Чем меньше здоровья у Huskar, тем выше становятся его скорость атаки и сопротивление магии.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/huskar_berserkers_blood.png"
    },
    {
      name: "Life Break",
      description: "Huskar прыгает к противнику, жертвуя частью своего здоровья и замедляя цель.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/huskar_life_break.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Life Break",
      description: "Улучшает Life Break: способность получает дополнительное воздействие на противника и позволяет Huskar эффективнее начинать сражения.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/huskar_life_break.png"
    },
    {
      name: "Aghanim's Shard — Berserker's Blood",
      description: "Усиливает Berserker's Blood, позволяя Huskar получать дополнительную пользу от своей способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/huskar_berserkers_blood.png"
    }
  ]
},
{
  name: "Io",
  role: "Поддержка",
  description: "Герой поддержки, который связывается с союзником, помогает ему восстанавливать здоровье и перемещаться по карте.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/wisp.png",
  abilities: [
    {
      name: "Tether",
      description: "Соединяет Io с союзником, передавая ему часть восстановленного здоровья и маны.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/wisp_tether.png"
    },
    {
      name: "Spirits",
      description: "Создаёт вокруг Io сферы, которые наносят урон вражеским существам и героям.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/wisp_spirits.png"
    },
    {
      name: "Overcharge",
      description: "Усиливает Io и связанного союзника, повышая их боевые характеристики.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/wisp_overcharge.png"
    },
    {
      name: "Relocate",
      description: "Позволяет временно переместить Io и связанного союзника в выбранную точку карты.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/wisp_relocate.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Spirits",
      description: "Улучшает Spirits, позволяя сферам наносить дополнительный урон и оглушать противников при столкновении.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/wisp_spirits.png"
    },
    {
      name: "Aghanim's Shard — Tether",
      description: "Улучшает Tether, позволяя Io и связанному союзнику получать дополнительные преимущества от связи.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/wisp_tether.png"
    }
  ]
},
{
  name: "Jakiro",
  role: "Поддержка",
  description: "Герой с двумя головами, который использует лёд и огонь для замедления противников и нанесения урона по области.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/jakiro.png",
  abilities: [
    {
      name: "Dual Breath",
      description: "Выпускает волну льда и огня, нанося урон и замедляя противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/jakiro_dual_breath.png"
    },
    {
      name: "Ice Path",
      description: "Создаёт ледяную дорожку, которая оглушает противников на своём пути.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/jakiro_ice_path.png"
    },
    {
      name: "Liquid Fire",
      description: "Добавляет к атакам огненный эффект, наносящий урон и замедляющий скорость атаки противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/jakiro_liquid_fire.png"
    },
    {
      name: "Macropyre",
      description: "Создаёт длинную полосу огня, которая наносит периодический урон всем противникам внутри неё.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/jakiro_macropyre.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Macropyre",
      description: "Усиливает Macropyre: огонь становится опаснее для противников, проходящих через область действия.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/jakiro_macropyre.png"
    },
    {
      name: "Aghanim's Shard — Liquid Frost",
      description: "Добавляет ледяной эффект к атакам Jakiro, замедляя противников и нанося им дополнительный урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/jakiro_liquid_fire.png"
    }
  ]
},
{
  name: "Keeper of the Light",
  role: "Поддержка",
  description: "Маг поддержки, который помогает союзникам восстанавливать ману, освещает большие области и мешает противникам.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/keeper_of_the_light.png",
  abilities: [
    {
      name: "Illuminate",
      description: "Заряжает и выпускает волну света, наносящую урон противникам на большой дистанции.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/keeper_of_the_light_illuminate.png"
    },
    {
      name: "Blinding Light",
      description: "Создаёт вспышку света, отталкивающую противников и заставляющую их промахиваться атаками.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/keeper_of_the_light_blinding_light.png"
    },
    {
      name: "Chakra Magic",
      description: "Восстанавливает ману союзнику и сокращает перезарядку некоторых его способностей.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/keeper_of_the_light_chakra_magic.png"
    },
    {
      name: "Spirit Form",
      description: "Переводит героя в духовную форму и усиливает его способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/keeper_of_the_light_spirit_form.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Will-O-Wisp",
      description: "Добавляет Will-O-Wisp — светящийся объект, который притягивает внимание противников и мешает им действовать.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/keeper_of_the_light_will_o_wisp.png"
    },
    {
      name: "Aghanim's Shard — Solar Bind",
      description: "Улучшает Solar Bind, позволяя эффективнее ослаблять сопротивление магии противников.",
      image: "/images/solar-bind.png"
    }
  ]
},
{
  name: "Kunkka",
  role: "Мидер",
  description: "Боец с мощными способностями по области, который контролирует противников и наносит большой урон в командных сражениях.",
  positions: [2, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/kunkka.png",
  abilities: [
    {
      name: "Torrent",
      description: "Вызывает поток воды в выбранной точке, подбрасывая и нанося урон противникам.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/kunkka_torrent.png"
    },
    {
      name: "Tidebringer",
      description: "Усиливает следующую атаку Kunkka, позволяя ей нанести урон противникам за основной целью.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/kunkka_tidebringer.png"
    },
    {
      name: "X Marks the Spot",
      description: "Помечает героя и возвращает его в отмеченное место после повторного применения способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/kunkka_x_marks_the_spot.png"
    },
    {
      name: "Ghostship",
      description: "Призывает корабль, который проходит через выбранную область, нанося урон и оглушая противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/kunkka_ghostship.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Ghostship",
      description: "Улучшает Ghostship: корабль получает дополнительные пушки, которые выпускают снаряды по противникам.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/kunkka_ghostship.png"
    },
    {
      name: "Aghanim's Shard — Tidal Wave",
      description: "Добавляет Tidal Wave — волну, которая перемещает противников и наносит им урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/kunkka_tidal_wave.png"
    }
  ]
},
{
  name: "Legion Commander",
  role: "Оффлейнер",
  description: "Сильный боец, который начинает сражения, усиливает союзников и получает постоянный урон за победы в дуэлях.",
  positions: [3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/legion_commander_full.png",
  abilities: [
    {
      name: "Overwhelming Odds",
      description: "Наносит урон противникам в выбранной области. Урон увеличивается в зависимости от количества вражеских существ.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/legion_commander_overwhelming_odds.png"
    },
    {
      name: "Press the Attack",
      description: "Снимает с союзника некоторые отрицательные эффекты и увеличивает его скорость атаки.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/legion_commander_press_the_attack.png"
    },
    {
      name: "Moment of Courage",
      description: "Даёт шанс мгновенно ответить атакой на удар противника и восстановить здоровье.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/legion_commander_moment_of_courage.png"
    },
    {
      name: "Duel",
      description: "Заставляет Legion Commander и выбранного противника сражаться друг с другом. Победа увеличивает постоянный урон героя.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/legion_commander_duel.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Duel",
      description: "Улучшает Duel: во время дуэли Legion Commander получает дополнительную защиту от урона и эффектов противника.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/legion_commander_duel.png"
    },
    {
      name: "Aghanim's Shard — Overwhelming Odds",
      description: "Улучшает Overwhelming Odds, добавляя дополнительный эффект к применению способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/legion_commander_overwhelming_odds.png"
    }
  ]
},

{
  name: "Leshrac",
  role: "Мидер",
  description: "Маг, который наносит большой урон по области, быстро уничтожает волны крипов и опасен в затяжных сражениях.",
  positions: [2, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/leshrac.png",
  abilities: [
    {
      name: "Split Earth",
      description: "Раскалывает землю в выбранной области, нанося урон и оглушая противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/leshrac_split_earth.png"
    },
    {
      name: "Diabolic Edict",
      description: "Создаёт вокруг Leshrac взрывы, которые наносят физический урон ближайшим врагам и строениям.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/leshrac_diabolic_edict.png"
    },
    {
      name: "Lightning Storm",
      description: "Вызывает молнию, которая поражает цель и перескакивает на других противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/leshrac_lightning_storm.png"
    },
    {
      name: "Pulse Nova",
      description: "Создаёт вокруг Leshrac волну энергии, которая постоянно наносит урон ближайшим врагам.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/leshrac_pulse_nova.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Nihilism",
      description: "Открывает новую способность: Leshrac создаёт ауру, которая обезоруживает ближайших противников и снимает с них некоторые положительные эффекты.",
      image: "/images/leshrac-nihilism.png"
    },
    {
      name: "Aghanim's Shard — Split Earth",
      description: "После первого применения Split Earth повторно срабатывает в том же месте ещё два раза с увеличивающимся радиусом.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/leshrac_split_earth.png"
    }
  ]
},
{
  name: "Lich",
  role: "Поддержка",
  description: "Маг поддержки, который замедляет противников, защищает союзников и наносит сильный магический урон.",
  positions: [5, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lich.png",
  abilities: [
    {
      name: "Frost Blast",
      description: "Взрывает ледяную энергию вокруг выбранного противника, нанося урон и замедляя врагов рядом.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lich_frost_nova.png"
    },
    {
      name: "Frost Shield",
      description: "Создаёт ледяную защиту на союзнике или строении, уменьшая входящий физический урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lich_frost_shield.png"
    },
    {
      name: "Sinister Gaze",
      description: "Притягивает выбранного противника к Lich, постепенно истощая его ману.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lich_sinister_gaze.png"
    },
    {
      name: "Chain Frost",
      description: "Запускает ледяной снаряд, который отскакивает между противниками и наносит им урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lich_chain_frost.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Sinister Gaze",
      description: "Превращает Sinister Gaze в способность по области: она воздействует на нескольких противников и позволяет применять другие способности во время поддержания.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lich_sinister_gaze.png"
    },
    {
      name: "Aghanim's Shard — Ice Spire",
      description: "Открывает новую способность: создаёт ледяную башню, которая замедляет врагов. Chain Frost может отскакивать от неё, а Frost Shield — защищать её.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lich_ice_spire.png"
    }
  ]
},
{
  name: "Lifestealer",
  role: "Керри",
  description: "Выносливый керри, который восстанавливает здоровье за счёт атак и способен временно становиться невосприимчивым к магии.",
  positions: [1],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/life_stealer.png",
  abilities: [
    {
      name: "Rage",
      description: "Дарует Lifestealer невосприимчивость к отрицательным эффектам и повышает скорость передвижения.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/life_stealer_rage.png"
    },
    {
      name: "Feast",
      description: "Пассивная способность, позволяющая восстанавливать здоровье и наносить дополнительный урон в зависимости от здоровья противника.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/life_stealer_feast.png"
    },
    {
      name: "Ghoul Frenzy",
      description: "Усиливает атаки Lifestealer и помогает замедлять противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/life_stealer_ghoul_frenzy.png"
    },
    {
      name: "Infest",
      description: "Позволяет вселиться в союзного или нейтрального крипа, скрываясь внутри него и восстанавливая здоровье. При выходе Lifestealer наносит урон рядом стоящим врагам.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/life_stealer_infest.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Infest",
      description: "Уменьшает перезарядку Infest и позволяет использовать способность на вражеских героях, атакуя их изнутри.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/life_stealer_infest.png"
    },
    {
      name: "Aghanim's Shard — Infest",
      description: "Усиливает взрыв при выходе из Infest: он накладывает Open Wounds на противников. Поглощение крипа также оставляет дополнительный эффект урона.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/life_stealer_infest.png"
    }
  ]
},
{
  name: "Lone Druid",
  role: "Керри",
  description: "Герой, который сражается вместе с призванным медведем. Может разделять задачи между собой и своим помощником.",
  positions: [1, 2, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lone_druid.png",
  abilities: [
    {
      name: "Summon Spirit Bear",
      description: "Призывает боевого медведя, который может самостоятельно сражаться и использовать предметы.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lone_druid_spirit_bear.png"
    },
    {
      name: "Spirit Link",
      description: "Связывает Lone Druid и медведя, повышая их эффективность в бою.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lone_druid_spirit_link.png"
    },
    {
      name: "Savage Roar",
      description: "Издаёт рёв, заставляя ближайших противников бежать от героя или его медведя.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lone_druid_savage_roar.png"
    },
    {
      name: "True Form",
      description: "Позволяет Lone Druid превращаться в медведя, повышая его выживаемость и меняя характеристики.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lone_druid_true_form.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Entangle",
      description: "Усиливает Entangle: эффект может накладываться на нескольких противников в области действия и быстрее накапливать необходимые заряды.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lone_druid_entangle.png"
    },
    {
      name: "Aghanim's Shard — Savage Roar",
      description: "Savage Roar снимает с союзников некоторые отрицательные эффекты и временно повышает их скорость передвижения и атаки.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lone_druid_savage_roar.png"
    }
  ]
},
{
  name: "Luna",
  role: "Керри",
  description: "Дальнобойный керри, который быстро уничтожает группы противников благодаря отскакивающим атакам и мощным лунным способностям.",
  positions: [1, 2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/luna.png",
  abilities: [
    {
      name: "Lucent Beam",
      description: "Обрушивает на противника луч лунной энергии, нанося урон и ненадолго оглушая его.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/luna_lucent_beam.png"
    },
    {
      name: "Moon Glaives",
      description: "Позволяет атакам Luna отскакивать от одного противника к другому.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/luna_moon_glaive.png"
    },
    {
      name: "Lunar Blessing",
      description: "Увеличивает урон Luna и её союзников, находящихся рядом.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/luna_lunar_blessing.png"
    },
    {
      name: "Eclipse",
      description: "Обрушивает на ближайших противников множество лучей Lucent Beam.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/luna_eclipse.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Eclipse",
      description: "Позволяет применять Eclipse на выбранную область или союзника, а также увеличивает количество лучей и ускоряет их появление.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/luna_eclipse.png"
    },
    {
      name: "Aghanim's Shard — Lunar Orbit",
      description: "Усиливает Lunar Orbit: увеличивает снижение входящего урона и даёт Luna дополнительную скорость передвижения во время действия способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/luna_lunar_orbit.png"
    }
  ]
},
{
  name: "Lycan",
  role: "Керри",
  description: "Герой, который использует волков и повышает силу своей армии. Особенно опасен при быстром продвижении по линиям и атаке строений.",
  positions: [1, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lycan.png",
  abilities: [
    {
      name: "Summon Wolves",
      description: "Призывает волков, которые помогают Lycan атаковать противников и преследовать их.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lycan_summon_wolves.png"
    },
    {
      name: "Howl",
      description: "Усиливает союзников и ослабляет противников, влияя на их боевые характеристики.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lycan_howl.png"
    },
    {
      name: "Feral Impulse",
      description: "Пассивно повышает скорость атаки и восстановление здоровья Lycan и подконтрольных ему существ.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lycan_feral_impulse.png"
    },
    {
      name: "Shapeshift",
      description: "Превращает Lycan в волка, значительно повышая его скорость передвижения и боевые возможности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lycan_shapeshift.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Wolf Bite",
      description: "Открывает новую способность: Lycan может укусить союзного героя или особого крипа, передав ему свойства Shapeshift.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lycan_wolf_bite.png"
    },
    {
      name: "Aghanim's Shard — Summon Wolves",
      description: "Увеличивает количество призываемых волков и открывает им способность Hightail, которая временно повышает их мобильность и уклонение.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/lycan_summon_wolves.png"
    }
  ]
},
{
  name: "Magnus",
  role: "Оффлейнер",
  description: "Герой, который помогает команде начинать сражения, перемещать противников и усиливать физический урон союзников.",
  positions: [2, 3, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/magnataur.png",
  abilities: [
    {
      name: "Shockwave",
      description: "Выпускает энергетическую волну, которая наносит урон и притягивает противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/magnataur_shockwave.png"
    },
    {
      name: "Empower",
      description: "Усиливает физические атаки союзника, добавляя урон и возможность наносить урон по области.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/magnataur_empower.png"
    },
    {
      name: "Skewer",
      description: "Magnus бросается вперёд, захватывая противников и перемещая их за собой.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/magnataur_skewer.png"
    },
    {
      name: "Reverse Polarity",
      description: "Притягивает ближайших противников к Magnus и оглушает их, создавая возможность для командной атаки.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/magnataur_reverse_polarity.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Horn Toss",
      description: "Открывает новую способность: Magnus подбрасывает противников перед собой и перебрасывает их за спину, оглушая при приземлении.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/magnataur_horn_toss.png"
    },
    {
      name: "Aghanim's Shard — Skewer",
      description: "Увеличивает дальность Skewer и добавляет дополнительный урон, когда Magnus протаскивает противников в деревья или скалы.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/magnataur_skewer.png"
    }
  ]
},
{
  name: "Marci",
  role: "Поддержка",
  description: "Подвижный герой, который помогает союзникам, перемещается по полю боя и наносит сильный урон в ближнем бою.",
  positions: [3, 4, 5, 1],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/marci.png",
  abilities: [
    {
      name: "Dispose",
      description: "Marci хватает противника и бросает его за спину, нанося урон и замедляя врагов в области приземления.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/marci_dispose.png"
    },
    {
      name: "Rebound",
      description: "Позволяет Marci оттолкнуться от союзника или противника и совершить прыжок в выбранном направлении.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/marci_rebound.png"
    },
    {
      name: "Sidekick",
      description: "Усиливает Marci и выбранного союзника, повышая их урон и обеспечивая вампиризм от атак.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/marci_sidekick.png"
    },
    {
      name: "Unleash",
      description: "Marci высвобождает свою силу и наносит серии быстрых ударов, создавая волны урона вокруг цели.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/marci_unleash.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Unleash",
      description: "Уменьшает перезарядку Unleash. Во время действия способности другие умения Marci создают дополнительные импульсы, которые могут заставить противников замолчать.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/marci_unleash.png"
    },
    {
      name: "Aghanim's Shard — Rebound",
      description: "Увеличивает урон Rebound и позволяет использовать её на противниках. При применении Marci также получает бонус к скорости передвижения.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/marci_rebound.png"
    }
  ]
},
{
  name: "Mars",
  role: "Оффлейнер",
  description: "Воин ближнего боя, который защищает союзников, контролирует пространство и начинает командные сражения.",
  positions: [3, 2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/mars.png",
  abilities: [
    {
      name: "Spear of Mars",
      description: "Бросает копьё, которое пронзает противников и может пригвоздить их к деревьям или скалам.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/mars_spear.png"
    },
    {
      name: "God's Rebuke",
      description: "Наносит мощный удар щитом по области перед Mars, отбрасывая противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/mars_gods_rebuke.png"
    },
    {
      name: "Bulwark",
      description: "Позволяет Mars блокировать часть входящего урона от атак спереди и сбоку.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/mars_bulwark.png"
    },
    {
      name: "Arena of Blood",
      description: "Создаёт арену, которая ограничивает передвижение противников и защищает находящихся внутри союзников от внешних атак.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/mars_arena_of_blood.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Arena of Blood",
      description: "Уменьшает перезарядку и увеличивает длительность арены. Если противник погибает внутри, Mars и союзники в арене восстанавливают здоровье и ману и получают бонус к урону.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/mars_arena_of_blood.png"
    },
    {
      name: "Aghanim's Shard — Spear of Mars",
      description: "Копьё может пронзить дополнительного героя и оставляет огненный след, который наносит урон и замедляет противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/mars_spear.png"
    }
  ]
},
{
  name: "Medusa",
  role: "Керри",
  description: "Дальнобойный керри, который становится особенно опасным на поздних этапах игры благодаря мощным атакам и высокой выживаемости.",
  positions: [1],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/medusa.png",
  abilities: [
    {
      name: "Split Shot",
      description: "Позволяет атакам Medusa поражать сразу несколько целей, распределяя урон между ними.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/medusa_split_shot.png"
    },
    {
      name: "Mystic Snake",
      description: "Выпускает энергетическую змею, которая перескакивает между противниками, наносит урон и возвращает Medusa ману.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/medusa_mystic_snake.png"
    },
    {
      name: "Gorgon's Grasp",
      description: "Создаёт несколько зон на земле, которые наносят урон и обездвиживают противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/medusa_gorgon_grasp.png"
    },
    {
      name: "Stone Gaze",
      description: "Заставляет врагов, смотрящих на Medusa, постепенно превращаться в камень. Окаменевшие противники получают дополнительный физический урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/medusa_stone_gaze.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Split Shot",
      description: "Увеличивает количество дополнительных стрел Split Shot и позволяет им применять эффекты от атак.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/medusa_split_shot.png"
    },
    {
      name: "Aghanim's Shard — Cold Blooded",
      description: "Добавляет пассивный эффект: когда Medusa становится целью вражеской способности, в ответ автоматически выпускается Mystic Snake, которая ненадолго превращает противника в камень.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/medusa_cold_blooded.png"
    }
  ]
},

{
  name: "Meepo",
  role: "Керри",
  description: "Создаёт копии самого себя и управляет ими одновременно. Особенно опасен, когда все Мипо действуют вместе.",
  positions: [1, 2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/meepo.png",
  abilities: [
    {
      name: "Earthbind",
      description: "Бросает сеть, которая обездвиживает противников в выбранной области.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/meepo_earthbind.png"
    },
    {
      name: "Poof",
      description: "Телепортируется к другому Мипо или к своей копии, нанося урон врагам рядом с местом появления.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/meepo_poof.png"
    },
    {
      name: "Ransack",
      description: "Атаки Мипо наносят дополнительный урон и восстанавливают ему здоровье.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/meepo_ransack.png"
    },
    {
      name: "Divided We Stand",
      description: "Позволяет создавать дополнительные копии Мипо, которыми можно управлять отдельно.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/meepo_divided_we_stand.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Dig",
      description: "Позволяет Мипо зарыться под землю, временно стать недоступным для атак и восстановить часть здоровья.",
      image: "/images/meepo-dig.png"
    },
    {
      name: "Aghanim's Shard — Fling",
      description: "Позволяет поднять другого Мипо или союзного крипа, а затем бросить его в выбранную цель или область.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/meepo_divided_we_stand.png"
    }
  ]
},
{
  name: "Monkey King",
  role: "Керри",
  description: "Мобильный герой, который перемещается по деревьям, наносит мощные удары и создаёт армию воинов.",
  positions: [1, 2, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/monkey_king.png",
  abilities: [
    {
      name: "Boundless Strike",
      description: "Ударяет посохом по линии перед собой, нанося критический урон и оглушая противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/monkey_king_boundless_strike.png"
    },
    {
      name: "Tree Dance",
      description: "Позволяет запрыгивать на деревья и перемещаться по ним.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/monkey_king_tree_dance.png"
    },
    {
      name: "Jingu Mastery",
      description: "Несколько успешных атак по одной цели усиливают следующие удары и дают восстановление здоровья.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/monkey_king_jingu_mastery.png"
    },
    {
      name: "Mischief",
      description: "Превращается в окружающий объект, помогая скрываться от противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/monkey_king_mischief.png"
    },
    {
      name: "Wukong's Command",
      description: "Создаёт круг воинов, которые атакуют противников, оказавшихся внутри.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/monkey_king_wukongs_command.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Wukong's Command",
      description: "Улучшает ультимативную способность: вокруг Короля обезьян появляются дополнительные воины, помогающие ему в бою.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/monkey_king_wukongs_command.png"
    },
    {
      name: "Aghanim's Shard — Boundless Strike",
      description: "Позволяет при альтернативном применении способности прыгнуть к выбранной точке.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/monkey_king_boundless_strike.png"
    }
  ]
},
{
  name: "Morphling",
  role: "Керри",
  description: "Герой, который управляет своими характеристиками и может превращаться во вражеских героев, используя их способности.",
  positions: [1, 2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/morphling.png",
  abilities: [
    {
      name: "Waveform",
      description: "Превращается в поток воды и перемещается вперёд, нанося урон врагам на пути.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/morphling_waveform.png"
    },
    {
      name: "Adaptive Strike",
      description: "Выпускает водяной снаряд, эффект которого зависит от соотношения силы и ловкости Морфлинга.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/morphling_adaptive_strike_agi.png"
    },
    {
      name: "Attribute Shift",
      description: "Позволяет перераспределять характеристики между силой и ловкостью.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/morphling_morph_agi.png"
    },
    {
      name: "Morph",
      description: "Позволяет превращаться во вражеского героя и получать доступ к его базовым способностям.",
      image: "/images/morphling-morph.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Morph",
      description: "Когда Морфлинг использует способность, направленную на конкретную цель, появляются две дополнительные копии, которые повторяют её применение по врагам поблизости с уменьшенным эффектом.",
      image: "/images/morphling-morph.png"
    },
    {
      name: "Aghanim's Shard — Attribute Shift",
      description: "Позволяет изменять характеристики во время оглушения и уменьшает затраты маны на переключение.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/morphling_morph_agi.png"
    }
  ]
},
{
  name: "Muerta",
  role: "Керри",
  description: "Дальнобойный герой, который использует призрачные способности и может временно превращать свои атаки в магический урон.",
  positions: [1, 2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/muerta.png",
  abilities: [
    {
      name: "Dead Shot",
      description: "Выпускает призрачную пулю, которая наносит урон, отскакивает от цели и заставляет противников двигаться в страхе.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/muerta_dead_shot.png"
    },
    {
      name: "The Calling",
      description: "Создаёт область с призрачными духами, которые замедляют противников и мешают им атаковать.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/muerta_the_calling.png"
    },
    {
      name: "Gunslinger",
      description: "С определённым шансом позволяет атаковать дополнительную цель.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/muerta_gunslinger.png"
    },
    {
      name: "Pierce the Veil",
      description: "Переходит в призрачную форму, усиливая атаки и позволяя наносить магический урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/muerta_pierce_the_veil.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Dead Shot",
      description: "Усиливает Dead Shot: пуля наносит больше урона, а после отскока может продолжить движение сквозь вражеских героев, пугая их.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/muerta_dead_shot.png"
    },
    {
      name: "Aghanim's Shard — Spectral Slug",
      description: "Добавляет способность, которая выпускает призрачную пулю, отталкивает противника и делает его уязвимее к магическому урону.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/muerta_spectral_slug.png"
    }
  ]
},
{
  name: "Naga Siren",
  role: "Керри",
  description: "Герой, создающий иллюзии и способный контролировать противников с помощью сетей и мощной ультимативной способности.",
  positions: [1, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/naga_siren.png",
  abilities: [
    {
      name: "Mirror Image",
      description: "Создаёт несколько иллюзий, которые помогают атаковать противников и запутывать их.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/naga_siren_mirror_image.png"
    },
    {
      name: "Ensnare",
      description: "Бросает сеть, которая обездвиживает выбранного противника.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/naga_siren_ensnare.png"
    },
    {
      name: "Rip Tide",
      description: "Атаки Наги и её иллюзий периодически наносят дополнительный урон и уменьшают броню врагов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/naga_siren_rip_tide.png"
    },
    {
      name: "Song of the Siren",
      description: "Усыпляет противников в большой области, временно прекращая сражение вокруг себя.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/naga_siren_song_of_the_siren.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Ensnare",
      description: "Улучшает Ensnare: сеть может воздействовать на противников, защищённых от обычных эффектов обездвиживания.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/naga_siren_ensnare.png"
    },
    {
      name: "Aghanim's Shard — Song of the Siren",
      description: "Улучшает взаимодействие с ультимативной способностью и позволяет Наге использовать дополнительный эффект для лечения союзников во время песни.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/naga_siren_song_of_the_siren.png"
    }
  ]
},

{
  name: "Phantom Assassin",
  role: "Керри",
  description: "Мобильный герой, способный быстро сближаться с противниками и наносить мощные критические удары.",
  positions: [1],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/phantom_assassin.png",
  abilities: [
    {
      name: "Stifling Dagger",
      description: "Бросает кинжал, который наносит урон и замедляет противника.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/phantom_assassin_stifling_dagger.png"
    },
    {
      name: "Phantom Strike",
      description: "Телепортируется к выбранному существу и получает бонус к скорости атаки.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/phantom_assassin_phantom_strike.png"
    },
    {
      name: "Blur",
      description: "Помогает уклоняться от атак и скрываться от противников на мини-карте.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/phantom_assassin_blur.png"
    },
    {
      name: "Coup de Grace",
      description: "Даёт шанс нанести мощный критический удар.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/phantom_assassin_coup_de_grace.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Blur",
      description: "Сбрасывает перезарядку способностей при убийстве героев и позволяет использовать Blur для снятия большинства отрицательных эффектов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/phantom_assassin_blur.png"
    },
    {
      name: "Aghanim's Shard — Stifling Dagger",
      description: "Позволяет кинжалу наносить дополнительный эффект, связанный с Coup de Grace.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/phantom_assassin_stifling_dagger.png"
    }
  ]
},
{
  name: "Phantom Lancer",
  role: "Керри",
  description: "Создаёт множество иллюзий, запутывает противников и постепенно усиливает давление на линии.",
  positions: [1],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/phantom_lancer.png",
  abilities: [
    {
      name: "Spirit Lance",
      description: "Бросает копьё, которое наносит урон, замедляет противника и создаёт иллюзию.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/phantom_lancer_spirit_lance.png"
    },
    {
      name: "Doppelganger",
      description: "Исчезает на короткое время и появляется вместе с дополнительными иллюзиями.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/phantom_lancer_doppelwalk.png"
    },
    {
      name: "Phantom Rush",
      description: "Позволяет быстро сближаться с противниками при атаке.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/phantom_lancer_phantom_edge.png"
    },
    {
      name: "Juxtapose",
      description: "Атаки с определённым шансом создают новые иллюзии, которые также могут создавать копии.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/phantom_lancer_juxtapose.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Spirit Lance",
      description: "Позволяет Spirit Lance отскакивать между несколькими противниками.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/phantom_lancer_spirit_lance.png"
    },
    {
      name: "Aghanim's Shard — Phantom Rush",
      description: "Улучшает Phantom Rush, позволяя использовать его более гибко при перемещении и атаке.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/phantom_lancer_phantom_edge.png"
    }
  ]
},
{
  name: "Phoenix",
  role: "Поддержка",
  description: "Герой, который помогает команде лечением, наносит урон по области и может перевернуть ход сражения с помощью ультимейта.",
  positions: [4, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/phoenix.png",
  abilities: [
    {
      name: "Icarus Dive",
      description: "Пролетает по дуге, нанося урон и замедляя врагов на пути.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/phoenix_icarus_dive.png"
    },
    {
      name: "Fire Spirits",
      description: "Выпускает огненных духов, которые наносят урон и уменьшают скорость атаки противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/phoenix_fire_spirits.png"
    },
    {
      name: "Sun Ray",
      description: "Создаёт луч, который наносит врагам урон, а союзникам восстанавливает здоровье.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/phoenix_sun_ray.png"
    },
    {
      name: "Supernova",
      description: "Превращается в солнце. Если оно выживает, Phoenix возрождается и оглушает врагов поблизости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/phoenix_supernova.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Supernova",
      description: "Позволяет Phoenix забрать союзного героя в солнце, чтобы тот возродился вместе с Phoenix после успешной Supernova.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/phoenix_supernova.png"
    },
    {
      name: "Aghanim's Shard — Fire Spirits",
      description: "Улучшает Fire Spirits и позволяет Phoenix использовать их более эффективно во время сражения.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/phoenix_fire_spirits.png"
    }
  ]
},
{
  name: "Primal Beast",
  role: "Оффлейнер",
  description: "Мощный инициатор, который врывается в сражения, наносит большой урон и мешает противникам использовать способности.",
  positions: [3, 2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/primal_beast.png",
  abilities: [
    {
      name: "Onslaught",
      description: "Разгоняется и бросается вперёд, оглушая противников на пути.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/primal_beast_onslaught.png"
    },
    {
      name: "Trample",
      description: "Начинает топать, нанося урон противникам поблизости во время движения.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/primal_beast_trample.png"
    },
    {
      name: "Uproar",
      description: "Получает усиление после получения урона от противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/primal_beast_uproar.png"
    },
    {
      name: "Pulverize",
      description: "Хватает противника и несколько раз ударяет им о землю, оглушая врагов вокруг.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/primal_beast_pulverize.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Rock Throw",
      description: "Открывает дополнительную способность Rock Throw, позволяющую бросить камень в выбранную область.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/primal_beast_rock_throw.png"
    },
    {
      name: "Aghanim's Shard — Uproar",
      description: "Улучшает Uproar и добавляет дополнительный эффект при использовании способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/primal_beast_uproar.png"
    }
  ]
},

{
  name: "Pugna",
  role: "Мидер",
  description: "Маг, который наносит большой магический урон, ослабляет защиту противников и восстанавливает здоровье с помощью своей ультимативной способности.",
  positions: [2, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/pugna.png",
  abilities: [
    {
      name: "Nether Blast",
      description: "Создаёт магический взрыв в выбранной области, наносящий урон противникам и строениям.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/pugna_nether_blast.png"
    },
    {
      name: "Decrepify",
      description: "Переводит цель в призрачное состояние, замедляя её и изменяя получаемый магический урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/pugna_decrepify.png"
    },
    {
      name: "Nether Ward",
      description: "Устанавливает тотем, который наносит урон противникам, использующим способности рядом с ним.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/pugna_nether_ward.png"
    },
    {
      name: "Life Drain",
      description: "Высасывает здоровье у противника или передаёт здоровье союзнику.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/pugna_life_drain.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Nether Blast",
      description: "Улучшает Nether Blast, позволяя применять способность чаще.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/pugna_nether_blast.png"
    },
    {
      name: "Aghanim's Shard — Decrepify",
      description: "Улучшает Decrepify, добавляя дополнительный эффект при применении способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/pugna_decrepify.png"
    }
  ]
},
{
  name: "Queen of Pain",
  role: "Мидер",
  description: "Мобильный маг, который быстро перемещается по карте и наносит мощный магический урон нескольким противникам.",
  positions: [2, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/queenofpain.png",
  abilities: [
    {
      name: "Shadow Strike",
      description: "Метает кинжал, который наносит периодический урон и замедляет противника.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/queenofpain_shadow_strike.png"
    },
    {
      name: "Blink",
      description: "Позволяет мгновенно переместиться на выбранное расстояние.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/queenofpain_blink.png"
    },
    {
      name: "Scream of Pain",
      description: "Выпускает вокруг Queen of Pain волну звуковой энергии, наносящую магический урон врагам.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/queenofpain_scream_of_pain.png"
    },
    {
      name: "Sonic Wave",
      description: "Выпускает мощную звуковую волну, наносящую большой урон противникам на своём пути.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/queenofpain_sonic_wave.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Sonic Wave",
      description: "Улучшает Sonic Wave, уменьшая время перезарядки и добавляя дополнительный эффект способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/queenofpain_sonic_wave.png"
    },
    {
      name: "Aghanim's Shard — Shadow Strike",
      description: "Улучшает Shadow Strike, позволяя способности дополнительно воздействовать на противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/queenofpain_shadow_strike.png"
    }
  ]
},
{
  name: "Riki",
  role: "Керри",
  description: "Скрытный герой, который использует невидимость, чтобы неожиданно атаковать противников и наносить им высокий урон.",
  positions: [1, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/riki.png",
  abilities: [
    {
      name: "Smoke Screen",
      description: "Создаёт дымовую завесу, которая мешает противникам применять способности и совершать точные атаки.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/riki_smoke_screen.png"
    },
    {
      name: "Blink Strike",
      description: "Мгновенно перемещает Riki к противнику и позволяет нанести дополнительный удар.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/riki_blink_strike.png"
    },
    {
      name: "Tricks of the Trade",
      description: "Riki исчезает на короткое время и атакует противников в выбранной области.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/riki_tricks_of_the_trade.png"
    },
    {
      name: "Cloak and Dagger",
      description: "Позволяет Riki становиться невидимым и наносить дополнительный урон при атаке со спины.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/riki_permanent_invisibility.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Tricks of the Trade",
      description: "Улучшает Tricks of the Trade, позволяя Riki укрываться внутри выбранного союзного героя.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/riki_tricks_of_the_trade.png"
    },
    {
      name: "Aghanim's Shard — Sleeping Dart",
      description: "Открывает дополнительную способность Sleeping Dart, которая усыпляет выбранного противника.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/riki_blink_strike.png"
    }
  ]
},
{
  name: "Ringmaster",
  role: "Поддержка",
  description: "Герой поддержки, который использует необычные трюки, контролирует противников и помогает союзникам избегать опасности.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/ringmaster.png",
  abilities: [
    {
      name: "Tame the Beasts",
      description: "Раскручивает хлыст и выпускает волну, наносящую урон и замедляющую противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ringmaster_tame_the_beasts.png"
    },
    {
      name: "Escape Act",
      description: "Прячет выбранного союзника в магический сундук, помогая ему избежать опасности.",
      image: "/images/ringmaster-escape-act.png"
    },
    {
      name: "Impalement Arts",
      description: "Бросает острые кинжалы, наносящие урон и замедляющие противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ringmaster_impalement_arts.png"
    },
    {
      name: "Wheel of Wonder",
      description: "Запускает магическое колесо, которое притягивает внимание противников и может оглушить их.",
      image: "/images/ringmaster-wheel-of-wonder.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Spotlight",
      description: "Открывает дополнительную способность Spotlight, создающую освещённую область с особыми эффектами для противников.",
       image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ringmaster_spotlight.png"
    },
    {
      name: "Aghanim's Shard — The Box",
      description: "Улучшает Escape Act, добавляя дополнительные возможности магического сундука.",
     image: "/images/ringmaster-escape-act.png"
    }
  ]
},
{
  name: "Rubick",
  role: "Поддержка",
  description: "Уникальный маг, который способен похищать способности противников и использовать их против самой вражеской команды.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/rubick.png",
  abilities: [
    {
      name: "Telekinesis",
      description: "Поднимает противника в воздух, а затем перемещает его в выбранную точку.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/rubick_telekinesis.png"
    },
    {
      name: "Fade Bolt",
      description: "Выпускает магический заряд, который наносит урон противникам и уменьшает их физический урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/rubick_fade_bolt.png"
    },
    {
      name: "Arcane Supremacy",
      description: "Увеличивает дальность применения способностей и усиливает магический урон Rubick.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/rubick_arcane_supremacy.png"
    },
    {
      name: "Spell Steal",
      description: "Похищает последнюю способность, применённую противником, и позволяет использовать её самому.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/rubick_spell_steal.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Spell Steal",
      description: "Улучшает похищенные способности, позволяя Rubick использовать их с дополнительными преимуществами.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/rubick_spell_steal.png"
    },
    {
      name: "Aghanim's Shard — Telekinesis",
      description: "Улучшает Telekinesis, позволяя Rubick использовать способность на союзниках с дополнительным эффектом.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/rubick_telekinesis.png"
    }
  ]
},
{
  name: "Sand King",
  role: "Оффлейнер",
  description: "Боец ближнего боя, который контролирует противников песчаными способностями и наносит большой урон в командных сражениях.",
  positions: [3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/sand_king.png",
  abilities: [
    {
      name: "Burrowstrike",
      description: "Sand King перемещается под землёй по выбранному направлению, оглушая противников на пути.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/sandking_burrowstrike.png"
    },
    {
      name: "Sand Storm",
      description: "Создаёт песчаную бурю, которая наносит урон врагам и скрывает Sand King.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/sandking_sand_storm.png"
    },
    {
      name: "Caustic Finale",
      description: "Отравляет противников при атаке, а после их гибели вызывает взрыв.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/sandking_caustic_finale.png"
    },
    {
      name: "Epicenter",
      description: "Вызывает серию подземных толчков, наносящих урон и замедляющих противников вокруг героя.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/sandking_epicenter.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Burrowstrike",
      description: "Улучшает Burrowstrike, добавляя дополнительный эффект после перемещения Sand King.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/sandking_burrowstrike.png"
    },
    {
      name: "Aghanim's Shard — Sand Storm",
      description: "Улучшает Sand Storm, позволяя Sand King перемещаться во время действия бури.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/sandking_sand_storm.png"
    }
  ]
},
{
  name: "Shadow Demon",
  role: "Поддержка",
  description: "Маг поддержки, который изолирует противников, создаёт их иллюзии и мешает врагам эффективно сражаться.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/shadow_demon.png",
  abilities: [
    {
      name: "Disruption",
      description: "Временно изгоняет выбранного героя с поля боя, а после возвращения создаёт его иллюзии.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/shadow_demon_disruption.png"
    },
    {
      name: "Disseminate",
      description: "Накладывает на противника эффект, из-за которого часть получаемого им урона передаётся другим врагам поблизости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/shadow_demon_disseminate.png"
    },
    {
      name: "Shadow Poison",
      description: "Выпускает ядовитый заряд, который накапливает урон при повторных попаданиях.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/shadow_demon_shadow_poison.png"
    },
    {
      name: "Demonic Purge",
      description: "Снимает положительные эффекты с противника, замедляет его и наносит периодический урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/shadow_demon_demonic_purge.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Demonic Purge",
      description: "Улучшает Demonic Purge, позволяя способности иметь дополнительные заряды.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/shadow_demon_demonic_purge.png"
    },
    {
      name: "Aghanim's Shard — Disseminate",
      description: "Улучшает Disseminate, добавляя дополнительный эффект при передаче урона.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/shadow_demon_disseminate.png"
    }
  ]
},
{
  name: "Shadow Shaman",
  role: "Поддержка",
  description: "Герой с мощными способностями контроля, который может надолго обездвиживать противников и быстро разрушать строения.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/shadow_shaman.png",
  abilities: [
    {
      name: "Ether Shock",
      description: "Выпускает электрический заряд, который поражает нескольких противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/shadow_shaman_ether_shock.png"
    },
    {
      name: "Hex",
      description: "Превращает противника в безобидное существо, не позволяя ему использовать способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/shadow_shaman_voodoo.png"
    },
    {
      name: "Shackles",
      description: "Удерживает выбранного противника магическими цепями, постепенно нанося ему урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/shadow_shaman_shackles.png"
    },
    {
      name: "Mass Serpent Ward",
      description: "Призывает змеиные тотемы, которые атакуют противников и строения.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/shadow_shaman_mass_serpent_ward.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Mass Serpent Ward",
      description: "Улучшает Mass Serpent Ward, позволяя тотемам атаковать нескольких противников и эффективнее наносить урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/shadow_shaman_mass_serpent_ward.png"
    },
    {
      name: "Aghanim's Shard — Shackles",
      description: "Улучшает Shackles, добавляя дополнительный эффект при удержании противника.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/shadow_shaman_shackles.png"
    }
  ]
},
{
  name: "Silencer",
  role: "Поддержка",
  description: "Контролирует магов противника, лишая их возможности использовать способности и постепенно накапливая интеллект.",
  positions: [2, 4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/silencer.png",
  abilities: [
    {
      name: "Arcane Curse",
      description: "Накладывает проклятие на область, наносящее периодический урон и замедляющее противников, использующих способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/silencer_curse_of_the_silent.png"
    },
    {
      name: "Glaives of Wisdom",
      description: "Усиливает атаки Silencer дополнительным уроном, зависящим от его интеллекта.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/silencer_glaives_of_wisdom.png"
    },
    {
      name: "Last Word",
      description: "Накладывает на противника эффект, который срабатывает после применения способности или окончания времени действия.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/silencer_last_word.png"
    },
    {
      name: "Global Silence",
      description: "На короткое время запрещает всем противникам на карте использовать способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/silencer_global_silence.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Glaives of Wisdom",
      description: "Улучшает Glaives of Wisdom, позволяя атакам Silencer дополнительно воздействовать на противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/silencer_glaives_of_wisdom.png"
    },
    {
      name: "Aghanim's Shard — Last Word",
      description: "Улучшает Last Word, добавляя дополнительный эффект при срабатывании способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/silencer_last_word.png"
    }
  ]
},
{
  name: "Skywrath Mage",
  role: "Поддержка",
  description: "Хрупкий маг дальнего боя, который наносит огромный магический урон и способен быстро уничтожать противников заклинаниями.",
  positions: [2, 4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/skywrath_mage.png",
  abilities: [
    {
      name: "Arcane Bolt",
      description: "Выпускает магический снаряд, наносящий урон в зависимости от интеллекта Skywrath Mage.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/skywrath_mage_arcane_bolt.png"
    },
    {
      name: "Concussive Shot",
      description: "Выпускает самонаводящийся снаряд, который поражает ближайшего героя и замедляет его.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/skywrath_mage_concussive_shot.png"
    },
    {
      name: "Ancient Seal",
      description: "Накладывает на противника печать, запрещающую использовать способности и увеличивающую получаемый магический урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/skywrath_mage_ancient_seal.png"
    },
    {
      name: "Mystic Flare",
      description: "Создаёт мощную магическую область, которая наносит огромный урон находящимся в ней героям.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/skywrath_mage_mystic_flare.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Mystic Flare",
      description: "Улучшает Mystic Flare, позволяя применять способность с дополнительными зарядами.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/skywrath_mage_mystic_flare.png"
    },
    {
      name: "Aghanim's Shard — Ancient Seal",
      description: "Улучшает Ancient Seal, добавляя дополнительный эффект при применении способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/skywrath_mage_ancient_seal.png"
    }
  ]
},

{
  name: "Slardar",
  role: "Оффлейнер",
  description: "Выносливый боец ближнего боя, который преследует противников, оглушает их и снижает их броню.",
  positions: [3, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/slardar.png",
  abilities: [
    {
      name: "Guardian Sprint",
      description: "Увеличивает скорость передвижения Slardar, позволяя ему быстро вступать в бой или преследовать врагов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/slardar_sprint.png"
    },
    {
      name: "Slithereen Crush",
      description: "Наносит урон и оглушает противников вокруг Slardar.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/slardar_slithereen_crush.png"
    },
    {
      name: "Bash of the Deep",
      description: "После нескольких атак следующая атака оглушает противника и наносит дополнительный урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/slardar_bash.png"
    },
    {
      name: "Corrosive Haze",
      description: "Помечает врага, снижая его броню и позволяя союзникам видеть его даже в тумане войны.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/slardar_amplify_damage.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Нет улучшения",
      description: "В патче 7.42a Скипетр Аганима не предоставляет Slardar отдельного улучшения.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/slardar.png"
    },
    {
      name: "Aghanim's Shard — Slithereen Crush",
      description: "Slithereen Crush накладывает Corrosive Haze на задетых противников на короткое время.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/slardar_slithereen_crush.png"
    }
  ]
},
{
  name: "Slark",
  role: "Керри",
  description: "Мобильный герой, который ослабляет противников, крадёт их характеристики и становится особенно опасным в затяжных сражениях.",
  positions: [1, 2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/slark.png",
  abilities: [
    {
      name: "Dark Pact",
      description: "После небольшой задержки наносит урон противникам вокруг Slark и снимает с него большинство отрицательных эффектов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/slark_dark_pact.png"
    },
    {
      name: "Pounce",
      description: "Позволяет Slark прыгнуть вперёд и привязать первого задетого вражеского героя.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/slark_pounce.png"
    },
    {
      name: "Essence Shift",
      description: "Атаки Slark временно крадут у противников характеристики, делая его сильнее в продолжительном бою.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/slark_essence_shift.png"
    },
    {
      name: "Shadow Dance",
      description: "Пассивно скрывает Slark от обзора врагов, когда он не виден им напрямую. При активации позволяет быстро восстанавливать здоровье и передвигаться незаметно.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/slark_shadow_dance.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Pounce",
      description: "Увеличивает дальность Pounce и добавляет заряды способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/slark_pounce.png"
    },
    {
      name: "Aghanim's Shard — Depth Shroud",
      description: "Создаёт облако в выбранной области. Союзники внутри него становятся невидимыми и получают эффект Shadow Dance.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/slark_depth_shroud.png"
    }
  ]
},
{
  name: "Snapfire",
  role: "Поддержка",
  description: "Герой дальнего боя, который помогает команде замедлениями, оглушением и мощными атаками на расстоянии.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/snapfire.png",
  abilities: [
    {
      name: "Scatterblast",
      description: "Выстреливает дробью перед собой, нанося урон и замедляя противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/snapfire_scatterblast.png"
    },
    {
      name: "Firesnap Cookie",
      description: "Угощает союзника печеньем, заставляя его прыгнуть вперёд и оглушить врагов при приземлении.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/snapfire_firesnap_cookie.png"
    },
    {
      name: "Lil' Shredder",
      description: "На несколько атак увеличивает скорость стрельбы и позволяет наносить дополнительный урон, снижая броню цели.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/snapfire_lil_shredder.png"
    },
    {
      name: "Mortimer Kisses",
      description: "Snapfire запускает на большое расстояние огненные снаряды, наносящие урон и замедляющие врагов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/snapfire_mortimer_kisses.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Gobble Up",
      description: "Mortimer может проглотить союзного героя или крипа, а затем выплюнуть его в выбранном направлении. Выплюнутый юнит наносит урон и оглушает противников при приземлении.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/snapfire_gobble_up.png"
    },
    {
      name: "Aghanim's Shard — Firesnap Cookie",
      description: "Firesnap Cookie дополнительно восстанавливает здоровье цели и запускает Mortimer Kisses при приземлении.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/snapfire_firesnap_cookie.png"
    }
  ]
},
{
  name: "Sniper",
  role: "Керри",
  description: "Дальнобойный герой, который наносит урон с большого расстояния и способен добивать ослабленных противников.",
  positions: [1, 2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/sniper.png",
  abilities: [
    {
      name: "Shrapnel",
      description: "Обстреливает выбранную область, нанося урон и замедляя врагов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/sniper_shrapnel.png"
    },
    {
      name: "Headshot",
      description: "Атаки Sniper с шансом наносят дополнительный урон и отталкивают противника.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/sniper_headshot.png"
    },
    {
      name: "Take Aim",
      description: "Увеличивает дальность атаки Sniper, позволяя ему поражать врагов издалека.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/sniper_take_aim.png"
    },
    {
      name: "Assassinate",
      description: "Sniper прицеливается и выпускает мощный выстрел по выбранному врагу на большом расстоянии.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/sniper_assassinate.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Assassinate",
      description: "Assassinate применяется быстрее и оглушает выбранного противника.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/sniper_assassinate.png"
    },
    {
      name: "Aghanim's Shard — Concussive Grenade",
      description: "Открывает новую способность: граната наносит урон, отталкивает Sniper и противников, а также замедляет и обезоруживает врагов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/sniper_concussive_grenade.png"
    }
  ]
},
{
  name: "Spectre",
  role: "Керри",
  description: "Поздний керри, который становится сильнее по ходу матча и способен быстро появляться рядом с противниками по всей карте.",
  positions: [1],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/spectre.png",
  abilities: [
    {
      name: "Spectral Dagger",
      description: "Бросает кинжал, нанося урон и оставляя след, по которому Spectre передвигается быстрее.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/spectre_spectral_dagger.png"
    },
    {
      name: "Desolate",
      description: "Наносит дополнительный чистый урон врагам, находящимся без союзников рядом.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/spectre_desolate.png"
    },
    {
      name: "Dispersion",
      description: "Отражает часть получаемого Spectre урона обратно противникам поблизости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/spectre_dispersion.png"
    },
    {
      name: "Shadow Step",
      description: "Создаёт иллюзию рядом с выбранным вражеским героем, позволяя Spectre атаковать его.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/spectre_haunt.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Haunt",
      description: "Улучшает Haunt: первое использование Reality рядом с иллюзией пугает и замедляет ближайших противников. Также сокращается перезарядка.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/spectre_haunt.png"
    },
    {
      name: "Aghanim's Shard — Dispersion",
      description: "Позволяет активировать Dispersion, временно увеличивая количество поглощаемого и отражаемого урона.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/spectre_dispersion.png"
    }
  ]
},
{
  name: "Spirit Breaker",
  role: "Поддержка",
  description: "Выносливый герой, который способен начать атаку из любой точки карты и мешать передвижению противников.",
  positions: [3, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/spirit_breaker.png",
  abilities: [
    {
      name: "Charge of Darkness",
      description: "Разгоняется и мчится к выбранному противнику, проходя через препятствия и оглушая цель при столкновении.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/spirit_breaker_charge_of_darkness.png"
    },
    {
      name: "Bulldoze",
      description: "Увеличивает скорость передвижения и сопротивление эффектам контроля.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/spirit_breaker_bulldoze.png"
    },
    {
      name: "Greater Bash",
      description: "Атаки и некоторые способности Spirit Breaker могут оглушать и отталкивать противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/spirit_breaker_greater_bash.png"
    },
    {
      name: "Nether Strike",
      description: "Перемещается к противнику и наносит ему мощный удар, отбрасывая его назад.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/spirit_breaker_nether_strike.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Greater Bash",
      description: "Увеличивает отталкивание от Greater Bash. Если отброшенный враг сталкивается с другим противником, тот также получает оглушение.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/spirit_breaker_greater_bash.png"
    },
    {
      name: "Aghanim's Scepter — Nether Strike",
      description: "Значительно увеличивает силу отталкивания от Nether Strike.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/spirit_breaker_nether_strike.png"
    },
    {
      name: "Aghanim's Shard — Planar Pocket",
      description: "Открывает способность, которая даёт Spirit Breaker сопротивление магии и перенаправляет на него направленные способности противников, применённые к выбранному герою.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/spirit_breaker_planar_pocket.png"
    }
  ]
},
{
  name: "Storm Spirit",
  role: "Мидер",
  description: "Мобильный маг, который быстро перемещается по карте, наносит магический урон и атакует из неожиданных направлений.",
  positions: [2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/storm_spirit.png",
  abilities: [
    {
      name: "Static Remnant",
      description: "Создаёт электрическую копию, которая взрывается при приближении врага.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/storm_spirit_static_remnant.png"
    },
    {
      name: "Electric Vortex",
      description: "Притягивает выбранного противника к Storm Spirit, временно лишая его возможности двигаться.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/storm_spirit_electric_vortex.png"
    },
    {
      name: "Overload",
      description: "После использования способности следующая атака Storm Spirit наносит дополнительный урон и замедляет врагов вокруг цели.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/storm_spirit_overload.png"
    },
    {
      name: "Ball Lightning",
      description: "Превращается в электрический шар и быстро перемещается к выбранной точке, расходуя ману.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/storm_spirit_ball_lightning.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Electric Vortex",
      description: "Electric Vortex начинает притягивать всех противников в области вокруг Storm Spirit.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/storm_spirit_electric_vortex.png"
    },
    {
      name: "Aghanim's Shard — Overload",
      description: "Позволяет активировать Overload, давая Storm Spirit и ближайшим союзникам заряды усиленных атак и дополнительную скорость атаки.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/storm_spirit_overload.png"
    }
  ]
},
{
  name: "Techies",
  role: "Поддержка",
  description: "Герой, который контролирует пространство с помощью ловушек, взрывных устройств и дальних атак.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/techies.png",
  abilities: [
    {
      name: "Sticky Bomb",
      description: "Бросает липкую бомбу, которая цепляется к ближайшему противнику и взрывается, замедляя его.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/techies_sticky_bomb.png"
    },
    {
      name: "Reactive Tazer",
      description: "Создаёт электрическое поле, которое мешает противникам атаковать Techies.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/techies_reactive_tazer.png"
    },
    {
      name: "Blast Off!",
      description: "Techies прыгает в выбранную область и наносит урон врагам вокруг места приземления.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/techies_suicide.png"
    },
    {
      name: "Proximity Mines",
      description: "Устанавливает скрытые мины, которые срабатывают, когда противник приближается к ним.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/techies_land_mines.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Minefield Sign",
      description: "Открывает возможность устанавливать знак, который усиливает мины поблизости. Когда враг приближается к знаку, вокруг него активируется опасная область.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/techies_minefield_sign.png"
    },
    {
      name: "Aghanim's Shard — Нет улучшения",
      description: "В патче 7.42a Shard не предоставляет Techies отдельного улучшения.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/techies.png"
    }
  ]
},
{
  name: "Templar Assassin",
  role: "Мидер",
  description: "Герой, который защищается от атак, наносит мощный урон и контролирует важные участки карты с помощью ловушек.",
  positions: [1, 2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/templar_assassin.png",
  abilities: [
    {
      name: "Refraction",
      description: "Создаёт несколько зарядов, которые блокируют входящий урон и усиливают атаки Templar Assassin.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/templar_assassin_refraction.png"
    },
    {
      name: "Meld",
      description: "Позволяет Templar Assassin становиться невидимой на месте и наносить усиленную атаку из невидимости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/templar_assassin_meld.png"
    },
    {
      name: "Psi Blades",
      description: "Увеличивает дальность атаки и позволяет атакам проходить сквозь основную цель, задевая врагов позади неё.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/templar_assassin_psi_blades.png"
    },
    {
      name: "Psionic Trap",
      description: "Устанавливает ловушки, которые можно активировать, чтобы замедлить противников в выбранной области.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/templar_assassin_psionic_trap.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Psionic Trap",
      description: "Активированные Psionic Traps дополнительно накладывают безмолвие на задетых противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/templar_assassin_psionic_trap.png"
    },
    {
      name: "Aghanim's Scepter — Psionic Projection",
      description: "Открывает новую способность: Templar Assassin может телепортироваться к любой своей ловушке после короткого произнесения.",
      image: "/images/templar-assassin-psionic-projection.png"
    },
    {
      name: "Aghanim's Shard — Refraction",
      description: "Увеличивает дополнительный урон Refraction и позволяет применять способность даже под действием некоторых эффектов контроля.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/templar_assassin_refraction.png"
    }
  ]
},
{
  name: "Terrorblade",
  role: "Керри",
  description: "Сильный герой поздней стадии игры, который использует иллюзии и превращение, чтобы наносить огромный физический урон.",
  positions: [1],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/terrorblade.png",
  abilities: [
    {
      name: "Reflection",
      description: "Создаёт призрачные копии вражеских героев, которые атакуют их и замедляют.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/terrorblade_reflection.png"
    },
    {
      name: "Conjure Image",
      description: "Создаёт иллюзию Terrorblade, которая наносит часть его урона.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/terrorblade_conjure_image.png"
    },
    {
      name: "Metamorphosis",
      description: "Превращает Terrorblade в дальнобойную форму и увеличивает его урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/terrorblade_metamorphosis.png"
    },
    {
      name: "Sunder",
      description: "Меняет местами здоровье Terrorblade и выбранного героя, позволяя резко изменить ход сражения.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/terrorblade_sunder.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Terror Wave",
      description: "Открывает новую способность: волна распространяется вокруг Terrorblade, пугает противников, наносит урон и временно даёт ему Metamorphosis.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/terrorblade_terror_wave.png"
    },
    {
      name: "Aghanim's Shard — Demon Zeal",
      description: "Открывает новую способность, которая расходует часть здоровья Terrorblade и усиливает его и ближайшие иллюзии скоростью передвижения, восстановлением здоровья и скоростью атаки.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/terrorblade_demon_zeal.png"
    }
  ]
},

{
  name: "Tidehunter",
  role: "Оффлейнер",
  description: "Выносливый герой, который ослабляет противников и начинает командные сражения мощной массовой способностью.",
  positions: [3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tidehunter.png",
  abilities: [
    {
      name: "Gush",
      description: "Выпускает поток воды, наносящий урон, замедляющий и уменьшающий броню врага.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tidehunter_gush.png"
    },
    {
      name: "Kraken Shell",
      description: "Уменьшает получаемый физический урон и помогает сбрасывать отрицательные эффекты.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tidehunter_kraken_shell.png"
    },
    {
      name: "Anchor Smash",
      description: "Бьёт якорем по области, нанося урон и уменьшая урон от атак противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tidehunter_anchor_smash.png"
    },
    {
      name: "Ravage",
      description: "Выпускает щупальца вокруг себя, оглушая всех противников в большой области.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tidehunter_ravage.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Dead in the Water",
      description: "Улучшает способность Gush, добавляя противнику эффект, ограничивающий его передвижение.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tidehunter_gush.png"
    },
    {
      name: "Aghanim's Shard — Tendrils of the Deep",
      description: "Улучшает возможности Tidehunter в бою, позволяя эффективнее воздействовать на противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tidehunter_anchor_smash.png"
    }
  ]
},
{
  name: "Timbersaw",
  role: "Оффлейнер",
  description: "Мобильный герой, который наносит большой магический урон и становится особенно опасным против персонажей с большим запасом здоровья.",
  positions: [2, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/shredder.png",
  abilities: [
    {
      name: "Whirling Death",
      description: "Вращается с пилами вокруг себя, нанося урон врагам и временно уменьшая их основной атрибут.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/shredder_whirling_death.png"
    },
    {
      name: "Timber Chain",
      description: "Запускает цепь в дерево и притягивается к нему, нанося урон врагам на пути.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/shredder_timber_chain.png"
    },
    {
      name: "Reactive Armor",
      description: "Получает дополнительную броню и восстановление здоровья при получении атак.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/shredder_reactive_armor.png"
    },
    {
      name: "Chakram",
      description: "Запускает огромную пилу, которая наносит урон и замедляет врагов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/shredder_chakram.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Second Chakram",
      description: "Позволяет запускать дополнительную пилу, создавая ещё одну опасную область.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/shredder_chakram.png"
    },
    {
      name: "Aghanim's Shard — Flamethrower",
      description: "Открывает дополнительную способность, позволяющую Тимберсоу наносить урон огнём перед собой.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/shredder_flamethrower.png"
    }
  ]
},


{
  name: "Tinker",
  role: "Мидер",
  description: "Магический герой, который использует технологии и способности, чтобы наносить урон, управлять турелями и быстро перемещаться по карте.",
  positions: [2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tinker.png",
  abilities: [
    {
      name: "Laser",
      description: "Выпускает мощный лазер, который наносит урон и ослепляет противника, заставляя его промахиваться обычными атаками.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tinker_laser.png"
    },
    {
      name: "March of the Machines",
      description: "Призывает поток роботов, которые наносят урон врагам на выбранной территории.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tinker_march_of_the_machines.png"
    },
    {
      name: "Deploy Turrets",
      description: "Размещает боевые турели, которые атакуют противников поблизости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tinker_deploy_turrets.png"
    },
    
    {
      name: "Rearm",
      description: "После завершения применения сбрасывает перезарядку способностей Tinker.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tinker_rearm.png"
    },
  
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Laser, March of the Machines и Deploy Turrets",
      description: "Улучшает сразу несколько способностей: Laser уменьшает текущий и максимальный запас здоровья цели, March of the Machines лечит союзников при прохождении роботов, а Deploy Turrets усиливает ракеты турелей, увеличивая их скорость и дальность.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tinker_laser.png"
    },
    {
      name: "Aghanim's Shard — Warp Flare",
      description: "Открывает Warp Flare: Tinker выпускает ракету во врага, наносит ему урон, перемещает его подальше от себя, замедляет и уменьшает дальность атак и применения способностей.",
      image: "/images/tinker-warp-flare.png"
    }
  ]
},

{
  name: "Treant Protector",
  role: "Поддержка",
  description: "Защитник команды, который лечит союзников, замедляет врагов и контролирует большие области карты.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/treant.png",
  abilities: [
    {
      name: "Nature's Grasp",
      description: "Создаёт полосу корней, которая замедляет и наносит урон противникам.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/treant_natures_grasp.png"
    },
    {
      name: "Leech Seed",
      description: "Поражает врага семенем, которое наносит ему урон и лечит ближайших союзников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/treant_leech_seed.png"
    },
    {
      name: "Living Armor",
      description: "Накладывает на союзника или строение защиту, которая блокирует часть входящего урона и восстанавливает здоровье.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/treant_living_armor.png"
    },
    {
      name: "Overgrowth",
      description: "Опутывает врагов корнями в большой области, не позволяя им свободно передвигаться.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/treant_overgrowth.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Eyes in the Forest",
      description: "Позволяет Treant Protector зачаровывать деревья, открывая обзор вокруг них и расширяя возможности Overgrowth.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/treant_eyes_in_the_forest.png"
    },
    {
      name: "Aghanim's Shard — Nature's Guise",
      description: "Улучшает скрытность и мобильность Treant Protector рядом с деревьями.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/treant_natures_guise.png"
    }
  ]
},
{
  name: "Troll Warlord",
  role: "Керри",
  description: "Сильный боец, который становится опаснее по мере продолжения боя и может переключаться между ближним и дальним типом атаки.",
  positions: [1],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/troll_warlord.png",
  abilities: [
    {
      name: "Berserker's Rage",
      description: "Позволяет переключаться между ближним и дальним типом атаки, меняя свойства героя.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/troll_warlord_berserkers_rage.png"
    },
    {
      name: "Whirling Axes (Ranged)",
      description: "Бросает несколько топоров, которые наносят урон и замедляют противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/troll_warlord_whirling_axes_ranged.png"
    },
    {
      name: "Whirling Axes (Melee)",
      description: "Вращает топоры вокруг себя, нанося урон и ослепляя врагов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/troll_warlord_whirling_axes_melee.png"
    },
    {
      name: "Fervor",
      description: "Каждая последующая атака по одной цели увеличивает скорость атаки.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/troll_warlord_fervor.png"
    },
    {
      name: "Battle Trance",
      description: "Временно усиливает Troll Warlord, позволяя ему быстро атаковать и продолжать сражение.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/troll_warlord_battle_trance.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Battle Trance",
      description: "Улучшает Battle Trance, добавляя новые возможности применения способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/troll_warlord_battle_trance.png"
    },
    {
      name: "Aghanim's Shard — Whirling Axes",
      description: "Усиливает Whirling Axes и расширяет возможности Troll Warlord в бою.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/troll_warlord_whirling_axes_ranged.png"
    }
  ]
},
{
  name: "Tusk",
  role: "Поддержка",
  description: "Инициатор, который помогает союзникам начинать сражения, спасает их и наносит мощные удары по врагам.",
  positions: [3, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tusk.png",
  abilities: [
    {
      name: "Ice Shards",
      description: "Создаёт ледяные осколки, которые наносят урон и преграждают путь противникам.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tusk_ice_shards.png"
    },
    {
      name: "Snowball",
      description: "Превращается в снежный ком, который захватывает союзников и наносит урон врагам при столкновении.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tusk_snowball.png"
    },
    {
      name: "Tag Team",
      description: "Усиливает атаки Tusk и союзников рядом с ним, замедляя противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tusk_tag_team.png"
    },
    {
      name: "Walrus PUNCH!",
      description: "Наносит мощный критический удар, подбрасывая противника в воздух.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tusk_walrus_punch.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Walrus Kick",
      description: "Открывает возможность мощным ударом отбрасывать выбранного противника.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tusk_walrus_kick.png"
    },
    {
      name: "Aghanim's Shard — Drinking Buddies",
      description: "Позволяет Tusk взаимодействовать с союзником, помогая ему быстро переместиться к герою.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/tusk_drinking_buddies.png"
    }
  ]
},
{
  name: "Underlord",
  role: "Оффлейнер",
  description: "Выносливый герой, который ослабляет противников, контролирует пространство и помогает команде перемещаться по карте.",
  positions: [3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/abyssal_underlord.png",
  abilities: [
    {
      name: "Firestorm",
      description: "Обрушивает на выбранную область волны огня, нанося урон врагам.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/abyssal_underlord_firestorm.png"
    },
    {
      name: "Pit of Malice",
      description: "Создаёт яму, которая удерживает противников на месте при попадании в неё.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/abyssal_underlord_pit_of_malice.png"
    },
    {
      name: "Atrophy Aura",
      description: "Уменьшает урон ближайших врагов и усиливает Underlord после гибели противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/abyssal_underlord_atrophy_aura.png"
    },
    {
      name: "Fiend's Gate",
      description: "Создаёт два портала, позволяя Underlord и его союзникам перемещаться между ними.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/abyssal_underlord_dark_rift.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Fiend's Gate",
      description: "Улучшает Fiend's Gate, расширяя возможности порталов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/abyssal_underlord_dark_rift.png"
    },
    {
      name: "Aghanim's Shard — Atrophy Aura",
      description: "Усиливает возможности Underlord и его ауру, ослабляющую противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/abyssal_underlord_atrophy_aura.png"
    }
  ]
},
{
  name: "Undying",
  role: "Поддержка",
  description: "Герой, который ослабляет врагов, помогает союзникам и создаёт мощное давление с помощью своей огромной гробницы.",
  positions: [3, 4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/undying.png",
  abilities: [
    {
      name: "Decay",
      description: "Крадёт часть силы у врагов в области и наносит им урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/undying_decay.png"
    },
    {
      name: "Soul Rip",
      description: "Использует ближайших существ для нанесения урона врагу или лечения союзника.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/undying_soul_rip.png"
    },
    {
      name: "Tombstone",
      description: "Устанавливает надгробие, из которого появляются зомби, преследующие противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/undying_tombstone.png"
    },
    {
      name: "Flesh Golem",
      description: "Превращается в голема, усиливая себя и ослабляя врагов вокруг.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/undying_flesh_golem.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Tombstone",
      description: "Улучшает Tombstone, усиливая возможности Undying в командных сражениях.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/undying_tombstone.png"
    },
    {
      name: "Aghanim's Shard — Decay",
      description: "Усиливает Decay и расширяет возможности героя в сражениях.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/undying_decay.png"
    }
  ]
},
{
  name: "Ursa",
  role: "Керри",
  description: "Сильный боец ближнего боя, который быстро наносит повторные удары по одной цели и особенно опасен в затяжных сражениях.",
  positions: [1],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/ursa.png",
  abilities: [
    {
      name: "Earthshock",
      description: "Прыгает на небольшое расстояние, нанося урон и замедляя врагов вокруг.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ursa_earthshock.png"
    },
    {
      name: "Overpower",
      description: "На несколько атак значительно увеличивает скорость атаки Ursa.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ursa_overpower.png"
    },
    {
      name: "Fury Swipes",
      description: "Каждая последующая атака по одной цели наносит ей дополнительный урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ursa_fury_swipes.png"
    },
    {
      name: "Enrage",
      description: "Временно уменьшает получаемый урон и снимает большинство отрицательных эффектов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ursa_enrage.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Enrage",
      description: "Улучшает Enrage, позволяя Ursa чаще использовать способность и эффективнее переживать контроль.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ursa_enrage.png"
    },
    {
      name: "Aghanim's Shard — Earthshock",
      description: "Усиливает Earthshock и добавляет способности дополнительные возможности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ursa_earthshock.png"
    }
  ]
},
{
  name: "Vengeful Spirit",
  role: "Поддержка",
  description: "Герой поддержки, который усиливает союзников, ослабляет противников и может менять расположение персонажей на поле боя.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/vengefulspirit.png",
  abilities: [
    {
      name: "Magic Missile",
      description: "Выпускает магический снаряд, который наносит урон и оглушает противника.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/vengefulspirit_magic_missile.png"
    },
    {
      name: "Wave of Terror",
      description: "Выпускает волну, которая открывает обзор и уменьшает броню врагов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/vengefulspirit_wave_of_terror.png"
    },
    {
      name: "Vengeance Aura",
      description: "Увеличивает урон союзников поблизости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/vengefulspirit_command_aura.png"
    },
    {
      name: "Nether Swap",
      description: "Меняется местами с выбранным героем, позволяя спасать союзников или начинать сражение.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/vengefulspirit_nether_swap.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Nether Swap",
      description: "Улучшает Nether Swap, добавляя новые возможности после применения способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/vengefulspirit_nether_swap.png"
    },
    {
      name: "Aghanim's Shard — Magic Missile",
      description: "Улучшает Magic Missile, позволяя снаряду взаимодействовать с дополнительными противниками.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/vengefulspirit_magic_missile.png"
    }
  ]
},

{
  name: "Venomancer",
  role: "Поддержка",
  description: "Герой, который отравляет противников, постепенно наносит им урон и контролирует пространство с помощью ядовитых ловушек.",
  positions: [3, 4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/venomancer.png",
  abilities: [
    {
      name: "Venomous Gale",
      description: "Выпускает ядовитую волну, которая наносит периодический урон и замедляет врагов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/venomancer_venomous_gale.png"
    },
    {
      name: "Poison Sting",
      description: "Атаки Venomancer отравляют противников, нанося периодический урон и замедляя их.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/venomancer_poison_sting.png"
    },
    {
      name: "Plague Ward",
      description: "Создаёт ядовитую башню, которая атакует противников и накладывает на них Poison Sting.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/venomancer_plague_ward.png"
    },
    {
      name: "Noxious Plague",
      description: "Накладывает на врага мощное проклятие, которое наносит урон и распространяется на других противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/venomancer_noxious_plague.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Noxious Plague",
      description: "Улучшает Noxious Plague, усиливая её воздействие на поражённую цель и распространение проклятия.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/venomancer_noxious_plague.png"
    },
    {
      name: "Aghanim's Shard — Venomous Gale",
      description: "Улучшает Venomous Gale, добавляя отравленным противникам дополнительные эффекты.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/venomancer_venomous_gale.png"
    }
  ]
},
{
  name: "Visage",
  role: "Поддержка",
  description: "Герой, который призывает фамильяров, замедляет врагов и становится опаснее благодаря контролю и дополнительным существам.",
  positions: [2, 3, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/visage.png",
  abilities: [
    {
      name: "Grave Chill",
      description: "Крадёт скорость передвижения и атаки у противника, передавая её Visage.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/visage_grave_chill.png"
    },
    {
      name: "Soul Assumption",
      description: "Накапливает энергию от получаемого поблизости урона и выпускает её во врага.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/visage_soul_assumption.png"
    },
    {
      name: "Gravekeeper's Cloak",
      description: "Снижает получаемый урон благодаря слоям защиты.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/visage_gravekeepers_cloak.png"
    },
    {
      name: "Summon Familiars",
      description: "Призывает фамильяров, которые помогают Visage атаковать противников и оглушать их.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/visage_summon_familiars.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Silent as the Grave",
      description: "Улучшает возможности Visage и его фамильяров, позволяя им перемещаться скрытно и получать дополнительные боевые преимущества.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/visage_silent_as_the_grave.png"
    },
    {
      name: "Aghanim's Shard — Gravekeeper's Cloak",
      description: "Добавляет активное применение Gravekeeper's Cloak: Visage превращается в камень, становится неуязвимым на короткое время и оглушает врагов поблизости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/visage_gravekeepers_cloak.png"
    }
  ]
},
{
  name: "Void Spirit",
  role: "Мидер",
  description: "Мобильный маг, который быстро перемещается по полю боя, уклоняется от атак и наносит мощный магический урон.",
  positions: [2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/void_spirit.png",
  abilities: [
    {
      name: "Aether Remnant",
      description: "Создаёт остаток энергии, который притягивает и наносит урон противнику, попавшему в его поле зрения.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/void_spirit_aether_remnant.png"
    },
    {
      name: "Dissimilate",
      description: "Исчезает в пространстве и появляется в выбранной точке, нанося урон врагам поблизости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/void_spirit_dissimilate.png"
    },
    {
      name: "Resonant Pulse",
      description: "Создаёт вокруг себя энергетическую волну, наносящую урон и защищающую Void Spirit барьером.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/void_spirit_resonant_pulse.png"
    },
    {
      name: "Astral Step",
      description: "Перемещается через пространство, нанося урон врагам на пути и оставляя на них метку.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/void_spirit_astral_step.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Resonant Pulse",
      description: "Resonant Pulse накладывает безмолвие на задетых противников и получает дополнительный заряд.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/void_spirit_resonant_pulse.png"
    },
    {
      name: "Aghanim's Shard — Aether Remnant",
      description: "Добавляет вращающийся путь наблюдения вокруг Aether Remnant. Способность получает True Sight и дополнительные возможности обнаружения врагов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/void_spirit_aether_remnant.png"
    }
  ]
},
{
  name: "Warlock",
  role: "Поддержка",
  description: "Маг поддержки, который лечит союзников, ослабляет врагов и призывает голема для помощи в командных сражениях.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/warlock.png",
  abilities: [
    {
      name: "Fatal Bonds",
      description: "Связывает нескольких противников, заставляя их получать часть урона, нанесённого другим связанным целям.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/warlock_fatal_bonds.png"
    },
    {
      name: "Shadow Word",
      description: "Накладывает заклинание, которое постепенно наносит урон врагу или восстанавливает здоровье союзнику.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/warlock_shadow_word.png"
    },
    {
      name: "Upheaval",
      description: "Создаёт область, в которой противники постепенно замедляются.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/warlock_upheaval.png"
    },
    {
      name: "Chaotic Offering",
      description: "Призывает огромного голема, который помогает Warlock сражаться и атаковать строения.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/warlock_rain_of_chaos.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Chaotic Offering",
      description: "Позволяет призывать двух големов вместо одного.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/warlock_rain_of_chaos.png"
    },
    {
      name: "Aghanim's Shard — Upheaval",
      description: "Во время применения Upheaval Warlock периодически призывает маленьких бесов, которые взрываются после окончания своего существования или гибели.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/warlock_upheaval.png"
    }
  ]
},
{
  name: "Weaver",
  role: "Керри",
  description: "Мобильный герой, который быстро перемещается по карте, становится невидимым и наносит серии атак.",
  positions: [1, 2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/weaver.png",
  abilities: [
    {
      name: "The Swarm",
      description: "Выпускает рой жуков, которые цепляются за противников, наносят урон и уменьшают их броню.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/weaver_the_swarm.png"
    },
    {
      name: "Shukuchi",
      description: "Ускоряется и становится невидимым, нанося урон врагам, через которых проходит.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/weaver_shukuchi.png"
    },
    {
      name: "Geminate Attack",
      description: "Позволяет Weaver периодически наносить дополнительную атаку по выбранной цели.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/weaver_geminate_attack.png"
    },
    {
      name: "Time Lapse",
      description: "Возвращает Weaver к его положению и состоянию здоровья и маны, которые были несколько секунд назад.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/weaver_time_lapse.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Time Lapse",
      description: "Позволяет применять Time Lapse на союзного героя, возвращая его в прежнее положение и восстанавливая прежние показатели здоровья и маны. Для союзника действует отдельная способность с общей перезарядкой.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/weaver_time_lapse.png"
    },
    {
      name: "Aghanim's Shard — Shukuchi",
      description: "После выхода из Shukuchi Weaver дополнительно атакует противников, которых задел во время перемещения.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/weaver_shukuchi.png"
    }
  ]
},
{
  name: "Windranger",
  role: "Мидер",
  description: "Подвижный герой дальнего боя, который уклоняется от атак, быстро перемещается и наносит мощный урон одной цели.",
  positions: [2, 3, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/windrunner.png",
  abilities: [
    {
      name: "Shackleshot",
      description: "Связывает противника с другим существом или деревом позади него, оглушая цели.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/windrunner_shackleshot.png"
    },
    {
      name: "Powershot",
      description: "Заряжает и выпускает мощную стрелу, наносящую урон противникам на линии выстрела.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/windrunner_powershot.png"
    },
    {
      name: "Windrun",
      description: "Увеличивает скорость передвижения и помогает уклоняться от физических атак.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/windrunner_windrun.png"
    },
    {
      name: "Focus Fire",
      description: "Значительно увеличивает скорость атак по выбранной цели, но уменьшает урон от каждой атаки.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/windrunner_focusfire.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Нет отдельного улучшения в патче 7.42a",
      description: "В актуальном справочнике для Windranger отдельное улучшение от Aghanim's Scepter не указано.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/ultimate_scepter.png"
    },
    {
      name: "Aghanim's Shard — Gale Force",
      description: "Открывает Gale Force — способность, создающую сильный поток ветра, который перемещает противников в выбранном направлении.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/windrunner_gale_force.png"
    }
  ]
},
{
  name: "Winter Wyvern",
  role: "Поддержка",
  description: "Герой поддержки, который замедляет врагов, защищает союзников и может заставить противников атаковать друг друга.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/winter_wyvern.png",
  abilities: [
    {
      name: "Arctic Burn",
      description: "Позволяет летать над препятствиями и атаковать врагов ледяными снарядами, замедляющими их.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/winter_wyvern_arctic_burn.png"
    },
    {
      name: "Splinter Blast",
      description: "Выпускает ледяной снаряд, который раскалывается при попадании и наносит урон врагам поблизости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/winter_wyvern_splinter_blast.png"
    },
    {
      name: "Cold Embrace",
      description: "Заключает союзника в ледяной кокон, восстанавливая ему здоровье и защищая от физического урона.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/winter_wyvern_cold_embrace.png"
    },
    {
      name: "Winter's Curse",
      description: "Проклинает противника, заставляя ближайших врагов атаковать его.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/winter_wyvern_winters_curse.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Arctic Burn",
      description: "Позволяет поддерживать Arctic Burn активной, расходуя ману, и увеличивает скорость передвижения Winter Wyvern.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/winter_wyvern_arctic_burn.png"
    },
    {
      name: "Aghanim's Shard — Cold Embrace",
      description: "Уменьшает перезарядку Cold Embrace. Союзник после выхода из ледяного кокона получает дополнительный урон от атак.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/winter_wyvern_cold_embrace.png"
    }
  ]
},
{
  name: "Witch Doctor",
  role: "Поддержка",
  description: "Герой поддержки, который лечит союзников, оглушает противников и наносит большой урон с помощью своего тотема.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/witch_doctor.png",
  abilities: [
    {
      name: "Paralyzing Cask",
      description: "Бросает магический сосуд, который отскакивает между противниками и оглушает их.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/witch_doctor_paralyzing_cask.png"
    },
    {
      name: "Voodoo Restoration",
      description: "Создаёт ауру, которая постепенно восстанавливает здоровье союзникам поблизости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/witch_doctor_voodoo_restoration.png"
    },
    {
      name: "Maledict",
      description: "Проклинает область, нанося врагам периодический урон и дополнительный урон при потере здоровья.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/witch_doctor_maledict.png"
    },
    {
      name: "Death Ward",
      description: "Устанавливает смертоносный тотем, который быстро атакует противников в радиусе действия.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/witch_doctor_death_ward.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Death Ward",
      description: "Атаки Death Ward начинают перескакивать между ближайшими противниками.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/witch_doctor_death_ward.png"
    },
    {
      name: "Aghanim's Shard — Voodoo Switcheroo",
      description: "Открывает Voodoo Switcheroo: Witch Doctor временно превращается в Death Ward, скрываясь и атакуя с уменьшенной скоростью.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/witch_doctor_voodoo_switcheroo.png"
    }
  ]
},
{
  name: "Wraith King",
  role: "Керри",
  description: "Выносливый герой ближнего боя, который наносит мощные удары, призывает скелетов и способен воскреснуть после гибели.",
  positions: [1, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/skeleton_king.png",
  abilities: [
    {
      name: "Wraithfire Blast",
      description: "Выпускает огненный снаряд, который оглушает противника и наносит периодический урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/skeleton_king_hellfire_blast.png"
    },
    {
      name: "Vampiric Spirit",
      description: "Даёт Wraith King вампиризм и позволяет призывать скелетов после накопления зарядов.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/skeleton_king_vampiric_aura.png"
    },
    {
      name: "Mortal Strike",
      description: "Даёт шанс нанести критический урон обычной атакой.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/skeleton_king_mortal_strike.png"
    },
    {
      name: "Reincarnation",
      description: "После гибели Wraith King воскресает, замедляя противников поблизости.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/skeleton_king_reincarnation.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Reincarnation",
      description: "Уменьшает время перезарядки Reincarnation.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/skeleton_king_reincarnation.png"
    },
    {
      name: "Aghanim's Shard — Mortal Strike",
      description: "Критические атаки Mortal Strike накладывают проклятие. Через некоторое время цель получает дополнительный чистый урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/skeleton_king_mortal_strike.png"
    }
  ]
},
{
  name: "Kez",
  role: "Керри",
  description: "Мобильный герой ближнего боя, который переключается между двумя стилями оружия и использует разные наборы боевых способностей.",
  positions: [1, 2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/kez.png",
  abilities: [
    {
      name: "Echo Slash",
      description: "Кез выполняет быстрые удары катаной по области перед собой.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/kez_echo_slash.png"
    },
    {
      name: "Grappling Claw",
      description: "Использует крюк, чтобы быстро переместиться к выбранной цели или точке.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/kez_grappling_claw.png"
    },
    {
      name: "Kazurai Katana",
      description: "Использует катану для нанесения мощных ударов и накопления эффектов на противниках.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/kez_kazurai_katana.png"
    },
    {
      name: "Shodo Sai",
      description: "Использует технику сай, позволяющую парировать атаки и наносить ответные удары.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/kez_shodo_sai.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Нет отдельного улучшения в патче 7.42a",
      description: "В актуальном справочнике для Kez отдельное улучшение от Aghanim's Scepter не указано.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/ultimate_scepter.png"
    },
    {
      name: "Aghanim's Shard — Kazurai Katana и Shodo Sai",
      description: "Улучшает Kazurai Katana: добавляет вампиризм от пронзающей атаки и оглушение при ударе со спины. Также усиливает Shodo Sai: успешное парирование создаёт более сильную метку с дополнительным оглушением и критическим уроном.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/kez_kazurai_katana.png"
    }
  ]
},

{
  name: "Bounty Hunter",
  role: "Саппорт / Мид",
  description: "Подвижный герой, который выслеживает противников, становится невидимым и помогает команде получать дополнительное золото за убийства.",
  positions: [2, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bounty_hunter.png",
  abilities: [
    {
      name: "Shuriken Toss",
      description: "Бросает сюрикен во врага, нанося урон и замедляя его. Снаряд может перескакивать между отмеченными Track противниками.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bounty_hunter_shuriken_toss.png"
    },
    {
      name: "Jinada",
      description: "Периодически усиливает следующую атаку, нанося дополнительный урон и похищая золото у противника.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bounty_hunter_jinada.png"
    },
    {
      name: "Shadow Walk",
      description: "Делает Bounty Hunter невидимым на некоторое время. Первая атака из невидимости наносит дополнительный урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bounty_hunter_wind_walk.png"
    },
    {
      name: "Track",
      description: "Помечает вражеского героя, раскрывая его местоположение и предоставляя команде дополнительное золото за убийство.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bounty_hunter_track.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Shuriken Toss",
      description: "Увеличивает дальность применения Shuriken Toss и позволяет способности применять эффект Jinada при попадании.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/bounty_hunter_shuriken_toss.png"
    },
    {
      name: "Aghanim's Shard — Friendly Shadow",
      description: "Позволяет применять Shadow Walk на союзника, предоставляя ему невидимость и связанные с ней бонусы.",
      image: "/images/bounty-hunter-friendly-shadow.png"
    }
  ]
},
{
  name: "Largo",
  role: "Саппорт",
  description: "Герой поддержки, который использует музыкальные способности, чтобы усиливать союзников и мешать противникам.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/largo.png",
  abilities: [
    {
      name: "Catchy Lick",
      description: "Использует длинный язык, чтобы взаимодействовать с выбранной целью и влиять на её положение.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/largo_catchy_lick.png"
    },
    {
      name: "Frogstomp",
      description: "Заставляет лягушек прыгать вокруг выбранной области, мешая противникам и нанося им урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/largo_frogstomp.png"
    },
    {
      name: "Croak of Genius",
      description: "Усиливает выбранного союзника, предоставляя ему полезные боевые бонусы.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/largo_croak_of_genius.png"
    },
    {
      name: "Amphibian Rhapsody",
      description: "Позволяет Largo исполнять музыкальные композиции с различными эффектами для союзников и противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/largo_amphibian_rhapsody.png"
    },
    {
      name: "Encore",
      description: "Связана с музыкальными способностями Largo и позволяет повторно использовать их эффекты.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/largo_encore.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Amphibian Rhapsody",
      description: "Позволяет Largo исполнять две песни одновременно, используя двойной перебор струн.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/largo_amphibian_rhapsody.png"
    }
  ]
},
{
  name: "Nature's Prophet",
  role: "Мидер / Керри / Оффлейнер",
  description: "Универсальный герой, который может быстро перемещаться по карте, призывать древней и помогать союзникам на разных линиях.",
  positions: [1, 2, 3, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/furion.png",
  abilities: [
    {
      name: "Sprout",
      description: "Создаёт вокруг цели кольцо из деревьев, ограничивая её передвижение.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/furion_sprout.png"
    },
    {
      name: "Teleportation",
      description: "Позволяет мгновенно переместиться в выбранную точку карты после небольшой задержки.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/furion_teleportation.png"
    },
    {
      name: "Nature's Call",
      description: "Превращает деревья в управляемых энтов, которые помогают атаковать противников и разрушать строения.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/furion_force_of_nature.png"
    },
    {
      name: "Wrath of Nature",
      description: "Выпускает энергетический поток, который последовательно поражает противников по всей карте.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/furion_wrath_of_nature.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Wrath of Nature",
      description: "Wrath of Nature опутывает поражённых противников. Длительность эффекта увеличивается с каждым последующим попаданием.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/furion_wrath_of_nature.png"
    },
    {
      name: "Aghanim's Shard — Curse of the Oldgrowth",
      description: "Добавляет пассивный эффект: атаки Nature's Prophet и его энтов накладывают на противников проклятие, которое замедляет их и наносит периодический урон.",
      image: "/images/furion-curse-of-the-oldgrowth.png"
    }
  ]
},
{
  name: "Necrophos",
  role: "Мидер / Оффлейнер",
  description: "Магический герой, который постепенно истощает здоровье противников, восстанавливает собственные ресурсы и становится опаснее в затяжных сражениях.",
  positions: [2, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/necrolyte.png",
  abilities: [
    {
      name: "Death Pulse",
      description: "Выпускает волну энергии, которая наносит урон врагам и восстанавливает здоровье союзникам.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/necrolyte_death_pulse.png"
    },
    {
      name: "Ghost Shroud",
      description: "Переходит в призрачную форму, повышая восприимчивость к магическому урону, но усиливая получаемое лечение.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/necrolyte_ghost_shroud.png"
    },
    {
      name: "Heartstopper Aura",
      description: "Пассивная аура, которая постепенно отнимает часть максимального здоровья у находящихся рядом противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/necrolyte_heartstopper_aura.png"
    },
    {
      name: "Reaper's Scythe",
      description: "Оглушает вражеского героя и наносит урон в зависимости от недостающего здоровья цели.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/necrolyte_reapers_scythe.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Heartstopper Aura",
      description: "Увеличивает урон Heartstopper Aura за счёт текущего восстановления здоровья Necrophos.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/necrolyte_heartstopper_aura.png"
    },
    {
      name: "Aghanim's Shard — Death Seeker",
      description: "Добавляет новую способность: Necrophos превращается в большую волну Death Pulse и направляется к выбранной цели или точке, после чего волна распространяется на ближайших врагов и союзников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/necrolyte_death_seeker.png"
    }
  ]
},
{
  name: "Night Stalker",
  role: "Оффлейнер",
  description: "Сильный герой ближнего боя, который особенно опасен ночью. Получает преимущества в темноте и способен мешать противникам использовать способности.",
  positions: [3, 4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/night_stalker.png",
  abilities: [
    {
      name: "Void",
      description: "Наносит урон и замедляет противника. Ночью также оглушает цель на короткое время.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/night_stalker_void.png"
    },
    {
      name: "Crippling Fear",
      description: "Создаёт вокруг Night Stalker область страха, в которой противники не могут использовать способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/night_stalker_crippling_fear.png"
    },
    {
      name: "Hunter in the Night",
      description: "Пассивная способность, которая делает Night Stalker быстрее и сильнее ночью.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/night_stalker_hunter_in_the_night.png"
    },
    {
      name: "Dark Ascension",
      description: "Погружает карту во тьму и позволяет Night Stalker летать над препятствиями, получая дополнительную силу для атак.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/night_stalker_darkness.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Shard — Void",
      description: "Позволяет Void поражать не только выбранную цель, но и всех противников в области вокруг неё.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/night_stalker_void.png"
    }
  ]
},
{
  name: "Nyx Assassin",
  role: "Саппорт",
  description: "Скрытный герой, который охотится на одиночных противников, наносит мощный магический урон и способен отражать вражеские атаки.",
  positions: [4],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/nyx_assassin.png",
  abilities: [
    {
      name: "Impale",
      description: "Выпускает шипы по прямой линии, нанося урон и оглушая противников на пути.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/nyx_assassin_impale.png"
    },
    {
      name: "Mind Flare",
      description: "Наносит противнику магический урон, зависящий от его максимального запаса маны.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/nyx_assassin_mana_burn.png"
    },
    {
      name: "Spiked Carapace",
      description: "Создаёт защитный панцирь, который отражает полученный урон и оглушает атакующих противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/nyx_assassin_spiked_carapace.png"
    },
    {
      name: "Vendetta",
      description: "Делает Nyx Assassin невидимым. Первая атака после выхода из невидимости наносит дополнительный урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/nyx_assassin_vendetta.png"
    },
    {
      name: "Scarab Metabolism",
      description: "Врождённая способность: после нескольких секунд без получения урона Nyx Assassin восстанавливает здоровье и ману, а также получает дополнительную скорость передвижения.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/nyx_assassin_scarab_metabolism.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Burrow",
      description: "Добавляет способность зарываться под землю. В этом состоянии Nyx Assassin становится невидимым, получает снижение входящего урона и усиливает некоторые свои способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/nyx_assassin_burrow.png"
    },
    {
      name: "Aghanim's Shard — Vendetta",
      description: "Сокращает перезарядку Vendetta. В первые 15 секунд действия способности Nyx Assassin получает повышенную скорость передвижения и возможность проходить сквозь препятствия.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/nyx_assassin_vendetta.png"
    }
  ]
},
{
  name: "Ogre Magi",
  role: "Саппорт",
  description: "Выносливый маг поддержки, который усиливает союзников и использует способности, способные срабатывать несколько раз благодаря Multicast.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/ogre_magi.png",
  abilities: [
    {
      name: "Fireblast",
      description: "Запускает огненный заряд во врага, нанося урон и оглушая его.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ogre_magi_fireblast.png"
    },
    {
      name: "Ignite",
      description: "Поджигает противника, нанося периодический урон и замедляя его.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ogre_magi_ignite.png"
    },
    {
      name: "Bloodlust",
      description: "Увеличивает скорость передвижения и атаки выбранного союзника или самого Ogre Magi.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ogre_magi_bloodlust.png"
    },
    {
      name: "Multicast",
      description: "Пассивная способность, которая даёт заклинаниям Ogre Magi шанс сработать несколько раз.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ogre_magi_multicast.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Fireblast",
      description: "Улучшает Fireblast, уменьшая его перезарядку и увеличивая скорость применения. Также открывает Unrefined Fireblast — дополнительную огненную атаку, которая оглушает и наносит урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/ogre_magi_fireblast.png"
    },
    {
      name: "Aghanim's Shard — Fire Shield",
      description: "Добавляет способность, которая защищает союзника или башню от нескольких атак героев. При поглощении урона щит выпускает огненный снаряд в атакующего.",
      image: "/images/ogre-magi-fire-shield.png"
    }
  ]
},
{
  name: "Omniknight",
  role: "Саппорт",
  description: "Защитный герой поддержки, который лечит союзников, снимает с них отрицательные эффекты и помогает переживать командные сражения.",
  positions: [3, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/omniknight.png",
  abilities: [
    {
      name: "Purification",
      description: "Мгновенно восстанавливает здоровье союзнику и наносит чистый урон окружающим его противникам.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/omniknight_purification.png"
    },
    {
      name: "Heavenly Grace",
      description: "Накладывает на союзника положительный эффект, повышающий его сопротивление отрицательным эффектам и увеличивающий силу.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/omniknight_martyr.png"
    },
    {
      name: "Hammer of Purity",
      description: "Усиливает следующую атаку Omniknight, нанося дополнительный чистый урон.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/omniknight_hammer_of_purity.png"
    },
    {
      name: "Guardian Angel",
      description: "Защищает союзников от физического урона на некоторое время.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/omniknight_guardian_angel.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Guardian Angel",
      description: "Увеличивает радиус Guardian Angel до глобального, позволяет защищать строения и усиливает восстановление здоровья.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/omniknight_guardian_angel.png"
    },
    {
      name: "Aghanim's Shard — Purification",
      description: "Через 3 секунды после первого применения Purification повторно срабатывает на той же цели с 65% эффективности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/omniknight_purification.png"
    }
  ]
},
{
  name: "Oracle",
  role: "Саппорт",
  description: "Герой поддержки, который сочетает лечение, защиту и магический урон. Его способности позволяют спасать союзников и менять ход сражения.",
  positions: [4, 5],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/oracle.png",
  abilities: [
    {
      name: "Fortune's End",
      description: "Заряжает магический снаряд, который наносит урон и снимает положительные эффекты с противников в области попадания.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/oracle_fortunes_end.png"
    },
    {
      name: "Fate's Edict",
      description: "Обезоруживает выбранную цель и защищает её от магического урона.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/oracle_fates_edict.png"
    },
    {
      name: "Purifying Flames",
      description: "Наносит цели магический урон, после чего постепенно восстанавливает её здоровье.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/oracle_purifying_flames.png"
    },
    {
      name: "False Promise",
      description: "На некоторое время скрывает изменение здоровья выбранного союзника и откладывает получение урона и лечение до окончания эффекта.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/oracle_false_promise.png"
    }
  ],
  upgrades: [
 
    {
      name: "Aghanim's Shard — Rain of Destiny",
      description: "Добавляет новую способность: создаёт область дождя, которая наносит урон врагам и уменьшает получаемое ими лечение, а союзников лечит и усиливает входящее лечение.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/oracle_rain_of_destiny.png"
    }
  ]
},
{
  name: "Outworld Destroyer",
  role: "Мидер",
  description: "Магический керри, который наносит высокий урон за счёт интеллекта и запаса маны, а также может временно убирать героев с поля боя.",
  positions: [2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/obsidian_destroyer.png",
  abilities: [
    {
      name: "Arcane Orb",
      description: "Усиливает атаку магическим уроном, который зависит от максимального запаса маны Outworld Destroyer.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/obsidian_destroyer_arcane_orb.png"
    },
    {
      name: "Astral Imprisonment",
      description: "Временно помещает выбранную цель в астральное измерение, делая её недоступной для взаимодействия.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/obsidian_destroyer_astral_imprisonment.png"
    },
    {
      name: "Essence Flux",
      description: "Помогает Outworld Destroyer восстанавливать ману при использовании способностей и в бою.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/obsidian_destroyer_objurgation.png"
    },
    {
      name: "Sanity's Eclipse",
      description: "Обрушивает мощную волну энергии на противников в области, нанося урон с учётом разницы в запасе маны.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/obsidian_destroyer_sanity_eclipse.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Objurgation",
      description: "Увеличивает защитный барьер, зависящий от максимальной маны. Если полученный урон должен опустить здоровье Outworld Destroyer ниже 20%, эффект предотвращает это, снимает отрицательные эффекты и срабатывает с перезарядкой.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/obsidian_destroyer_objurgation.png"
    },
    {
      name: "Aghanim's Shard — Astral Imprisonment",
      description: "Astral Imprisonment начинает наносить урон по области. Союзники, попавшие под действие способности, могут перемещаться, оставаясь недоступными для атак и других действий.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/obsidian_destroyer_astral_imprisonment.png"
    }
  ]
},
{
  name: "Pangolier",
  role: "Оффлейнер / Мидер",
  description: "Подвижный герой, который использует быстрые атаки и перекаты, чтобы врываться в сражения, наносить урон и нарушать построение противника.",
  positions: [2, 3],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/pangolier.png",
  abilities: [
    {
      name: "Swashbuckle",
      description: "Pangolier совершает быстрый рывок и наносит несколько ударов по линии в выбранном направлении.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/pangolier_swashbuckle.png"
    },
    {
      name: "Shield Crash",
      description: "Подпрыгивает и приземляется, нанося урон противникам вокруг себя. За каждого задетого вражеского героя получает временную защиту.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/pangolier_shield_crash.png"
    },
    {
      name: "Lucky Shot",
      description: "Пассивная способность, благодаря которой атаки могут обезоруживать и замедлять противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/pangolier_lucky_shot.png"
    },
    {
      name: "Rolling Thunder",
      description: "Pangolier сворачивается в шар и катится по карте, оглушая и отбрасывая противников при столкновении.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/pangolier_gyroshell.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Shield Crash",
      description: "При использовании Shield Crash Pangolier дополнительно выполняет серию ударов Swashbuckle вокруг себя.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/pangolier_shield_crash.png"
    },
    {
      name: "Aghanim's Shard — Roll Up",
      description: "Добавляет способность, позволяющую Pangolier свернуться в неподвижный защитный шар. В этом состоянии он получает сопротивление магии и защиту от отрицательных эффектов, а также может использовать некоторые другие способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/pangolier_rollup.png"
    }
  ]
},
{
  name: "Razor",
  role: "Керри / Мидер",
  description: "Быстрый герой дальнего боя, который ослабляет противников, похищает их урон и наносит постоянный магический урон в командных сражениях.",
  positions: [1, 2],
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/razor.png",
  abilities: [
    {
      name: "Plasma Field",
      description: "Выпускает электрическую волну, которая расширяется вокруг Razor, нанося урон и замедляя противников.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/razor_plasma_field.png"
    },
    {
      name: "Static Link",
      description: "Создаёт электрическую связь с вражеским героем и постепенно похищает его урон атаки.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/razor_static_link.png"
    },
    {
      name: "Storm Surge",
      description: "Пассивная способность, которая даёт Razor шанс выпустить электрический разряд в противников, атакующих его.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/razor_unstable_current.png"
    },
    {
      name: "Eye of the Storm",
      description: "Призывает грозовую тучу, которая периодически бьёт молниями по ближайшим противникам, снижая их броню.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/razor_eye_of_the_storm.png"
    }
  ],
  upgrades: [
    {
      name: "Aghanim's Scepter — Eye of the Storm",
      description: "Eye of the Storm начинает поражать две разные цели вместо одной и может наносить урон некоторым строениям.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/razor_eye_of_the_storm.png"
    },
    {
      name: "Aghanim's Shard — Storm Surge",
      description: "Пока действует Eye of the Storm, молнии срабатывают чаще, а их перезарядка сокращается. Разряды также поражают всех врагов в радиусе способности.",
      image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/razor_unstable_current.png"
    }
  ]
}







];


  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedHero, setSelectedHero] = useState(null);


const filteredHeroes = heroes.filter(hero => {
  const matchesPosition =
    filter === "all" || hero.positions.includes(Number(filter));

  const matchesSearch = hero.name
    .toLowerCase()
    .includes(search.toLowerCase());

  return matchesPosition && matchesSearch;
});


if (selectedHero) {
  return (
    <div className="heroes-page hero-details">
      <button
        className="secondary-button"
        onClick={() => setSelectedHero(null)}
      >
        ← Назад к героям
      </button>

      <div className="hero-detail-content">
        <img
          src={selectedHero.image}
          alt={selectedHero.name}
          className="hero-detail-image"
        />

        <div>
          <h1>{selectedHero.name}</h1>
          <p>{selectedHero.description}</p>

          <div className="hero-positions">
            Позиции: {selectedHero.positions.join(", ")}
          </div>

 
{selectedHero.abilities ? (
  <>
    <h2>Способности</h2>

    <div className="ability-list">
      {selectedHero.abilities.map((ability) => (
        <div className="ability-card" key={ability.name}>
          <img src={ability.image} alt={ability.name} />
          <div>
            <h3>{ability.name}</h3>
            <p>{ability.description}</p>
          </div>
        </div>
      ))}
    </div>
{selectedHero.upgrades && (
  <>
    <h2>Aghanim's Scepter</h2>

    <div className="ability-list">
      {selectedHero.upgrades
        .filter((upgrade) => upgrade.name.includes("Aghanim's Scepter"))
        .map((upgrade) => (
          <div className="ability-card" key={upgrade.name}>
            <img src={upgrade.image} alt={upgrade.name} />
            <div>
              <h3>{upgrade.name}</h3>
              <p>{upgrade.description}</p>
            </div>
          </div>
        ))}
    </div>

    <h2>Aghanim's Shard</h2>

    <div className="ability-list">
      {selectedHero.upgrades
        .filter((upgrade) => upgrade.name.includes("Aghanim's Shard"))
        .map((upgrade) => (
          <div className="ability-card" key={upgrade.name}>
            <img src={upgrade.image} alt={upgrade.name} />
            <div>
              <h3>{upgrade.name}</h3>
              <p>{upgrade.description}</p>
            </div>
          </div>
        ))}
    </div>
  </>
)}
  </>
) : (
  <p>
    Подробная информация об этом герое появится в следующих обновлениях.
  </p>

)}
{selectedHero.name === "Invoker" && <InvokerOrbBuilder />}
        </div>
      </div>
    </div>
  );
}


  return (
    <div className="heroes-page">
      <h1>Герои Dota 2</h1>
      <p>Изучай героев, их роли и особенности.</p>

      <input
        type="text"
        placeholder="Найти героя..."
        value={search}
        onChange={event => setSearch(event.target.value)}
      />

      
<div className="hero-filters">
  <button onClick={() => setFilter("all")}>Все</button>
  <button onClick={() => setFilter("1")}>1 позиция</button>
  <button onClick={() => setFilter("2")}>2 позиция</button>
  <button onClick={() => setFilter("3")}>3 позиция</button>
  <button onClick={() => setFilter("4")}>4 позиция</button>
  <button onClick={() => setFilter("5")}>5 позиция</button>
</div>


      <div className="heroes-grid">
        {filteredHeroes.map(hero => (
          <div
  className="hero-card"
  key={hero.name}
  onClick={() => setSelectedHero(hero)}
>
            <img
  src={hero.image}
  alt={hero.name}
  className="hero-image"
/>
            
<h3>{hero.name}</h3>

<span>{hero.role}</span>

<div className="hero-positions">
  Позиции: {hero.positions.join(", ")}
</div>

<p>{hero.description}</p>

          </div>
        ))}
      </div>

      {filteredHeroes.length === 0 && (
        <p>Герои не найдены.</p>
      )}

      <a href="#" className="secondary-button">
        Вернуться на главную
      </a>
    </div>
  );
}
function HomePage() {
  return (
    <div className="app">
      <header className="header">
        <a href="#" className="logo">
          <span className="logo-icon">D</span>
          <span>Dota<span className="red">Start</span></span>
        </a>

        <nav className="navigation">
          <a href="#learning">Обучение</a>
          <a href="#heroes">Герои</a>
          <a href="#items">Предметы</a>
          <a href="#dictionary">Словарь</a>
        </nav>

        <a href="#learning" className="header-button">
          Начать обучение
        </a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot"></span>
              ТВОЙ ПУТЬ В МИР DOTA 2
            </div>

            <h1>
              Начни играть.
              <br />
              <span>Научись понимать.</span>
            </h1>

            <p className="hero-description">
              Понятный путеводитель по Dota 2 для новичков.
              Изучай героев, разбирайся в предметах и учись
              самостоятельно принимать решения.
            </p>

            <div className="hero-buttons">
              <a href="#learning" className="primary-button">
                Начать обучение <span>→</span>
              </a>
              <a href="#dictionary" className="secondary-button">
                Открыть словарь
              </a>
            </div>

            <div className="hero-note">
              <span>✦</span> Никакого сложного языка. Только понятные объяснения.
            </div>
          </div>

          <div className="hero-art">
            <div className="art-glow"></div>
            <div className="art-circle">
              <span className="art-letter">D</span>
            </div>
            <div className="art-caption">
              <span>YOUR JOURNEY STARTS HERE</span>
              <strong>DotaStart</strong>
            </div>
          </div>
        </section>

        <section className="features">
          <div className="feature">
            <span>📖</span>
            <div>
              <strong>Просто и понятно</strong>
              <p>Объясняем сложное простыми словами</p>
            </div>
          </div>
          <div className="feature">
            <span>🧠</span>
            <div>
              <strong>Учимся думать</strong>
              <p>Понимаем причины игровых решений</p>
            </div>
          </div>
          <div className="feature">
            <span>🎯</span>
            <div>
              <strong>Практика</strong>
              <p>Закрепляем знания на примерах</p>
            </div>
          </div>
        </section>

        <section className="sections" id="sections">
          <div className="section-heading">
            <div>
              <span className="section-label">ИЗУЧАЙ И ПОЗНАВАЙ</span>
              <h2>Твой путь начинается здесь</h2>
              <p>Выбирай раздел и постепенно становись лучше.</p>
            </div>
            <span className="section-count">06 РАЗДЕЛОВ</span>
          </div>

          <div className="cards">
            {sections.map((section) => (
              <a
                href={section.link}
                className="section-card"
                key={section.number}
              >
                <div className="card-top">
                  <span className="card-icon">{section.icon}</span>
                  <span className="card-number">{section.number}</span>
                </div>
                <h3>{section.title}</h3>
                <p>{section.description}</p>
                <span className="card-link">Изучить раздел →</span>
              </a>
            ))}
          </div>
        </section>

        <section className="quote-section" id="builder">
          <span className="section-label">ГЛАВНЫЙ ПРИНЦИП DOTASTART</span>
          <h2>
            Не копируй сборки.
            <br />
            <span>Понимай, что покупаешь.</span>
          </h2>
          <p>
            Мы научим тебя выбирать предметы не по чужому списку,
            а исходя из ситуации в матче.
          </p>
        </section>
      </main>

      <footer className="footer">
        <a href="#" className="logo">
          <span className="logo-icon">D</span>
          <span>Dota<span className="red">Start</span></span>
        </a>
        <p>Учись понимать игру, а не копировать.</p>
        <span>Фанатский образовательный проект. Не связан с Valve.</span>
      </footer>
    </div>
  );
}
const items = [
  {
  name: "Tango",
  category: "Расходуемые",
  price: 90,
  description: "Восстанавливает здоровье при использовании на деревьях.",
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/tango.png",
  purpose: "Помогает восстанавливать здоровье прямо на линии, не возвращаясь на базу.",
  effects: [
    "Постепенно восстанавливает здоровье.",
    "Можно использовать на дереве, чтобы получить эффект восстановления.",
    "Можно передать союзнику."
  ],
  features: [
    "Использование на дереве поглощает его.",
    "Можно заранее заготовить деревья с помощью способности Quelling Blade.",
    "Эффект полезен для поддержания здоровья на линии."
  ],
  whenToUse: "После разменов с противником или когда нужно восстановить здоровье во время фарма.",
  whenNotToUse: "Не стоит тратить заряд, если здоровье почти полное и восстановление не требуется.",
  whoFor: "Полезен практически всем героям, особенно в начале игры."
},
  {
  name: "Healing Salve",
  category: "Расходуемые",
  price: 100,
  description: "Постепенно восстанавливает здоровье героя.",
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/flask.png",

  purpose: "Помогает восстановить здоровье и вернуться к полноценному участию в игре без необходимости возвращаться на базу.",

  effects: [
    "Постепенно восстанавливает здоровье.",
    "Можно использовать на себя или союзника."
  ],

  features: [
    "Если герой получает урон от вражеского героя или Рошана, эффект восстановления прекращается.",
    "Лучше использовать предмет в безопасный момент.",
    "Не стоит тратить его, если восстановление может сразу прерваться."
  ],

  whenToUse: "Когда герою нужно восстановить здоровье после размена на линии или сражения.",

  whenNotToUse: "Когда противник может сразу нанести урон и прервать восстановление.",

  whoFor: "Полезен практически всем героям, особенно на ранней стадии игры."
},
  {
  name: "Clarity",
  category: "Расходуемые",
  price: 50,
  description: "Постепенно восстанавливает ману.",
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/clarity.png",
  purpose: "Помогает восстановить ману, чтобы герой мог чаще использовать способности.",
  effects: [
    "Постепенно восстанавливает ману.",
    "Можно использовать на союзном герое."
  ],
  features: [
    "Если владелец получает урон от вражеского героя или Рошана, эффект прекращается.",
    "Лучше использовать предмет на безопасном расстоянии от противников."
  ],
  whenToUse: "Когда не хватает маны для способностей и есть возможность спокойно восстановить её.",
  whenNotToUse: "Когда противник может легко прервать восстановление.",
  whoFor: "Особенно полезен героям, которые часто используют способности и испытывают нехватку маны."
},
  {
  name: "Iron Branch",
  category: "Атрибуты",
  price: 55,
  description: "Немного увеличивает все атрибуты героя.",
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/branches.png",
  purpose: "Даёт небольшие бонусы сразу ко всем основным характеристикам.",
  effects: [
    "Увеличивает силу.",
    "Увеличивает ловкость.",
    "Увеличивает интеллект."
  ],
  features: [
    "Стоит недорого.",
    "Можно использовать на земле, чтобы посадить небольшое дерево."
  ],
  whenToUse: "В начале игры, когда нужны недорогие дополнительные характеристики.",
  whenNotToUse: "Когда в инвентаре не осталось места и есть более важные предметы.",
  whoFor: "Подходит практически всем героям."
},
  {
  name: "Circlet",
  category: "Атрибуты",
  price: 155,
  description: "Увеличивает все три основных атрибута.",
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/circlet.png",
  purpose: "Помогает получить сбалансированный прирост характеристик.",
  effects: [
    "Увеличивает силу.",
    "Увеличивает ловкость.",
    "Увеличивает интеллект."
  ],
  features: [
    "Может использоваться как компонент других предметов.",
    "Даёт бонусы сразу к нескольким характеристикам."
  ],
  whenToUse: "Когда нужны дополнительные характеристики или компонент для будущей сборки.",
  whenNotToUse: "Когда выгоднее приобрести предмет с более подходящими характеристиками или эффектом.",
  whoFor: "Подходит разным героям, особенно при сборке предметов, в состав которых входит Circlet."
},
  {
  name: "Boots of Speed",
  category: "Мобильность",
  price: 500,
  description: "Увеличивает скорость передвижения героя.",
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/boots.png",
  purpose: "Помогает быстрее перемещаться по карте и эффективнее занимать позицию.",
  effects: [
    "Увеличивает скорость передвижения."
  ],
  features: [
    "Является компонентом нескольких улучшенных видов обуви.",
    "Бонус к скорости передвижения от нескольких пар обычных Boots of Speed не складывается."
  ],
  whenToUse: "Когда важно быстрее перемещаться, уклоняться от противников и занимать нужную позицию.",
  whenNotToUse: "Когда покупка более важного предмета сейчас принесёт больше пользы.",
  whoFor: "Полезен практически всем героям."
},
  {
  name: "Blink Dagger",
  category: "Мобильность",
  price: 2250,
  description: "Позволяет мгновенно переместиться на расстояние.",
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/blink.png",
  purpose: "Помогает быстро начинать сражения, менять позицию и догонять противников.",
  effects: [
    "Позволяет мгновенно переместиться в выбранном направлении."
  ],
  features: [
    "Получение урона от вражеского героя или Рошана временно блокирует возможность использования.",
    "Нельзя использовать для перемещения за пределы максимально допустимой дистанции."
  ],
  whenToUse: "Когда герою важно неожиданно вступать в бой или быстро менять позицию.",
  whenNotToUse: "Когда герою важнее приобрести предмет для выживаемости или нанесения урона.",
  whoFor: "Особенно полезен героям, которым необходимо быстро сближаться с противниками или начинать командные сражения."
},
  {
  name: "Black King Bar",
  category: "Защитные",
  price: 4050,
  description: "Даёт временную защиту от многих вражеских заклинаний и эффектов.",
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/black_king_bar.png",
  purpose: "Помогает герою продолжать сражение, не позволяя противникам легко остановить его заклинаниями.",
  effects: [
    "При активации даёт эффект Debuff Immunity.",
    "Предоставляет магическое сопротивление."
  ],
  features: [
    "Не защищает абсолютно от всех способностей и эффектов.",
    "Продолжительность действия уменьшается по мере повторного использования.",
    "Важно правильно выбирать момент активации."
  ],
  whenToUse: "Когда вражеские способности мешают атаковать, использовать собственные умения или выживать в сражении.",
  whenNotToUse: "Когда вражеские способности не представляют серьёзной угрозы и покупку можно отложить.",
  whoFor: "Особенно полезен героям, которым необходимо свободно действовать во время командных сражений."
},
  {
  name: "Force Staff",
  category: "Для поддержки",
  price: 2200,
  description: "Позволяет переместить выбранного героя вперёд.",
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/force_staff.png",
  purpose: "Помогает спасать союзников, менять позицию и преодолевать препятствия.",
  effects: [
    "Перемещает выбранного героя в направлении его взгляда."
  ],
  features: [
    "Можно применять на себя и союзников.",
    "Можно использовать для спасения героя из опасной ситуации.",
    "Иногда помогает выбраться из неудобного положения на карте."
  ],
  whenToUse: "Когда союзнику нужно помочь отступить или когда необходимо быстро изменить позицию.",
  whenNotToUse: "Когда перемещение может отправить союзника в ещё большую опасность.",
  whoFor: "Особенно полезен героям поддержки, но может пригодиться и другим ролям."
},
  {
  name: "Crystalys",
  category: "На урон",
  price: 2000,
  description: "Увеличивает физический урон и даёт шанс нанести критический удар.",
  image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/lesser_crit.png",

  purpose: "Помогает увеличить физический урон героя благодаря случайным критическим ударам.",

  effects: [
    "Увеличивает урон от атак.",
    "Даёт шанс нанести критический удар, который наносит повышенный физический урон."
  ],

  features: [
    "Критический удар срабатывает случайным образом.",
    "Критические удары не складываются простым умножением при наличии нескольких источников критического урона.",
    "Является компонентом более дорогих предметов."
  ],

  whenToUse: "Когда герой часто атакует обычными атаками и хочет увеличить наносимый физический урон.",

  whenNotToUse: "Когда герою важнее выживаемость, мобильность или защита от способностей противников.",

  whoFor: "Подходит героям, которые наносят значительную часть своего урона обычными атаками."
},
];
function ItemsPage() {
  const [category, setCategory] = useState("Все");
  const [search, setSearch] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);

  const categories = [
    "Все",
    "Расходуемые",
    "Атрибуты",
    "Защитные",
    "На урон",
    "Мобильность",
    "Для поддержки",
  ];

  return (
    <div className="app">
      <header className="header">
        <a href="#" className="logo">
          <span className="logo-icon">D</span>
          <span>Dota<span className="red">Start</span></span>
        </a>

        <nav className="navigation">
          <a href="#learning">Обучение</a>
          <a href="#heroes">Герои</a>
          <a href="#items">Предметы</a>
          <a href="#dictionary">Словарь</a>
        </nav>

        <a href="#" className="header-button">
          На главную
        </a>
      </header>

      <main className="items-page">
        <div className="items-intro">
          <span className="section-label">
            ИЗУЧАЙ И ПОНИМАЙ
          </span>

          <h1>
            Предметы <span>Dota 2</span>
          </h1>

          <p>
            Разбирайся в предметах, изучай их возможности
            и учись понимать, когда они нужны твоему герою.
          </p>
        </div>

        <div className="items-search">
          <input
            type="text"
            placeholder="Найти предмет..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="items-categories">
          {categories.map((item) => (
            <button
              key={item}
              className={
                category === item ? "active" : ""
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <section className="items-catalog">
        {selectedItem && (
  <div className="item-modal-overlay">
    <div className="item-modal">
      <button
        className="item-modal-close"
        onClick={() => setSelectedItem(null)}
      >
        ✕
      </button>

      <div className="item-modal-header">
        <img
          src={selectedItem.image}
          alt={selectedItem.name}
        />

        <div>
          <span>{selectedItem.category}</span>
          <h2>{selectedItem.name}</h2>
          <strong>{selectedItem.price} золота</strong>
        </div>
      </div>

      <div className="item-modal-content">
        <h3>Зачем нужен?</h3>
        <p>{selectedItem.purpose || selectedItem.description}</p>

        {selectedItem.effects && (
          <>
            <h3>Что даёт?</h3>
            <ul>
              {selectedItem.effects.map((effect, index) => (
                <li key={index}>{effect}</li>
              ))}
            </ul>
          </>
        )}

        {selectedItem.features && (
          <>
            <h3>Особенности</h3>
            <ul>
              {selectedItem.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </>
        )}

        {selectedItem.whenToUse && (
          <>
            <h3>Когда использовать?</h3>
            <p>{selectedItem.whenToUse}</p>
          </>
        )}

        {selectedItem.whenNotToUse && (
          <>
            <h3>Когда не стоит использовать?</h3>
            <p>{selectedItem.whenNotToUse}</p>
          </>
        )}

        {selectedItem.whoFor && (
          <>
            <h3>Кому подходит?</h3>
            <p>{selectedItem.whoFor}</p>
          </>
        )}
      </div>
    </div>
  </div>
)}
  <h2>Каталог предметов</h2>

  <div className="items-grid">
    {items
      .filter((item) => {
        const matchesCategory =
          category === "Все" || item.category === category;

        const matchesSearch =
          item.name.toLowerCase().includes(search.toLowerCase());

        return matchesCategory && matchesSearch;
      })
      .map((item) => (
        <div
  className="item-card"
  key={item.name}
  onClick={() => setSelectedItem(item)}
  role="button"
  tabIndex={0}
>
          <div className="item-card-image">
            <img
              src={item.image}
              alt={item.name}
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          </div>

          <div className="item-card-info">
            <span className="item-card-category">
              {item.category}
            </span>

            <h3>{item.name}</h3>

            <p>{item.description}</p>

            <div className="item-card-price">
              <span>Стоимость</span>
              <strong>{item.price} золота</strong>
            </div>
          </div>
        </div>
      ))}
  </div>

  {items.filter((item) => {
    const matchesCategory =
      category === "Все" || item.category === category;

    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  }).length === 0 && (
    <p className="items-empty">
      Предметы не найдены.
    </p>
  )}
</section>
      </main>

      <footer className="footer">
        <a href="#" className="logo">
          <span className="logo-icon">D</span>
          <span>Dota<span className="red">Start</span></span>
        </a>
        <p>Учись понимать игру, а не копировать.</p>
        <span>
          Фанатский образовательный проект. Не связан с Valve.
        </span>
      </footer>
    </div>
  );
}

function App() {
  const [page, setPage] = useState(() => {
    if (window.location.hash === "#learning") return "learning";
    if (window.location.hash === "#heroes") return "heroes";
    if (window.location.hash === "#items") return "items";
    return "home";
  });

  useEffect(() => {
    function handleHashChange() {
  const hash = window.location.hash;

  if (hash === "#learning") {
    setPage("learning");
  } else if (hash === "#heroes") {
    setPage("heroes");
  } else if (hash === "#items") {
    setPage("items");
  } else {
    setPage("home");
  }

  window.scrollTo(0, 0);
}

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  if (page === "learning") return <LearningPage />;
if (page === "heroes") return <HeroesPage />;
if (page === "items") return <ItemsPage />;


  return <HomePage />;
}
export default App;
