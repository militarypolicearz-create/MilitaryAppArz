let currentTSRRoleplayTab = 'lectures';

function renderRoleplay() {
    if (typeof hideAllMainAreas === 'function') hideAllMainAreas();
    if (typeof showMainArea === 'function') showMainArea('roleplayArea');
    if (typeof setBreadcrumbPath === 'function') {
        setBreadcrumbPath(['Главная', 'Тюрьма Строгого Режима', 'Отыгровки']);
    }
    if (typeof hideWarningBanner === 'function') hideWarningBanner();

    const area = document.getElementById('roleplayArea');
    if (!area) return;

    area.innerHTML = `
        <div class="tsr59-container">
            <div class="tsr59-header">
                <h2 class="tsr59-header__title">Отыгровки Тюрьмы Строгого Режима</h2>
                <div class="tsr59-header__subtitle">Полезные материалы и готовые команды для службы</div>
            </div>

            <div class="tsr-roleplay-tabs">
                <button class="tsr-roleplay-tab ${currentTSRRoleplayTab === 'ss' ? 'active' : ''}" data-tab="ss">Скриншот ситуации</button>
                <button class="tsr-roleplay-tab ${currentTSRRoleplayTab === 'lectures' ? 'active' : ''}" data-tab="lectures">Лекции</button>
            </div>

            <div id="tsrRoleplayContent"></div>
        </div>
    `;

    area.querySelectorAll('.tsr-roleplay-tab').forEach(btn => {
        btn.addEventListener('click', () => {
            currentTSRRoleplayTab = btn.dataset.tab;
            area.querySelectorAll('.tsr-roleplay-tab').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderTSRRoleplayContent();
        });
    });

    renderTSRRoleplayContent();
}

function renderTSRRoleplayContent() {
    const container = document.getElementById('tsrRoleplayContent');
    if (!container) return;

    const db = (typeof roleplayDB !== 'undefined' ? roleplayDB : []);

    if (currentTSRRoleplayTab === 'ss') {
        const items = db.filter(x => x.category === 'ss');
        if (items.length === 0) { container.innerHTML = ''; return; }

        container.innerHTML = items.map((item, idx) => `
            <div class="tsr-roleplay-card">
                <div class="tsr-roleplay-card__head">
                    <div class="tsr-roleplay-card__num">${idx + 1}</div>
                    <div class="tsr-roleplay-card__info">
                        <div class="tsr-roleplay-card__title">${escapeHtml(item.title)}</div>
                        <div class="tsr-roleplay-card__subtitle">${escapeHtml(item.description || '')}</div>
                    </div>
                    <button class="btn small tsr-roleplay-copy-btn" data-copy-idx="${idx}">Копировать</button>
                </div>
                <div class="tsr-roleplay-card__body">
                    <pre class="tsr-roleplay-ss-text">${escapeHtml(item.text || '')}</pre>
                </div>
            </div>
        `).join('');

        container.querySelectorAll('.tsr-roleplay-copy-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const item = items[parseInt(btn.dataset.copyIdx)];
                navigator.clipboard.writeText(item.text || '').then(() => showMessage('Скопировано!', 'success'));
            });
        });
    } else if (currentTSRRoleplayTab === 'lectures') {
        const items = db.filter(x => x.category === 'lecture');
        if (items.length === 0) { container.innerHTML = ''; return; }

        container.innerHTML = items.map((item, idx) => `
            <div class="tsr-roleplay-card">
                <div class="tsr-roleplay-card__head">
                    <div class="tsr-roleplay-card__num">${idx + 1}</div>
                    <div class="tsr-roleplay-card__info">
                        <div class="tsr-roleplay-card__title">${escapeHtml(item.title)}</div>
                        <div class="tsr-roleplay-card__subtitle">${escapeHtml(item.description || '')}</div>
                    </div>
                    <button class="btn small tsr-roleplay-copy-btn" data-copy-idx="${idx}">Копировать</button>
                </div>
                <div class="tsr-roleplay-card__body">
                    <pre class="tsr-roleplay-lecture-text">${escapeHtml(item.text || '')}</pre>
                </div>
            </div>
        `).join('');

        container.querySelectorAll('.tsr-roleplay-copy-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const item = items[parseInt(btn.dataset.copyIdx)];
                navigator.clipboard.writeText(item.text || '').then(() => showMessage('Скопировано!', 'success'));
            });
        });
    }
}

window.renderRoleplay = renderRoleplay;
