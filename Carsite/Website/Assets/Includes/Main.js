const accountImage = document.querySelector('.account img');
if (accountImage) {
    accountImage.addEventListener('click', function () {
        const account = this.closest('.account');
        account.classList.toggle('active');
    });

    document.addEventListener('click', function (e) {
        const account = document.querySelector('.account');
        if (account && !account.contains(e.target)) {
            account.classList.remove('active');
        }
    });
}

const startButton = document.querySelector('.button-primary');
if (startButton) {
    startButton.addEventListener('click', function (e) {
        e.preventDefault();
        const modal = document.getElementById('loginModal');
        if (modal) modal.classList.remove('hidden');
    });
}

const modalClose = document.querySelector('.modal-close');
if (modalClose) {
    modalClose.addEventListener('click', function () {
        const modal = document.getElementById('loginModal');
        if (modal) modal.classList.add('hidden');
    });
}

const modal = document.getElementById('loginModal');
if (modal) {
    modal.addEventListener('click', function (e) {
        if (e.target === this) {
            this.classList.add('hidden');
        }
    });
}

document.querySelectorAll('.slider').forEach(sliderGroup => {
    const input = sliderGroup.querySelector('#Range');
    const output = sliderGroup.querySelector('#Value');
    input.addEventListener('input', () => {
        output.textContent = input.value;
    });
});

const brandButtons = document.querySelectorAll('.brand-button');
const transmissionCheckboxes = document.querySelectorAll('input[name="transmission[]"]');
const priceInput = document.querySelector('input[name="price"]');
const personsInput = document.querySelector('input[name="personen"]');
const cars = document.querySelectorAll('.car-details');

let selectedBrands = [];

brandButtons.forEach(button => {
    button.addEventListener('click', () => {
        const brand = button.dataset.brand;
        button.classList.toggle('active');
        if (button.classList.contains('active')) {
            selectedBrands.push(brand);
        } else {
            selectedBrands = selectedBrands.filter(b => b !== brand);
        }

        renderSelectedBrands();
        applyFilters();
    });
});

function applyFilters() {
    const selectedTransmissions = Array.from(transmissionCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);

    const maxPrice = priceInput ? parseFloat(priceInput.value) : Infinity;
    const minPersons = personsInput ? parseInt(personsInput.value) : 0;

    cars.forEach(car => {
        const carBrand = car.dataset.brand;
        const carTransmission = car.dataset.transmission;
        const carPrice = parseFloat(car.dataset.price);
        const carPersons = parseInt(car.dataset.persons);

        let show = true;

        if (selectedBrands.length > 0 && !selectedBrands.includes(carBrand)) {
            show = false;
        }

        if (selectedTransmissions.length > 0 && !selectedTransmissions.includes(carTransmission)) {
            show = false;
        }

        if (maxPrice > carPrice) show = false;
        if (carPersons < minPersons) show = false;

        car.style.display = show ? 'block' : 'none';
    });
}

transmissionCheckboxes.forEach(cb => cb.addEventListener('change', applyFilters));
if (priceInput) priceInput.addEventListener('input', applyFilters);
if (personsInput) personsInput.addEventListener('input', applyFilters);
applyFilters();

const selectedContainer = document.getElementById('selected-brands');

function renderSelectedBrands() {
    selectedContainer.innerHTML = '';

    if (selectedBrands.length === 0) {
        selectedContainer.innerHTML = '<p>Geen merken geselecteerd</p>';
        return;
    }

    selectedBrands.forEach(brand => {
        const item = document.createElement('span');
        item.classList.add('selected-item');
        item.innerHTML = `
            ${brand}
            <button type="button" data-brand="${brand}">✕</button>
        `;

        item.querySelector('button').addEventListener('click', () => {
            selectedBrands = selectedBrands.filter(b => b !== brand);

            document.querySelector(`.brand-button[data-brand="${brand}"]`)
                ?.classList.remove('active');

            renderSelectedBrands();
            applyFilters();
        });

        selectedContainer.appendChild(item);
    });
}

function loadPage() {
    fetch('Website/Pages/Detail/Base.php')
        .then(res => res.text())
        .then(html => {
            document.body.innerHTML = html;
        });
}