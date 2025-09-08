// College Bus Tracking System - Complete Application Logic

class BusTrackingApp {
    constructor() {
        this.currentUser = null;
        this.currentSection = 'dashboard';
        this.init();
    }

    init() {
        this.bindEvents();
        this.checkExistingSession();
    }

    bindEvents() {
        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Navigation events
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-section]')) {
                e.preventDefault();
                this.showSection(e.target.dataset.section);
            }
            
            if (e.target.matches('[data-logout]')) {
                e.preventDefault();
                this.logout();
            }
        });
    }

    checkExistingSession() {
        const savedUser = localStorage.getItem('busApp_currentUser');
        if (savedUser) {
            try {
                this.currentUser = JSON.parse(savedUser);
                this.showMainApp();
            } catch (error) {
                localStorage.removeItem('busApp_currentUser');
                this.showAuthScreen();
            }
        } else {
            this.showAuthScreen();
        }
    }

    handleLogin(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const credentials = {
            role: formData.get('role'),
            username: formData.get('username'),
            password: formData.get('password')
        };

        const user = this.authenticate(credentials);
        
        if (user) {
            this.currentUser = user;
            localStorage.setItem('busApp_currentUser', JSON.stringify(user));
            this.showMainApp();
            this.showNotification('Login Successful', `Welcome back, ${user.name}!`);
        } else {
            alert('Invalid credentials. Please check your username, password, and role.');
        }
    }

    authenticate(credentials) {
        const users = [
            {
                id: 1, username: "24CS001", password: "student123", role: "student",
                name: "Arjun Kumar", email: "arjun.kumar@college.edu"
            },
            {
                id: 2, username: "24ME015", password: "student456", role: "student", 
                name: "Priya Sharma", email: "priya.sharma@college.edu"
            },
            {
                id: 3, username: "staff001", password: "staff123", role: "staff", 
                name: "Dr. Rajesh Menon", email: "rajesh.menon@college.edu"
            },
            {
                id: 4, username: "admin001", password: "admin123", role: "admin",
                name: "Santhosh Kumar", email: "santhosh.kumar@college.edu"
            }
        ];

        return users.find(user => 
            user.username.toLowerCase() === credentials.username.toLowerCase() && 
            user.password === credentials.password &&
            user.role === credentials.role
        );
    }

    showAuthScreen() {
        document.getElementById('authScreen').style.display = 'flex';
        const mainApp = document.getElementById('mainApp');
        if (mainApp) {
            mainApp.classList.remove('active');
        }
    }

    showMainApp() {
        document.getElementById('authScreen').style.display = 'none';
        const mainApp = document.getElementById('mainApp');
        if (mainApp) {
            mainApp.classList.add('active');
        }
        
        this.updateUserInfo();
        this.showSection(this.currentSection);
    }

    updateUserInfo() {
        const userName = document.querySelector('.user-name');
        const userRole = document.querySelector('.user-role');
        const userAvatar = document.querySelector('.user-avatar');
        
        if (userName) userName.textContent = this.currentUser.name;
        if (userRole) userRole.textContent = this.currentUser.role;
        if (userAvatar) {
            const initials = this.currentUser.name.split(' ').map(n => n[0]).join('');
            userAvatar.textContent = initials;
        }
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('busApp_currentUser');
        this.showAuthScreen();
    }

    showSection(sectionName) {
        this.currentSection = sectionName;
        
        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        const activeLink = document.querySelector(`[data-section="${sectionName}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
        
        // Render section content
        this.renderSection(sectionName);
    }

    renderSection(sectionName) {
        const content = document.querySelector('.main-content');
        if (!content) return;
        
        switch (sectionName) {
            case 'dashboard':
                content.innerHTML = this.renderDashboard();
                break;
            case 'gps-tracking':
                content.innerHTML = this.renderGPSTracking();
                break;
            case 'user-management':
                content.innerHTML = this.renderUserManagement();
                break;
            default:
                content.innerHTML = this.renderDashboard();
        }
    }

    renderDashboard() {
        return `
            <h1 class="content-title">Live Dashboard</h1>
            <p class="content-subtitle">Real-time overview of your college bus tracking system</p>
            
            <div class="card">
                <h3>Welcome to Bus Tracking System</h3>
                <p>This is your dashboard. Navigate using the sidebar to access different features.</p>
                <div style="margin-top: 1rem;">
                    <div class="status-badge active">System Online</div>
                </div>
            </div>
        `;
    }

    renderGPSTracking() {
        return `
            <h1 class="content-title">GPS Tracking</h1>
            <p class="content-subtitle">Real-time bus location tracking</p>
            
            <div class="card">
                <h3>Live Bus Locations</h3>
                <div style="height: 400px; background: var(--elevated-bg); border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; margin-top: 1rem;">
                    <div style="text-align: center; color: var(--text-muted);">
                        <div style="font-size: 3rem; margin-bottom: 1rem;">🗺️</div>
                        <p>Interactive map will be displayed here</p>
                        <p style="font-size: 0.875rem; margin-top: 0.5rem;">Chennai routes with live GPS tracking</p>
                    </div>
                </div>
            </div>
        `;
    }

    renderUserManagement() {
        if (this.currentUser.role !== 'admin') {
            return `
                <h1 class="content-title">Access Denied</h1>
                <div class="card">
                    <div style="text-align: center; padding: 2rem;">
                        <div style="font-size: 4rem; margin-bottom: 1rem;">🔒</div>
                        <p>This section is restricted to administrators only.</p>
                        <p style="font-size: 0.875rem; color: var(--text-muted); margin-top: 1rem;">
                            Contact admin123@gmail.com for assistance.
                        </p>
                    </div>
                </div>
            `;
        }
        
        return `
            <h1 class="content-title">User Management</h1>
            <p class="content-subtitle">Manage system users and permissions</p>
            
            <div class="card">
                <h3>All Users</h3>
                <p>User management features will be displayed here.</p>
            </div>
        `;
    }

    showNotification(title, message) {
        // Simple notification - can be enhanced
        console.log(`${title}: ${message}`);
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    window.busApp = new BusTrackingApp();
});
