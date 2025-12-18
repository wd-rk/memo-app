document.addEventListener('DOMContentLoaded', () => {
    const listContainer = document.getElementById('todo-list');
    const addButton = document.getElementById('add-btn');
    const template = document.getElementById('row-template');
    const themeBtn = document.getElementById('theme-toggle');

    // Theme Logic
    const savedTheme = localStorage.getItem('theme');
    // Default to dark if nothing saved, or if saved is 'dark'
    if (savedTheme === 'light') {
        document.body.setAttribute('data-theme', 'light');
    } else {
        // Explicitly set dark or leave empty implies default variables (which are dark)
        document.body.setAttribute('data-theme', 'dark');
    }

    themeBtn.addEventListener('click', () => {
        const currentTheme = document.body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // Function to add a new row
    function createRow(text = '', date = '') {
        const clone = template.content.cloneNode(true);
        const row = clone.querySelector('.todo-row');
        const deleteBtn = clone.querySelector('.btn-delete');
        const checkbox = clone.querySelector('.todo-check');
        const textInput = clone.querySelector('.todo-text');
        const dateInput = clone.querySelector('.todo-date');

        // Initial values
        if (text) textInput.value = text;
        if (date) dateInput.value = date;

        // Delete functionality
        deleteBtn.addEventListener('click', () => {
            row.style.opacity = '0';
            row.style.transform = 'translateY(-10px)';
            setTimeout(() => {
                row.remove();
            }, 200);
        });

        // Checkbox toggle functionality (visual style)
        checkbox.addEventListener('change', (e) => {
            if (e.target.checked) {
                row.classList.add('completed');
            } else {
                row.classList.remove('completed');
            }
        });

        // Add animation class
        row.style.opacity = '0';
        row.style.transform = 'translateY(10px)';

        listContainer.appendChild(row);

        // Trigger animation
        requestAnimationFrame(() => {
            row.style.opacity = '1';
            row.style.transform = 'translateY(0)';
        });
    }

    // Add event listener to main add button
    addButton.addEventListener('click', () => {
        createRow();
    });

    // Initialize with one row
    createRow();
});
