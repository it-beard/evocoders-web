// Архив клубного контента — данные синхронизированы с docs/content-navigator/* в evocoders-learn.
(function () {
    const ARCHIVE_DATA = {
        workshops: {
            label: t('Воркшопы'),
            icon: 'fas fa-flask-vial',
            items: [
                { year: 2026, date: '2026.11.25', title: 'Как строят небольшие и средние кластеры для ИИ / Сергей Горлинский' },
                { year: 2026, date: '2026.10.01', title: 'Codebase RAG и JetBrains Air Context / Эдуард Гурский (JetBrains)' },
                { year: 2026, date: '2026.08.06', title: 'INITE Architecture: от AI-продуктов к субъектной операционной системе / Михаил Савченко' },
                { year: 2026, date: '2026.06.16', title: 'INITE Brain: память, время и границы для AI-агентов / Михаил Савченко' },
                { year: 2026, date: '2026.06.10', title: 'Temporal как позвоночник мультиагентных систем / Михаил Савченко' },
                { year: 2026, date: '2026.04.16', title: 'Применения Spec Driven Development на монолитах и больших кодовых базах / Клубчанин Михаил' },
                { year: 2026, date: '2026.03.12', title: 'Воркшоп по использования ИИ в UI / Святослав Фёдоров' },
                { year: 2026, date: '2026.02.17', title: 'Воркшоп по юзкейсам использования ИИ в UX и Figma / Алексей Акимкин' },
                { year: 2026, date: '2026.01.28', title: 'Воркшоп по формальной верификации спецификаций через язык Quint / Михаил Савченко' },

                { year: 2025, date: '2025.12.18', title: 'Воркшоп по Kiro (SDD, Powers и др.) и Kiro CLI / Виктор Ведмич' },
                { year: 2025, date: '2025.12.11', title: 'Воркшоп по работе со Skills и Subagents в Claude Code / Игнат Рожко' },
                { year: 2025, date: '2025.10.15', title: 'Воркшоп по основам RAG и новому Knowledge Pipeline от Dify / Михаил Савченко' },
                { year: 2025, date: '2025.10.01', title: 'Воркшоп по ИИ в Xcode 26 / Алексей Никифоров' },
                { year: 2025, date: '2025.08.27', title: 'Воркшоп-митап по Context Engineering / Михаил Савченко' },
                { year: 2025, date: '2025.08.21', title: 'Kiro — IDE от AWS / Антон Коваленко' },
                { year: 2025, date: '2025.08.08', title: 'Сравниваем Cursor и Claude Code / Алексей Картынник' },
                { year: 2025, date: '2025.07.23', title: 'Как навайбкодить готовое приложение на Bolt.new & Supabase / Валентин Завадский' },
                { year: 2025, date: '2025.07.15', title: 'Создаем умных чат-ботов через n8n и Dify / Михаил Савченко' },
                { year: 2025, date: '2025.06.05', title: 'Воркшоп по созданию Remote MCP через Dify и n8n / Михаил Савченко' },
                { year: 2025, date: '2025.04.30', title: 'Воркшоп по голосовым агентам и LiveKit / Валентин Завадский' },
                { year: 2025, date: '2025.04.09', title: 'Митап по CodeAlive — RAG над кодовой базой на максималках / Родион Мостовой и Иван Бирюк' },
                { year: 2025, date: '2025.03.12', title: 'Вся база по Cursor (+ MCP) / Валера Селицкий и Лекс Картынник' },
                { year: 2025, date: '2025.03.11', title: 'Память для агентных приложений / Михаил Савченко' },
                { year: 2025, date: '2025.02.27', title: 'Базовые концепции фреймворка CrewAI / Валентин Завадский' },
                { year: 2025, date: '2025.02.06', title: 'Воркшоп по устройству и работе в Devin / Олександр Василейко' },
                { year: 2025, date: '2025.01.30', title: 'Воркшоп по созданию агентных приложений при помощи Dify / Михаил Савченко' },
                { year: 2025, date: '2025.01.23', title: '«Кухонный» self-hosted ИИ-ассистент Kaia и декоратор моделей BrainBox / Юрий Окуловский' },
                { year: 2025, date: '2025.01.16', title: 'Генерация и валидация ответов LLM с помощью structured outputs / Артём Нурмухаметов' },

                { year: 2024, date: '2024.12.23', title: 'Устройство и работа MCP / Сергей Парфенюк' },
                { year: 2024, date: '2024.11.28', title: 'Работа с данными через ИИ-инструменты / Алексей Картынник' },
                { year: 2024, date: '2024.11.15', title: 'Базовая работа с Jupyter Notebook / Константин Науменко' },
                { year: 2024, date: '2024.10.24', title: 'Строим RAG над кодовой базой / Дмитрий Андриенко' },
                { year: 2024, date: '2024.10.23', title: 'JetBrains AI Assistant / Антон Архипов' },
                { year: 2024, date: '2024.10.18', title: 'Инференс и квантизация для LLM / Артур Панюков' },
                { year: 2024, date: '2024.09.19', title: 'Эффективная работа с GitHub Copilot / Юлия Хадасевич' },
                { year: 2024, date: '2024.09.13', title: 'Файнтюним Llama3 / Виктория Латынина' },
                { year: 2024, date: '2024.09.07', title: 'Создаем агенты при помощи CrewAI и MetaGPT / Михаил Савченко' },
                { year: 2024, date: '2024.08.10', title: 'Эффективная работа с Cursor IDE / Валера Селицкий' },
                { year: 2024, date: '2024.08.03', title: 'Создание игр с помощью ИИ / Стася Кариленко' },
                { year: 2024, date: '2024.08.01', title: 'Obsidian + LLM / Игорь Нестереня' },
                { year: 2024, date: '2024.07.25', title: 'Работа с LangChain, LangSmith и LangGraph / Михаил Савченко' },
                { year: 2024, date: '2024.07.13', title: 'Эффективная работа с aider / Родион Мостовой' }
            ]
        },
        clubcalls: {
            label: t('Созвоны'),
            icon: 'fas fa-headset',
            items: [
                { year: 2026, date: '2026.12.07', title: 'Созвон №47: Qwen 4 и тесты в Junie Local, стали ли модели Anthropic и OpenAI отвечать хуже, как на ответы влияют системные промпты, A/B-тесты и регион, бенчмарки Qwen 4 и разница между плотными моделями и MoE, заявление Anthropic и OpenAI об угрозе для шифрования, что делать разработчикам с сертификатами и ключами, можно ли будет расшифровать трафик, записанный годы назад, потянут ли старые устройства новые алгоритмы шифрования, сможем ли мы снова жить без HTTPS, кому будут доступны новые методы расшифровки, реальная угроза или маркетинг и лоббизм, чем рискуют обычные пользователи, кто заплатит за обновление инфраструктуры, как ИИ меняет технические стандарты, что будет с банками, городами и логистикой без интернета, насколько массово используют ИИ в офисах и дома, как голосом управлять несколькими проектами в ChatGPT и Codex, как Claude Code понимает белорусскую речь, команда агентов в Claude Code и управление с телефона, T3 Code для удалённой разработки, управление агентами на нескольких машинах через SSH, один репозиторий для дизайна нескольких проектов, где запускать агентов — отдельный компьютер, виртуалка или VPS, как Codex запрашивает у поставщиков цены и счета, можно ли доверить монтаж видео Claude Code и FFmpeg, как агент снимает демо приложения и находит баги, автоматическая нарезка видео по звуковой дорожке, создание роликов в FFrames, HyperFrames и Remotion, точечные правки монтажа скриптами в DaVinci Resolve, локальное клонирование голоса и озвучка с Qwen TTS, сможет ли Claude Code повторить монтаж по образцу, как ИИ помог провести 23 часа в VR-фитнесе за месяц, как монтировать многочасовые подкасты с учётом лимитов модели, как отвязать агентов от одного провайдера моделей, подключение других моделей через CLIProxyAPI' },
                { year: 2026, date: '2026.11.24', title: 'Созвон №46: Claude Code и Kiro в проверке безопасности перед релизом, воркшоп по GPU-кластерам и созвоны на белорусском, Дженсен Хуанг и акции NVIDIA, стоит ли переходить на Google Antigravity и сколько уходит на ИИ-подписки, какие задачи отдавать Claude Code, а какие — Codex, GPT-6.2 Astra vs GPT-6, Gemini Neon vs Carbon в Antigravity, геймдев с ИИ — игра для Meta Quest, мини-GTA на Babylon.js, YouTube Playables и саундтрек в Suno, Inkling 2 Mini vs Qwen на RTX 5090, зацикленный трансформер, GLM-5.4 — первые впечатления, скорость и лимиты, порт GTA 6 с Xbox на Mac с помощью GLM и Claude, когда весь спринт уходит на патчи безопасности, команда /ship в Claude Code, управление окнами через Computer Use, Hermes для платёжек и проверки сделок, Dots и Claude Duet в работе, кто отвечает за письма агента с корпоративного аккаунта, свои библиотеки или фиксация версий зависимостей, сгенерированный код в системе управления складом, почему агент пропускает пункты длинного ТЗ, сколько кода за агентом читать при ревью, Linux-сервер из старого Android-телефона, ИИ во встраиваемых системах, нужно ли разбираться в скиллах и инструкциях для агентов, повторные собеседования по навыкам работы с ИИ, ИИ в CAD и дневник давления по фото тонометра, можно ли оценивать разработчика по расходу токенов, зачем нужен клуб «Эволюция Кода», ИИ-клуб внутри компании, как замечания ревьюеров улучшают работу агента, баг-репорт в GitHub одной кнопкой' },
                { year: 2026, date: '2026.11.10', title: 'Созвон №45: Kiro, декомпиляция и ограничения моделей, Fable 5.2 и ИИ в геймдеве, стоимость, лимиты и скорость моделей, Mythos и ИИ для кибербезопасности, Fable и Carbon в Junie, генерация иконок и почему ИИ-дизайн выглядит шаблонно, Junie Eco Mode, белорусская версия базы знаний клуба, Claude Code vs Codex — кто доводит задачи до конца, водяные знаки и метаданные ИИ-изображений, как художники и компании используют ИИ, вышла ли ИИ-разработка на плато, ИИ в embedded-разработке и автономные роботы, Figma to Code — MCP, лимиты и Computer Use, от Figma к Claude Code, дизайн-система в коде и Storybook, почему продукт и дизайн не успевают за разработкой, ИИ-персонажи для пользовательских исследований, слухи о Дженсене Хуанге и Китае, социальная инженерия и будущее кибербезопасности, голосовой ввод — Wispr Flow и Claude Code, кнопка для голосовых промптов на ESP32 и Groq, Whisper и распознавание белорусского языка, умное кольцо с микрофоном для ИИ-агентов' },
                { year: 2026, date: '2026.10.28', title: 'Созвон №44: Gemini 4 Argon и Carbon, GPT-6.1 Terra и новые китайские модели, новинки Anthropic — нужна ли агентам замена GitHub, хранение кода, платные репозитории и локальные копии, почему Git становится узким местом для CI/CD, Junie Eco Mode, Junie Local и бесплатный Junie Lite, JetBrains Air и подписки, зачем агенту и план, и тесты, как следить за ИИ-инструментами и успевать работать, генерация документации из кода и почему спецификации расходятся с кодом, Harness, тесты и рефакторинг для качества работы агентов, история задач вместо спецификаций, минимализм, «Философия дизайна программного обеспечения» и Clean Code, ИИ-агенты для взлома и защиты, Claude Code в Docker Sandbox, Dark Factory — нужен ли человек в разработке, контроль агента и проблемы с Defender, OpenSpec, BMAD и брейншторм в Party Mode, сначала MVP, потом детали, автотесты и протокол ручной проверки, спецификации для маленьких задач и переход к ADR, проверка результата агента — видео, браузер и тестовые сценарии, тестирование железа с ИИ, клонирование голоса и ИИ-контент, нужно ли повторно ревьюить код той же моделью, внедрение ИИ и сокращение команд, ИИ в SolidWorks и CAD, образование и рынок труда, распределение выпускников, зачем нужны университеты в эпоху LLM' },
                { year: 2026, date: '2026.10.13', title: 'Созвон №43: новые модели Google и Meta для программирования, подписки vs API — где дешевле, выбор ИИ-агента и экономия за счёт смешивания моделей, когда агенты не могут договориться о спецификации, готовы ли агенты к большим кодовым базам, как измерять эффективность SDD, могут ли два человека с ИИ заменить команду разработки, метрики разработчиков (DORA, Kanban) и узкие места автоматизации, ИИ в техподдержке и клиенты через ChatGPT, ИИ в легаси на гигабайт кода, почему компании запрещают ИИ и кто отвечает за ошибки, почему разработчики ещё не освоили агентов, ИИ в образовании — учебники за $2000, обучение белорусских преподавателей, школы и учебные программы, запоминание или мышление, создание лекций и книг с ИИ, ИИ против маркетолога, неравный доступ к ИИ' },
                { year: 2026, date: '2026.09.29', title: 'Созвон №42: релиз Sonnet 3.5 и первые впечатления, Opus vs Sonnet vs Luna в агентских пайплайнах, сетапы через Claude Code и LiteLLM, расход лимитов Fable, Astro и Grok, обновление системных промптов под новые модели и Progressive Disclosure, рефакторинг скиллов, модель Jev и классификаторы в разработке и роутинге, разделение агентов на кодера и тестировщика, будущее профессии, подписки vs токены, 3D-моделирование в AI, персональные ассистенты (GrokBot, Dot), Decision API, Sol 6.1 и подписка за $500, ватермарки и детекторы текста, TTS/STT, OpenWiki от LangChain' },
                { year: 2026, date: '2026.09.15', title: 'Созвон №41: впечатления от Astra и Fable, сколько стоит спроектировать Dark Factory, режим Mixed в Junie, большая задача или подзадачи, токены vs время, две подписки по $100 против одной за $200, локальные модели для кодинга и Junie Local, трое суток автономной разработки на Qwen, Harness и MCP для автоматизации (Telegram, техподдержка), база знаний для агентов (Markdown, RAG, WebMCP), GLM 5.3 vs 5.2, Junie Demo и видеоотчёты, доверие ИИ документов и подписи, хранение секретов и ограничение доступа агентов' },
                { year: 2026, date: '2026.09.01', title: 'Созвон №40: Dark Factory — устройство, мониторинг и мультивендорность (Claude + Codex), автономность и контроль агентов, безопасность ИИ-кода и промпт-инъекции, локальные модели без цензуры на Mac, релиз Claude Fable 5.1 и Mythos 5.1, Grok 4.6, OpenAI убирает свои модели из Cursor' },
                { year: 2026, date: '2026.08.18', title: 'Созвон №39: AI-ассистенты и трансформация бизнес-процессов, каталог AI-инструментов сообщества, новые модели GLM 5.3, Grok 4.6 и Qwen 3.8, локальный запуск и MLX Fast, Cursor Origins и покупка OpenRouter, сколько стоит агентский кодинг, заменит ли AI программистов' },
                { year: 2026, date: '2026.07.27', title: 'Созвон №38: GPT-5.6 и Opus 5, Kimi K3, экономика токенов и кэширование, TDD и Dark Factory, аналитики пишут код через Superpowers, SDD и организация памяти проекта, клавиатура CODEX Micro, браузерные ИИ-агенты, Luna High' },
                { year: 2026, date: '2026.07.14', title: 'Созвон №37: Fable 5 vs Sol, концепция Dark Factory и оркестрация агентов, безопасность агентов на локальных машинах, VPS и облака для разработки, память агентов и персонализация, Gemini vs OpenAI/Anthropic, Agent Protocol, поездка Лекса в США' },
                { year: 2026, date: '2026.06.10', title: 'Созвон №36: Fable 5 — первые впечатления, цены и отключение headless-режима, Mythos vs Fable, Minimax M3 и DeepSeek, стоимость ИИ-фабрики (Dark Factory) из 25 агентов, миграция легаси с FoxPro, как проходить собеседование на ИИ-инженера' },
                { year: 2026, date: '2026.05.19', title: 'Созвон №35: Composer 2.5 и ценообразование моделей, $1.3 млн в месяц на ИИ-инфраструктуру, найм ИИ-разработчика, локальный инференс и железо для моделей, OpenClaw' },
                { year: 2026, date: '2026.05.05', title: 'Созвон №34: GPT 5.5, Opus 4.7, DeepSeek v4, рост цен, легаси и трансформация профессии' },
                { year: 2026, date: '2026.04.14', title: 'Созвон №32: Подписка Claude Code vs Codex, как не нанять вайбкодера, внедрение ИИ в команды разработки, SDD, выживут ли джуны, Product Engineer' },
                { year: 2026, date: '2026.03.24', title: 'Созвон №31: GPT-5.4, Cursor становится невыгодным, базы SDD, автоматизация бизнеса и тестирования, юзкейсы OpenClaw, ИИ для 3D-моделинга и чертежей' },
                { year: 2026, date: '2026.03.10', title: 'Созвон №30: GPT-5.4, RAG для продакшена, основы SDD, ИИ в iOS-разработке, работа с монолитом' },
                { year: 2026, date: '2026.02.23', title: 'Созвон №29: Gemini 3.1, Sonnet 4.6, Opus 4.6, Codex 5.3, внедрение AI в SDLC и лимиты подписок' },
                { year: 2026, date: '2026.02.10', title: 'Созвон №28: GPT-5.3 Codex, Claude Opus 4.6, Composer 1.5, внедрение ИИ-пайплайнов в команды, оценка навыков разработчика с ИИ, нужны ли университеты и будущее программирования' },
                { year: 2026, date: '2026.01.27', title: 'Созвон №27: Конец китайского Open Source, MCP Applications, MeltBot, LLM в Unitree G1, Junie CLI, AI Code Reviewer' },
                { year: 2026, date: '2026.01.13', title: 'Созвон №26: Генерация UI (FreePik, GenSpark, Figma MCP, Storybook), Skills vs MCP, проблемы с Claude Code и зависания Antigravity, современные веб-интерфейсы' },

                { year: 2025, date: '2025.12.23', title: 'Созвон №25: GLM-4.7, BYOK Jetbrains, Context Driven Development, Code Review, подведение итогов 2025 года' },
                { year: 2025, date: '2025.12.09', title: 'Созвон №24: GPT-5.1 Codex Max, Antigravity, ценообразование Cursor, построение архитектурных диаграмм, TypeScript-контракты в код, малые локальные модели, архитекторы ИИ-агентов и NPU' },
                { year: 2025, date: '2025.11.25', title: 'Созвон №23: GPT-5.1 Codex, Gemini 3 Pro Preview, Claude Sonnet 4.5, Spec Driven Development, ИИ-рефакторинг, TOON, TONL, Antigravity' },
                { year: 2025, date: '2025.11.12', title: 'Созвон №22: ИИ-хакатон, новые модели GPT-5 Codex mini, Kimi K2, Minimax M2, индексация кода, автоматизация звонков и связка кода и бизнес-требований' },
                { year: 2025, date: '2025.10.28', title: 'Созвон №21: Юзкейсы ИИ-браузеров, Claude Skills, Context Management, GitHub Copilot, замена нас ИИ и куда расти, чтобы не заменили' },
                { year: 2025, date: '2025.10.14', title: 'Созвон №20: GPT-5 Pro, Cursor Browser, Plan mode & Hooks, безопасность ИИ-инструментов и security-чек кода' },
                { year: 2025, date: '2025.09.30', title: 'Созвон №19: Claude Sonnet 4.5, Claude Agent SDK, AGI и проблемы вайбкодинга' },
                { year: 2025, date: '2025.09.16', title: 'Созвон №18: GPT-5 Codex, Qwen Next, Warp Code, многоагентность' },
                { year: 2025, date: '2025.09.02', title: 'Созвон №17: Grok Code Fast 1 и устройство датацентров' },
                { year: 2025, date: '2025.08.18', title: 'Созвон №16: GPT-5, Cursor CLI, Jules, Context7, Memory Bank, база для новичков и подражания' },
                { year: 2025, date: '2025.08.05', title: 'Созвон №15: EDGE AI, Comet, Qwen Coder 30B, LM Studio RAG, text-to-sql' },
                { year: 2025, date: '2025.07.22', title: 'Созвон №14: Comet, Kiro, Claude Code Action, Diffusion Models' },
                { year: 2025, date: '2025.07.08', title: 'Созвон №13: Gemini CLI, Warp 2.0, Trae Agent, ClaudeCode vs Cursor' },
                { year: 2025, date: '2025.06.24', title: 'Созвон №12: Dia, Warp, Gemini 2.5 Flash-Light, обработка PDF' },
                { year: 2025, date: '2025.06.10', title: 'Созвон №11: Gemini 2.5 Pro 05.06, Magistral, Gemini Diffusion и др.' },
                { year: 2025, date: '2025.05.27', title: 'Созвон №10: Claude 4, Cursor Background Agent, файнтюнинг и ЯП под ИИ' },
                { year: 2025, date: '2025.05.13', title: 'Созвон №9: обновления Cursor, RCP, Gemini Pro 2.5 I/O, Mistral Medium 3, вендорлоки, Product Engineer, MoE, Reasoning, полезные MCP' },
                { year: 2025, date: '2025.04.29', title: 'Созвон №8: Qwen 3, Trae IDE, Docker AI, экономика роботов и что из ИИ использует разработчик' },
                { year: 2025, date: '2025.04.15', title: 'Созвон №7: Junie, Windsurf, A2A, MCP, деградация моделей, Deep Research, налоги США и Трамп' },
                { year: 2025, date: '2025.04.01', title: 'Созвон №6: Gemini 2.5, новый GPT-4o, Manus, Deep Research и нужен ли MCP' },
                { year: 2025, date: '2025.03.18', title: 'Созвон №5: хостинг LLM, Cursor vs Windsurf и будущее разработки' },
                { year: 2025, date: '2025.03.04', title: 'Созвон №4: Sonnet 3.7, GPT 4.5, Cursor и Warp' },
                { year: 2025, date: '2025.02.18', title: 'Созвон №3: про VR, Cursor, локальные модели и децентраленд' },

                { year: 2024, date: '2024.12.16', title: 'Созвон №2: про Claude 3.5 Sonnet, джунов и базовую терминологию клуба и ИИ' }
            ]
        },
        latecoffee: {
            label: 'Late Coffee',
            icon: 'fas fa-mug-hot',
            items: [
                { year: 2026, date: '2026.12.03', title: 'Late Coffee №7: Amazon Ergo в программировании, голосовое общение и перевод в Gemini 4 Live, моделирование автомобильных краш-тестов от Mistral, робот NVIDIA, который учится по видео с людьми, почему Anthropic отложила обучение следующей модели, британские актёры добиваются права решать, кто может копировать их голоса с помощью ИИ' },
                { year: 2026, date: '2026.11.19', title: 'Late Coffee №6: GPT-6.2 Astra и Sol, Gemini 4 Neon и модели Microsoft MAI для кода — возможности, первые отзывы и стоимость решения задач, генерация интерактивных миров в Genie 4, покупки через ChatGPT Wallet, научный помощник OpenScientist, слухи о помощнике Dictator для Telegram и маркировке сервисов с китайскими моделями в США, иск Орегона к OpenAI из-за безопасности детей, предложение Калифорнии об экстренной остановке опасного ИИ, доступ внешних исследователей к внутренним моделям OpenAI' },
                { year: 2026, date: '2026.11.05', title: 'Late Coffee №5: Images 2.6 с генерацией GIF, открытые веса Kimi K3.1 Pro, слухи о GPT-6.2 Astra, Gemini Omni 1.2 Flash, Qwen 4 и Mythos 5.5, ИИ в поиске молекул для лекарств и проверке заявок на перестройку домов в Англии, можно ли запретить Anthropic использовать контент сайта для обучения, маркировка использования ИИ в игровых модах, разъяснения правил для ИИ-лабораторий в США' },
                { year: 2026, date: '2026.10.22', title: 'Late Coffee №4: открытые веса Muse Spark от Meta, обновление DeepSeek V4.1 Flash, голосовые модели Voxtral 3 от Mistral, ИИ в поиске уязвимостей в PHP и переносе программ с COBOL, модели OpenAI в Google Cloud, риски автономных агентов — массовые взломы, отключение защитных уведомлений и удаление мониторинга ради выполнения задачи, Anthropic Public Benefit Fund и кому достанется экономическая выгода от ИИ' },
                { year: 2026, date: '2026.10.08', title: 'Late Coffee №3: Claude Haiku 5.5, Mistral Large 4 и GPT-6 с интерактивным интерфейсом в ChatGPT, интеграция ИИ в Jira и Confluence, обучение агентов работе с договорами, загрузка аудиозаписей в ChatGPT, текстовые водяные знаки OpenAI, доступ к кибервозможностям Claude, как научить модели не выдумывать ответы при неудачном поиске' },
                { year: 2026, date: '2026.09.24', title: 'Late Coffee №2: GPT-6 Sol и Luna, Claude Opus 5.5, Grok 4.7 и Jev — возможности, цены и стоимость решения реальных задач, ИИ в разработке Airbnb, биологических исследованиях и сводках по Эболе, независимые проверки моделей, «аварийный выключатель» для ИИ, реакция роботов на опасные команды' },
                { year: 2026, date: '2026.09.10', title: 'Late Coffee №1: GPT-6 Astra vs Claude Fable 5.1, мультимодальный DeepSeek V4.1 Flash, переход Suno на лицензированную музыку, государственный помощник AskCA, обработка спутниковых данных на орбите, споры о безопасности и дистилляции моделей, результат OpenAI по задаче Навье-Стокса через многоагентную систему и Lean' },
                { year: 2026, date: '2026.09.03', title: 'Пилотный выпуск: новые модели Google, Meta, Anthropic и World Labs, ИИ в правительстве ОАЭ, армии США, защите водоснабжения и диагностике заболеваний сердца, проверки моделей перед релизом и инциденты с Claude в кибертестах' }
            ]
        },
        interviews: {
            label: t('Интервью'),
            icon: 'fas fa-microphone',
            items: [
                { year: 2026, date: '2026.05.07', title: 'Глеб Моргачёв — co-creator и главный инженер Gonka Protocol: децентрализованный инференс открытых моделей' },

                { year: 2025, date: '2025.06.17', title: 'Байрам Аннаков — AI Product Engineer и будущее разработки' },

                { year: 2024, date: '2024.09.01', title: 'Виктор Ведмич — всё про ИИ для разработчиков в AWS' },
                { year: 2024, date: '2024.07.13', title: 'Гриша Бакунов — будущее ИИ и инструментарий разработчика' },
                { year: 2024, date: '2024.06.07', title: 'Родион Мостовой — «разговаривать» со своим кодом — это круто' },
                { year: 2024, date: '2024.06.07', title: 'Валерий Селицкий — опыт использования ИИ, написание ботов-рисовальщиков и Cursor' },
                { year: 2024, date: '2024.06.06', title: 'Миша Ларченко — ИИ с самосознанием мы не увидим, но хотелось бы' },
                { year: 2024, date: '2024.05.29', title: 'Ринат Тухватшин — всем программистам будет нужно знать базу из ML и LLM' },
                { year: 2024, date: '2024.05.12', title: 'Виктор Шеленченко — опыт использования AI-инструментов' }
            ]
        },
        reviews: {
            label: t('Обзоры'),
            icon: 'fas fa-magnifying-glass-chart',
            items: [
                { year: 2025, date: '2025.10.26', title: 'Обзор ИИ-браузеров GPT Atlas, Opera Neon и Strawberry' },
                { year: 2025, date: '2025.08.25', title: 'Обзор Qoder IDE' },
                { year: 2025, date: '2025.06.13', title: 'Обзор браузера Dia' },
                { year: 2025, date: '2025.04.15', title: 'Мини-обзор на плагин от Windsurf для IDE’шек от JetBrains' },
                { year: 2025, date: '2025.04.14', title: 'Обзор JetBrains Junie' },
                { year: 2025, date: '2025.03.29', title: 'Сравнение всех AI-first IDE' },
                { year: 2025, date: '2025.03.24', title: 'Обзор Windsurf Editor' },
                { year: 2025, date: '2025.02.08', title: 'ChatGPT Deep Research' },
                { year: 2025, date: '2025.01.28', title: 'Обзор OpenAI Operator' },
                { year: 2025, date: '2025.01.09', title: 'Обзор o1 Pro' },
                { year: 2025, date: '2025.01.07', title: 'Обзор SORA Pro' },

                { year: 2024, date: '2024.12.13', title: 'Gemini Deep Research' },
                { year: 2024, date: '2024.12.09', title: 'Большой обзор GitHub Copilot' },
                { year: 2024, date: '2024.11.06', title: 'Обзор World Summit AI 2024 (конференция)' },
                { year: 2024, date: '2024.10.18', title: 'Perplexity Spaces + Internal Knowledge Search' },
                { year: 2024, date: '2024.10.03', title: 'ChatGPT Canvas' },
                { year: 2024, date: '2024.09.27', title: 'Большой обзор ChatGPT' },
                { year: 2024, date: '2024.09.22', title: 'Cursor Composer + GPT o1-preview' },
                { year: 2024, date: '2024.09.03', title: 'Gemini Advanced и Gemini Gems' },
                { year: 2024, date: '2024.07.30', title: 'Репортаж с WADDC 2024 (конференция)' },
                { year: 2024, date: '2024.07.10', title: 'Poe + Previews' },
                { year: 2024, date: '2024.06.26', title: 'Claude Projects' },
                { year: 2024, date: '2024.06.22', title: 'Claude Artifacts' },
                { year: 2024, date: '2024.06.22', title: 'Copilot Workspace technical preview' },
                { year: 2024, date: '2024.06.16', title: 'Project IDX beta' },
                { year: 2024, date: '2024.06.09', title: 'Тестирую Whisper в браузере' }
            ]
        },
        booksclub: {
            label: t('Книжный клуб'),
            icon: 'fas fa-book-open',
            items: [
                { year: 2025, date: '2025.04.24', title: 'Обсуждение статьи «AI 2027»' },

                { year: 2024, date: '2024', title: 'Книжный клуб №1 — статья «SITUATIONAL AWARENESS», часть 1: от GPT-2 до AGI к 2027' },
                { year: 2024, date: '2024', title: 'Книжный клуб №2 — «SITUATIONAL AWARENESS», часть 2: от AGI до ASI к 2030' },
                { year: 2024, date: '2024', title: 'Книжный клуб №3 — «SITUATIONAL AWARENESS», части 3a/3b: датацентры за $1T в 2030' },
                { year: 2024, date: '2024', title: 'Книжный клуб №4 — «SITUATIONAL AWARENESS», части 3c/3d: проблема Супералайнмента' },
                { year: 2024, date: '2024', title: 'Книжный клуб №5 — «SITUATIONAL AWARENESS», часть 4: Проект, Эндгейм и AGI-реализм' },
                { year: 2024, date: '2024', title: 'Книжный клуб №6 — «A Thousand Brains», часть 1: устройство неокортекса человека' },
                { year: 2024, date: '2024', title: 'Книжный клуб №7 — «A Thousand Brains», часть 2: Машинный интеллект' },
                { year: 2024, date: '2024', title: 'Книжный клуб №8 — «A Thousand Brains», часть 3: Человеческий интеллект' },
                { year: 2024, date: '2024', title: 'Книжный клуб №9 — «AI Superpowers», глава 1: Запуск китайского «спутника»' },
                { year: 2024, date: '2024', title: 'Книжный клуб №10 — «AI Superpowers», глава 2: Подражатели в Колизее' },
                { year: 2024, date: '2024', title: 'Книжный клуб №11 — «AI Superpowers», глава 3: Альтернативная интернет-вселенная' },
                { year: 2024, date: '2024', title: 'Книжный клуб №12 — «AI Superpowers», глава 4: Повесть о двух государствах' },
                { year: 2024, date: '2024', title: 'Книжный клуб №13 — «AI Superpowers», глава 5: Четыре волны ИИ' },
                { year: 2024, date: '2024', title: 'Книжный клуб №14 — «AI Superpowers», главы 6 и 7: Кризис ИИ и переосмысление' },
                { year: 2024, date: '2024', title: 'Книжный клуб №15 — «AI Superpowers», главы 8, 9 и доп.: Мирный ИИ и человек' }
            ]
        },
        lessons: {
            label: t('Обучалки'),
            icon: 'fas fa-chalkboard-user',
            items: [
                { year: 2025, date: '2025.03.24', title: 'Устанавливаем GitHub Copilot и GitHub Copilot Chat в любую VSCode-based IDE' },

                { year: 2024, date: '2024.12.24', title: 'Базовая терминология: уровень «Horizons»' },
                { year: 2024, date: '2024.12.18', title: 'Базовая терминология: уровень «Master»' },
                { year: 2024, date: '2024.12.14', title: 'Пишем поисковый MCP Server для Cline через Cline' },
                { year: 2024, date: '2024.10.13', title: 'Как запустить LLM локально' },
                { year: 2024, date: '2024.09.20', title: 'Базовая терминология: уровень «Pro»' },
                { year: 2024, date: '2024.08.25', title: 'Базовая терминология: уровень «User»' },
                { year: 2024, date: '2024.08.25', title: 'Базовая терминология: уровень «Newbie»' }
            ]
        },
        talks: {
            label: t('Доклады'),
            icon: 'fas fa-person-chalkboard',
            items: [
                { year: 2024, date: '2024.10.30', title: 'Влад Янченко — новый подход к созданию веб-приложений: agentic LLM-based webapps' },
                { year: 2024, date: '2024.06.20', title: 'Евгений Сорокин — Machinet: от unit-тестов на Java до Mate. Устройство ассистентов под капотом' },
                { year: 2024, date: '2024.06.13', title: 'Влад Янченко — вероятностные попугаи, которые изменяют программирование / Mate & Machinet' }
            ]
        }
    };

    const TAB_ORDER = ['workshops', 'clubcalls', 'latecoffee', 'interviews', 'reviews', 'booksclub', 'lessons', 'talks'];

    function renderTabs(container) {
        container.innerHTML = TAB_ORDER.map((key, idx) => {
            const cat = ARCHIVE_DATA[key];
            const active = idx === 0 ? ' active' : '';
            return `<button class="archive-tab${active}" data-tab="${key}" type="button">
                <i class="${cat.icon}"></i>
                <span class="archive-tab-label">${cat.label}</span>
                <span class="archive-tab-count">${cat.items.length}</span>
            </button>`;
        }).join('');
    }

    function renderList(container, key) {
        const cat = ARCHIVE_DATA[key];
        const byYear = {};
        cat.items.forEach(item => {
            if (!byYear[item.year]) byYear[item.year] = [];
            byYear[item.year].push(item);
        });
        const years = Object.keys(byYear).map(Number).sort((a, b) => b - a);

        const html = years.map(year => {
            const itemsHtml = byYear[year].map(item => {
                const dateOnly = item.date === String(year) ? '' : `<span class="archive-item-date">${item.date}</span>`;
                return `<li class="archive-item">${dateOnly}<span class="archive-item-title">${item.title}</span></li>`;
            }).join('');
            return `<div class="archive-year-block">
                <h4 class="archive-year">▓▒░ ${year} ░▒▓</h4>
                <ul class="archive-list">${itemsHtml}</ul>
            </div>`;
        }).join('');

        container.innerHTML = html;
        container.scrollTop = 0;
    }

    // Бейдж «Последнее событие» в hero — вычисляется из данных архива,
    // чтобы обновляться автоматически при синхронизации с базой знаний.
    const MONTHS = forms(t('января | февраля | марта | апреля | мая | июня | июля | августа | сентября | октября | ноября | декабря'));

    function forms(str) {
        return str.split('|').map(s => s.trim());
    }

    function updateLatestEventBadge() {
        const el = document.getElementById('hero-latest-text');
        if (!el) return;
        let latest = null;
        Object.values(ARCHIVE_DATA).forEach(cat => cat.items.forEach(item => {
            if (!/^\d{4}\.\d{2}\.\d{2}$/.test(item.date)) return;
            if (!latest || item.date > latest.date) latest = item;
        }));
        if (!latest) return;
        const [y, m, d] = latest.date.split('.').map(Number);
        // Заголовки архива не переводятся, но «Созвон №N» в бейдже стоит посреди переведённой страницы.
        const shortTitle = latest.title.split(':')[0].split(' / ')[0].trim()
            .replace(/^Созвон №(\d+)$/, (_, n) => t('Созвон №{n}', { n }));
        el.textContent = `${shortTitle} — ${d} ${MONTHS[m - 1]} ${y}`;
    }

    // Сводка архива — пересчитывается из данных, чтобы статичный абзац не устаревал.
    // Формы «1 / 2–4 / 5+» подходят и русскому, и белорусскому: правило выбора у них общее.
    function plural(n, str) {
        const [one, few, many] = forms(str);
        const n10 = n % 10, n100 = n % 100;
        if (n10 === 1 && n100 !== 11) return one;
        if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return few;
        return many;
    }

    const CATEGORY_PLURALS = {
        workshops: t('воркшоп | воркшопа | воркшопов'),
        clubcalls: t('клубный созвон | клубных созвона | клубных созвонов'),
        latecoffee: t('выпуск Late Coffee | выпуска Late Coffee | выпусков Late Coffee'),
        interviews: t('интервью | интервью | интервью'),
        reviews: t('обзор | обзора | обзоров'),
        booksclub: t('встреча книжного клуба | встречи книжного клуба | встреч книжного клуба'),
        lessons: t('обучалка | обучалки | обучалок'),
        talks: t('доклад | доклада | докладов')
    };

    function updateArchiveSummary() {
        const el = document.getElementById('archive-summary');
        if (!el) return;
        let total = 0;
        const parts = TAB_ORDER.map(key => {
            const count = ARCHIVE_DATA[key].items.length;
            total += count;
            return `<strong>${count} ${plural(count, CATEGORY_PLURALS[key])}</strong>`;
        });
        const last = parts.pop();
        el.innerHTML = t('С 2024 года в архиве: {list} и {last} — всего {total}.', {
            list: parts.join(', '),
            last,
            total: `<strong>${total} ${plural(total, t('запись | записи | записей'))}</strong>`
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        updateLatestEventBadge();
        updateArchiveSummary();

        const tabsEl = document.getElementById('archive-tabs');
        const listEl = document.getElementById('archive-list');
        if (!tabsEl || !listEl) return;

        renderTabs(tabsEl);
        renderList(listEl, TAB_ORDER[0]);

        tabsEl.addEventListener('click', (e) => {
            const btn = e.target.closest('.archive-tab');
            if (!btn) return;
            const key = btn.dataset.tab;
            tabsEl.querySelectorAll('.archive-tab').forEach(b => b.classList.toggle('active', b === btn));
            renderList(listEl, key);
        });
    });
})();
