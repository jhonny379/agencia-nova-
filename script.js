// Global variables
let currentScreen = 'welcome-screen';
let customerData = null;

// Screen management
function showScreen(screenId) {
    // Hide all screens
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show target screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
        currentScreen = screenId;
    }
}

// Format CPF input
function formatCPF(value) {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 11) {
        return numbers
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d{1,2})/, '$1-$2');
    }
    return value; // Return original value if more than 11 digits
}

// Format phone input
function formatPhone(value) {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 11) {
        if (numbers.length <= 10) {
            return numbers
                .replace(/(\d{2})(\d)/, '($1) $2')
                .replace(/(\d{4})(\d)/, '$1-$2');
        } else {
            return numbers
                .replace(/(\d{2})(\d)/, '($1) $2')
                .replace(/(\d{5})(\d)/, '$1-$2');
        }
    }
    return value; // Return original value if more than 11 digits
}

// Format CEP input
function formatCEP(value) {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 8) {
        return numbers.replace(/(\d{5})(\d)/, '$1-$2');
    }
    return value; // Return original value if more than 8 digits
}

// Validate email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Validate CPF
function validateCPF(cpf) {
    cpf = cpf.replace(/\D/g, '');
    if (cpf.length !== 11) return false;
    
    // Check for repeated digits
    if (/^(\d)\1{10}$/.test(cpf)) return false;
    
    // Validate CPF algorithm
    let sum = 0;
    for (let i = 0; i < 9; i++) {
        sum += parseInt(cpf.charAt(i)) * (10 - i);
    }
    let digit1 = 11 - (sum % 11);
    if (digit1 > 9) digit1 = 0;
    
    sum = 0;
    for (let i = 0; i < 10; i++) {
        sum += parseInt(cpf.charAt(i)) * (11 - i);
    }
    let digit2 = 11 - (sum % 11);
    if (digit2 > 9) digit2 = 0;
    
    return (parseInt(cpf.charAt(9)) === digit1 && parseInt(cpf.charAt(10)) === digit2);
}

// Show message
function showMessage(message, type = 'success') {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.success-message, .error-message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = type === 'success' ? 'success-message' : 'error-message';
    messageDiv.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        ${message}
    `;
    
    // Insert at the beginning of current screen
    const currentScreenElement = document.querySelector('.screen.active');
    currentScreenElement.insertBefore(messageDiv, currentScreenElement.firstChild);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.remove();
        }
    }, 5000);
}

// Save customer data to localStorage
function saveCustomerData(data) {
    localStorage.setItem('golden_apple_customer_data', JSON.stringify(data));
    customerData = data;
}

// Load customer data from localStorage
function loadCustomerData() {
    const saved = localStorage.getItem('golden_apple_customer_data');
    if (saved) {
        customerData = JSON.parse(saved);
        return customerData;
    }
    return null;
}

// Update welcome screen based on saved data
function updateWelcomeScreen() {
    const welcomeContent = document.querySelector('.welcome-content');
    const buttonGroup = welcomeContent.querySelector('.button-group');
    
    if (customerData) {
        // Replace button group with customer data summary
        buttonGroup.innerHTML = `
            <div class="customer-summary">
                <h3><i class="fas fa-user-check"></i> Dados Cadastrados</h3>
                <div class="summary-item">
                    <span class="summary-label">Nome:</span>
                    <span class="summary-value">${customerData.nome}</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">E-mail:</span>
                    <span class="summary-value">${customerData.email}</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">Telefone:</span>
                    <span class="summary-value">${customerData.telefone}</span>
                </div>
                <button class="btn btn-outline" onclick="clearCustomerData()">
                    <i class="fas fa-edit"></i>
                    Editar Dados
                </button>
            </div>
        `;
    } else {
        // Show original buttons if no data
        buttonGroup.innerHTML = `
            <button class="btn btn-primary" onclick="showScreen('register-screen')">
                <i class="fas fa-user-plus"></i>
                Fazer Cadastro
            </button>
        `;
    }
}

// Clear customer data and update welcome screen
function clearCustomerData() {
    localStorage.removeItem('golden_apple_customer_data');
    customerData = null;
    updateWelcomeScreen();
}

// Display customer info in results screen
function displayCustomerInfo() {
    const customerInfoDiv = document.getElementById('customer-info');
    
    if (customerData) {
        customerInfoDiv.innerHTML = `
            <h3><i class="fas fa-user"></i> Dados do Cliente</h3>
            <div class="info-item">
                <span class="info-label">Nome:</span>
                <span class="info-value">${customerData.nome}</span>
            </div>
            <div class="info-item">
                <span class="info-label">E-mail:</span>
                <span class="info-value">${customerData.email}</span>
            </div>
            <div class="info-item">
                <span class="info-label">Telefone:</span>
                <span class="info-value">${customerData.telefone}</span>
            </div>
            <div class="info-item">
                <span class="info-label">CPF:</span>
                <span class="info-value">${customerData.cpf}</span>
            </div>
            <div class="info-item">
                <span class="info-label">Endereço:</span>
                <span class="info-value">${customerData.endereco}, ${customerData.numero}</span>
            </div>
            <div class="info-item">
                <span class="info-label">Bairro:</span>
                <span class="info-value">${customerData.bairro}</span>
            </div>
            <div class="info-item">
                <span class="info-label">Cidade:</span>
                <span class="info-value">${customerData.cidade} - ${customerData.estado}</span>
            </div>
            <div class="info-item">
                <span class="info-label">CEP:</span>
                <span class="info-value">${customerData.cep}</span>
            </div>
        `;
        
        // Gerar QR Code automaticamente quando os dados são exibidos
        setTimeout(() => {
            generateQR();
        }, 100);
    } else {
        customerInfoDiv.innerHTML = `
            <h3><i class="fas fa-info-circle"></i> Informação</h3>
            <p>Nenhum dado de cliente encontrado. Faça seu cadastro primeiro para ver suas informações aqui.</p>
        `;
    }
}

// Fetch address by CEP
async function fetchAddressByCEP(cep) {
    try {
        const cleanCEP = cep.replace(/\D/g, '');
        if (cleanCEP.length !== 8) return null;
        
        const response = await fetch(`https://viacep.com.br/ws/${cleanCEP}/json/`);
        const data = await response.json();
        
        if (data.erro) return null;
        
        return {
            endereco: data.logradouro || '',
            bairro: data.bairro || '',
            cidade: data.localidade || '',
            estado: data.uf || ''
        };
    } catch (error) {
        console.error('Erro ao buscar CEP:', error);
        return null;
    }
}

// Initialize app
function initApp() {
    // Load existing customer data
    loadCustomerData();
    
    // Update welcome screen based on saved data
    updateWelcomeScreen();
    
    // If there's saved data and we're on welcome screen, show results with QR code
    if (customerData && currentScreen === 'welcome-screen') {
        displayCustomerInfo();
        showScreen('results-screen');
    }
    
    // Add input formatters
    const cpfInput = document.getElementById('cpf');
    if (cpfInput) {
        cpfInput.addEventListener('input', (e) => {
            e.target.value = formatCPF(e.target.value);
        });
    }
    
    const telefoneInput = document.getElementById('telefone');
    if (telefoneInput) {
        telefoneInput.addEventListener('input', (e) => {
            e.target.value = formatPhone(e.target.value);
        });
    }
    
    const cepInput = document.getElementById('cep');
    if (cepInput) {
        cepInput.addEventListener('input', (e) => {
            e.target.value = formatCEP(e.target.value);
        });
        
        // Auto-fill address when CEP is complete
        cepInput.addEventListener('blur', async (e) => {
            const cep = e.target.value.replace(/\D/g, '');
            if (cep.length === 8) {
                const address = await fetchAddressByCEP(cep);
                if (address) {
                    document.getElementById('endereco').value = address.endereco;
                    document.getElementById('bairro').value = address.bairro;
                    document.getElementById('cidade').value = address.cidade;
                    document.getElementById('estado').value = address.estado;
                }
            }
        });
    }
    
    // Registration form handler
    const registrationForm = document.getElementById('registration-form');
    if (registrationForm) {
        registrationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(registrationForm);
            const data = {};
            
            // Collect form data
            for (let [key, value] of formData.entries()) {
                data[key] = value.trim();
            }
            
            // Validate required fields
            const requiredFields = ['nome', 'email', 'telefone', 'cpf', 'cep', 'endereco', 'numero', 'bairro', 'cidade', 'estado'];
            const missingFields = requiredFields.filter(field => !data[field]);
            
            if (missingFields.length > 0) {
                showMessage('Por favor, preencha todos os campos obrigatórios.', 'error');
                return;
            }
            
            // Validate email
            if (!validateEmail(data.email)) {
                showMessage('Por favor, insira um e-mail válido.', 'error');
                return;
            }
            
            // Validate CPF
            if (!validateCPF(data.cpf)) {
                showMessage('Por favor, insira um CPF válido.', 'error');
                return;
            }
            
            // Save data
            saveCustomerData(data);
            showMessage('Cadastro realizado com sucesso!');
            
            // Update welcome screen and redirect to results screen after 2 seconds
            setTimeout(() => {
                updateWelcomeScreen();
                displayCustomerInfo();
                showScreen('results-screen');
            }, 2000);
        });
    }
    
}

// Initialize the app
initApp();

// Function to display saved data
function displaySavedData(data) {
    const display = document.getElementById('savedDataDisplay');
    if (display) {
        display.innerHTML = `
            <p><strong>Nome:</strong> ${data.nome}</p>
            <p><strong>Telefone:</strong> ${data.telefone}</p>
            <p><strong>Endereço:</strong> ${data.endereco}, ${data.numero}</p>
            <p><strong>CEP:</strong> ${data.cep}</p>
            <p><strong>Cidade:</strong> ${data.cidade}</p>
            <p><strong>Estado:</strong> ${data.estado}</p>
            <p><strong>CPF:</strong> ${data.cpf}</p>
        `;
    }
}

// Function to generate QR code
function generateQR() {
    if (!customerData) {
        console.error('Nenhum dado de cliente disponível para gerar QR Code');
        return;
    }

    // Usar a imagem 22.webp como QR Code
    const qrElement = document.getElementById('qrcode');
    qrElement.innerHTML = `
        <img src="22.webp" alt="QR Code dos Dados" class="qr-image" style="width: 200px; height: 200px; border: 2px solid #ddd; border-radius: 8px;">
    `;
    
    console.log('QR Code (imagem 22.webp) exibido com sucesso');
}

// Function to download QR code (placeholder)
function downloadQR() {
    // Criar link para download da imagem 22.webp
    const link = document.createElement('a');
    link.href = '22.webp';
    link.download = 'qr-code-dados.webp';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    console.log('Download da imagem QR Code iniciado');
}

// Register Service Worker for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);

// Handle back button in browser
window.addEventListener('popstate', (e) => {
    if (e.state && e.state.screen) {
        showScreen(e.state.screen);
    }
});

// Add screen to browser history
function addToHistory(screenId) {
    history.pushState({ screen: screenId }, '', `#${screenId}`);
}

// Override showScreen to include history
const originalShowScreen = showScreen;
showScreen = function(screenId) {
    originalShowScreen(screenId);
    addToHistory(screenId);
};