const TSR_REPRIEVE_DATA = {
    '5_6': {
        title: "Младший офицерский состав [5-6 ранги]",
        items: [
            "Организовать и провести 2 тренировки/лекции для младшего состава",
            "Сделать 30 материалов на заводе ТСР",
            "Выполнить 2 РП-поручения от старшего состава",
            "Выдать 2 РП-поручения сотрудникам младшего состава",
            "Участие в устранении ЧС на базе (своей или чужой) 1 раз",
            "Сделать 1 качественную Скриншот-Ситуацию (SS) на профильную тематику"
        ]
    },
    '7_8': {
        title: "Старший офицерский состав [7-8 ранги]",
        items: [
            "Организовать и провести 3 тренировки/лекции",
            "Сделать 30 материалов на заводе ТСР",
            "Помочь руководству на собеседовании (призыве) 3 раза",
            "Провести 3 пеших патруля территории базы (по 20 минут)",
            "Сделать 1 качественную Скриншот-Ситуацию (SS) на профильную тематику",
            "Выполнить личное, сложное РП-поручение от Лидера фракции"
        ]
    }
};

function renderTSRReprieve() {
    if (typeof hideAllMainAreas === 'function') hideAllMainAreas();
    if (typeof showMainArea === 'function') showMainArea('tsrArea');
    if (typeof setBreadcrumbPath === 'function') {
        setBreadcrumbPath(['Главная', 'Тюрьма Строгого Режима', 'Снятие выговоров 5-8']);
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
    }

    let defaultRankKey = (currentRankNum >= 7) ? '7_8' : '5_6';

    const ranks5to8 = [
        "Надзиратель [5]",
        "Начальник блока [6]",
        "Инспектор [7]",
        "Начальник инспекции [8]"
    ];

    let selectedRank = ranks5to8[0];
    if (currentRankNum === 6) selectedRank = ranks5to8[1];
    else if (currentRankNum === 7) selectedRank = ranks5to8[2];
    else if (currentRankNum >= 8) selectedRank = ranks5to8[3];

    let bossOptions = ranks5to8.map(r => 
        `<option value="${r}" ${r === selectedRank ? 'selected' : ''}>${r}</option>`
    ).join('');

    area.innerHTML = `
        <div class="tsr59-container">
            <div class="tsr59-header">
                <h2 class="tsr59-header__title">Снятие выговоров 5-8</h2>
                                <div class="tsr59-header__subtitle tsr59-header__notice">Нужно выполнить ЛЮБЫЕ 3 пункта из списка. Вставь ссылки в нужные пункты — остальные не попадут в отчёт.</div>
            </div>

            <div class="tsr59-form">
                <div class="tsr59-row">
                    <div class="tsr59-field">
                        <label>Ваше имя</label>
                        <input type="text" id="tsrRep_name" value="${escapeHtml(currentName)}" placeholder="Имя_Фамилия" readonly class="tsr-readonly">
                    </div>
                    <div class="tsr59-field">
                        <label>Ваш ранг</label>
                        <select id="tsrRep_boss_select">
                            ${bossOptions}
                        </select>
                    </div>
                </div>

                <div class="tsr59-row">
                    <div class="tsr59-field">
                        <label>Ссылка на пакет документов</label>
                        <input type="text" id="tsrRep_docs_pack" placeholder="https://forum.arizona-rp.com/threads/...">
                    </div>
                    <div class="tsr59-field">
                        <label>Выберите список требований</label>
                        <select id="tsrRep_rank">
                            <option value="5_6" ${defaultRankKey === '5_6' ? 'selected' : ''}>Младший офицерский состав [5-6 ранги]</option>
                            <option value="7_8" ${defaultRankKey === '7_8' ? 'selected' : ''}>Старший офицерский состав [7-8 ранги]</option>
                        </select>
                    </div>
                </div>

                <div class="tsr59-section-title">Выполненные работы (выберите 3 пункта и вставьте ссылки)</div>
                <div id="tsrRepChecklist" class="tsr59-checklist"></div>

                <div class="tsr59-row">
                    <div class="tsr59-field">
                        <label>Дата подачи</label>
                        <input type="text" id="tsrRep_date" value="${tsrReportToday()}" placeholder="ДД.ММ.ГГ">
                    </div>
                    <div class="tsr59-field">
                        <label>Подпись</label>
                        <input type="text" id="tsrRep_signature" value="${getInitials(currentName) || 'JK'}" placeholder="JK">
                    </div>
                </div>

                <div class="tsr-actions">
                    <button class="tsr-btn-primary" id="tsrRepGenerateBtn">Сгенерировать отчёт</button>
                    <button class="btn ghost" id="tsrRepClearBtn">Очистить</button>
                </div>
            </div>

            <div class="tsr-result" id="tsrRepResult" style="display: none; margin-top: 20px;">
                <div class="tsr-result__header">
                    <h3>Готовый код отчёта</h3>
                    <div style="display: flex; gap: 0.625rem;">
                        <button class="btn small" id="tsrRepCopyBtn">Скопировать</button>
                        <button class="btn small ghost" id="tsrRepDownloadBtn">Скачать .txt</button>
                    </div>
                </div>
                <pre class="tsr-result__code" id="tsrRepCode"></pre>
            </div>
        </div>
    `;

    initTSRReprieve();
}

function initTSRReprieve() {
    const rankSelect = document.getElementById('tsrRep_rank');
    const checklist = document.getElementById('tsrRepChecklist');

    function renderChecklist() {
        const key = rankSelect.value;
        const data = TSR_REPRIEVE_DATA[key];
        if (!data) return;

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

    document.getElementById('tsrRepGenerateBtn').addEventListener('click', generateTSRReprieve);
    document.getElementById('tsrRepClearBtn').addEventListener('click', () => renderTSRReprieve());

    document.getElementById('tsrRepCopyBtn').addEventListener('click', () => {
        const code = document.getElementById('tsrRepCode').textContent;
        navigator.clipboard.writeText(code).then(() => showMessage('Скопировано!', 'success'));
    });

    document.getElementById('tsrRepDownloadBtn').addEventListener('click', () => {
        const code = document.getElementById('tsrRepCode').textContent;
        const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
        saveAs(blob, `снятие_выговора_${new Date().toISOString().slice(0, 10)}.txt`);
    });
}

function generateTSRReprieve() {
    const name = document.getElementById('tsrRep_name').value.trim();
    const selectedRankVal = document.getElementById('tsrRep_boss_select').value;
    const currentRank = selectedRankVal || ((currentUser && currentUser.position) ? currentUser.position : 'Сотрудник');
    
    const docsPack = document.getElementById('tsrRep_docs_pack').value.trim();
    const date = document.getElementById('tsrRep_date').value.trim();
    const signature = document.getElementById('tsrRep_signature').value.trim();

    const bossPos = 'Начальнику Тюрьмы Строгого Режима';
    const boss = (window.TSR_BOSS && window.TSR_BOSS.username) ? window.TSR_BOSS.username : 'Francesco_France';

    const wraps = document.querySelectorAll('.tsr59-links-wrap');
    let itemsBlock = '';
    let checkedCount = 0;
    const selectedItems = [];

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
            selectedItems.push({ text, links: linksArr });
        }
    });

    if (checkedCount < 3) {
        showError(`Нужно выполнить и прикрепить доказательства минимум для 3 пунктов (сейчас ${checkedCount})`);
        return;
    }

    selectedItems.forEach((item, idx) => {
        const displayLinks = item.links.map(l => `[URL='${l}']Тык[/URL]`).join(', ');
        itemsBlock += `${idx + 1}. ${item.text}: ${displayLinks}\n`;
    });

    const lineImg = `[IMG size="928x20"]https://lh6.googleusercontent.com/bfkuOzG0e4kH5IKPsuBGLbGP9LBWXsD886Dvwkf-RquzpshIle3LHwid8n6mKaEFBFiNxyWCgjisr1eB-KCUC91WFQa910RvY0vMmV_i4_U7O7kaL3sYaJuIbkLN_0V4aCjvZCj1[/IMG]`;

    const docsPackDisplay = docsPack ? `[URL='${docsPack}']Пакет документов[/URL]` : 'Выше';

    const result = `[CENTER][B][I][B][I][I]${lineImg}[/I][/I][/B][/I][/B]
[I][B][FONT=courier new][COLOR=rgb(209, 213, 216)][SIZE=5]${bossPos}[/SIZE][/COLOR][/FONT][/B][/I]
[FONT=courier new][COLOR=rgb(184, 49, 47)][SIZE=5][I][B]${boss}[/B][/I][/SIZE][/COLOR]
[COLOR=rgb(209, 213, 216)][SIZE=5][I][B]От сотрудника: ${currentRank} [/B][/I][/SIZE][/COLOR][COLOR=rgb(184, 49, 47)][SIZE=5][I][B]${name}[/B][/I][/SIZE][/COLOR]
[COLOR=rgb(209, 213, 216)][SIZE=5][I][B]ЗАЯВЛЕНИЕ
[B][I][B][I][I]${lineImg}[/I][/I][/B][/I][/B]
Я, ${currentRank} ${name}, прошу рассмотреть моё заявление на снятие дисциплинарного взыскания (выговора / спец. выговора).
К заявлению прилагаю необходимую документацию и доказательства проделанной работы: ${docsPackDisplay}
1. Ксерокопия документов (/stats + /time): Выше
2. Доказательство наличия взыскания (/wbook или /history + /time): Выше
3. Доказательство нахождения в списке сотрудников (/members + /time, где видно наличие выговора): Выше
4. Доказательства проделанной работы (строго с /time): Выше
[B][I][B][I][I]${lineImg}[/I][/I][/B][/I][/B]
${itemsBlock}
[B][I][B][I][I]${lineImg}[/I][/I][/B][/I][/B]
Дата: [/B][/I][/SIZE][/COLOR][COLOR=rgb(250, 197, 28)][SIZE=5][I][B]${date}[/B][/I][/SIZE][/COLOR][/FONT]
[B][I][FONT=courier new][COLOR=rgb(209, 213, 216)][SIZE=5]Подпись: [/SIZE][/COLOR][COLOR=rgb(184, 49, 47)][SIZE=5]${signature}
[B][I][B][I][I]${lineImg}[/I][/I][/B][/I][/B][/SIZE][/COLOR][/FONT][/I][/B][/CENTER]`;

    document.getElementById('tsrRepResult').style.display = 'block';
    document.getElementById('tsrRepCode').textContent = result;
    showMessage('Отчёт сгенерирован', 'success');
}

window.renderTSRReprieve = renderTSRReprieve;
