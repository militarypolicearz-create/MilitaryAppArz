const TSR_PRAISE_LEVELS = {
    '1': {
        title: 'Лёгкое — 1 похвала',
        tasks: [
            'Изготовить 125 материалов на заводе тюрьмы',
            'Провести 10 пеших патрулей',
            'Принять КОП',
            'Перенести 2 ящика в фуру на МП «Битва за Завод»',
            'Перевезти 20 ящиков с ингредиентами на фуре',
            'Сделать поставки на фуре в полицейский департамент (20 ящиков)',
            'РП ситуация с любым заключённым',
            'Провести тренировку на базе',
            'Провести РП ситуацию с составом',
            'Провести мероприятие составу с денежным призом от 2 млн',
            'Принять участие в МП «Битва за Завод»',
            'Провести 5 собеседований [для лидера/заместителей] или помощь на собеседований лидер/заму',
            'Организация работы склада',
            'Организация поставок боеприпасов'
        ]
    },
    '2': {
        title: 'Среднее — 2 похвалы',
        tasks: [
            'Сделать 1 скриншот-ситуацию (минимум 3 скрина и 8 отыгровок на скрине)',
            'Изготовить 250 материалов на заводе тюрьмы',
            'Сделать поставки на фуре в полицейский департамент (40 ящиков)',
            '1 патруль на дроне',
            'Перевезти 40 ящиков с ингредиентами на фуре',
            'Перенести 4 ящика в фуру на МП «Битва за Завод»',
            'Провести мероприятие составу с денежным призом более 5 млн',
            'Провести составу выездную тренировку',
            'Провести 8 собеседований [для лидера/заместителей] или помощь на собеседований лидер/заму',
            'Участие в ГРП или же ГМП'
        ]
    },
    '3': {
        title: 'Тяжело — 3 похвалы',
        tasks: [
            'Сделать 2 скриншот-ситуации (минимум 3 скрина и 8 отыгровок на скрине)',
            'Изготовить 400 материалов на заводе тюрьмы',
            'Сделать поставки на фуре в полицейский департамент (60 ящиков)',
            '2 патруля на дроне',
            'Перевезти 60 ящиков с ингредиентами на фуре',
            'Перенести 6 ящика в фуру на МП «Битва за Завод»',
            'Провести мероприятие составу с денежным призом более 25 млн',
            'Провести 12 собеседований [для лидера/заместителей] или помощь на собеседований лидер/заму'
        ]
    },
    '4': {
        title: 'Максимальная — 4 похвалы',
        tasks: [
            'Сделать 3 скриншот-ситуации (минимум 3 скрина и 8 отыгровок на скрине)',
            'Сделать поставки на фуре в полицейский департамент (80 ящиков)',
            '3 патруля на дроне',
            'Перевезти 80 ящиков с ингредиентами на фуре',
            'Перенести 8 ящиков в фуру на МП «Битва за Завод»',
            'Провести мероприятие составу с денежным призом более 85 млн',
            'Организация ГРП или ГМП',
            'Провести 16 собеседований [для лидера/заместителей] или помощь на собеседований лидер/заму'
        ]
    }
};

function renderTSRPraise() {
    if (typeof hideAllMainAreas === 'function') hideAllMainAreas();
    if (typeof showMainArea === 'function') showMainArea('tsrArea');
    if (typeof setBreadcrumbPath === 'function') {
        setBreadcrumbPath(['Главная', 'Тюрьма Строгого Режима', 'Похвала']);
    }
    if (typeof hideWarningBanner === 'function') hideWarningBanner();

    const area = document.getElementById('tsrArea');
    if (!area) return;

    const currentName = (currentUser && currentUser.username) ? currentUser.username : '';

    area.innerHTML = `
        <div class="tsr59-container">
            <div class="tsr59-header">
                <h2 class="tsr59-header__title">Прошение о похвале</h2>
                <div class="tsr59-header__subtitle">Выберите уровень задания, затем отметьте нужные пункты из выпадающего списка и прикрепите ссылки</div>
            </div>

            <div class="tsr59-form">
                <div class="tsr59-row">
                    <div class="tsr59-field">
                        <label>Ваше имя</label>
                        <input type="text" id="tsrPraise_name" value="${escapeHtml(currentName)}" placeholder="Имя_Фамилия">
                    </div>
                    <div class="tsr59-field">
                        <label>Выберите уровень задания</label>
                        <select id="tsrPraise_level">
                            <option value="1">Лёгкое — 1 похвала</option>
                            <option value="2">Среднее — 2 похвалы</option>
                            <option value="3">Тяжело — 3 похвалы</option>
                            <option value="4">Максимальная — 4 похвалы</option>
                        </select>
                    </div>
                </div>

                <div class="tsr59-row">
                    <div class="tsr59-field" style="grid-column: 1 / -1;">
                        <label>Ссылка на пакет документов (паспорт / members / jobprogress)</label>
                        <input type="text" id="tsrPraise_docs_link" placeholder="https://imgur.com/a/...">
                    </div>
                </div>

                <div class="tsr59-section-title">Выполненные задания</div>

                <div class="tsr59-dropdown" id="tsrPraiseDropdown">
                    <button type="button" class="tsr59-dropdown__btn" id="tsrPraiseDropdownBtn">
                        <span>Выберите задание из списка...</span>
                        <span class="tsr59-dropdown__arrow">▾</span>
                    </button>
                    <div class="tsr59-dropdown__menu" id="tsrPraiseDropdownMenu"></div>
                </div>

                <div id="tsrPraiseSelected" class="tsr59-selected-list"></div>

                <div class="tsr59-row">
                    <div class="tsr59-field">
                        <label>Дата</label>
                        <input type="text" id="tsrPraise_date" value="${tsrReportToday()}" placeholder="ДД.ММ.ГГ">
                    </div>
                    <div class="tsr59-field">
                        <label>Подпись</label>
                        <input type="text" id="tsrPraise_signature" value="${getInitials(currentName) || 'JK'}" placeholder="JK">
                    </div>
                </div>

                <div class="tsr-actions">
                    <button class="tsr-btn-primary" id="tsrPraiseGenerateBtn">Сгенерировать отчёт</button>
                    <button class="btn ghost" id="tsrPraiseClearBtn">Очистить</button>
                </div>
            </div>

            <div class="tsr-result" id="tsrPraiseResult" style="display: none; margin-top: 20px;">
                <div class="tsr-result__header">
                    <h3>Готовый код отчёта</h3>
                    <div style="display: flex; gap: 0.625rem;">
                        <button class="btn small" id="tsrPraiseCopyBtn">Скопировать</button>
                        <button class="btn small ghost" id="tsrPraiseDownloadBtn">Скачать .txt</button>
                    </div>
                </div>
                <pre class="tsr-result__code" id="tsrPraiseCode"></pre>
            </div>
        </div>
    `;

    initTSRPraise();
}

function initTSRPraise() {
    const levelSelect = document.getElementById('tsrPraise_level');
    const dropdownBtn = document.getElementById('tsrPraiseDropdownBtn');
    const dropdownMenu = document.getElementById('tsrPraiseDropdownMenu');
    const dropdownWrap = document.getElementById('tsrPraiseDropdown');
    const selectedContainer = document.getElementById('tsrPraiseSelected');

    let selectedTasks = [];

    function closeDropdown() {
        dropdownWrap.classList.remove('open');
        dropdownMenu.innerHTML = '';
    }

    function openDropdown() {
        const level = levelSelect.value;
        const data = TSR_PRAISE_LEVELS[level];
        if (!data) return;

        dropdownMenu.innerHTML = data.tasks.map((task) => `
            <div class="tsr59-dropdown__item" data-task="${escapeHtml(task)}">
                ${escapeHtml(task)}
            </div>
        `).join('');

        dropdownMenu.querySelectorAll('.tsr59-dropdown__item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                const taskText = item.dataset.task;
                addTask(taskText);
                closeDropdown();
            });
        });

        dropdownWrap.classList.add('open');
    }

    function addTask(taskText) {
        if (selectedTasks.includes(taskText)) {
            showMessage('Этот пункт уже добавлен', 'info');
            return;
        }
        selectedTasks.push(taskText);
        renderSelectedTasks();
    }

    function removeTask(index) {
        selectedTasks.splice(index, 1);
        renderSelectedTasks();
    }

    function renderSelectedTasks() {
        if (selectedTasks.length === 0) {
            selectedContainer.innerHTML = `<div style="color: var(--text-muted); font-size: 0.85em; padding: 8px 0;">Пока ничего не выбрано</div>`;
            return;
        }

        selectedContainer.innerHTML = selectedTasks.map((task, idx) => `
            <div class="tsr59-check-card" data-task="${escapeHtml(task)}">
                <div class="tsr59-check-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                    <div class="tsr59-check-text">${escapeHtml(task)}</div>
                    <button type="button" class="btn small ghost tsr59-remove-selected-btn" data-idx="${idx}">✕</button>
                </div>
                <div class="tsr59-links-wrap" data-item="${escapeHtml(task)}">
                    <div class="tsr59-link-row">
                        <input type="url" class="tsr59-proof-link" placeholder="Ссылка на доказательство (https://...)">
                    </div>
                    <button type="button" class="tsr59-add-link-btn">+ Добавить ссылку</button>
                </div>
            </div>
        `).join('');

        selectedContainer.querySelectorAll('.tsr59-remove-selected-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                removeTask(parseInt(btn.dataset.idx));
            });
        });

        selectedContainer.querySelectorAll('.tsr59-add-link-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const wrap = e.target.closest('.tsr59-links-wrap');
                const newRow = document.createElement('div');
                newRow.className = 'tsr59-link-row';
                newRow.innerHTML = `
                    <input type="url" class="tsr59-proof-link" placeholder="Ссылка на доказательство (https://...)">
                    <button type="button" class="tsr59-remove-link-btn" title="Удалить">✕</button>
                `;
                wrap.insertBefore(newRow, e.target);

                newRow.querySelector('.tsr59-remove-link-btn').addEventListener('click', (e) => {
                    e.preventDefault();
                    newRow.remove();
                });
            });
        });
    }

    dropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (dropdownWrap.classList.contains('open')) {
            closeDropdown();
        } else {
            openDropdown();
        }
    });

    document.addEventListener('click', (e) => {
        if (!dropdownWrap.contains(e.target)) {
            closeDropdown();
        }
    });

    levelSelect.addEventListener('change', () => {
        selectedTasks = [];
        renderSelectedTasks();
        closeDropdown();
    });

    renderSelectedTasks();

    document.getElementById('tsrPraiseGenerateBtn').addEventListener('click', generateTSRPraiseReport);
    document.getElementById('tsrPraiseClearBtn').addEventListener('click', () => renderTSRPraise());

    document.getElementById('tsrPraiseCopyBtn').addEventListener('click', () => {
        const code = document.getElementById('tsrPraiseCode').textContent;
        navigator.clipboard.writeText(code).then(() => showMessage('Скопировано!', 'success'));
    });

    document.getElementById('tsrPraiseDownloadBtn').addEventListener('click', () => {
        const code = document.getElementById('tsrPraiseCode').textContent;
        const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
        saveAs(blob, `похвала_${new Date().toISOString().slice(0, 10)}.txt`);
    });
}

function generateTSRPraiseReport() {
    const name = document.getElementById('tsrPraise_name').value.trim() || 'Имя_Фамилия';
    const docsLink = document.getElementById('tsrPraise_docs_link').value.trim();
    const date = document.getElementById('tsrPraise_date').value.trim();
    const signature = document.getElementById('tsrPraise_signature').value.trim();

    const wraps = document.querySelectorAll('#tsrPraiseSelected .tsr59-links-wrap');
    const workItems = [];

    wraps.forEach((wrap) => {
        const itemText = wrap.dataset.item;
        const links = [];
        wrap.querySelectorAll('.tsr59-proof-link').forEach(inp => {
            const val = inp.value.trim();
            if (val) links.push(val);
        });

        if (links.length > 0) {
            const linkStr = links.map(l => `[URL='${l}']Тык[/URL]`).join(', ');
            workItems.push(`[COLOR=rgb(209, 213, 216)][SIZE=5][B][I]• ${escapeHtml(itemText)}: ${linkStr}[/I][/B][/SIZE][/COLOR]`);
        }
    });

    if (workItems.length === 0) {
        showError('Добавьте хотя бы один пункт и вставьте ссылку на доказательство');
        return;
    }

    const workDisplay = workItems.join('\n');

    const imgUrl = 'https://lh6.googleusercontent.com/bfkuOzG0e4kH5IKPsuBGLbGP9LBWXsD886Dvwkf-RquzpshIle3LHwid8n6mKaEFBFiNxyWCgjisr1eB-KCUC91WFQa910RvY0vMmV_i4_U7O7kaL3sYaJuIbkLN_0V4aCjvZCj1';
    const lineImg = `[IMG alt="bfkuOzG0e4kH5IKPsuBGLbGP9LBWXsD886Dvwkf-RquzpshIle3LHwid8n6mKaEFBFiNxyWCgjisr1eB-KCUC91WFQa910RvY0vMmV_i4_U7O7kaL3sYaJuIbkLN_0V4aCjvZCj1"]${imgUrl}[/IMG]`;

    const docsDisplay = docsLink ? `[URL='${docsLink}']Пакет документов[/URL]` : 'Выше';

    const result = `[CENTER][I][B][B][I][B][I][I][B][B][I][B][I]${lineImg}[/I][/B][/I][/B][/B][/I][/I][/B][/I][/B][/B][/I]
[B][I][FONT=courier new][COLOR=rgb(209, 213, 216)][SIZE=5]Руководству Тюрьмы Строгого Режима города Лас-Вентурас
[I]От[I]: Заместителя Начальника ТСР - [/I][/I][/SIZE][/COLOR][COLOR=rgb(184, 49, 47)][SIZE=5][I][I]${escapeHtml(name)}[/I][/I][/SIZE][/COLOR][/FONT][/I][/B]
[FONT=courier new][COLOR=rgb(209, 213, 216)][SIZE=5][B][I][I]Прошу выдать мне похвалу за выполненные задания
К отчету прикрепляю документы:
[I][B][B][I][B][I][I][B][B][I][B][I]${lineImg}[/I][/B][/I][/B][/B][/I][/I][/B][/I][/B][/B][/I]
Ксерокопия паспорта (/showpass + /time): ${docsDisplay}
База данных сотрудников (/members + /time): [FONT=courier new][COLOR=rgb(209, 213, 216)][SIZE=5][B][I][I]Выше[/I][/I][/B][/SIZE][/COLOR][/FONT]
Личное дело (/jobprogress + /time): Выше
Выполненная работа: [/I][/I][/B]
${workDisplay}
[SIZE=5][B][I]Дата: [/I][/B][/SIZE][COLOR=rgb(250, 197, 28)][SIZE=5][B][I]${escapeHtml(date)}[/I][/B][/SIZE][/COLOR]
[I][I][B]Подпись: ${escapeHtml(signature)}
[I][B][B][I][B][I][I][B][B][I][B][I]${lineImg}[/I][/B][/I][/B][/B][/I][/I][/B][/I][/B][/B][/I][/SIZE][/COLOR][/FONT][/B][/I][/I][/I][/CENTER]`;

    document.getElementById('tsrPraiseResult').style.display = 'block';
    document.getElementById('tsrPraiseCode').textContent = result;
    showMessage('Отчёт сгенерирован', 'success');
}

window.renderTSRPraise = renderTSRPraise;