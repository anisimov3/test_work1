// валидация range
function validateAndSync() {
    const rangeMin = document.querySelector('input[name="range-min"]');
    const rangeMax = document.querySelector('input[name="range-max"]');
    const rangeMinInput = document.querySelector('input[name="range-min-input"]');
    const rangeMaxInput = document.querySelector('input[name="range-max-input"]');
    
    if (!rangeMin || !rangeMax || !rangeMinInput || !rangeMaxInput) return;
    
    let minValue = parseInt(rangeMin.value) || 0;
    let maxValue = parseInt(rangeMax.value) || 150;
    
    minValue = Math.max(0, Math.min(150, minValue));
    maxValue = Math.max(0, Math.min(150, maxValue));
    
    if (minValue > maxValue) {
        minValue = maxValue;
    }
    
    rangeMin.value = minValue;
    rangeMax.value = maxValue;
    rangeMinInput.value = minValue;
    rangeMaxInput.value = maxValue;
    
    const slider = document.querySelector('.range-slider');
    if (slider) {
        const minPercent = (minValue / 150) * 100;
        const maxPercent = (maxValue / 150) * 100;
        slider.style.setProperty('--min-percent', minPercent + '%');
        slider.style.setProperty('--max-percent', maxPercent + '%');
    }
}

// обновление range из текстовых полей
function updateFromInputs() {
    const rangeMin = document.querySelector('input[name="range-min"]');
    const rangeMax = document.querySelector('input[name="range-max"]');
    const rangeMinInput = document.querySelector('input[name="range-min-input"]');
    const rangeMaxInput = document.querySelector('input[name="range-max-input"]');
    
    if (!rangeMin || !rangeMax || !rangeMinInput || !rangeMaxInput) return;
    
    let minValue = parseInt(rangeMinInput.value) || 0;
    let maxValue = parseInt(rangeMaxInput.value) || 150;
    
    minValue = Math.max(0, Math.min(150, minValue));
    maxValue = Math.max(0, Math.min(150, maxValue));
    
    rangeMin.value = minValue;
    rangeMax.value = maxValue;

    validateAndSync();
}

// radio
function handleRadioChange() {
    const radioButtons = document.querySelectorAll('input[name="language"]');
    const radioLabels = document.querySelectorAll('.radio-label');
    
    radioButtons.forEach((radio, index) => {
        radio.addEventListener('change', function() {
            radioLabels.forEach(label => {
                label.classList.remove('active');
            });
            
            if (this.checked) {
                radioLabels[index].classList.add('active');
            }
        });
    });
    
    radioButtons.forEach((radio, index) => {
        if (radio.checked) {
            radioLabels[index].classList.add('active');
        }
    });
}

// текущий год
function updateCurrentYear() {
    const currentYearElement = document.getElementById('current-year');
    if (currentYearElement) {
        const currentYear = new Date().getFullYear();
        currentYearElement.textContent = currentYear;
    }
}

// валидация формы
function validateForm() {
    const form = document.querySelector('.form');
    const errorMessage = document.getElementById('error-message');
    const errorText = document.querySelector('.error-text');
    
    if (!form || !errorMessage || !errorText) return false;
    
    errorMessage.style.display = 'none';
    
    const requiredFields = [
        { element: document.querySelector('input[name="range-min-input"]'), name: 'Минимальное значение диапазона' },
        { element: document.querySelector('input[name="range-max-input"]'), name: 'Максимальное значение диапазона' },
        { element: document.querySelector('select[name="selectTemplate"]'), name: 'Выберите select' },
        { element: document.querySelector('input[name="language"]:checked'), name: 'Выберите radio' },
        { element: document.querySelector('input[name="fio"]'), name: 'ФИО' },
        { element: document.querySelector('input[name="age"]'), name: 'Возраст' }
    ];
    
    const requiredCheckbox = document.querySelector('input[name="required-checkbox"]');
    if (!requiredCheckbox || !requiredCheckbox.checked) {
        showError('Необходимо отметить обязательный checkbox');
        return false;
    }
    
    for (let field of requiredFields) {
        if (!field.element || !field.element.value || field.element.value.trim() === '') {
            showError(`Поле "${field.name}" обязательно для заполнения`);
            return false;
        }
    }
    
    const fioField = document.querySelector('input[name="fio"]');
    if (fioField && fioField.value) {
        const fioValue = fioField.value.trim();
        const words = fioValue.split(/\s+/).filter(word => word.length > 0);
        
        if (words.length !== 3) {
            showError('ФИО должно содержать ровно 3 слова (Фамилия Имя Отчество)');
            return false;
        }
        
        for (let i = 0; i < words.length; i++) {
            if (words[i].length < 2) {
                showError(`Слово "${words[i]}" в ФИО должно содержать не менее 2 символов`);
                return false;
            }
        }
        
        if (/\d/.test(fioValue)) {
            showError('ФИО не должно содержать цифры');
            return false;
        }
    }
    
    const ageField = document.querySelector('input[name="age"]');
    if (ageField && ageField.value) {
        const ageValue = ageField.value.trim();
        
        if (!/^\d+$/.test(ageValue)) {
            showError('Возраст должен содержать только цифры');
            return false;
        }
        
        const age = parseInt(ageValue);
        if (age < 1 || age > 150) {
            showError('Возраст должен быть от 1 до 150 лет');
            return false;
        }
    }
    
    const select = document.querySelector('select[name="selectTemplate"]');
    if (select && select.value === '') {
        showError('Пожалуйста, выберите технологию из списка');
        return false;
    }
    
    return true;
}

// показ ошибки
function showError(message) {
    const errorMessage = document.getElementById('error-message');
    const errorText = document.querySelector('.error-text');
    
    if (errorMessage && errorText) {
        errorText.textContent = message;
        errorMessage.style.display = 'block';
        
        errorMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// скрытие ошибки
function hideError() {
    const errorMessage = document.getElementById('error-message');
    if (errorMessage) {
        errorMessage.style.display = 'none';
    }
}

// показ модального окна
function showModal(formData) {
    const modal = document.getElementById('modal');
    const modalData = document.getElementById('modal-data');
    
    if (!modal || !modalData) return;
    
    let dataHTML = '';
    
    const rangeMin = document.querySelector('input[name="range-min-input"]').value;
    const rangeMax = document.querySelector('input[name="range-max-input"]').value;
    dataHTML += `<div>Диапазон: от ${rangeMin} до ${rangeMax}</div>`;
    
    const selectValue = document.querySelector('select[name="selectTemplate"]').value;
    dataHTML += `<div>Select: ${selectValue}</div>`;
    
    const radioValue = document.querySelector('input[name="language"]:checked').value;
    dataHTML += `<div>Radio: ${radioValue}</div>`;
    
    const fioValue = document.querySelector('input[name="fio"]').value;
    dataHTML += `<div>ФИО: ${fioValue}</div>`;
    
    const ageValue = document.querySelector('input[name="age"]').value;
    dataHTML += `<div>Возраст: ${ageValue}</div>`;
    
    const checkboxes = document.querySelectorAll('input[type="checkbox"]:checked');
    const checkboxValues = Array.from(checkboxes).map(cb => {
        const label = cb.closest('label').querySelector('.checkbox-text').textContent;
        return label;
    });
    dataHTML += `<div>Выбранные checkbox: ${checkboxValues.join(', ')}</div>`;
    
    modalData.innerHTML = dataHTML;
    modal.style.display = 'flex';
    
    document.body.style.overflow = 'hidden';
}

// скрытие модального окна
function hideModal() {
    const modal = document.getElementById('modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const rangeMin = document.querySelector('input[name="range-min"]');
    const rangeMax = document.querySelector('input[name="range-max"]');
    const rangeMinInput = document.querySelector('input[name="range-min-input"]');
    const rangeMaxInput = document.querySelector('input[name="range-max-input"]');
    
    if (rangeMin && rangeMax && rangeMinInput && rangeMaxInput) {
        // для ползунков
        rangeMin.addEventListener('input', validateAndSync);
        rangeMax.addEventListener('input', validateAndSync);
        
        // для инутов
        rangeMinInput.addEventListener('input', updateFromInputs);
        rangeMaxInput.addEventListener('input', updateFromInputs);
        
        // когда пользователь закончил ввод
        rangeMinInput.addEventListener('blur', updateFromInputs);
        rangeMaxInput.addEventListener('blur', updateFromInputs);
        
        validateAndSync();
    }
    
    handleRadioChange();
    
    updateCurrentYear();
    
    // отправка формы
    const form = document.querySelector('.form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); 
            if (validateForm()) {
                hideError();
                showModal(); 
            }
        });
    }
    
    const modal = document.getElementById('modal');
    const modalOverlay = document.querySelector('.modal__overlay');
    const modalClose = document.querySelector('.modal__close');
    
    if (modal && modalOverlay) {
        modalOverlay.addEventListener('click', hideModal);
    }
    
    if (modalClose) {
        modalClose.addEventListener('click', hideModal);
    }
    
    // esc
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            hideModal();
        }
    });
});
