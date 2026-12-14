function renderTSRParole() {
    if (typeof hideAllMainAreas === 'function') hideAllMainAreas();
    if (typeof showMainArea === 'function') showMainArea('tsrArea');
    if (typeof setBreadcrumbPath === 'function') {
        setBreadcrumbPath(['Главная', 'Тюрьма Строгого Режима', 'Условно-досрочное освобождение']);
    }
    if (typeof hideWarningBanner === 'function') hideWarningBanner();

    const area = document.getElementById('tsrArea');
    if (!area) return;

    const currentName = (currentUser && currentUser.username) ? currentUser.username : '';

    area.innerHTML = `
        <div class="tsr59-container">
            <div class="tsr59-header">
                <h2 class="tsr59-header__title">Условно-досрочное освобождение</h2>
                <div class="tsr59-header__subtitle">Вставьте лог из чата — поля заполнятся автоматически</div>
            </div>

            <div class="tsr59-form">
                <div class="tsr59-row">
                    <div class="tsr59-field" style="grid-column: 1 / -1;">
                        <label>Вставьте лог из чата (автоматически заполнит поля ниже)</label>
                        <textarea id="tsrParole_log" rows="4" placeholder="[14:32:10] David_Nerious: ... /getjail ..."></textarea>
                    </div>
                </div>

                <div class="tsr59-row">
                    <div class="tsr59-field">
                        <label>1. Ваше Имя Фамилия</label>
                        <input type="text" id="tsrParole_name" value="${escapeHtml(currentName)}" placeholder="Имя_Фамилия">
                    </div>
                    <div class="tsr59-field">
                        <label>2. Имя Фамилия заключённого УДО</label>
                        <input type="text" id="tsrParole_prisoner" placeholder="Имя_Фамилия">
                    </div>
                </div>

                <div class="tsr59-row tsr59-row--grid-2">
                    <div class="tsr59-field">
                        <label>3. Кол-во исправительных работ (/getjail + /time)</label>
                        <input type="text" id="tsrParole_jail_link" placeholder="https://imgur.com/...">
                    </div>
                    <div class="tsr59-field">
                        <label>5. Доказательства освобождения (/unpunish + /time)</label>
                        <input type="text" id="tsrParole_unpunish_link" placeholder="https://imgur.com/...">
                    </div>
                </div>

                <div class="tsr59-row">
                    <div class="tsr59-field">
                        <label>4. Сумма проведённой сделки</label>
                        <input type="text" id="tsrParole_sum" placeholder="$160.000.000">
                    </div>
                    <div class="tsr59-field">
                        <label>5. РП-основание для получения скидки (при наличии)</label>
                        <input type="text" id="tsrParole_reason" placeholder="-">
                    </div>
                </div>

                <div class="tsr-actions">
                    <button class="tsr-btn-primary" id="tsrParoleGenerateBtn">Сгенерировать отчёт</button>
                    <button class="btn ghost" id="tsrParoleClearBtn">Очистить</button>
                </div>
            </div>

            <div class="tsr-result" id="tsrParoleResult" style="display: none; margin-top: 20px;">
                <div class="tsr-result__header">
                    <h3>Готовый код отчёта</h3>
                    <div style="display: flex; gap: 0.625rem;">
                        <button class="btn small" id="tsrParoleCopyBtn">Скопировать</button>
                        <button class="btn small ghost" id="tsrParoleDownloadBtn">Скачать .txt</button>
                    </div>
                </div>
                <pre class="tsr-result__code" id="tsrParoleCode"></pre>
            </div>
        </div>
    `;

    initTSRParole();
}

function initTSRParole() {
    const logInput = document.getElementById('tsrParole_log');
    if (logInput) {
        logInput.addEventListener('input', () => parseTSRParoleLog(logInput.value));
    }

    document.getElementById('tsrParoleGenerateBtn').addEventListener('click', generateTSRParole);

    document.getElementById('tsrParoleClearBtn').addEventListener('click', () => {
        renderTSRParole();
    });

    document.getElementById('tsrParoleCopyBtn').addEventListener('click', () => {
        const code = document.getElementById('tsrParoleCode').textContent;
        navigator.clipboard.writeText(code).then(() => showMessage('Скопировано!', 'success'));
    });

    document.getElementById('tsrParoleDownloadBtn').addEventListener('click', () => {
        const code = document.getElementById('tsrParoleCode').textContent;
        const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
        saveAs(blob, `УДО_${new Date().toISOString().slice(0, 10)}.txt`);
    });
}

function parseTSRParoleLog(text) {
    if (!text || !text.trim()) return;

    const prisonerInput = document.getElementById('tsrParole_prisoner');
    const jailInput = document.getElementById('tsrParole_jail_link');
    const unpunishInput = document.getElementById('tsrParole_unpunish_link');
    const sumInput = document.getElementById('tsrParole_sum');
    const reasonInput = document.getElementById('tsrParole_reason');

    const lines = text.split('\n').map(l => l.trim()).filter(l => l !== '');

    let foundPrisoner = '';

    for (const line of lines) {
        const getjailMatch = line.match(/(\[getjail\]|\[getjail\s*:?\]|\/getjail)/i);
        if (getjailMatch && jailInput && !jailInput.value) {
            const urlMatch = line.match(/https?:\/\/\S+/);
            if (urlMatch) jailInput.value = urlMatch[0];
        }

        const unpunishMatch = line.match(/\[unpunish|\[unpunish\s*:?\]|\/unpunish/i);
        if (unpunishMatch && unpunishInput && !unpunishInput.value) {
            const urlMatch = line.match(/https?:\/\/\S+/);
            if (urlMatch) unpunishInput.value = urlMatch[0];
        }

        const sumMatch = line.match(/(?:\$|₽|USD|RUB)\s?[\d.,]+(?:\s?(?:млн|млрд|тыс|k|m|kk|kkk|м))?/i);
        if (sumMatch && sumInput) {
            sumInput.value = sumMatch[0].trim();
        }

        const prisonerChatMatch = line.match(/^\[[^\]]+\]\s*([A-Za-zА-Яа-яЁё]+_[A-Za-zА-Яа-яЁё]+)\s*:/);
        if (prisonerChatMatch && !foundPrisoner) {
            foundPrisoner = prisonerChatMatch[1];
        }

        const prisonerIdMatch = line.match(/(?:заключ[её]нн(?:ый|ого)|УДО|ID)\s*[:\-]?\s*([A-Za-zА-Яа-яЁё]+_[A-Za-zА-Яа-яЁё]+)/i);
        if (prisonerIdMatch && !foundPrisoner) {
            foundPrisoner = prisonerIdMatch[1];
        }
    }

    if (prisonerInput && foundPrisoner) {
        prisonerInput.value = foundPrisoner;
    }

    const reasonMatch = text.match(/(?:скидк[аи]|основани[ея])\s*[:\-]?\s*([^\n]+)/i);
    if (reasonMatch && reasonInput && !reasonInput.value) {
        const val = reasonMatch[1].trim();
        if (val && !val.toLowerCase().includes('https')) {
            reasonInput.value = val;
        }
    }
}

function generateTSRParole() {
    const name = document.getElementById('tsrParole_name').value.trim() || 'Имя_Фамилия';
    const prisoner = document.getElementById('tsrParole_prisoner').value.trim() || 'Имя_Фамилия';
    const jailLink = document.getElementById('tsrParole_jail_link').value.trim();
    const unpunishLink = document.getElementById('tsrParole_unpunish_link').value.trim();
    const sum = document.getElementById('tsrParole_sum').value.trim() || '-';
    const reason = document.getElementById('tsrParole_reason').value.trim() || '-';

    const jailDisplay = jailLink ? `[URL='${jailLink}'][B]тык[/B][/URL]` : '-';
    const unpunishDisplay = unpunishLink ? `[URL='${unpunishLink}'][B][I][SIZE=5]тык[/SIZE][/I][/B][/URL]` : '-';

    const lineImg = `[IMG size="928x20"]https://lh6.googleusercontent.com/bfkuOzG0e4kH5IKPsuBGLbGP9LBWXsD886Dvwkf-RquzpshIle3LHwid8n6mKaEFBFiNxyWCgjisr1eB-KCUC91WFQa910RvY0vMmV_i4_U7O7kaL3sYaJuIbkLN_0V4aCjvZCj1[/IMG]`;

    const result = `[CENTER][B][I][I]${lineImg}[/I]
[FONT=courier new][COLOR=rgb(209, 213, 216)][SIZE=5]1. Ваша Имя Фамилия: [/SIZE][COLOR=rgb(184, 49, 47)][SIZE=5]${name}[/SIZE][/COLOR][/COLOR][/FONT][/I][/B]
[FONT=courier new][COLOR=rgb(209, 213, 216)][SIZE=5][I][B]2. Имя Фамилия заключенного УДО: [/B][/I][/SIZE][COLOR=rgb(184, 49, 47)][SIZE=5][I][B]${prisoner}[/B][/I][/SIZE][/COLOR][/COLOR]
[COLOR=rgb(209, 213, 216)][SIZE=5][I][B]3. Кол-во исправительных работ [/getjail + /time]: [/B]${jailDisplay}
[B]4. Сумма проведенной сделки: ${sum}
5. РП-основание для получения скидки (при наличии): ${reason}
5. Доказательства освобождении заключенных (/unpunish + /time): [/B][/I][/SIZE]${unpunishDisplay}
[B][I][SIZE=5][B][I][I]${lineImg}[/I][/I][/B][/SIZE][/I][/B][/COLOR][/FONT][/CENTER]`;

    document.getElementById('tsrParoleResult').style.display = 'block';
    document.getElementById('tsrParoleCode').textContent = result;
    showMessage('Отчёт по УДО сгенерирован', 'success');
}

window.renderTSRParole = renderTSRParole;pa
