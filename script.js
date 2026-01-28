// Task management system
class TodoApp {
    constructor() {
        this.tasks = [];
        this.currentFilter = 'all';
        this.editingIndex = null;
        this.initializeApp();
    }
    
    initializeApp() {
        // Load tasks from localStorage
        this.loadTasks();
        
        // Set up event listeners
        this.setupEventListeners();
        
        // Initial render
        this.updateDisplay();
        this.updateStats();
        
        // Show welcome message
        this.showNotification('Welcome to JS To-Do List!', 'success');
    }
    
    // Set up all event listeners
    setupEventListeners() {
        // Add task button
        document.getElementById('addBtn').addEventListener('click', () => this.addTask());
        
        // Add task on Enter key
        document.getElementById('taskInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });
        
        // Clear all button
        document.getElementById('clearAllBtn').addEventListener('click', () => this.clearAllTasks());
        
        // Save button
        document.getElementById('saveBtn').addEventListener('click', () => this.saveTasks(true));
        
        // Load button
        document.getElementById('loadBtn').addEventListener('click', () => {
            this.loadTasks(true);
            this.showNotification('Tasks loaded from storage!', 'success');
        });
        
        // Sort button
        document.getElementById('sortBtn').addEventListener('click', () => this.sortTasks());
        
        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.setFilter(e.target.dataset.filter));
        });
        
        // Edit modal buttons
        document.getElementById('cancelEditBtn').addEventListener('click', () => this.closeEditModal());
        document.getElementById('saveEditBtn').addEventListener('click', () => this.saveEditedTask());
        
        // Close modal on outside click
        document.getElementById('editModal').addEventListener('click', (e) => {
            if (e.target.id === 'editModal') this.closeEditModal();
        });
        
        // Close modal on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeEditModal();
        });
    }
    
    // Add a new task
    addTask() {
        const taskInput = document.getElementById('taskInput');
        const text = taskInput.value.trim();
        
        if (text === '') {
            this.showNotification('Please enter a task!', 'error');
            return;
        }
        
        // Add task to array
        this.tasks.push({
            text: text,
            completed: false,
            id: Date.now(), // Unique ID for each task
            createdAt: new Date().toISOString()
        });
        
        // Clear input
        taskInput.value = '';
        taskInput.focus();
        
        // Save and update display
        this.saveTasks();
        this.updateDisplay();
        this.updateStats();
        
        this.showNotification('Task added successfully!', 'success');
    }
    
    // Remove a task by index
    removeTask(index) {
        if (index >= 0 && index < this.tasks.length) {
            const taskText = this.tasks[index].text;
            this.tasks.splice(index, 1);
            
            this.saveTasks();
            this.updateDisplay();
            this.updateStats();
            
            this.showNotification(`Task "${taskText}" removed!`, 'info');
        }
    }
    
    // Toggle task completion status
    toggleTaskCompletion(index) {
        if (index >= 0 && index < this.tasks.length) {
            this.tasks[index].completed = !this.tasks[index].completed;
            
            this.saveTasks();
            this.updateDisplay();
            this.updateStats();
            
            const status = this.tasks[index].completed ? 'completed' : 'active';
            this.showNotification(`Task marked as ${status}!`, 'success');
        }
    }
    
    // Clear all tasks
    clearAllTasks() {
        if (this.tasks.length === 0) {
            this.showNotification('No tasks to clear!', 'info');
            return;
        }
        
        if (confirm(`Are you sure you want to delete all ${this.tasks.length} tasks?`)) {
            this.tasks = [];
            this.saveTasks();
            this.updateDisplay();
            this.updateStats();
            
            this.showNotification('All tasks cleared!', 'info');
        }
    }
    
    // Edit a task
    editTask(index) {
        if (index >= 0 && index < this.tasks.length) {
            this.editingIndex = index;
            const modal = document.getElementById('editModal');
            const editInput = document.getElementById('editInput');
            
            editInput.value = this.tasks[index].text;
            modal.classList.add('active');
            editInput.focus();
        }
    }
    
    // Save edited task
    saveEditedTask() {
        if (this.editingIndex !== null) {
            const editInput = document.getElementById('editInput');
            const newText = editInput.value.trim();
            
            if (newText === '') {
                this.showNotification('Task cannot be empty!', 'error');
                return;
            }
            
            if (newText !== this.tasks[this.editingIndex].text) {
                this.tasks[this.editingIndex].text = newText;
                this.tasks[this.editingIndex].updatedAt = new Date().toISOString();
                
                this.saveTasks();
                this.updateDisplay();
                
                this.showNotification('Task updated successfully!', 'success');
            }
            
            this.closeEditModal();
        }
    }
    
    // Close edit modal
    closeEditModal() {
        this.editingIndex = null;
        document.getElementById('editModal').classList.remove('active');
        document.getElementById('editInput').value = '';
    }
    
    // Set active filter
    setFilter(filter) {
        this.currentFilter = filter;
        
        // Update active button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });
        
        this.updateDisplay();
    }
    
    // Sort tasks alphabetically
    sortTasks() {
        this.tasks.sort((a, b) => a.text.localeCompare(b.text));
        this.saveTasks();
        this.updateDisplay();
        
        this.showNotification('Tasks sorted alphabetically!', 'success');
    }
    
    // Save tasks to localStorage
    saveTasks(showMessage = false) {
        localStorage.setItem('todoTasks', JSON.stringify(this.tasks));
        
        if (showMessage) {
            this.showNotification('Tasks saved to browser storage!', 'success');
        }
    }
    
    // Load tasks from localStorage
    loadTasks(showMessage = false) {
        const saved = localStorage.getItem('todoTasks');
        if (saved) {
            try {
                this.tasks = JSON.parse(saved);
                
                if (showMessage) {
                    this.showNotification('Tasks loaded from browser storage!', 'success');
                }
            } catch (e) {
                console.error('Error loading tasks:', e);
                this.tasks = [];
            }
        } else {
            // Load sample tasks if no saved tasks
            if (this.tasks.length === 0) {
                this.tasks = [
                    { text: 'Learn JavaScript basics', completed: true, id: 1, createdAt: new Date().toISOString() },
                    { text: 'Build a To-Do List app', completed: true, id: 2, createdAt: new Date().toISOString() },
                    { text: 'Practice coding daily', completed: false, id: 3, createdAt: new Date().toISOString() },
                    { text: 'Learn about localStorage', completed: false, id: 4, createdAt: new Date().toISOString() },
                    { text: 'Deploy project to GitHub', completed: false, id: 5, createdAt: new Date().toISOString() }
                ];
                
                if (showMessage) {
                    this.showNotification('Loaded sample tasks!', 'info');
                }
            }
        }
    }
    
    // Update task list display
    updateDisplay() {
        const taskList = document.getElementById('taskList');
        const emptyState = document.getElementById('emptyState');
        
        // Filter tasks based on current filter
        let filteredTasks = this.tasks;
        if (this.currentFilter === 'active') {
            filteredTasks = this.tasks.filter(task => !task.completed);
        } else if (this.currentFilter === 'completed') {
            filteredTasks = this.tasks.filter(task => task.completed);
        }
        
        // Clear task list
        taskList.innerHTML = '';
        
        // Show empty state if no tasks
        if (filteredTasks.length === 0) {
            const filterText = this.currentFilter === 'all' ? '' : this.currentFilter;
            emptyState.innerHTML = `
                <i class="fas fa-clipboard-list"></i>
                <h3>No ${filterText} tasks</h3>
                <p>${this.getEmptyStateMessage()}</p>
            `;
            taskList.appendChild(emptyState);
            return;
        }
        
        // Render tasks
        filteredTasks.forEach((task, index) => {
            const originalIndex = this.tasks.findIndex(t => t.id === task.id);
            
            const taskItem = document.createElement('li');
            taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
            taskItem.innerHTML = `
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
                <span class="task-text">${this.escapeHtml(task.text)}</span>
                <div class="task-actions">
                    <button class="task-btn edit-btn" title="Edit task">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="task-btn delete-btn" title="Delete task">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            `;
            
            // Add event listeners to this task item
            const checkbox = taskItem.querySelector('.task-checkbox');
            const editBtn = taskItem.querySelector('.edit-btn');
            const deleteBtn = taskItem.querySelector('.delete-btn');
            
            checkbox.addEventListener('change', () => this.toggleTaskCompletion(originalIndex));
            editBtn.addEventListener('click', () => this.editTask(originalIndex));
            deleteBtn.addEventListener('click', () => this.removeTask(originalIndex));
            
            taskList.appendChild(taskItem);
        });
    }
    
    // Get appropriate empty state message
    getEmptyStateMessage() {
        switch(this.currentFilter) {
            case 'all':
                return 'Add your first task above to get started!';
            case 'active':
                return 'All tasks are completed! Great job!';
            case 'completed':
                return 'No completed tasks yet. Complete some tasks first!';
            default:
                return 'No tasks found.';
        }
    }
    
    // Update statistics
    updateStats() {
        const totalTasks = this.tasks.length;
        const completedTasks = this.tasks.filter(task => task.completed).length;
        const pendingTasks = totalTasks - completedTasks;
        
        document.getElementById('totalTasks').textContent = totalTasks;
        document.getElementById('completedTasks').textContent = completedTasks;
        document.getElementById('pendingTasks').textContent = pendingTasks;
    }
    
    // Show notification message
    showNotification(message, type = 'info') {
        // Remove any existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create new notification
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${this.getNotificationIcon(type)}"></i>
            ${message}
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 3000);
    }
    
    // Get appropriate icon for notification type
    getNotificationIcon(type) {
        switch(type) {
            case 'success': return 'check-circle';
            case 'error': return 'exclamation-circle';
            case 'info': return 'info-circle';
            default: return 'info-circle';
        }
    }
    
    // Escape HTML to prevent XSS
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.todoApp = new TodoApp();
});