function renderTSRMilitaryTicket() {
    if (typeof isTSRManagement === 'function' && !isTSRManagement()) {
    showError('Доступно только руководству ТСР');
    return;
    }
    if (typeof hideAllMainAreas === 'function') hideAllMainAreas();
    if (typeof showMainArea === 'function') showMainArea('tsrArea');
    if (typeof setBreadcrumbPath === 'function') {
        setBreadcrumbPath(['Главная', 'Тюрьма Строгого Режима', 'Продажа военных билетов']);
    }
    if (typeof hideWarningBanner === 'function') hideWarningBanner();

    const area = document.getElementById('tsrArea');
    if (!area) return;

    const currentName = (currentUser && currentUser.username) ? currentUser.username : '';
    const currentRank = (currentUser && currentUser.position) ? currentUser.position : '';

    let rankNum = '';
    const rankMatch = currentRank.match(/\[(\d+)\]/);
    if (rankMatch) {
        rankNum = rankMatch[1];
    } else {
        const lower = currentRank.toLowerCase();
        if (lower.includes('зам. начальника') || lower.includes('зам начальника') || lower.includes('заместитель начальника')) {
            rankNum = '9';
        } else if (lower.includes('начальник тср') || lower.includes('начальник тюрьмы')) {
            rankNum = '10';
        }
    }

    const defaultOrg = (rankNum === '9' || rankNum === '10') ? `${rankNum} ТСР` : 'ТСР';

    area.innerHTML = `
        <div class="tsr59-container">
            <div class="tsr59-header">
                <h2 class="tsr59-header__title">Продажа военных билетов</h2>
                <div class="tsr59-header__subtitle">Вставьте лог из чата — ник покупателя заполнится автоматически</div>
            </div>

            <div class="tsr59-form">
                <div class="tsr59-row">
                    <div class="tsr59-field" style="grid-column: 1 / -1;">
                        <label>Вставьте лог из чата (автоматически заполнит поля ниже)</label>
                        <textarea id="tsrTicket_log" rows="3" placeholder="[15:04:42] Вы успешно выдали военный билет Borbero_Smitt[206]"></textarea>
                    </div>
                </div>

                <div class="tsr59-row">
                    <div class="tsr59-field">
                        <label>1. Ваш никнейм</label>
                        <input type="text" id="tsrTicket_name" value="${escapeHtml(currentName)}" placeholder="Имя_Фамилия">
                    </div>
                    <div class="tsr59-field">
                        <label>2. В какой организации состоите и на каком ранге</label>
                        <input type="text" id="tsrTicket_org" value="${escapeHtml(defaultOrg)}" placeholder="9 ТСР">
                    </div>
                </div>

                <div class="tsr59-row">
                    <div class="tsr59-field" style="grid-column: 1 / -1;">
                        <label>3. Никнейм игрока, которому был продан военный билет</label>
                        <input type="text" id="tsrTicket_buyer" placeholder="Имя_Фамилия">
                    </div>
                </div>

                <div class="tsr59-row tsr59-row--grid-2">
                    <div class="tsr59-field">
                        <label>4. Доказательства проведения сделки</label>
                        <input type="url" id="tsrTicket_deal_link" placeholder="https://imgur.com/a/...">
                    </div>
                    <div class="tsr59-field">
                        <label>5. Доказательства пополнения казны организации</label>
                        <input type="url" id="tsrTicket_treasury_link" placeholder="https://imgur.com/a/...">
                    </div>
                </div>

                <div class="tsr-actions">
                    <button class="tsr-btn-primary" id="tsrTicketGenerateBtn">Сгенерировать отчёт</button>
                    <button class="btn ghost" id="tsrTicketClearBtn">Очистить</button>
                </div>
            </div>

            <div class="tsr-result" id="tsrTicketResult" style="display: none; margin-top: 20px;">
                <div class="tsr-result__header">
                    <h3>Готовый код отчёта</h3>
                    <div style="display: flex; gap: 0.625rem;">
                        <button class="btn small" id="tsrTicketCopyBtn">Скопировать</button>
                        <button class="btn small ghost" id="tsrTicketDownloadBtn">Скачать .txt</button>
                    </div>
                </div>
                <pre class="tsr-result__code" id="tsrTicketCode"></pre>
            </div>
        </div>
    `;

    initTSRMilitaryTicket();
}

function initTSRMilitaryTicket() {
    const logInput = document.getElementById('tsrTicket_log');
    if (logInput) {
        logInput.addEventListener('input', () => parseTSRTicketLog(logInput.value));
    }

    document.getElementById('tsrTicketGenerateBtn').addEventListener('click', generateTSRTicketReport);

    document.getElementById('tsrTicketClearBtn').addEventListener('click', () => {
        renderTSRMilitaryTicket();
    });

    document.getElementById('tsrTicketCopyBtn').addEventListener('click', () => {
        const code = document.getElementById('tsrTicketCode').textContent;
        navigator.clipboard.writeText(code).then(() => showMessage('Скопировано!', 'success'));
    });

    document.getElementById('tsrTicketDownloadBtn').addEventListener('click', () => {
        const code = document.getElementById('tsrTicketCode').textContent;
        const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
        saveAs(blob, `военный_билет_${new Date().toISOString().slice(0, 10)}.txt`);
    });
}

function parseTSRTicketLog(text) {
    if (!text || !text.trim()) return;

    const buyerInput = document.getElementById('tsrTicket_buyer');
    const lines = text.split('\n');

    for (const line of lines) {
        const match = line.match(/выдали военный билет\s+([A-Za-zА-Яа-яЁё]+_[A-Za-zА-Яа-яЁё]+)/i)
            || line.match(/военный билет\s+([A-Za-zА-Яа-яЁё]+_[A-Za-zА-Яа-яЁё]+)/i);

        if (match && match[1]) {
            const cleanNick = match[1].replace(/\[.*?\]$/, '').trim();
            if (buyerInput) buyerInput.value = cleanNick;
            break;
        }
    }
}

function generateTSRTicketReport() {
    const name = document.getElementById('tsrTicket_name').value.trim() || 'Имя_Фамилия';
    const org = document.getElementById('tsrTicket_org').value.trim() || 'ТСР';
    const buyer = document.getElementById('tsrTicket_buyer').value.trim() || 'Имя_Фамилия';
    const dealLink = document.getElementById('tsrTicket_deal_link').value.trim();
    const treasuryLink = document.getElementById('tsrTicket_treasury_link').value.trim();

    const dealDisplay = dealLink ? `[URL='${dealLink}']Тык[/URL]` : 'Тык';
    const treasuryDisplay = treasuryLink ? `[URL='${treasuryLink}']Тык[/URL]` : 'Тык';

    const imgUrl = 'https://lh6.googleusercontent.com/bfkuOzG0e4kH5IKPsuBGLbGP9LBWXsD886Dvwkf-RquzpshIle3LHwid8n6mKaEFBFiNxyWCgjisr1eB-KCUC91WFQa910RvY0vMmV_i4_U7O7kaL3sYaJuIbkLN_0V4aCjvZCj1';
    const lineImg = `[IMG alt="bfkuOzG0e4kH5IKPsuBGLbGP9LBWXsD886Dvwkf-RquzpshIle3LHwid8n6mKaEFBFiNxyWCgjisr1eB-KCUC91WFQa910RvY0vMmV_i4_U7O7kaL3sYaJuIbkLN_0V4aCjvZCj1"]${imgUrl}[/IMG]`;

    const result = `[CENTER][B][I][FONT=courier new][COLOR=rgb(209, 213, 216)][SIZE=5]${lineImg}[/SIZE][/COLOR][/FONT][/I]
[FONT=courier new][COLOR=rgb(209, 213, 216)][SIZE=5][I]1. Ваш никнейм: [/I][/SIZE][/COLOR][COLOR=rgb(184, 49, 47)][SIZE=5][I]${escapeHtml(name)}[/I][/SIZE][/COLOR][/FONT][/B]
[FONT=courier new][COLOR=rgb(209, 213, 216)][SIZE=5][B][I]2. В какой организации состоите и на каком ранге: ${escapeHtml(org)}
3. Никнейм игрока которому был продан военный билет: [/I][/B][/SIZE][/COLOR][I][B][COLOR=rgb(184, 49, 47)][SIZE=5]${escapeHtml(buyer)}[/SIZE][/COLOR][/B][/I]
[COLOR=rgb(209, 213, 216)][SIZE=5][B][I]4. Доказательства проведения сделки: ${dealDisplay}
5. Доказательства пополнения казны организации: ${treasuryDisplay}
${lineImg}[/I][/B][/SIZE][/COLOR][/FONT][/CENTER]`;

    document.getElementById('tsrTicketResult').style.display = 'block';
    document.getElementById('tsrTicketCode').textContent = result;
    showMessage('Отчёт сгенерирован', 'success');
}

window.renderTSRMilitaryTicket = renderTSRMilitaryTicket;
