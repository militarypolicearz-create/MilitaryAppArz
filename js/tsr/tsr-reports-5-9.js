const TSR_REQ_5_6 = {
    rank: "Конвоир",
    items: [
        "Сдать норматив по стрельбе в тире старшему составу",
        "Иметь роль в спец.рации \"Дискорд\"",
        "Принять участие в 2 поставках боеприпасов на склад ТСР",
        "Принять участие в 2 тренировках",
        "Выполнить 2 поручения от руководства",
        "Принять участие в спец.операции Завод"
    ]
};

const TSR_REQ_6_7 = {
    rank: "Надзиратель",
    items: [
        "Сдать норматив по стрельбе в тире старшему составу",
        "Иметь роль в спец.рации \"Дискорд\"",
        "Принять участие в 2 поставках ингредиентов на склад ТСР",
        "Принять участие в 2 тренировках",
        "Выполнить 2 поручения от руководства",
        "Провести одну лекцию Мл.составу",
        "Принять участие в спец.операции Завод"
    ]
};

const TSR_REQ_7_8 = {
    rank: "Начальник Блока",
    items: [
        "Сдать норматив по стрельбе в тире старшему составу",
        "Иметь роль в спец.рации \"Дискорд\"",
        "Провести 2 лекции для состава",
        "Провести 2 выездные тренировки составу",
        "Помочь 3 раза в проведении собеседования руководству",
        "Принять участие в совместной тренировке",
        "Принять участие в 2 спец.операциях \"Завод\"",
        "30 минут пешего патруля по всей базе с докладами каждые 10 минут",
        "Иметь РП биографию минимум 10 строк"
    ]
};

const TSR_REQ_8_9 = {
    rank: "Инспектор",
    items: [
        "Сдать норматив по стрельбе в тире старшему составу",
        "Иметь роль в спец.рации \"Дискорд\"",
        "Организовать 2 совместные тренировки",
        "Помочь 4 раза в проведении собеседования руководству",
        "Выполнить 3 поручения от руководства",
        "Организовать 2 РП ситуации составу",
        "Принять участие в 3 спец.операциях \"Завод\"",
        "Организовать 1 выездную тренировку",
        "Провести 2 лекции составу",
        "Принять участие в 3 поставках боеприпасов на склад ТСР",
        "Иметь РП биографию минимум 10 строк"
    ]
};

function renderTSRReports59() {
    if (typeof hideAllMainAreas === 'function') hideAllMainAreas();
    if (typeof showMainArea === 'function') showMainArea('tsrArea');
    if (typeof setBreadcrumbPath === 'function') {
        setBreadcrumbPath(['Главная', 'Тюрьма Строгого Режима', 'Отчёты 5-9']);
    }
    if (typeof hideWarningBanner === 'function') hideWarningBanner();

    const area = document.getElementById('tsrArea');
    if (!area) return;

    const currentRank = (currentUser && currentUser.position) ? currentUser.position : '';
    const currentName = (currentUser && currentUser.username) ? currentUser.username : '';

    let currentRankNum = 5; 
    const rankMatch = currentRank.match(/\[(\d+)\]/);
    
    if (rankMatch) {
        currentRankNum = parseInt(rankMatch[1], 10);
    } else {
        const lowerRank = currentRank.toLowerCase();
        if (lowerRank.includes('надзиратель') && !lowerRank.includes('ст.')) currentRankNum = 5;
        else if (lowerRank.includes('начальник блока')) currentRankNum = 6;
        else if (lowerRank.includes('инспектор') && !lowerRank.includes('начальник')) currentRankNum = 7;
        else if (lowerRank.includes('начальник инспекции')) currentRankNum = 8;
        else if (lowerRank.includes('зам. начальника')) currentRankNum = 9;
        else if (lowerRank.includes('начальник тюрьмы')) currentRankNum = 10;
    }

    let defaultRankSelect = '5_6';
    if (currentRankNum >= 8) defaultRankSelect = '8_9';
    else if (currentRankNum === 7) defaultRankSelect = '7_8';
    else if (currentRankNum === 6) defaultRankSelect = '6_7';

    area.innerHTML = `
        <div class="tsr59-container">
            <div class="tsr59-header">
                <h2 class="tsr59-header__title">Рапорт о повышении</h2>
                <div class="tsr59-header__subtitle">Вставьте ссылки на доказательства в нужные пункты. Пункты без ссылок не попадут в отчёт.</div>
            </div>

            <div class="tsr59-form">
                <div class="tsr59-row">
                    <div class="tsr59-field">
                        <label>Ваше имя</label>
                        <input type="text" id="tsr59_name" value="${escapeHtml(currentName)}" placeholder="Имя_Фамилия" readonly class="tsr-readonly">
                    </div>
                    <div class="tsr59-field">
                        <label>Повышение на звание</label>
                        <select id="tsr59_rank_target">
                            <option value="5_6" ${defaultRankSelect === '5_6' ? 'selected' : ''}>Конвоир (с 5 на 6)</option>
                            <option value="6_7" ${defaultRankSelect === '6_7' ? 'selected' : ''}>Надзиратель (с 6 на 7)</option>
                            <option value="7_8" ${defaultRankSelect === '7_8' ? 'selected' : ''}>Начальник Блока (с 7 на 8)</option>
                            <option value="8_9" ${defaultRankSelect === '8_9' ? 'selected' : ''}>Инспектор (с 8 на 9)</option>
                        </select>
                    </div>
                </div>

                <div class="tsr59-row tsr59-row--grid-2">
                    <div class="tsr59-field">
                        <label>Ссылка на пакет документов</label>
                        <input type="text" id="tsr59_docs_link" placeholder="https://imgur.com/a/...">
                    </div>
                    <div class="tsr59-field">
                        <label>Ссылка на профиль Discord</label>
                        <input type="text" id="tsr59_discord_link" placeholder="https://imgur.com/a/...">
                    </div>
                </div>

                <div class="tsr59-section-title">Проделанная работа (вставьте ссылки)</div>
                <div id="tsr59Checklist" class="tsr59-checklist"></div>

                <div class="tsr59-row">
                    <div class="tsr59-field">
                        <label>Ваш Discord</label>
                        <input type="text" id="tsr59_discord_nick" placeholder="username">
                    </div>
                    <div class="tsr59-field">
                        <label>Дата подачи</label>
                        <input type="text" id="tsr59_date" value="${tsrReportToday()}" placeholder="ДД.ММ.ГГ">
                    </div>
                </div>

                <div class="tsr-actions">
                    <button class="tsr-btn-primary" id="tsr59GenerateBtn">Сгенерировать отчёт</button>
                    <button class="btn ghost" id="tsr59ClearBtn">Очистить</button>
                </div>
            </div>

            <div class="tsr-result" id="tsr59Result" style="display: none; margin-top: 20px;">
                <div class="tsr-result__header">
                    <h3>Готовый код отчёта</h3>
                    <div style="display: flex; gap: 0.625rem;">
                        <button class="btn small" id="tsr59CopyBtn">Скопировать</button>
                        <button class="btn small ghost" id="tsr59DownloadBtn">Скачать .txt</button>
                    </div>
                </div>
                <pre class="tsr-result__code" id="tsr59Code"></pre>
            </div>
        </div>
    `;

    initTSRReports59();
}

function tsrReportToday() {
    const d = new Date();
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    return `${dd}.${mm}.${yyyy}`;
}

function initTSRReports59() {
    const rankSelect = document.getElementById('tsr59_rank_target');
    const checklist = document.getElementById('tsr59Checklist');

    function renderChecklist() {
        const key = rankSelect.value;
        let data = TSR_REQ_5_6;
        if (key === '6_7') data = TSR_REQ_6_7;
        else if (key === '7_8') data = TSR_REQ_7_8;
        else if (key === '8_9') data = TSR_REQ_8_9;

        checklist.innerHTML = data.items.map((item) => `
            <div class="tsr59-check-card">
                <div class="tsr59-check-header" style="margin-bottom: 12px;">
                    <div class="tsr59-check-text">${escapeHtml(item)}</div>
                </div>
                <div class="tsr59-links-wrap" data-item="${escapeHtml(item)}">
                    <div class="tsr59-link-row">
                        <input type="url" class="tsr59-proof-link" placeholder="Ссылка на доказательство (https://...)">
                    </div>
                    <button type="button" class="tsr59-add-link-btn">+ Добавить ссылку</button>
                </div>
            </div>
        `).join('');

        document.querySelectorAll('.tsr59-add-link-btn').forEach(btn => {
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

    rankSelect.addEventListener('change', renderChecklist);
    renderChecklist();

    document.getElementById('tsr59GenerateBtn').addEventListener('click', generateTSR59Report);
    document.getElementById('tsr59ClearBtn').addEventListener('click', () => renderTSRReports59());

    document.getElementById('tsr59CopyBtn').addEventListener('click', () => {
        const code = document.getElementById('tsr59Code').textContent;
        navigator.clipboard.writeText(code).then(() => showMessage('Скопировано!', 'success'));
    });

    document.getElementById('tsr59DownloadBtn').addEventListener('click', () => {
        const code = document.getElementById('tsr59Code').textContent;
        const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
        saveAs(blob, `отчет_повышение_${new Date().toISOString().slice(0, 10)}.txt`);
    });
}

function generateTSR59Report() {
    const name = document.getElementById('tsr59_name').value.trim();
    const targetRank = document.getElementById('tsr59_rank_target').options[document.getElementById('tsr59_rank_target').selectedIndex].text.split(' ')[0];
    
    const docsLink = document.getElementById('tsr59_docs_link').value.trim();
    const discordLink = document.getElementById('tsr59_discord_link').value.trim();
    const discordNick = document.getElementById('tsr59_discord_nick').value.trim() || 'username';
    const date = document.getElementById('tsr59_date').value.trim();

    const currentRank = (currentUser && currentUser.position) ? currentUser.position : 'Сотрудник';

    const wraps = document.querySelectorAll('.tsr59-links-wrap');
    let itemsBlock = '';
    let checkedCount = 0;

    wraps.forEach((wrap) => {
        const text = wrap.dataset.item;
        const inputs = wrap.querySelectorAll('.tsr59-proof-link');
        
        let linksArr = [];
        inputs.forEach(inp => {
            const val = inp.value.trim();
            if (val) linksArr.push(val);
        });

        if (linksArr.length > 0) {
            checkedCount++;
            const displayLinks = linksArr.map(l => `[URL='${l}']Тык[/URL]`).join(', ');
            itemsBlock += `[COLOR=rgb(209, 213, 216)][SIZE=5][B][I]• ${text}: ${displayLinks}[/I][/B][/SIZE][/COLOR]\n`;
        }
    });

    if (checkedCount === 0) {
        showError('Вы не вставили ни одной ссылки на доказательства');
        return;
    }

    const lineImg = `[IMG size="928x20"]https://lh6.googleusercontent.com/bfkuOzG0e4kH5IKPsuBGLbGP9LBWXsD886Dvwkf-RquzpshIle3LHwid8n6mKaEFBFiNxyWCgjisr1eB-KCUC91WFQa910RvY0vMmV_i4_U7O7kaL3sYaJuIbkLN_0V4aCjvZCj1[/IMG]`;

    const docsDisplay = docsLink ? `[URL='${docsLink}']Пакет документов[/URL]` : 'Выше';
    const discordDisplay = discordLink ? `[URL='${discordLink}']Пакет документов[/URL]` : 'Выше';

    const result = `[CENTER][I]${lineImg}[/I]
[B][I][FONT=courier new][COLOR=rgb(209, 213, 216)][SIZE=5]Я, ${currentRank} [COLOR=rgb(184, 49, 47)]${name}[/COLOR], подаю рапорт о проделанной работе руководству Тюрьмы Строгого Режима.[/SIZE][/COLOR]
[COLOR=rgb(209, 213, 216)][SIZE=5]После проверки данного рапорта планирую получить повышение на звание: [COLOR=rgb(184, 49, 47)]${targetRank}[/COLOR][/SIZE][/COLOR]
[COLOR=rgb(209, 213, 216)][SIZE=5]К своему рапорту прилагаю:
[I]${lineImg}[/I]
Док-во нахождения в "Discord" [Скрин профиля с ролями]: ${discordDisplay}
Ксерокопия паспорта [/showpass + /time]: Выше
Ксерокопия медицинской карты [/showmc + /time]: Выше
Ксерокопия трудовой книжки [/jobprogress + /time]: Выше
Док-во отсутствия выговоров [/members + /time]: Выше
Выбранная система повышения [Балловая или Единая]: Единая
Проделанная работа с док-вами [По пунктам]: 
${itemsBlock}[I]${lineImg}[/I]
Ваш VK/DS:(DS): ${discordNick}
Дата: ${date}
[I]${lineImg}[/I][/SIZE][/COLOR][/FONT][/I][/B][/CENTER]`;

    document.getElementById('tsr59Result').style.display = 'block';
    document.getElementById('tsr59Code').textContent = result;
    showMessage('Отчёт сгенерирован', 'success');
}

window.renderTSRReports59 = renderTSRReports59;
