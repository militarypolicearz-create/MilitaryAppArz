let currentAuthMode = 'employee';

function isRank5to8(position) {
    if (!position) return false;
    const p = position.toLowerCase();
    return /надзиратель|начальник блока|инспектор|начальник инспекции/.test(p);
}

function isPermanentEmployee() {
    return !!(currentUser && currentUser.permanent === true);
}

function applyPermanentRestrictions() {
    if (!isPermanentEmployee()) return;

    const vpTabs = document.getElementById('vpTabs');
    if (vpTabs) vpTabs.style.display = 'none';

    document.querySelectorAll('.app-topbar__tabs .tab').forEach(tab => {
        const id = tab.dataset.tab;
        if (['exam', 'retraining', 'decree', 'claim', 'admin'].includes(id)) {
            tab.style.display = 'none';
        }
    });
}

function setAuthMode(mode) {
    currentAuthMode = mode;
    const tabEmp = document.getElementById('authTabEmployee');
    const tabBoss = document.getElementById('authTabBoss');
    const passGroup = document.getElementById('authPasswordGroup');
    const posGroup = document.getElementById('authPositionGroup');
    const posInput = document.getElementById('authPosition');
    const footerText = document.getElementById('authFooterText');
    const actionBtn = document.getElementById('authActionBtn');
    const statusEl = document.getElementById('authStatus');

    if (tabEmp) tabEmp.classList.toggle('active', mode === 'employee');
    if (tabBoss) tabBoss.classList.toggle('active', mode === 'boss');

    if (passGroup) passGroup.style.display = mode === 'boss' ? '' : 'none';
    if (posGroup) posGroup.style.display = mode === 'employee' ? '' : 'none';
    if (posInput && mode !== 'employee') posInput.value = '';

    if (footerText) {
        footerText.textContent = mode === 'boss'
            ? 'Вход для руководства ТСР (требуется код доступа)'
            : 'Доступ для сотрудников Тюрьмы Строгого Режима (должности 5–8)';
    }
    if (actionBtn) {
        actionBtn.textContent = mode === 'boss' ? 'Войти как руководство' : 'Войти в систему';
    }
    if (statusEl) statusEl.style.display = 'none';
}

function loginUser(username, password) {
    if (!username || username.trim() === '') {
        showAuthStatus('Введите ник', 'error');
        return false;
    }

    const formattedUsername = formatUsername(username);

    if (currentAuthMode === 'boss') {
        if (!password || password.length === 0) {
            showAuthStatus('Введите код доступа', 'error');
            return false;
        }

        if (window.TSR_BOSS &&
            formattedUsername.toLowerCase() === window.TSR_BOSS.username.toLowerCase()) {
            if (password.trim() !== window.TSR_BOSS.password) {
                showAuthStatus('Неверный пароль', 'error');
                return false;
            }
            return performAuth(window.TSR_BOSS.username, window.TSR_BOSS, false);
        }

        const deputies = (typeof TSR_DEPUTIES !== 'undefined') ? TSR_DEPUTIES : [];
        const deputy = deputies.find(d =>
            d.username && d.username !== 'Вакантно' &&
            d.username.toLowerCase() === formattedUsername.toLowerCase()
        );
        if (deputy) {
            if (!deputy.password) {
                showAuthStatus('Для вашей должности не задан пароль', 'error');
                return false;
            }
            if (password.trim() !== deputy.password) {
                showAuthStatus('Неверный пароль', 'error');
                return false;
            }
            return performAuth(deputy.username, {
                id: deputy.id,
                username: deputy.username,
                position: deputy.position,
                type: 'tsr_deputy'
            }, false);
        }

        const employeesData = loadEmployeesData();
        const employee = Object.values(employeesData).find(emp =>
            emp.username.toLowerCase() === formattedUsername.toLowerCase() &&
            emp.username !== 'Вакантно'
        );

        if (!employee) {
            showAuthStatus(`Сотрудник "${formattedUsername}" не найден`, 'error');
            return false;
        }

        const correctCode = getAccessCode(employee.id);
        if (!correctCode) {
            showAuthStatus('Для вашей должности не задан код доступа', 'error');
            return false;
        }
        if (password.trim() !== correctCode) {
            showAuthStatus('Неверный код доступа', 'error');
            return false;
        }

        return performAuth(formattedUsername, employee, false);
    }

    const posSelect = document.getElementById('authPosition');
    const selectedPosition = posSelect ? posSelect.value : '';

    if (!selectedPosition) {
        showAuthStatus('Выберите вашу должность', 'error');
        return false;
    }

    if (!isRank5to8(selectedPosition)) {
        showAuthStatus('Доступ разрешён только для должностей 5–8', 'error');
        return false;
    }

    const fakeEmployee = {
        id: 'permanent_' + formattedUsername.toLowerCase(),
        username: formattedUsername,
        position: selectedPosition,
        type: 'officer'
    };

    return performAuth(formattedUsername, fakeEmployee, true);
}

function checkAuth() {
    const savedUser = localStorage.getItem('currentUser');
    const authDate = localStorage.getItem('authDate');
    if (!savedUser) return false;

    try {
        currentUser = JSON.parse(savedUser);

        if (currentUser.type === 'tsr_boss' && window.TSR_BOSS) {
            currentUser.type = window.TSR_BOSS.type;
            currentUser.position = window.TSR_BOSS.position;
            return true;
        }

        if (currentUser.type === 'tsr_deputy') {
            const deputies = (typeof TSR_DEPUTIES !== 'undefined') ? TSR_DEPUTIES : [];
            const dep = deputies.find(d =>
                d.id === currentUser.id ||
                (d.username && d.username.toLowerCase() === currentUser.username.toLowerCase())
            );
            if (dep) {
                currentUser.username = dep.username;
                currentUser.position = dep.position;
                currentUser.type = 'tsr_deputy';
                return true;
            }
            localStorage.removeItem('currentUser');
            localStorage.removeItem('authDate');
            return false;
        }

        if (currentUser.permanent === true) {
            return true;
        }

        if (!authDate) return false;
        const daysPassed = (Date.now() - parseInt(authDate)) / (1000 * 60 * 60 * 24);
        if (daysPassed >= AUTH_EXPIRY_DAYS) {
            localStorage.removeItem('currentUser');
            localStorage.removeItem('authDate');
            return false;
        }

        const employeesData = loadEmployeesData();
        const employee = Object.values(employeesData).find(emp =>
            emp.username.toLowerCase() === currentUser.username.toLowerCase() &&
            emp.username !== 'Вакантно'
        );
        if (!employee) {
            localStorage.removeItem('currentUser');
            localStorage.removeItem('authDate');
            return false;
        }
        currentUser.type = employee.type;
        currentUser.position = employee.position;
        return true;
    } catch (e) {
        return false;
    }
}

function performAuth(username, forceEmployee = null, permanent = false) {
    let employee = forceEmployee;

    if (!employee) {
        const employeesData = loadEmployeesData();
        employee = Object.values(employeesData).find(emp =>
            emp.username.toLowerCase() === username.toLowerCase() &&
            emp.username !== 'Вакантно'
        );
    }

    if (!employee) {
        showAuthStatus('Сотрудник не найден.', 'error');
        return false;
    }

    currentUser = {
        username: employee.username,
        type: employee.type,
        position: employee.position,
        id: employee.id,
        permanent: permanent === true
    };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));

    if (!permanent) {
        localStorage.setItem('authDate', String(Date.now()));
    } else {
        localStorage.removeItem('authDate');
    }

    showAuthStatus(`Добро пожаловать, ${employee.username}! (${employee.position})`, 'success');

    setTimeout(() => {
        const authModal = document.getElementById('authModal');
        const app = document.getElementById('app');
        const userNameDisplay = document.getElementById('userNameDisplay');
        const userRoleDisplay = document.getElementById('userRoleDisplay');
        const usernameInput = document.getElementById('username');
        const avatar = document.getElementById('userAvatar');
        const currentUsernameDisplay = document.getElementById('currentUsernameDisplay');
        const currentUserRoleDisplay = document.getElementById('currentUserRoleDisplay');
        const avatarInline = document.getElementById('userAvatarInline');

        if (authModal) {
            authModal.style.opacity = '0';
            authModal.style.transition = 'opacity 0.5s ease';
            setTimeout(() => authModal.style.display = 'none', 500);
        }
        if (app) {
            app.style.display = 'block';
            app.style.opacity = '0';
            app.style.transition = 'opacity 0.5s ease';
            setTimeout(() => app.style.opacity = '1', 100);
        }
        if (userNameDisplay) userNameDisplay.textContent = employee.username;
        if (userRoleDisplay) userRoleDisplay.textContent = employee.position;
        if (currentUsernameDisplay) currentUsernameDisplay.textContent = employee.username;
        if (currentUserRoleDisplay) currentUserRoleDisplay.textContent = employee.position;

        const icons = {
            curator: '★',
            senior_officer: '◆',
            officer: '●',
            cadet: '○',
            tsr_boss: '⚖'
        };
        const icon = icons[employee.type] || '·';
        if (avatar) avatar.textContent = icon;
        if (avatarInline) avatarInline.textContent = icon;

        if (usernameInput) {
            usernameInput.disabled = false;
            usernameInput.style.pointerEvents = 'auto';
            usernameInput.style.opacity = '1';
        }

        if (typeof applyPermanentRestrictions === 'function') applyPermanentRestrictions();
        if (typeof updateRankMessage === 'function') updateRankMessage();
        if (typeof openHome === 'function') openHome();
    }, 600);
    return true;
}

function logoutUser() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('authDate');
    localStorage.removeItem('adminAuthenticated');
    isAdminAuthenticated = false;

    if (typeof test !== 'undefined' && test && typeof clearTestState === 'function') {
        clearTestState();
    }
    currentUser = null;
    if (typeof test !== 'undefined') test = null;
    if (typeof blocked !== 'undefined') blocked = false;
    if (typeof isAdminAuthenticated !== 'undefined') isAdminAuthenticated = false;

    document.querySelectorAll('.modal-overlay').forEach(modal => {
        if (modal.id !== 'authModal' && modal.id !== 'disclaimerModal' && modal.id !== 'employeeSelectionModal') {
            modal.remove();
        }
    });

    const app = document.getElementById('app');
    const authModal = document.getElementById('authModal');
    const statusEl = document.getElementById('authStatus');
    const usernameInput = document.getElementById('authUsername');
    const passwordInput = document.getElementById('authPassword');
    const posSelect = document.getElementById('authPosition');

    if (app) {
        app.style.opacity = '0';
        setTimeout(() => app.style.display = 'none', 500);
    }
    if (authModal) {
        authModal.style.display = 'flex';
        authModal.style.opacity = '1';
    }
    if (statusEl) statusEl.style.display = 'none';
    if (usernameInput) usernameInput.value = '';
    if (passwordInput) passwordInput.value = '';
    if (posSelect) posSelect.value = '';

    document.querySelectorAll("input, button, textarea, select").forEach(el => {
        el.disabled = false;
    });

    if (typeof hideWarningBanner === 'function') hideWarningBanner();
    if (typeof updateRankMessage === 'function') updateRankMessage();
    showMessage('Вы вышли из системы', 'info');
}

function authenticateAdmin() {
    if (isAdminAuthenticated === true) return true;

    const pwd = prompt("Введите пароль для Админки:");
    if (pwd === ADMIN_PASSWORD) {
        isAdminAuthenticated = true;
        localStorage.setItem('adminAuthenticated', 'true');
        showMessage("Доступ в админ-панель разрешён", "success");
        return true;
    }
    alert("Неверный пароль!");
    return false;
}

function logoutAdmin() {
    isAdminAuthenticated = false;
    localStorage.removeItem('adminAuthenticated');
    showMessage("Выход из админ-панели выполнен", "info");
    if (typeof openExamTab === 'function') openExamTab();
    if (typeof setTopbarActive === 'function') setTopbarActive('exam');
    if (typeof clearSidebarActive === 'function') clearSidebarActive();
}

function initAuthTabs() {
    const tabEmp = document.getElementById('authTabEmployee');
    const tabBoss = document.getElementById('authTabBoss');
    const actionBtn = document.getElementById('authActionBtn');
    const usernameInput = document.getElementById('authUsername');
    const passwordInput = document.getElementById('authPassword');

    if (tabEmp) {
        tabEmp.addEventListener('click', () => {
            setAuthMode('employee');
            if (passwordInput) passwordInput.value = '';
        });
    }
    if (tabBoss) {
        tabBoss.addEventListener('click', () => {
            setAuthMode('boss');
        });
    }

    if (actionBtn) {
        actionBtn.addEventListener('click', () => {
            const username = usernameInput ? usernameInput.value : '';
            const password = passwordInput ? passwordInput.value : '';
            loginUser(username, password);
        });
    }

    if (usernameInput) {
        usernameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                if (currentAuthMode === 'employee') {
                    loginUser(usernameInput.value, '');
                } else if (passwordInput) {
                    passwordInput.focus();
                }
            }
        });
    }

    if (passwordInput) {
        passwordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                loginUser(
                    usernameInput ? usernameInput.value : '',
                    passwordInput.value
                );
            }
        });
    }

    setAuthMode('employee');
}

document.addEventListener('DOMContentLoaded', initAuthTabs);

window.loginUser = loginUser;
window.checkAuth = checkAuth;
window.performAuth = performAuth;
window.logoutUser = logoutUser;
window.authenticateAdmin = authenticateAdmin;
window.logoutAdmin = logoutAdmin;
window.setAuthMode = setAuthMode;
window.initAuthTabs = initAuthTabs;
window.isPermanentEmployee = isPermanentEmployee;
window.applyPermanentRestrictions = applyPermanentRestrictions;
