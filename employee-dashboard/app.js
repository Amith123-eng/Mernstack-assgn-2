// Employee Dashboard Application
class EmployeeDashboard {
    constructor() {
        this.employees = [];
        this.currentPage = 'home';
        this.apiUrl = 'https://jsonplaceholder.typicode.com/users';
        
        this.init();
    }

    init() {
        // Initialize routing
        this.setupRouting();
        
        // Setup form handling
        this.setupFormHandling();
        
        // Load initial page
        this.handleRouteChange();
        
        // Setup navigation event listeners
        this.setupNavigation();
    }

    setupRouting() {
        // Handle hash change events
        window.addEventListener('hashchange', () => this.handleRouteChange());
        
        // Handle initial load
        if (!window.location.hash) {
            window.location.hash = '#/home';
        }
    }

    handleRouteChange() {
        const hash = window.location.hash;
        
        if (hash === '#/home' || hash === '#/' || hash === '') {
            this.showDashboard();
        } else if (hash === '#/form') {
            this.showForm();
        } else {
            // Default to dashboard for unknown routes
            window.location.hash = '#/home';
        }
        
        this.updateNavigation();
    }

    updateNavigation() {
        const homeLink = document.getElementById('home-link');
        const formLink = document.getElementById('form-link');
        const hash = window.location.hash;
        
        // Remove active class from all links
        homeLink.classList.remove('active');
        formLink.classList.remove('active');
        
        // Add active class to current link
        if (hash === '#/home' || hash === '#/' || hash === '') {
            homeLink.classList.add('active');
        } else if (hash === '#/form') {
            formLink.classList.add('active');
        }
    }

    setupNavigation() {
        const homeLink = document.getElementById('home-link');
        const formLink = document.getElementById('form-link');
        
        homeLink.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.hash = '#/home';
        });
        
        formLink.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.hash = '#/form';
        });
    }

    showDashboard() {
        const dashboardPage = document.getElementById('dashboard-page');
        const formPage = document.getElementById('form-page');
        
        dashboardPage.classList.remove('d-none');
        formPage.classList.add('d-none');
        
        this.currentPage = 'home';
        
        // Load employees if not already loaded
        if (this.employees.length === 0) {
            this.fetchEmployees();
        }
    }

    showForm() {
        const dashboardPage = document.getElementById('dashboard-page');
        const formPage = document.getElementById('form-page');
        
        dashboardPage.classList.add('d-none');
        formPage.classList.remove('d-none');
        
        this.currentPage = 'form';
        
        // Hide success message when navigating to form
        this.hideSuccessMessage();
    }

    async fetchEmployees() {
        const loadingState = document.getElementById('loading-state');
        const errorState = document.getElementById('error-state');
        const employeeCards = document.getElementById('employee-cards');
        
        // Show loading state
        loadingState.classList.remove('d-none');
        errorState.classList.add('d-none');
        employeeCards.classList.add('d-none');
        
        try {
            const response = await fetch(this.apiUrl);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const employees = await response.json();
            this.employees = employees;
            
            // Hide loading state and show employees
            loadingState.classList.add('d-none');
            this.displayEmployees();
            
        } catch (error) {
            console.error('Error fetching employees:', error);
            
            // Show error state
            loadingState.classList.add('d-none');
            errorState.classList.remove('d-none');
            employeeCards.classList.add('d-none');
        }
    }

    displayEmployees() {
        const employeeCards = document.getElementById('employee-cards');
        const employeeCount = document.getElementById('employee-count');
        
        // Update employee count
        employeeCount.textContent = `${this.employees.length} Employees`;
        
        // Clear existing cards
        employeeCards.innerHTML = '';
        
        // Create cards for each employee
        this.employees.forEach(employee => {
            const card = this.createEmployeeCard(employee);
            employeeCards.appendChild(card);
        });
        
        // Show employee cards
        employeeCards.classList.remove('d-none');
    }

    createEmployeeCard(employee) {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4';
        
        col.innerHTML = `
            <div class="card employee-card shadow-sm h-100">
                <div class="card-body">
                    <div class="employee-id">${employee.id}</div>
                    <h5 class="employee-name">${this.escapeHtml(employee.name)}</h5>
                    <p class="employee-email mb-0">
                        <i class="fas fa-envelope me-2"></i>
                        ${this.escapeHtml(employee.email)}
                    </p>
                </div>
            </div>
        `;
        
        return col;
    }

    setupFormHandling() {
        const form = document.getElementById('employee-form');
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmit(form);
        });
        
        // Setup form reset
        const resetButton = form.querySelector('button[type="reset"]');
        resetButton.addEventListener('click', () => {
            this.hideSuccessMessage();
            form.classList.remove('was-validated');
        });
    }

    handleFormSubmit(form) {
        // Validate form
        if (!form.checkValidity()) {
            form.classList.add('was-validated');
            return;
        }
        
        // Get form data
        const formData = new FormData(form);
        const employeeData = {
            name: formData.get('name'),
            designation: formData.get('designation'),
            location: formData.get('location'),
            salary: formData.get('salary')
        };
        
        // Simulate saving (no actual backend submission needed)
        this.saveEmployee(employeeData);
        
        // Show success message
        this.showSuccessMessage();
        
        // Reset form
        form.reset();
        form.classList.remove('was-validated');
    }

    saveEmployee(employeeData) {
        // Store employee data in memory (no backend submission)
        console.log('Employee data saved:', employeeData);
        
        // You could add the employee to a local array if needed
        // this.localEmployees.push(employeeData);
    }

    showSuccessMessage() {
        const successMessage = document.getElementById('success-message');
        successMessage.classList.remove('d-none');
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            this.hideSuccessMessage();
        }, 5000);
    }

    hideSuccessMessage() {
        const successMessage = document.getElementById('success-message');
        successMessage.classList.add('d-none');
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new EmployeeDashboard();
});

// Handle page load if DOMContentLoaded has already fired
if (document.readyState === 'loading') {
    // Loading hasn't finished yet
    document.addEventListener('DOMContentLoaded', () => {
        new EmployeeDashboard();
    });
} else {
    // `DOMContentLoaded` has already fired
    new EmployeeDashboard();
}