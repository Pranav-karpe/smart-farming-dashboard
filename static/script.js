// ===============================
// 🌍 SOIL MONITORING DATA
// ===============================

let soilData = {
    ph: 6.8,
    moisture: 45,
    temperature: 24,
    nitrogen: 78,
    phosphorus: 65,
    potassium: 82
};

let irrigationActive = false;
let systemStatus = {
    ph: 'good',
    moisture: 'good',
    temperature: 'good',
    npk: 'good'
};

// ===============================
// 📊 REAL-TIME DATA SIMULATION
// ===============================

function simulateSensorData() {
    // Simulate realistic sensor fluctuations
    soilData.ph += (Math.random() - 0.5) * 0.2;
    soilData.moisture += (Math.random() - 0.5) * 8;
    soilData.temperature += (Math.random() - 0.5) * 3;
    soilData.nitrogen += (Math.random() - 0.5) * 10;
    soilData.phosphorus += (Math.random() - 0.5) * 8;
    soilData.potassium += (Math.random() - 0.5) * 12;

    // Keep values within realistic ranges
    soilData.ph = Math.max(4.0, Math.min(9.0, soilData.ph));
    soilData.moisture = Math.max(10, Math.min(90, soilData.moisture));
    soilData.temperature = Math.max(15, Math.min(35, soilData.temperature));
    soilData.nitrogen = Math.max(20, Math.min(120, soilData.nitrogen));
    soilData.phosphorus = Math.max(15, Math.min(100, soilData.phosphorus));
    soilData.potassium = Math.max(30, Math.min(150, soilData.potassium));

    // If irrigation is active, increase moisture
    if (irrigationActive) {
        soilData.moisture = Math.min(85, soilData.moisture + 2);
    }
}

function updateSoilDisplay() {
    // Update pH
    document.getElementById('ph-value').textContent = soilData.ph.toFixed(1);
    updateSoilStatus('ph', soilData.ph, 
        { min: 6.0, max: 7.5 }, 
        { min: 5.5, max: 8.0 },
        'Optimal Range', 'Acceptable', 'Needs Adjustment'
    );

    // Update Moisture
    document.getElementById('moisture-value').textContent = Math.round(soilData.moisture);
    updateSoilStatus('moisture', soilData.moisture,
        { min: 40, max: 70 },
        { min: 30, max: 80 },
        'Good Moisture', 'Moderate', 'Action Needed'
    );

    // Update Temperature
    document.getElementById('temp-value').textContent = Math.round(soilData.temperature);
    updateSoilStatus('temp', soilData.temperature,
        { min: 20, max: 28 },
        { min: 15, max: 32 },
        'Ideal Range', 'Acceptable', 'Extreme'
    );

    // Update NPK
    document.getElementById('n-value').textContent = Math.round(soilData.nitrogen);
    document.getElementById('p-value').textContent = Math.round(soilData.phosphorus);
    document.getElementById('k-value').textContent = Math.round(soilData.potassium);
    
    const avgNPK = (soilData.nitrogen + soilData.phosphorus + soilData.potassium) / 3;
    updateSoilStatus('npk', avgNPK,
        { min: 60, max: 90 },
        { min: 40, max: 100 },
        'Balanced Nutrients', 'Moderate Levels', 'Nutrient Deficiency'
    );
}

function updateSoilStatus(type, value, goodRange, moderateRange, goodText, moderateText, criticalText) {
    const card = document.getElementById(`${type}-card`);
    const status = document.getElementById(`${type}-status`);
    
    // Remove existing status classes
    card.classList.remove('good', 'moderate', 'critical');
    
    if (value >= goodRange.min && value <= goodRange.max) {
        card.classList.add('good');
        status.textContent = goodText;
        systemStatus[type] = 'good';
    } else if (value >= moderateRange.min && value <= moderateRange.max) {
        card.classList.add('moderate');
        status.textContent = moderateText;
        systemStatus[type] = 'moderate';
    } else {
        card.classList.add('critical');
        status.textContent = criticalText;
        systemStatus[type] = 'critical';
    }
}

// ===============================
// 🎛️ INTERACTIVE CONTROLS
// ===============================

function checkSoilStatus() {
    const messages = [];
    
    // pH Analysis
    if (soilData.ph < 5.5) {
        messages.push({
            type: 'error',
            text: `⚠️ Soil too acidic (pH ${soilData.ph.toFixed(1)}) - Consider lime application`
        });
    } else if (soilData.ph > 7.5) {
        messages.push({
            type: 'error',
            text: `⚠️ Soil too alkaline (pH ${soilData.ph.toFixed(1)}) - Consider sulfur treatment`
        });
    } else {
        messages.push({
            type: 'success',
            text: `✅ pH level optimal (${soilData.ph.toFixed(1)})`
        });
    }

    // Moisture Analysis
    if (soilData.moisture < 30) {
        messages.push({
            type: 'warning',
            text: `💧 Irrigation needed - Moisture at ${Math.round(soilData.moisture)}%`
        });
    } else if (soilData.moisture > 70) {
        messages.push({
            type: 'warning',
            text: `🌊 Too much water - Moisture at ${Math.round(soilData.moisture)}%`
        });
    } else {
        messages.push({
            type: 'success',
            text: `✅ Moisture level good (${Math.round(soilData.moisture)}%)`
        });
    }

    // Temperature Analysis
    if (soilData.temperature < 18) {
        messages.push({
            type: 'warning',
            text: `🥶 Soil temperature low (${Math.round(soilData.temperature)}°C)`
        });
    } else if (soilData.temperature > 30) {
        messages.push({
            type: 'warning',
            text: `🔥 Soil temperature high (${Math.round(soilData.temperature)}°C)`
        });
    } else {
        messages.push({
            type: 'success',
            text: `✅ Temperature optimal (${Math.round(soilData.temperature)}°C)`
        });
    }

    // NPK Analysis
    const avgNPK = (soilData.nitrogen + soilData.phosphorus + soilData.potassium) / 3;
    if (avgNPK < 50) {
        messages.push({
            type: 'error',
            text: `🧪 Low nutrient levels - Consider fertilizer application`
        });
    } else {
        messages.push({
            type: 'success',
            text: `✅ Nutrient levels adequate`
        });
    }

    displayStatusMessages(messages);
}

function toggleIrrigation() {
    const btn = document.getElementById('irrigation-btn');
    const btnText = btn.querySelector('.btn-text');
    const btnIcon = btn.querySelector('.btn-icon');
    
    irrigationActive = !irrigationActive;
    
    if (irrigationActive) {
        btn.classList.add('active');
        btnText.textContent = 'Stop Irrigation';
        btnIcon.textContent = '🛑';
        
        displayStatusMessages([{
            type: 'success',
            text: '💦 Irrigation system activated - Monitoring soil moisture'
        }]);
        
        // Auto-stop irrigation when moisture is high enough
        setTimeout(() => {
            if (irrigationActive && soilData.moisture > 65) {
                toggleIrrigation();
                displayStatusMessages([{
                    type: 'success',
                    text: '✅ Irrigation completed - Optimal moisture reached'
                }]);
            }
        }, 8000);
        
    } else {
        btn.classList.remove('active');
        btnText.textContent = 'Start Irrigation';
        btnIcon.textContent = '💦';
        
        displayStatusMessages([{
            type: 'success',
            text: '⏹️ Irrigation system stopped'
        }]);
    }
}

function displayStatusMessages(messages) {
    const container = document.getElementById('status-messages');
    container.innerHTML = '';
    
    messages.forEach((msg, index) => {
        setTimeout(() => {
            const messageDiv = document.createElement('div');
            messageDiv.className = `status-message ${msg.type}`;
            messageDiv.textContent = msg.text;
            container.appendChild(messageDiv);
            
            // Auto-remove after 5 seconds
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.style.opacity = '0';
                    setTimeout(() => messageDiv.remove(), 300);
                }
            }, 5000);
        }, index * 200);
    });
}

// ===============================
// 📊 MACHINE DATA SIMULATION
// ===============================

function fetchMachineData() {
    const statuses = ['Active', 'Seeding', 'Moving', 'Standby'];
    const conveyorStates = ['Running', 'Stopped', 'Maintenance'];
    
    // Simulate realistic machine data
    const machineData = {
        status: statuses[Math.floor(Math.random() * statuses.length)],
        motor_speed: 1150 + Math.floor(Math.random() * 100),
        seed_count: 800 + Math.floor(Math.random() * 100),
        soil_depth: (4.8 + Math.random() * 1.2).toFixed(1),
        conveyor: conveyorStates[Math.floor(Math.random() * conveyorStates.length)]
    };
    
    // Update display
    document.getElementById('status').textContent = machineData.status;
    document.getElementById('motor').textContent = machineData.motor_speed + ' RPM';
    document.getElementById('seed').textContent = machineData.seed_count;
    document.getElementById('depth').textContent = machineData.soil_depth + ' cm';
    document.getElementById('conveyor').textContent = machineData.conveyor;
}

// ===============================
// ❓ FAQ ACCORDION
// ===============================

function initializeFAQ() {
    document.querySelectorAll('.faq').forEach(btn => {
        // Inject + icon span
        const icon = document.createElement('span');
        icon.className = 'faq-icon';
        icon.textContent = '+';
        btn.appendChild(icon);

        btn.addEventListener('click', function () {
            const panel = this.nextElementSibling;
            const isOpen = panel.style.display === 'block';

            // Close all panels
            document.querySelectorAll('.panel').forEach(p => p.style.display = 'none');
            document.querySelectorAll('.faq').forEach(f => f.classList.remove('open'));

            if (!isOpen) {
                panel.style.display = 'block';
                this.classList.add('open');
            }
        });
    });
}

// ===============================
// 💬 CHATBOT FUNCTIONALITY
// ===============================

function initializeChatbot() {
    const chatbotBtn = document.getElementById('chatbot-btn');
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatbotSend = document.getElementById('chatbot-send');
    const chatbotInput = document.getElementById('chatbot-input');
    const chatbotMessages = document.getElementById('chatbot-messages');

    // Toggle chatbot window
    chatbotBtn.addEventListener('click', () => {
        chatbotWindow.style.display = chatbotWindow.style.display === 'flex' ? 'none' : 'flex';
    });

    // Close chatbot
    chatbotClose.addEventListener('click', () => {
        chatbotWindow.style.display = 'none';
    });

    // Send message
    function sendMessage() {
        const message = chatbotInput.value.trim();
        if (!message) return;

        // Add user message
        addChatMessage(message, 'user');
        chatbotInput.value = '';

        // Simulate bot response
        setTimeout(() => {
            const response = generateBotResponse(message);
            addChatMessage(response, 'bot');
        }, 1000);
    }

    chatbotSend.addEventListener('click', sendMessage);
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    function addChatMessage(message, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = sender === 'bot' ? 'bot-message' : 'user-message';
        
        if (sender === 'bot') {
            messageDiv.innerHTML = `
                <span class="bot-avatar">🤖</span>
                <div class="message-content">${message}</div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="user-message-content">${message}</div>
            `;
        }
        
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function generateBotResponse(userMessage) {
        const msg = userMessage.toLowerCase();
        
        if (msg.includes('ph') || msg.includes('acid')) {
            return `Current pH level is ${soilData.ph.toFixed(1)}. ${soilData.ph < 6.0 ? 'Your soil is acidic. Consider adding lime.' : soilData.ph > 7.5 ? 'Your soil is alkaline. Consider adding sulfur.' : 'pH level is optimal for most crops.'}`;
        }
        
        if (msg.includes('moisture') || msg.includes('water')) {
            return `Soil moisture is at ${Math.round(soilData.moisture)}%. ${soilData.moisture < 30 ? 'Irrigation is recommended.' : soilData.moisture > 70 ? 'Soil has adequate moisture.' : 'Moisture level is good.'}`;
        }
        
        if (msg.includes('temperature') || msg.includes('temp')) {
            return `Soil temperature is ${Math.round(soilData.temperature)}°C. ${soilData.temperature < 20 ? 'Temperature is a bit low for optimal growth.' : soilData.temperature > 28 ? 'Temperature is high, ensure adequate moisture.' : 'Temperature is ideal for crop growth.'}`;
        }
        
        if (msg.includes('nutrient') || msg.includes('npk') || msg.includes('fertilizer')) {
            return `Current NPK levels: N-${Math.round(soilData.nitrogen)}, P-${Math.round(soilData.phosphorus)}, K-${Math.round(soilData.potassium)}. ${(soilData.nitrogen + soilData.phosphorus + soilData.potassium) / 3 < 50 ? 'Consider applying balanced fertilizer.' : 'Nutrient levels are adequate.'}`;
        }
        
        if (msg.includes('irrigation') || msg.includes('watering')) {
            return `${irrigationActive ? 'Irrigation system is currently active.' : 'Irrigation system is off.'} You can control it using the irrigation button on the dashboard.`;
        }
        
        if (msg.includes('machine') || msg.includes('seeding')) {
            return `The seeding machine is currently operational. It uses Arduino UNO with stepper motors for precise seed placement and soil coverage.`;
        }
        
        if (msg.includes('help') || msg.includes('what')) {
            return `I can help you with:
                    <br>• Soil analysis (pH, moisture, temperature, NPK)
                    <br>• Irrigation recommendations
                    <br>• Machine status and troubleshooting
                    <br>• Crop optimization tips
                    <br><br>Just ask me about any of these topics!`;
        }
        
        return `I understand you're asking about "${userMessage}". For specific soil and machine data, please check the dashboard. I can help with soil analysis, irrigation, and farming recommendations. What would you like to know?`;
    }
}

// ===============================
// 🚀 INITIALIZATION
// ===============================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize FAQ
    initializeFAQ();
    
    // Initialize Chatbot
    initializeChatbot();
    
    // Set up control buttons
    document.getElementById('check-soil-btn').addEventListener('click', checkSoilStatus);
    document.getElementById('irrigation-btn').addEventListener('click', toggleIrrigation);
    
    // Start real-time updates
    setInterval(() => {
        simulateSensorData();
        updateSoilDisplay();
        fetchMachineData();
    }, 2500);
    
    // Initial data load
    updateSoilDisplay();
    fetchMachineData();
    
    // Show welcome message
    setTimeout(() => {
        displayStatusMessages([{
            type: 'success',
            text: '🌱 Smart Farming System Online - All sensors active'
        }]);
    }, 1000);
});

// Add user message styles to CSS (will be injected)
const userMessageStyles = `
.user-message {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 12px;
}

.user-message-content {
    background: var(--g4);
    color: var(--white);
    padding: 10px 12px;
    border-radius: 12px;
    font-size: 13px;
    line-height: 1.5;
    max-width: 80%;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
`;

// Inject user message styles
const styleSheet = document.createElement('style');
styleSheet.textContent = userMessageStyles;
document.head.appendChild(styleSheet);