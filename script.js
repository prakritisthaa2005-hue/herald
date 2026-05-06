// State Management
let currentPage = 'loginPage';
let currentUser = null;
let requests = [];

// Page Navigation
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
        currentPage = pageId;
    }
}

// Authentication
function login(email, password) {
    // Simulate login (in real app, this would call API)
    if (email && password) {
        currentUser = { firstName: 'Jeeshnu', lastName: 'Maharjan', email: email };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showPage('dashboardPage');
        updateUserName();
        return true;
    }
    return false;
}

function register(firstName, lastName, email, password) {
    // Simulate registration
    if (firstName && lastName && email && password) {
        currentUser = { firstName, lastName, email };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showPage('dashboardPage');
        updateUserName();
        return true;
    }
    return false;
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    showPage('loginPage');
}

function updateUserName() {
    const userNameElements = ['userName', 'userNameRequest'];
    userNameElements.forEach(id => {
        const element = document.getElementById(id);
        if (element && currentUser) {
            element.textContent = `Welcome back, ${currentUser.firstName}!`;
        }
    });
}

// Request Management
function selectRequestType(type) {
    const leaveBtn = document.getElementById('leaveBtn');
    const lateBtn = document.getElementById('lateBtn');
    const leaveFields = document.getElementById('leaveFields');
    const lateFields = document.getElementById('lateFields');
    
    if (type === 'leave') {
        leaveBtn.classList.add('active');
        lateBtn.classList.remove('active');
        leaveFields.classList.add('active');
        lateFields.classList.remove('active');
    } else {
        leaveBtn.classList.remove('active');
        lateBtn.classList.add('active');
        leaveFields.classList.remove('active');
        lateFields.classList.add('active');
    }
}

function submitRequest(type, data) {
    const request = {
        id: Date.now().toString(),
        type: type,
        ...data,
        status: 'pending',
        date: new Date().toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
        })
    };
    
    requests.unshift(request);
    localStorage.setItem('requests', JSON.stringify(requests));
    
    // Show success message
    alert(`${type === 'leave' ? 'Leave Request' : 'Late Slip'} submitted successfully!`);
    
    // Reset form
    document.getElementById('requestForm').reset();
    
    // Go to dashboard
    showPage('dashboardPage');
}

// Form Handlers
document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    if (login(email, password)) {
        console.log('Login successful');
    } else {
        alert('Invalid email or password');
    }
});

document.getElementById('registerForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    
    if (register(firstName, lastName, email, password)) {
        console.log('Registration successful');
    } else {
        alert('Registration failed. Please try again.');
    }
});

document.getElementById('requestForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const requestType = document.getElementById('leaveBtn').classList.contains('active') ? 'leave' : 'late';
    
    if (requestType === 'leave') {
        const leaveType = document.getElementById('leaveType').value;
        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;
        const reason = document.getElementById('reason').value;
        
        submitRequest('leave', {
            leaveType,
            startDate,
            endDate,
            reason
        });
    } else {
        const date = document.getElementById('lateDate').value;
        const reason = document.getElementById('reason').value;
        
        submitRequest('late slip', {
            date,
            reason
        });
    }
});

// Initialize App
function initializeApp() {
    // Check for existing session
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showPage('dashboardPage');
        updateUserName();
    } else {
        showPage('loginPage');
    }
    
    // Load saved requests
    const savedRequests = localStorage.getItem('requests');
    if (savedRequests) {
        requests = JSON.parse(savedRequests);
        updateRecentRequests();
    }
}

function updateRecentRequests() {
    const requestList = document.querySelector('.request-list');
    if (!requestList) return;
    
    // Clear existing requests
    requestList.innerHTML = '';
    
    // Add sample requests if no saved requests
    if (requests.length === 0) {
        requests = [
            {
                id: '1',
                type: 'leave',
                leaveType: 'Personal Leave',
                date: '10th Dec, 2025',
                status: 'Approved',
                statusColor: 'green'
            },
            {
                id: '2',
                type: 'late',
                date: '8th Dec, 2025',
                status: 'Pending',
                statusColor: 'yellow'
            },
            {
                id: '3',
                type: 'leave',
                leaveType: 'Personal Leave',
                date: '5th Dec, 2025',
                status: 'Rejected',
                statusColor: 'red'
            }
        ];
    }
    
    // Display requests
    requests.forEach(request => {
        const requestItem = document.createElement('div');
        requestItem.className = 'request-item';
        
        requestItem.innerHTML = `
            <div class="status-indicator ${request.statusColor}"></div>
            <div class="request-info">
                <p class="request-date">${request.date}</p>
                <p class="request-type">${request.leaveType || request.type}</p>
                <span class="request-status">${request.status}</span>
            </div>
        `;
        
        requestList.appendChild(requestItem);
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initializeApp);
