# SilentR
SilentR C2 Framework

Language / Язык

  - English Version
  - Русская версия

English Version

SilentR is an experimental Command and Control (C2) framework prototype written
in TypeScript and Node.js. It demonstrates the fundamental concepts of
asynchronous host management, cross-platform process execution, and stealth
transport design.

⚙️ Architectural Core

The project is built on strict software engineering principles:

1.  Zero-Dependency Agent: The agent (src/agent.ts) runs on native Node.js
    standard libraries (http, child_process, fs, os, path). It requires no local
    compilation or external packages, minimizing its footprint.
2.  Asynchronous Polling (Beaconing): The agent communicates using a pull-based
    HTTP mechanism (default interval: 3 seconds) instead of keeping an active
    persistent TCP stream open, mimicking real-world stealth agent behavior.
3.  Robust Data Serialization: All complex data exchanges (files, screenshots)
    are encapsulated in Base64-encoded strings inside JSON payloads, keeping the
    transport layer reliable and simple.

🛠️ Key Features

  - Interactive CLI Shell: Multi-session command-line interface with immediate
    session pivoting (interact <agentId>).
  - Cross-Platform Execution: Automatically adjusts command-line parameters
    based on the target OS (Windows, macOS, Linux).
  - Native Screengrabber: Captures screenshots using native platform drawing
    APIs (PowerShell on Windows, screencapture on macOS, standard X11 utilities
    on Linux).
  - Asynchronous Keylogger: Pure PowerShell-based keystroke auditor for Windows
    platforms that works by dynamically accessing User32 APIs without requiring
    local drivers or complex external setups.
  - Execution Persistence: Automated persistence mechanisms using OS-specific
    methods (HKCU Run Keys for Windows, LaunchAgents for macOS, Crontab for
    Linux).

🚀 Quick Start

1. Setup Environment

Clone the repository and install the runtime tools:

# Install development runner
npm install

2. Start the Control Server

Run the interactive C2 console:

npm run server

3. Run the Agent

Run the agent in another terminal or target system:

npm run agent

🎮 Operation Console Guide

Once the agent connects, you will see a check-in alert. Use the CLI commands
below to interact:

# Global Commands
SilentR > help                     # Display global help menu
SilentR > agents                   # List all active check-ins
SilentR > interact <agentId>       # Pivot inside an agent session

# Active Session Commands (After selecting an agent)
SilentR (agent:xxxx) > whoami      # Get running user context
SilentR (agent:xxxx) > hostname    # Get device network name
SilentR (agent:xxxx) > shell <cmd> # Run custom shell commands
SilentR (agent:xxxx) > screenshot  # Take a live screenshot
SilentR (agent:xxxx) > keylogger start # Start recording key presses (Windows)
SilentR (agent:xxxx) > keylogger dump  # Extract captured keystrokes
SilentR (agent:xxxx) > keylogger stop  # Decommission the keylogger
SilentR (agent:xxxx) > persistence # Inject agent into system startup
SilentR (agent:xxxx) > exit        # Self-terminate the remote agent process

Русская версия

SilentR — это экспериментальный прототип системы удаленного администрирования
(C2), написанный на TypeScript и Node.js. Проект наглядно демонстрирует
фундаментальные концепции асинхронного управления хостами,
кроссплатформенного выполнения процессов и проектирования скрытых
каналов связи.

⚙️ Архитектурное ядро

Проект разработан в соответствии со строгими стандартами системного
программирования:

1.  Агент без внешних зависимостей (Zero-Dependency): Агент (src/agent.ts)
    работает исключительно на встроенных библиотеках Node.js (http,
    child_process, fs, os, path). Ему не нужны внешние библиотеки, что
    гарантирует мгновенный запуск.
2.  Асинхронный опрос (Beaconing): Агент общается с сервером по схеме
    периодических запросов (по умолчанию — каждые 3 секунды),
    маскируясь под обычный веб-трафик и избегая постоянных открытых
    TCP-соединений.
3.  Надежная сериализация данных: Бинарные файлы и скриншоты кодируются в Base64
    и передаются внутри стандартных JSON-пакетов, что упрощает сетевое
    взаимодействие.

🛠️ Основные возможности

  - Интерактивный CLI-интерфейс: Консоль управления сервером с удобным
    переключением между сессиями (interact <agentId>).
  - Кроссплатформенное выполнение: Автоматическая адаптация под выполняемую
    среду (Windows, macOS, Linux).
  - Захват экрана (Screenshot): Снятие скриншотов без сторонних библиотек
    (использует API System.Drawing через PowerShell на Windows, утилиту
    screencapture на macOS и системные утилиты на Linux).
  - Асинхронный кейлоггер: Захват нажатий клавиш для ОС Windows с использованием
    вызовов Win32 API напрямую из фонового процесса PowerShell (без установки
    сторонних драйверов).
  - Закрепление в системе (Persistence): Автоматическое прописывание в
    автозапуск индивидуально под каждую ОС (Реестр для Windows,
    LaunchAgents для macOS, задачи Cron для Linux).

🚀 Быстрый запуск

1. Подготовка окружения

Клонируйте проект и установите инструменты для запуска:

# Установка необходимых утилит для выполнения TS-кода
npm install

2. Запуск управляющего сервера

Запустите интерактивную C2-консоль:

npm run server

3. Запуск агента (импланта)

Запустите агент на целевой машине или в соседнем окне терминала для теста:

npm run agent

🎮 Инструкция по работе с консолью

После успешного подключения агента в консоли сервера появится уведомление.
Используйте следующие команды для взаимодействия:

# Глобальные команды сервера
SilentR > help                     # Вывести справку по командам сервера
SilentR > agents                   # Список всех активных агентов в сети
SilentR > interact <agentId>       # Начать сессию управления конкретным агентом

# Команды внутри сессии управления агентом
SilentR (agent:xxxx) > whoami      # Узнать имя пользователя на удаленном ПК
SilentR (agent:xxxx) > hostname    # Узнать имя компьютера в сети
SilentR (agent:xxxx) > shell <cmd> # Выполнить произвольную команду в ОС
SilentR (agent:xxxx) > screenshot  # Сделать и скачать скриншот экрана
SilentR (agent:xxxx) > keylogger start # Начать запись нажатий клавиш (Windows)
SilentR (agent:xxxx) > keylogger dump  # Выгрузить накопленные логи кейлоггера
SilentR (agent:xxxx) > keylogger stop  # Отключить фоновый процесс кейлоггера
SilentR (agent:xxxx) > persistence # Установить автозагрузку агента в системе
SilentR (agent:xxxx) > exit        # Завершить процесс агента на удаленном ПК

⚖️ Disclaimer / Дисклеймер

EN: This tool is created for educational and authorized research purposes only.
Developing, running, or analyzing potential malware or administration utilities
without strict written authorization on non-owned environments is highly
prohibited.

RU: Этот инструмент создан исключительно в образовательных целях и для
легитимных демонстраций в рамках аудита безопасности. Использование
данного программного обеспечения на компьютерах, не принадлежащих вам, без
предварительного письменного согласия владельца строго запрещено.
