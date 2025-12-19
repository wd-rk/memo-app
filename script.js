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

    // Save to LocalStorage
    function saveTodos() {
        const todos = [];
        const rows = document.querySelectorAll('.todo-row');
        rows.forEach(row => {
            const text = row.querySelector('.todo-text').value;
            const date = row.querySelector('.todo-date').value;
            const completed = row.querySelector('.todo-check').checked;
            todos.push({ text, date, completed });
        });
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    // Load from LocalStorage
    function loadTodos() {
        const saved = localStorage.getItem('todos');
        if (!saved) return false;
        try {
            const todos = JSON.parse(saved);
            if (!Array.isArray(todos) || todos.length === 0) return false;

            todos.forEach(todo => {
                createRow(todo.text, todo.date, todo.completed);
            });
            return true;
        } catch (e) {
            console.error('Failed to load todos:', e);
            return false;
        }
    }

    // Function to add a new row
    function createRow(text = '', date = '', completed = false) {
        const clone = template.content.cloneNode(true);
        const row = clone.querySelector('.todo-row');
        const deleteBtn = clone.querySelector('.btn-delete');
        const checkbox = clone.querySelector('.todo-check');
        const textInput = clone.querySelector('.todo-text');
        const dateInput = clone.querySelector('.todo-date');

        // Initial values
        textInput.value = text;
        dateInput.value = date;
        checkbox.checked = completed;
        if (completed) {
            row.classList.add('completed');
        }

        // Function to update status based on date
        function updateStatus() {
            const inputDateVal = dateInput.value;
            // Reset classes
            row.classList.remove('status-warning-2', 'status-warning-1', 'status-expired');

            if (!inputDateVal) return; // No date set

            const targetDate = new Date(inputDateVal);
            targetDate.setHours(0, 0, 0, 0);

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            // Calculate difference in days
            const diffTime = targetDate - today;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            if (diffDays < 0) {
                // Expired
                row.classList.add('status-expired');
            } else if (diffDays <= 1) {
                // Today or Tomorrow (Remaining <= 1 day)
                row.classList.add('status-warning-1');
            } else if (diffDays === 2) {
                // Day after tomorrow (Remaining 2 days)
                row.classList.add('status-warning-2');
            }
        }

        // Initialize status
        updateStatus();

        // Listen for date changes
        dateInput.addEventListener('change', () => {
            updateStatus();
            saveTodos();
        });

        // Listen for text changes
        textInput.addEventListener('input', saveTodos);

        // Delete functionality
        deleteBtn.addEventListener('click', () => {
            row.style.opacity = '0';
            row.style.transform = 'translateY(-10px)';
            setTimeout(() => {
                row.remove();
                saveTodos();
            }, 200);
        });

        // Checkbox toggle functionality (visual style)
        checkbox.addEventListener('change', (e) => {
            if (e.target.checked) {
                row.classList.add('completed');
            } else {
                row.classList.remove('completed');
            }
            saveTodos();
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
        saveTodos();
    });

    // Initialize with data or empty row
    if (!loadTodos()) {
        createRow();
    }
});
