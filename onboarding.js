document.addEventListener('DOMContentLoaded', () => {
    
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const goNextBtn = document.getElementById('goNextBtn');
    const backBtn = document.getElementById('backBtn');
    const step2BackBtn = document.getElementById('step2BackBtn');
    const nextLabel = document.getElementById('nextLabel');
    const pageLabel = document.getElementById('pageLabel');
    const progressFill = document.getElementById('progressFill');
    const finalSubmitBtn = document.getElementById('finalSubmitBtn');
    
    const onboardingForm = document.getElementById('onboardingForm');
    const progressInfo = document.getElementById('progressInfo');
    const progressBar = document.getElementById('progressBar');
    const successMessage = document.getElementById('successMessage');
    const langContainer = document.getElementById('langContainer');

    goNextBtn.addEventListener('click', () => {
        step1.style.display = 'none';
        step2.style.display = 'block';
        pageLabel.innerText = 'Page 2 of 2';
        progressFill.style.width = '100%';
        backBtn.style.visibility = 'visible'; 
        nextLabel.style.visibility = 'hidden'; 
    });

    const goBack = () => {
        step2.style.display = 'none';
        step1.style.display = 'block';
        pageLabel.innerText = 'Page 1 of 2';
        progressFill.style.width = '50%';
        backBtn.style.visibility = 'hidden';
        nextLabel.style.visibility = 'visible';
    };

    backBtn.addEventListener('click', goBack);
    if(step2BackBtn) step2BackBtn.addEventListener('click', goBack);

    finalSubmitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        onboardingForm.style.display = 'none';
        progressInfo.style.display = 'none';
        progressBar.style.display = 'none';
        langContainer.style.display = 'none';
        
        successMessage.style.display = 'flex';
    });

    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.input-wrapper').remove();
        });
    });

    setupDynamicSection('addOtaBtn', 'otaContainer', 'Input OTA');
    setupDynamicSection('addCompBtn', 'compContainer', 'Input competitor');

    function setupDynamicSection(btnId, containerId, placeholderText) {
        const btn = document.getElementById(btnId);
        const container = document.getElementById(containerId);
        
        const trashIcon = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                <line x1="10" y1="11" x2="10" y2="17"></line>
                <line x1="14" y1="11" x2="14" y2="17"></line>
            </svg>
        `;

        btn.addEventListener('click', () => {
            const currentCount = container.querySelectorAll('input').length;
            if (currentCount < 7) {
                const wrapper = document.createElement('div');
                wrapper.className = 'input-wrapper';

                const input = document.createElement('input');
                input.type = 'text';
                input.placeholder = placeholderText;

                const deleteBtn = document.createElement('button');
                deleteBtn.type = 'button';
                deleteBtn.className = 'delete-btn';
                deleteBtn.innerHTML = trashIcon;
                
                deleteBtn.addEventListener('click', () => {
                    wrapper.remove();
                });

                wrapper.appendChild(input);
                wrapper.appendChild(deleteBtn);
                container.appendChild(wrapper);
            }
        });
    }

    const langMenu = document.getElementById('langMenu');
    const langItems = document.querySelectorAll('.lang-item');
    const triggerText = langContainer.querySelector('.lang-trigger span');

    langContainer.querySelector('.lang-trigger').addEventListener('click', (e) => {
        e.stopPropagation();
        closeAllDropdowns();
        const isVisible = langMenu.style.display === 'block';
        langMenu.style.display = isVisible ? 'none' : 'block';
    });

    langItems.forEach(item => {
        item.addEventListener('click', () => {
            langItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            triggerText.innerText = item.innerText;
            langMenu.style.display = 'none';
        });
    });

    const customDropdowns = document.querySelectorAll('.custom-dropdown');
    customDropdowns.forEach(dropdown => {
        const input = dropdown.querySelector('.dropdown-input');
        const list = dropdown.querySelector('.options-list');
        const items = list.querySelectorAll('.option-item');

        input.addEventListener('click', (e) => {
            e.stopPropagation();
            closeAllDropdowns();
            list.classList.add('show');
        });

        input.addEventListener('focus', () => {
            list.classList.add('show');
        });

        input.addEventListener('input', (e) => {
            const filterText = e.target.value.toLowerCase();
            items.forEach(item => {
                const text = item.innerText.toLowerCase();
                if (text.includes(filterText)) item.classList.remove('hidden');
                else item.classList.add('hidden');
            });
            list.classList.add('show');
        });

        items.forEach(item => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                input.value = item.innerText;
                list.classList.remove('show');
                items.forEach(i => i.classList.remove('hidden'));
            });
        });
    });

    window.addEventListener('click', () => {
        closeAllDropdowns();
    });

    function closeAllDropdowns() {
        langMenu.style.display = 'none';
        document.querySelectorAll('.options-list').forEach(list => list.classList.remove('show'));
    }
});