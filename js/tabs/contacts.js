function renderContacts() {
    if (typeof hideAllMainAreas === 'function') hideAllMainAreas();
    if (typeof showMainArea === 'function') showMainArea('contactsArea');
    if (typeof setBreadcrumbPath === 'function') {
        setBreadcrumbPath(['Главная', 'Контакты']);
    } else if (typeof setBreadcrumb === 'function') {
        setBreadcrumb('Контакты');
    }
    if (typeof hideWarningBanner === 'function') hideWarningBanner();

    const area = document.getElementById('contactsArea');
    if (!area) return;

    area.innerHTML = `
        <div class="contacts-container">
            <div class="contacts-header">
                <h2 class="contacts-header__title">Контактные данные</h2>
                <div class="contacts-header__subtitle">Актуальные контакты руководства Тюрьмы Строгого Режима</div>
            </div>

            <div class="contacts-grid">
                <div class="contact-card contact-card--admin">
                    <div class="contact-card__head">
                        <div class="contact-card__avatar">JA</div>
                        <div class="contact-card__info">
                            <div class="contact-card__name">Jan_Abobbi</div>
                            <div class="contact-card__position">Главный Администратор</div>
                        </div>
                    </div>
                    <div class="contact-card__row">
                        <strong>Discord</strong>
                        <span>trombes</span>
                    </div>
                    <div class="contact-card__note">
                        Главный Администратор сайта и системы тестирования и Заместитель. Отвечает за техническую поддержку, исправление ошибок и обновления портала.
                    </div>
                </div>

                <div class="contact-card contact-card--curator">
                    <div class="contact-card__head">
                        <div class="contact-card__avatar">FF</div>
                        <div class="contact-card__info">
                            <div class="contact-card__name">Francesco_France</div>
                            <div class="contact-card__position">Начальник Тюрьмы Строгого Режима</div>
                        </div>
                    </div>
                    <div class="contact-card__row">
                        <strong>Discord</strong>
                        <span>abimaze</span>
                    </div>
                    <div class="contact-card__note">
                        Актуальный Начальник Тюрьмы Строгого Режима. Отвечает за работу Тюрьмы, взаимодействие с другими организациями и соблюдение внутреннего распорядка.
                    </div>
                </div>
            </div>
        </div>
    `;
}

window.renderContacts = renderContacts;
