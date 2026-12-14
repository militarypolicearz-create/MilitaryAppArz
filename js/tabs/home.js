function renderHome() {
    if (typeof hideAllMainAreas === 'function') hideAllMainAreas();
    if (typeof showMainArea === 'function') showMainArea('homeArea');
    if (typeof setBreadcrumbPath === 'function') {
        setBreadcrumbPath(['Главная']);
    } else if (typeof setBreadcrumb === 'function') {
        setBreadcrumb('Главная');
    }
    if (typeof hideWarningBanner === 'function') hideWarningBanner();

    const area = document.getElementById('homeArea');
    if (!area) return;

    const faq = [
        {
            q: 'Что такое Тюрьма Строгого Режима?',
            a: 'Тюрьма Строгого Режима — федеральное исправительное учреждение штата Space. Сотрудники обеспечивают охрану заключённых, контроль периметра и порядок на территории объекта, а руководство следит за дисциплиной и внутренним распорядком.'
        },
        {
            q: 'Как работает система повышения для 5-9?',
            a: 'Сотрудники от звания Надзиратель до Заместителя Начальника ведут отчёты о проделанной работе в отдельном разделе. На основании сданных отчётов руководство отслеживает активность, проверяет выполнение обязанностей и принимает решение о повышении по службе в соответствии с испытательными сроками.'
        },
        {
            q: 'Как снимать выговоры для 5-8?',
            a: 'В разделе снятия выговоров сотрудники 5-8 могут подать рапорт с указанием причины и доказательств исправления. Руководство рассматривает заявку, после чего выговор снимается. Такой порядок позволяет вести честный учёт дисциплинарных взысканий.'
        },
        {
            q: 'Полезен ли сайт для Руководства Тюрьмы?',
            a: 'Да, портал даёт руководству полную картину: состав сотрудников и занятые должности, поданные отчёты, дисциплинарные записи, обращения на освобождение и собственные рапорты. Это ускоряет проверку и избавляет от ручного сбора информации.'
        },
        {
            q: 'На каких устройствах сайт работает?',
            a: 'Портал корректно работает на компьютерах, ноутбуках, планшетах и смартфонах. Он не требует установки приложений — достаточно открыть его в браузере, а меню и формы автоматически подстраиваются под размер экрана.'
        }
    ];

    area.innerHTML = `
        <div class="home-container">
            <div class="home-hero">
                <div class="home-hero__title-wrap">
                    <span class="home-hero__accent"></span>
                    <h1 class="home-hero__title">Тюрьма Строгого Режима</h1>
                </div>
                <div class="home-hero__subtitle">Система управления и внутренней отчётности Федеральной Тюрьмы</div>
                <p class="home-hero__text">
                    Это внутренний портал Тюрьмы Строгого Режима штата Space.
                    Здесь проводятся призывы, ведутся отчёты, уставы и учёт сотрудников ТСР.
                </p>
                <button class="home-hero__btn" id="homeGoBtn">Перейти к работе</button>
            </div>

            <div class="home-faq">
                <h2 class="home-faq__title">Часто задаваемые вопросы</h2>
                <div class="home-faq__list">
                    ${faq.map((item, index) => `
                        <div class="home-faq__item" data-faq-index="${index}">
                            <div class="home-faq__q">
                                <span>${escapeHtml(item.q)}</span>
                                <span class="home-faq__toggle">+</span>
                            </div>
                            <div class="home-faq__a">${escapeHtml(item.a)}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;

    const goBtn = document.getElementById('homeGoBtn');
    if (goBtn) {
        goBtn.addEventListener('click', () => {
            if (typeof openExamTab === 'function') {
                setTopbarActive('exam');
                openExamTab();
            }
        });
    }

    area.querySelectorAll('.home-faq__item').forEach(item => {
        const q = item.querySelector('.home-faq__q');
        const toggle = item.querySelector('.home-faq__toggle');
        q.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');
            area.querySelectorAll('.home-faq__item').forEach(i => {
                i.classList.remove('open');
                const t = i.querySelector('.home-faq__toggle');
                if (t) t.textContent = '+';
            });
            if (!isOpen) {
                item.classList.add('open');
                if (toggle) toggle.textContent = '−';
            }
        });
    });
}

window.renderHome = renderHome;
