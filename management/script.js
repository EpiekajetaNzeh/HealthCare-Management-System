// CLINIC PRO - Hospital Management System JavaScript

// Initialize data storage
let clinicData = {
    patients: [],
    doctors: [],
    appointments: [],
    consultations: [],
    bills: [],
    admins: [],
    labTests: [],
    currentUser: null,
    settings: {
        clinicName: 'CLINIC PRO',
        clinicAddress: '123 Healthcare Ave, Buea Town ',
        clinicPhone: '+1237 672223708',
        clinicEmail: 'info@clinicpro.com'
    }
};

// Mobile menu toggle
let mobileMenuOpen = false;

// Load data from localStorage on page load
document.addEventListener('DOMContentLoaded', function() {
    loadFromLocalStorage();
    initializeEventListeners();
    updateDashboardStats();
    showPage('home');
    initializeResponsiveFeatures();
});

// Initialize responsive features
function initializeResponsiveFeatures() {
    // Add mobile menu toggle button
    addMobileMenuToggle();
    
    // Handle window resize
    window.addEventListener('resize', handleWindowResize);
    
    // Add touch support for mobile
    addTouchSupport();
    
    // Initialize mobile optimizations
    optimizeForMobile();
}

// Add mobile menu toggle
function addMobileMenuToggle() {
    const header = document.querySelector('.header .logo');
    const mobileToggle = document.createElement('button');
    mobileToggle.className = 'mobile-menu-toggle';
    mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
    mobileToggle.setAttribute('aria-label', 'Toggle mobile menu');
    
    header.appendChild(mobileToggle);
    
    mobileToggle.addEventListener('click', toggleMobileMenu);
}

// Toggle mobile menu
function toggleMobileMenu() {
    const nav = document.querySelector('.main-nav');
    const toggle = document.querySelector('.mobile-menu-toggle');
    
    mobileMenuOpen = !mobileMenuOpen;
    
    if (mobileMenuOpen) {
        nav.classList.add('mobile-open');
        toggle.innerHTML = '<i class="fas fa-times"></i>';
        document.body.style.overflow = 'hidden';
    } else {
        nav.classList.remove('mobile-open');
        toggle.innerHTML = '<i class="fas fa-bars"></i>';
        document.body.style.overflow = '';
    }
}

// Handle window resize
function handleWindowResize() {
    const width = window.innerWidth;
    const nav = document.querySelector('.main-nav');
    const toggle = document.querySelector('.mobile-menu-toggle');
    
    if (width > 768) {
        nav.classList.remove('mobile-open');
        toggle.innerHTML = '<i class="fas fa-bars"></i>';
        document.body.style.overflow = '';
        mobileMenuOpen = false;
    }
}

// Add touch support
function addTouchSupport() {
    // Add swipe gestures for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    document.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - close menu if open
                if (mobileMenuOpen) {
                    toggleMobileMenu();
                }
            } else {
                // Swipe right - open menu if closed
                if (!mobileMenuOpen && window.innerWidth <= 768) {
                    toggleMobileMenu();
                }
            }
        }
    }
}

// Optimize for mobile
function optimizeForMobile() {
    // Add responsive table handling
    const tables = document.querySelectorAll('table');
    tables.forEach(table => {
        if (window.innerWidth <= 768) {
            makeTableResponsive(table);
        }
    });
    
    // Add responsive modal handling
    const modals = document.querySelectorAll('.modal-content');
    modals.forEach(modal => {
        if (window.innerWidth <= 768) {
            modal.style.width = '95%';
            modal.style.margin = '10% auto';
        }
    });
}

// Make tables responsive
function makeTableResponsive(table) {
    const headers = Array.from(table.querySelectorAll('thead th')).map(th => th.textContent);
    const rows = table.querySelectorAll('tbody tr');
    
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        cells.forEach((cell, index) => {
            if (headers[index]) {
                cell.setAttribute('data-label', headers[index]);
            }
        });
    });
    
    table.classList.add('responsive-table');
}

// Initialize event listeners
function initializeEventListeners() {
    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            showPage(page);
            
            // Close mobile menu after navigation
            if (mobileMenuOpen) {
                toggleMobileMenu();
            }
        });
    });

    // Dropdown menu items
    document.querySelectorAll('.dropdown-menu a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            showPage(page);
            
            // Close mobile menu after navigation
            if (mobileMenuOpen) {
                toggleMobileMenu();
            }
        });
    });

    // Modal close button
    document.querySelector('.close').addEventListener('click', closeModal);

    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('modal');
        if (e.target === modal) {
            closeModal();
        }
    });

    // Login form
    document.getElementById('loginForm').addEventListener('submit', handleLogin);

    // Settings buttons
    document.querySelectorAll('.settings-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.settings-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            loadSettingsContent(this.getAttribute('data-settings'));
        });
    });
    
    // Add keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);
}

// Handle keyboard navigation
function handleKeyboardNavigation(e) {
    // ESC key to close modal
    if (e.key === 'Escape') {
        const modal = document.getElementById('modal');
        if (modal.style.display === 'block') {
            closeModal();
        }
    }
    
    // Ctrl+M to toggle mobile menu
    if (e.ctrlKey && e.key === 'm') {
        e.preventDefault();
        if (window.innerWidth <= 768) {
            toggleMobileMenu();
        }
    }
}

// Enhanced page navigation with mobile support
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        
        // Scroll to top on mobile
        if (window.innerWidth <= 768) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    // Update navigation active state
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });

    // Load page-specific content
    loadPageContent(pageId);
}

// Enhanced modal with mobile support
function openModal(content) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modalBody');
    const modalContent = document.querySelector('.modal-content');
    
    modalBody.innerHTML = content;
    modal.style.display = 'block';
    
    // Adjust for mobile
    if (window.innerWidth <= 768) {
        modalContent.style.width = '95%';
        modalContent.style.margin = '10% auto';
        modalContent.style.maxHeight = '80vh';
        modalContent.style.overflow = 'auto';
    } else {
        modalContent.style.width = '';
        modalContent.style.margin = '';
        modalContent.style.maxHeight = '';
        modalContent.style.overflow = '';
    }
    
    // Focus first input for accessibility
    setTimeout(() => {
        const firstInput = modalBody.querySelector('input, select, textarea, button');
        if (firstInput) {
            firstInput.focus();
        }
    }, 100);
}

// Enhanced alert with mobile support
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    // Position for mobile
    if (window.innerWidth <= 768) {
        alertDiv.style.position = 'fixed';
        alertDiv.style.top = '10px';
        alertDiv.style.left = '10px';
        alertDiv.style.right = '10px';
        alertDiv.style.zIndex = '3000';
    }
    
    // Insert at the top of the current page
    const activePage = document.querySelector('.page.active');
    if (activePage) {
        activePage.insertBefore(alertDiv, activePage.firstChild);
        
        // Remove alert after 3 seconds
        setTimeout(() => {
            alertDiv.remove();
        }, 3000);
    }
}

// Page navigation
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Update navigation active state
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });

    // Load page-specific content
    loadPageContent(pageId);
}

// Load page-specific content
function loadPageContent(pageId) {
    switch(pageId) {
        case 'home':
            updateDashboardStats();
            break;
        case 'patients':
            viewPatients();
            break;
        case 'appointments':
            viewAppointments();
            break;
        case 'doctors':
            viewDoctors();
            break;
        case 'consultation':
            viewConsultations();
            break;
        case 'billing':
            viewBills();
            break;
        case 'labs':
            viewLabResults();
            break;
        case 'admin':
            viewAdmins();
            break;
        case 'dashboard':
            loadDashboardContent();
            break;
        case 'settings':
            loadSettingsContent('general');
            break;
    }
}

// Update dashboard statistics
function updateDashboardStats() {
    document.getElementById('totalPatients').textContent = clinicData.patients.length;
    document.getElementById('activeConsultants').textContent = clinicData.doctors.filter(d => d.active).length;
    document.getElementById('newAppointments').textContent = clinicData.appointments.filter(a => {
        const today = new Date();
        const appointmentDate = new Date(a.date);
        return appointmentDate >= today;
    }).length;
    document.getElementById('todayConsultations').textContent = clinicData.consultations.filter(c => {
        const today = new Date().toDateString();
        const consultationDate = new Date(c.date).toDateString();
        return consultationDate === today;
    }).length;
}

// Login functionality
function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Simple authentication (in real app, this would be server-side)
    if (username === 'admin' && password === 'admin123') {
        clinicData.currentUser = { username: 'admin', role: 'admin' };
        saveToLocalStorage();
        showAlert('Login successful! Welcome to CLINIC PRO.', 'success');
        showPage('home');
        document.getElementById('loginForm').reset();
    } else {
        showAlert('Invalid username or password. Try admin/admin123', 'error');
    }
}

// Modal functions
function openModal(content) {
    document.getElementById('modalBody').innerHTML = content;
    document.getElementById('modal').style.display = 'block';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

// Alert function
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    // Insert at the top of the current page
    const activePage = document.querySelector('.page.active');
    if (activePage) {
        activePage.insertBefore(alertDiv, activePage.firstChild);
        
        // Remove alert after 3 seconds
        setTimeout(() => {
            alertDiv.remove();
        }, 3000);
    }
}

// Patient Management Functions
function addNewPatient() {
    const formContent = `
        <h3>Add New Patient</h3>
        <form id="patientForm">
            <div class="form-group">
                <label for="patientName">Full Name *</label>
                <input type="text" id="patientName" required>
            </div>
            <div class="form-group">
                <label for="patientAge">Age *</label>
                <input type="number" id="patientAge" required>
            </div>
            <div class="form-group">
                <label for="patientGender">Gender *</label>
                <select id="patientGender" required>
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                </select>
            </div>
            <div class="form-group">
                <label for="patientPhone">Phone Number *</label>
                <input type="tel" id="patientPhone" required>
            </div>
            <div class="form-group">
                <label for="patientEmail">Email</label>
                <input type="email" id="patientEmail">
            </div>
            <div class="form-group">
                <label for="patientAddress">Address</label>
                <textarea id="patientAddress" rows="3"></textarea>
            </div>
            <div class="form-group">
                <label for="patientHistory">Medical History</label>
                <textarea id="patientHistory" rows="4"></textarea>
            </div>
            <button type="submit" class="btn btn-primary">Save Patient</button>
            <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        </form>
    `;
    
    openModal(formContent);
    
    document.getElementById('patientForm').addEventListener('submit', function(e) {
        e.preventDefault();
        savePatient();
    });
}

function savePatient() {
    const patient = {
        id: Date.now().toString(),
        name: document.getElementById('patientName').value,
        age: document.getElementById('patientAge').value,
        gender: document.getElementById('patientGender').value,
        phone: document.getElementById('patientPhone').value,
        email: document.getElementById('patientEmail').value,
        address: document.getElementById('patientAddress').value,
        medicalHistory: document.getElementById('patientHistory').value,
        registrationDate: new Date().toISOString()
    };
    
    clinicData.patients.push(patient);
    saveToLocalStorage();
    showAlert('Patient added successfully!', 'success');
    closeModal();
    viewPatients();
    updateDashboardStats();
}

function viewPatients() {
    const content = `
        <h3>Patient Records</h3>
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Gender</th>
                        <th>Phone</th>
                        <th>Registration Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${clinicData.patients.map(patient => `
                        <tr>
                            <td>${patient.id}</td>
                            <td>${patient.name}</td>
                            <td>${patient.age}</td>
                            <td>${patient.gender}</td>
                            <td>${patient.phone}</td>
                            <td>${new Date(patient.registrationDate).toLocaleDateString()}</td>
                            <td>
                                <button class="btn btn-info btn-sm" onclick="viewPatientDetails('${patient.id}')">View</button>
                                <button class="btn btn-secondary btn-sm" onclick="editPatient('${patient.id}')">Edit</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        ${clinicData.patients.length === 0 ? '<p>No patients registered yet.</p>' : ''}
    `;
    
    document.getElementById('patientsContent').innerHTML = content;
}

function viewPatientDetails(patientId) {
    const patient = clinicData.patients.find(p => p.id === patientId);
    if (!patient) return;
    
    const content = `
        <h3>Patient Details</h3>
        <div class="patient-details">
            <p><strong>Name:</strong> ${patient.name}</p>
            <p><strong>Age:</strong> ${patient.age}</p>
            <p><strong>Gender:</strong> ${patient.gender}</p>
            <p><strong>Phone:</strong> ${patient.phone}</p>
            <p><strong>Email:</strong> ${patient.email || 'N/A'}</p>
            <p><strong>Address:</strong> ${patient.address || 'N/A'}</p>
            <p><strong>Medical History:</strong> ${patient.medicalHistory || 'N/A'}</p>
            <p><strong>Registration Date:</strong> ${new Date(patient.registrationDate).toLocaleDateString()}</p>
        </div>
        <button class="btn btn-secondary" onclick="closeModal()">Close</button>
    `;
    
    openModal(content);
}

// Appointment Management Functions
function scheduleNewAppointment() {
    const patientsOptions = clinicData.patients.map(p => 
        `<option value="${p.id}">${p.name}</option>`
    ).join('');
    
    const doctorsOptions = clinicData.doctors.map(d => 
        `<option value="${d.id}">${d.name} - ${d.specialization}</option>`
    ).join('');
    
    const formContent = `
        <h3>Schedule New Appointment</h3>
        <form id="appointmentForm">
            <div class="form-group">
                <label for="appointmentPatient">Patient *</label>
                <select id="appointmentPatient" required>
                    <option value="">Select Patient</option>
                    ${patientsOptions}
                </select>
            </div>
            <div class="form-group">
                <label for="appointmentDoctor">Doctor *</label>
                <select id="appointmentDoctor" required>
                    <option value="">Select Doctor</option>
                    ${doctorsOptions}
                </select>
            </div>
            <div class="form-group">
                <label for="appointmentDate">Date *</label>
                <input type="date" id="appointmentDate" required>
            </div>
            <div class="form-group">
                <label for="appointmentTime">Time *</label>
                <input type="time" id="appointmentTime" required>
            </div>
            <div class="form-group">
                <label for="appointmentReason">Reason for Visit</label>
                <textarea id="appointmentReason" rows="3"></textarea>
            </div>
            <button type="submit" class="btn btn-primary">Schedule Appointment</button>
            <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        </form>
    `;
    
    openModal(formContent);
    
    document.getElementById('appointmentForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveAppointment();
    });
}

function saveAppointment() {
    const appointment = {
        id: Date.now().toString(),
        patientId: document.getElementById('appointmentPatient').value,
        doctorId: document.getElementById('appointmentDoctor').value,
        date: document.getElementById('appointmentDate').value,
        time: document.getElementById('appointmentTime').value,
        reason: document.getElementById('appointmentReason').value,
        status: 'scheduled',
        createdAt: new Date().toISOString()
    };
    
    clinicData.appointments.push(appointment);
    saveToLocalStorage();
    showAlert('Appointment scheduled successfully!', 'success');
    closeModal();
    viewAppointments();
    updateDashboardStats();
}

function viewAppointments() {
    const content = `
        <h3>Appointment Schedule</h3>
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Patient</th>
                        <th>Doctor</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${clinicData.appointments.map(apt => {
                        const patient = clinicData.patients.find(p => p.id === apt.patientId);
                        const doctor = clinicData.doctors.find(d => d.id === apt.doctorId);
                        return `
                            <tr>
                                <td>${apt.id}</td>
                                <td>${patient ? patient.name : 'Unknown'}</td>
                                <td>${doctor ? doctor.name : 'Unknown'}</td>
                                <td>${new Date(apt.date).toLocaleDateString()}</td>
                                <td>${apt.time}</td>
                                <td><span class="status-badge status-${apt.status}">${apt.status}</span></td>
                                <td>
                                    <button class="btn btn-info btn-sm" onclick="viewAppointmentDetails('${apt.id}')">View</button>
                                    <button class="btn btn-secondary btn-sm" onclick="updateAppointmentStatus('${apt.id}')">Update</button>
                                </td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
        ${clinicData.appointments.length === 0 ? '<p>No appointments scheduled.</p>' : ''}
    `;
    
    document.getElementById('appointmentsContent').innerHTML = content;
}

// Doctor Management Functions
function addNewDoctor() {
    const formContent = `
        <h3>Add New Doctor</h3>
        <form id="doctorForm">
            <div class="form-group">
                <label for="doctorName">Full Name *</label>
                <input type="text" id="doctorName" required>
            </div>
            <div class="form-group">
                <label for="doctorSpecialization">Specialization *</label>
                <input type="text" id="doctorSpecialization" required>
            </div>
            <div class="form-group">
                <label for="doctorPhone">Phone Number *</label>
                <input type="tel" id="doctorPhone" required>
            </div>
            <div class="form-group">
                <label for="doctorEmail">Email *</label>
                <input type="email" id="doctorEmail" required>
            </div>
            <div class="form-group">
                <label for="doctorExperience">Years of Experience</label>
                <input type="number" id="doctorExperience" min="0">
            </div>
            <div class="form-group">
                <label for="doctorAvailability">Availability</label>
                <textarea id="doctorAvailability" rows="2" placeholder="e.g., Mon-Fri 9AM-5PM"></textarea>
            </div>
            <button type="submit" class="btn btn-primary">Add Doctor</button>
            <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        </form>
    `;
    
    openModal(formContent);
    
    document.getElementById('doctorForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveDoctor();
    });
}

function saveDoctor() {
    const doctor = {
        id: Date.now().toString(),
        name: document.getElementById('doctorName').value,
        specialization: document.getElementById('doctorSpecialization').value,
        phone: document.getElementById('doctorPhone').value,
        email: document.getElementById('doctorEmail').value,
        experience: document.getElementById('doctorExperience').value,
        availability: document.getElementById('doctorAvailability').value,
        active: true,
        joinDate: new Date().toISOString()
    };
    
    clinicData.doctors.push(doctor);
    saveToLocalStorage();
    showAlert('Doctor added successfully!', 'success');
    closeModal();
    viewDoctors();
    updateDashboardStats();
}

function viewDoctors() {
    const content = `
        <h3>Doctors Directory</h3>
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Specialization</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${clinicData.doctors.map(doctor => `
                        <tr>
                            <td>${doctor.id}</td>
                            <td>${doctor.name}</td>
                            <td>${doctor.specialization}</td>
                            <td>${doctor.phone}</td>
                            <td>${doctor.email}</td>
                            <td><span class="status-badge ${doctor.active ? 'status-active' : 'status-inactive'}">${doctor.active ? 'Active' : 'Inactive'}</span></td>
                            <td>
                                <button class="btn btn-info btn-sm" onclick="viewDoctorDetails('${doctor.id}')">View</button>
                                <button class="btn btn-secondary btn-sm" onclick="toggleDoctorStatus('${doctor.id}')">${doctor.active ? 'Deactivate' : 'Activate'}</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        ${clinicData.doctors.length === 0 ? '<p>No doctors registered yet.</p>' : ''}
    `;
    
    document.getElementById('doctorsContent').innerHTML = content;
}

// Consultation Management Functions
function startNewConsultation() {
    const patientsOptions = clinicData.patients.map(p => 
        `<option value="${p.id}">${p.name}</option>`
    ).join('');
    
    const doctorsOptions = clinicData.doctors.filter(d => d.active).map(d => 
        `<option value="${d.id}">${d.name} - ${d.specialization}</option>`
    ).join('');
    
    const formContent = `
        <h3>Start New Consultation</h3>
        <form id="consultationForm">
            <div class="form-group">
                <label for="consultationPatient">Patient *</label>
                <select id="consultationPatient" required>
                    <option value="">Select Patient</option>
                    ${patientsOptions}
                </select>
            </div>
            <div class="form-group">
                <label for="consultationDoctor">Doctor *</label>
                <select id="consultationDoctor" required>
                    <option value="">Select Doctor</option>
                    ${doctorsOptions}
                </select>
            </div>
            <div class="form-group">
                <label for="consultationDate">Date *</label>
                <input type="date" id="consultationDate" required>
            </div>
            <div class="form-group">
                <label for="consultationDiagnosis">Diagnosis</label>
                <textarea id="consultationDiagnosis" rows="4"></textarea>
            </div>
            <div class="form-group">
                <label for="consultationTreatment">Treatment Plan</label>
                <textarea id="consultationTreatment" rows="4"></textarea>
            </div>
            <div class="form-group">
                <label for="consultationNotes">Notes</label>
                <textarea id="consultationNotes" rows="3"></textarea>
            </div>
            <div class="form-group">
                <label for="consultationFee">Consultation Fee ($)</label>
                <input type="number" id="consultationFee" min="0" step="0.01">
            </div>
            <button type="submit" class="btn btn-primary">Save Consultation</button>
            <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        </form>
    `;
    
    openModal(formContent);
    
    document.getElementById('consultationForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveConsultation();
    });
}

function saveConsultation() {
    const consultation = {
        id: Date.now().toString(),
        patientId: document.getElementById('consultationPatient').value,
        doctorId: document.getElementById('consultationDoctor').value,
        date: document.getElementById('consultationDate').value,
        diagnosis: document.getElementById('consultationDiagnosis').value,
        treatment: document.getElementById('consultationTreatment').value,
        notes: document.getElementById('consultationNotes').value,
        fee: document.getElementById('consultationFee').value,
        status: 'completed',
        createdAt: new Date().toISOString()
    };
    
    clinicData.consultations.push(consultation);
    saveToLocalStorage();
    showAlert('Consultation saved successfully!', 'success');
    closeModal();
    viewConsultations();
    updateDashboardStats();
}

function viewConsultations() {
    const content = `
        <h3>Consultation History</h3>
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Patient</th>
                        <th>Doctor</th>
                        <th>Date</th>
                        <th>Diagnosis</th>
                        <th>Fee</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${clinicData.consultations.map(consultation => {
                        const patient = clinicData.patients.find(p => p.id === consultation.patientId);
                        const doctor = clinicData.doctors.find(d => d.id === consultation.doctorId);
                        return `
                            <tr>
                                <td>${consultation.id}</td>
                                <td>${patient ? patient.name : 'Unknown'}</td>
                                <td>${doctor ? doctor.name : 'Unknown'}</td>
                                <td>${new Date(consultation.date).toLocaleDateString()}</td>
                                <td>${consultation.diagnosis ? consultation.diagnosis.substring(0, 50) + '...' : 'N/A'}</td>
                                <td>$${consultation.fee || '0'}</td>
                                <td>
                                    <button class="btn btn-info btn-sm" onclick="viewConsultationDetails('${consultation.id}')">View</button>
                                </td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
        ${clinicData.consultations.length === 0 ? '<p>No consultations recorded yet.</p>' : ''}
    `;
    
    document.getElementById('consultationContent').innerHTML = content;
}

// Billing Management Functions
function generateNewBill() {
    const patientsOptions = clinicData.patients.map(p => 
        `<option value="${p.id}">${p.name}</option>`
    ).join('');
    
    const formContent = `
        <h3>Generate New Bill</h3>
        <form id="billForm">
            <div class="form-group">
                <label for="billPatient">Patient *</label>
                <select id="billPatient" required>
                    <option value="">Select Patient</option>
                    ${patientsOptions}
                </select>
            </div>
            <div class="form-group">
                <label for="billDate">Bill Date *</label>
                <input type="date" id="billDate" required>
            </div>
            <div class="form-group">
                <label for="billDescription">Description</label>
                <textarea id="billDescription" rows="3"></textarea>
            </div>
            <div class="form-group">
                <label for="billAmount">Amount ($)</label>
                <input type="number" id="billAmount" min="0" step="0.01" required>
            </div>
            <div class="form-group">
                <label for="billStatus">Status</label>
                <select id="billStatus">
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="overdue">Overdue</option>
                </select>
            </div>
            <button type="submit" class="btn btn-primary">Generate Bill</button>
            <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        </form>
    `;
    
    openModal(formContent);
    
    document.getElementById('billForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveBill();
    });
}

function saveBill() {
    const bill = {
        id: Date.now().toString(),
        patientId: document.getElementById('billPatient').value,
        date: document.getElementById('billDate').value,
        description: document.getElementById('billDescription').value,
        amount: document.getElementById('billAmount').value,
        status: document.getElementById('billStatus').value,
        createdAt: new Date().toISOString()
    };
    
    clinicData.bills.push(bill);
    saveToLocalStorage();
    showAlert('Bill generated successfully!', 'success');
    closeModal();
    viewBills();
}

function viewBills() {
    const content = `
        <h3>Billing Records</h3>
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Bill ID</th>
                        <th>Patient</th>
                        <th>Date</th>
                        <th>Description</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${clinicData.bills.map(bill => {
                        const patient = clinicData.patients.find(p => p.id === bill.patientId);
                        return `
                            <tr>
                                <td>${bill.id}</td>
                                <td>${patient ? patient.name : 'Unknown'}</td>
                                <td>${new Date(bill.date).toLocaleDateString()}</td>
                                <td>${bill.description || 'N/A'}</td>
                                <td>$${bill.amount}</td>
                                <td><span class="status-badge status-${bill.status}">${bill.status}</span></td>
                                <td>
                                    <button class="btn btn-info btn-sm" onclick="viewBillDetails('${bill.id}')">View</button>
                                    <button class="btn btn-secondary btn-sm" onclick="updateBillStatus('${bill.id}')">Update</button>
                                </td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
        ${clinicData.bills.length === 0 ? '<p>No bills generated yet.</p>' : ''}
    `;
    
    document.getElementById('billingContent').innerHTML = content;
}

// Laboratory Management Functions
function orderLabTest() {
    const patientsOptions = clinicData.patients.map(p => 
        `<option value="${p.id}">${p.name}</option>`
    ).join('');
    
    const formContent = `
        <h3>Order Lab Test</h3>
        <form id="labTestForm">
            <div class="form-group">
                <label for="labPatient">Patient *</label>
                <select id="labPatient" required>
                    <option value="">Select Patient</option>
                    ${patientsOptions}
                </select>
            </div>
            <div class="form-group">
                <label for="labTestType">Test Type *</label>
                <select id="labTestType" required>
                    <option value="">Select Test</option>
                    <option value="blood">Blood Test</option>
                    <option value="urine">Urine Test</option>
                    <option value="xray">X-Ray</option>
                    <option value="mri">MRI</option>
                    <option value="ct">CT Scan</option>
                    <option value="ecg">ECG</option>
                    <option value="other">Other</option>
                </select>
            </div>
            <div class="form-group">
                <label for="labTestDate">Test Date *</label>
                <input type="date" id="labTestDate" required>
            </div>
            <div class="form-group">
                <label for="labDoctor">Prescribing Doctor</label>
                <select id="labDoctor">
                    <option value="">Select Doctor</option>
                    ${clinicData.doctors.filter(d => d.active).map(d => 
                        `<option value="${d.id}">${d.name}</option>`
                    ).join('')}
                </select>
            </div>
            <div class="form-group">
                <label for="labNotes">Notes</label>
                <textarea id="labNotes" rows="3"></textarea>
            </div>
            <button type="submit" class="btn btn-primary">Order Test</button>
            <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        </form>
    `;
    
    openModal(formContent);
    
    document.getElementById('labTestForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveLabTest();
    });
}

function saveLabTest() {
    const labTest = {
        id: Date.now().toString(),
        patientId: document.getElementById('labPatient').value,
        testType: document.getElementById('labTestType').value,
        date: document.getElementById('labTestDate').value,
        doctorId: document.getElementById('labDoctor').value,
        notes: document.getElementById('labNotes').value,
        status: 'ordered',
        result: '',
        createdAt: new Date().toISOString()
    };
    
    clinicData.labTests.push(labTest);
    saveToLocalStorage();
    showAlert('Lab test ordered successfully!', 'success');
    closeModal();
    viewLabResults();
}

function viewLabResults() {
    const content = `
        <h3>Lab Test Results</h3>
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Test ID</th>
                        <th>Patient</th>
                        <th>Test Type</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${clinicData.labTests.map(test => {
                        const patient = clinicData.patients.find(p => p.id === test.patientId);
                        return `
                            <tr>
                                <td>${test.id}</td>
                                <td>${patient ? patient.name : 'Unknown'}</td>
                                <td>${test.testType}</td>
                                <td>${new Date(test.date).toLocaleDateString()}</td>
                                <td><span class="status-badge status-${test.status}">${test.status}</span></td>
                                <td>
                                    <button class="btn btn-info btn-sm" onclick="viewLabTestDetails('${test.id}')">View</button>
                                    <button class="btn btn-secondary btn-sm" onclick="updateLabTestResult('${test.id}')">Update Result</button>
                                </td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
        ${clinicData.labTests.length === 0 ? '<p>No lab tests ordered yet.</p>' : ''}
    `;
    
    document.getElementById('labsContent').innerHTML = content;
}

// Admin Management Functions
function addNewAdmin() {
    const formContent = `
        <h3>Add New Admin User</h3>
        <form id="adminForm">
            <div class="form-group">
                <label for="adminName">Full Name *</label>
                <input type="text" id="adminName" required>
            </div>
            <div class="form-group">
                <label for="adminUsername">Username *</label>
                <input type="text" id="adminUsername" required>
            </div>
            <div class="form-group">
                <label for="adminEmail">Email *</label>
                <input type="email" id="adminEmail" required>
            </div>
            <div class="form-group">
                <label for="adminPassword">Password *</label>
                <input type="password" id="adminPassword" required>
            </div>
            <div class="form-group">
                <label for="adminRole">Role *</label>
                <select id="adminRole" required>
                    <option value="">Select Role</option>
                    <option value="super_admin">Super Admin</option>
                    <option value="admin">Admin</option>
                    <option value="staff">Staff</option>
                </select>
            </div>
            <button type="submit" class="btn btn-primary">Add Admin</button>
            <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        </form>
    `;
    
    openModal(formContent);
    
    document.getElementById('adminForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveAdmin();
    });
}

function saveAdmin() {
    const admin = {
        id: Date.now().toString(),
        name: document.getElementById('adminName').value,
        username: document.getElementById('adminUsername').value,
        email: document.getElementById('adminEmail').value,
        password: document.getElementById('adminPassword').value,
        role: document.getElementById('adminRole').value,
        active: true,
        createdAt: new Date().toISOString()
    };
    
    clinicData.admins.push(admin);
    saveToLocalStorage();
    showAlert('Admin user added successfully!', 'success');
    closeModal();
    viewAdmins();
}

function viewAdmins() {
    const content = `
        <h3>Admin Users</h3>
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${clinicData.admins.map(admin => `
                        <tr>
                            <td>${admin.id}</td>
                            <td>${admin.name}</td>
                            <td>${admin.username}</td>
                            <td>${admin.email}</td>
                            <td>${admin.role}</td>
                            <td><span class="status-badge ${admin.active ? 'status-active' : 'status-inactive'}">${admin.active ? 'Active' : 'Inactive'}</span></td>
                            <td>
                                <button class="btn btn-info btn-sm" onclick="viewAdminDetails('${admin.id}')">View</button>
                                <button class="btn btn-secondary btn-sm" onclick="toggleAdminStatus('${admin.id}')">${admin.active ? 'Deactivate' : 'Activate'}</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        ${clinicData.admins.length === 0 ? '<p>No admin users found.</p>' : ''}
    `;
    
    document.getElementById('adminContent').innerHTML = content;
}

// Dashboard Functions
function loadDashboardContent() {
    const recentActivities = [
        ...clinicData.appointments.slice(-5).map(a => ({
            type: 'appointment',
            description: `Appointment scheduled for ${clinicData.patients.find(p => p.id === a.patientId)?.name || 'Unknown'}`,
            date: a.createdAt
        })),
        ...clinicData.consultations.slice(-5).map(c => ({
            type: 'consultation',
            description: `Consultation completed for ${clinicData.patients.find(p => p.id === c.patientId)?.name || 'Unknown'}`,
            date: c.createdAt
        })),
        ...clinicData.bills.slice(-5).map(b => ({
            type: 'billing',
            description: `Bill generated for ${clinicData.patients.find(p => p.id === b.patientId)?.name || 'Unknown'}`,
            date: b.createdAt
        }))
    ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 10);

    const activitiesHtml = recentActivities.map(activity => `
        <li>
            <strong>${activity.type}:</strong> ${activity.description}
            <br><small>${new Date(activity.date).toLocaleString()}</small>
        </li>
    `).join('');

    document.getElementById('recentActivities').innerHTML = activitiesHtml || '<li>No recent activities</li>';
}

// Settings Functions
function loadSettingsContent(tab) {
    let content = '';
    
    switch(tab) {
        case 'general':
            content = `
                <h3>General Settings</h3>
                <form id="generalSettingsForm">
                    <div class="form-group">
                        <label for="clinicName">Clinic Name</label>
                        <input type="text" id="clinicName" value="${clinicData.settings.clinicName}">
                    </div>
                    <div class="form-group">
                        <label for="clinicAddress">Clinic Address</label>
                        <textarea id="clinicAddress" rows="3">${clinicData.settings.clinicAddress}</textarea>
                    </div>
                    <div class="form-group">
                        <label for="clinicPhone">Clinic Phone</label>
                        <input type="tel" id="clinicPhone" value="${clinicData.settings.clinicPhone}">
                    </div>
                    <div class="form-group">
                        <label for="clinicEmail">Clinic Email</label>
                        <input type="email" id="clinicEmail" value="${clinicData.settings.clinicEmail}">
                    </div>
                    <button type="submit" class="btn btn-primary">Save Settings</button>
                </form>
            `;
            break;
        case 'users':
            content = `
                <h3>User Management</h3>
                <p>Manage user roles and permissions here.</p>
                <button class="btn btn-primary" onclick="showPage('admin')">Manage Admin Users</button>
            `;
            break;
        case 'system':
            content = `
                <h3>System Settings</h3>
                <p>System configuration and maintenance options.</p>
                <div class="form-group">
                    <button class="btn btn-info" onclick="exportData()">Export Data</button>
                    <button class="btn btn-warning" onclick="clearData()">Clear All Data</button>
                </div>
            `;
            break;
    }
    
    document.getElementById('settingsContent').innerHTML = content;
    
    if (tab === 'general') {
        document.getElementById('generalSettingsForm').addEventListener('submit', function(e) {
            e.preventDefault();
            saveGeneralSettings();
        });
    }
}

function saveGeneralSettings() {
    clinicData.settings = {
        clinicName: document.getElementById('clinicName').value,
        clinicAddress: document.getElementById('clinicAddress').value,
        clinicPhone: document.getElementById('clinicPhone').value,
        clinicEmail: document.getElementById('clinicEmail').value
    };
    saveToLocalStorage();
    showAlert('Settings saved successfully!', 'success');
}

// Utility Functions
function saveToLocalStorage() {
    localStorage.setItem('clinicProData', JSON.stringify(clinicData));
}

function loadFromLocalStorage() {
    const savedData = localStorage.getItem('clinicProData');
    if (savedData) {
        clinicData = JSON.parse(savedData);
    }
}

function exportData() {
    const dataStr = JSON.stringify(clinicData, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'clinic_pro_backup.json';
    link.click();
    showAlert('Data exported successfully!', 'success');
}

function clearData() {
    if (confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
        clinicData = {
            patients: [],
            doctors: [],
            appointments: [],
            consultations: [],
            bills: [],
            admins: [],
            labTests: [],
            currentUser: null,
            settings: clinicData.settings
        };
        saveToLocalStorage();
        showAlert('All data cleared successfully!', 'success');
        updateDashboardStats();
    }
}

// Detail view functions (placeholders for now)
function viewAppointmentDetails(appointmentId) {
    showAlert('Appointment details view - Feature coming soon!', 'info');
}

function viewDoctorDetails(doctorId) {
    showAlert('Doctor details view - Feature coming soon!', 'info');
}

function viewConsultationDetails(consultationId) {
    showAlert('Consultation details view - Feature coming soon!', 'info');
}

function viewBillDetails(billId) {
    showAlert('Bill details view - Feature coming soon!', 'info');
}

function viewLabTestDetails(testId) {
    showAlert('Lab test details view - Feature coming soon!', 'info');
}

function viewAdminDetails(adminId) {
    showAlert('Admin details view - Feature coming soon!', 'info');
}

// Update functions (placeholders for now)
function updateAppointmentStatus(appointmentId) {
    showAlert('Update appointment status - Feature coming soon!', 'info');
}

function toggleDoctorStatus(doctorId) {
    const doctor = clinicData.doctors.find(d => d.id === doctorId);
    if (doctor) {
        doctor.active = !doctor.active;
        saveToLocalStorage();
        showAlert(`Doctor ${doctor.active ? 'activated' : 'deactivated'} successfully!`, 'success');
        viewDoctors();
        updateDashboardStats();
    }
}

function updateBillStatus(billId) {
    showAlert('Update bill status - Feature coming soon!', 'info');
}

function updateLabTestResult(testId) {
    showAlert('Update lab test result - Feature coming soon!', 'info');
}

function toggleAdminStatus(adminId) {
    const admin = clinicData.admins.find(a => a.id === adminId);
    if (admin) {
        admin.active = !admin.active;
        saveToLocalStorage();
        showAlert(`Admin user ${admin.active ? 'activated' : 'deactivated'} successfully!`, 'success');
        viewAdmins();
    }
}

function editPatient(patientId) {
    showAlert('Edit patient - Feature coming soon!', 'info');
}

// Footer Functions
function showPrivacyPolicy() {
    const content = `
        <h3>Privacy Policy</h3>
        <div class="policy-content">
            <h4>Data Collection and Use</h4>
            <p>CLINIC PRO is committed to protecting your privacy. We collect and use patient information solely for healthcare management purposes.</p>
            
            <h4>Information Security</h4>
            <p>All patient data is encrypted and stored securely. Only authorized personnel have access to sensitive information.</p>
            
            <h4>Data Sharing</h4>
            <p>We do not share patient information with third parties without explicit consent, except as required by law.</p>
            
            <h4>Your Rights</h4>
            <p>Patients have the right to access, correct, or delete their personal information.</p>
            
            <h4>Contact Us</h4>
            <p>For privacy concerns, contact us at privacy@clinicpro.com</p>
        </div>
        <button class="btn btn-secondary" onclick="closeModal()">Close</button>
    `;
    openModal(content);
}

function showTermsOfService() {
    const content = `
        <h3>Terms of Service</h3>
        <div class="terms-content">
            <h4>Acceptance of Terms</h4>
            <p>By using CLINIC PRO, you agree to comply with these terms and conditions.</p>
            
            <h4>Service Description</h4>
            <p>CLINIC PRO provides hospital management software services for healthcare facilities.</p>
            
            <h4>User Responsibilities</h4>
            <p>Users must maintain accurate patient records and follow healthcare regulations.</p>
            
            <h4>System Availability</h4>
            <p>We strive to maintain 99.9% uptime but cannot guarantee uninterrupted service.</p>
            
            <h4>Limitation of Liability</h4>
            <p>CLINIC PRO is not liable for data loss or service interruptions beyond our control.</p>
            
            <h4>Termination</h4>
            <p>We reserve the right to terminate service for violations of these terms.</p>
        </div>
        <button class="btn btn-secondary" onclick="closeModal()">Close</button>
    `;
    openModal(content);
}

function showSupport() {
    const content = `
        <h3>Support Center</h3>
        <div class="support-content">
            <div class="support-section">
                <h4><i class="fas fa-phone"></i> Phone Support</h4>
                <p>24/7 Hotline: +1-234-567-8900</p>
                <p>Business Hours: Mon-Fri 8AM-8PM EST</p>
            </div>
            
            <div class="support-section">
                <h4><i class="fas fa-envelope"></i> Email Support</h4>
                <p>General: support@clinicpro.com</p>
                <p>Technical: tech@clinicpro.com</p>
                <p>Billing: billing@clinicpro.com</p>
            </div>
            
            <div class="support-section">
                <h4><i class="fas fa-book"></i> Documentation</h4>
                <p><a href="#" style="color: #667eea;">User Manual</a></p>
                <p><a href="#" style="color: #667eea;">API Documentation</a></p>
                <p><a href="#" style="color: #667eea;">Video Tutorials</a></p>
            </div>
            
            <div class="support-section">
                <h4><i class="fas fa-comments"></i> Live Chat</h4>
                <p>Available Monday-Friday 9AM-6PM EST</p>
                <button class="btn btn-primary">Start Live Chat</button>
            </div>
        </div>
        <button class="btn btn-secondary" onclick="closeModal()">Close</button>
    `;
    openModal(content);
}
