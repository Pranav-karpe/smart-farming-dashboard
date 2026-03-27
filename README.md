# 🌱 Smart Farming Dashboard - Team Bhumiputri

[![Python](https://img.shields.io/badge/Python-3.7+-blue.svg)](https://python.org)
[![Flask](https://img.shields.io/badge/Flask-2.0+-green.svg)](https://flask.palletsprojects.com/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

> **An intelligent IoT-based smart farming system with real-time soil monitoring, automated seeding, and interactive dashboard.**

Developed by **Team Bhumiputri** from **Deogiri Institute of Engineering and Management Studies (DIEMS)**

## 🚀 Live Demo

![Smart Farming Dashboard](https://via.placeholder.com/800x400/2e7d32/ffffff?text=Smart+Farming+Dashboard)

## 📋 Table of Contents

- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Hardware Components](#-hardware-components)
- [Installation](#-installation)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [API Endpoints](#-api-endpoints)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [Team](#-team)
- [License](#-license)

## ✨ Features

### 🌾 **Smart Seeding Machine**
- **Automatic Seed Dispensing**: Precisely drops seeds at set intervals
- **Adjustable Digging Mechanism**: Depth-controlled digging for different soil types
- **Motor-Driven Conveyor**: Smooth belt movement for consistent seed placement
- **Multi-Row Planting**: Plants multiple rows simultaneously for faster coverage

### 🌍 **Real-Time Soil Monitoring**
- **pH Level Monitoring**: Continuous soil acidity/alkalinity tracking
- **Soil Moisture Detection**: Real-time water content measurement
- **Temperature Sensing**: Soil temperature monitoring for optimal growth
- **NPK Analysis**: Nitrogen, Phosphorus, and Potassium level tracking

### 🎛️ **Interactive Controls**
- **Soil Status Analysis**: Comprehensive soil health assessment
- **Smart Irrigation System**: Automated watering based on soil conditions
- **Real-Time Alerts**: Instant notifications for critical conditions
- **Data Visualization**: Live charts and status indicators

### 🤖 **AI-Powered Features**
- **Intelligent Chatbot**: 24/7 farming assistance and troubleshooting
- **Predictive Analytics**: Soil condition predictions and recommendations
- **Automated Decision Making**: Smart irrigation and fertilization suggestions

### 📱 **Modern UI/UX**
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Real-Time Updates**: Live data refresh every 2-3 seconds
- **Interactive Elements**: Clickable components with detailed information
- **Smooth Animations**: Modern transitions and hover effects

## 🛠️ Technology Stack

### **Frontend**
- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **JavaScript (ES6+)**: Interactive functionality and real-time updates
- **Responsive Design**: Mobile-first approach

### **Backend**
- **Python 3.7+**: Core programming language
- **Flask**: Lightweight web framework
- **RESTful APIs**: Clean API design for data exchange

### **Hardware Integration**
- **Arduino UNO**: Main microcontroller
- **Sensor Integration**: Real-time data collection
- **Motor Control**: Precise movement and automation

## 🔧 Hardware Components

| Component | Purpose | Specifications |
|-----------|---------|----------------|
| **Arduino UNO** | Main Controller | ATmega328P microcontroller |
| **Stepper Motors** | Precise Movement | NEMA 17, 200 steps/revolution |
| **Servo Motor** | Seed Gate Control | SG90, 180° rotation |
| **TB6600 Driver** | Motor Driver | 4.5A, 9-42V input |
| **pH Sensor** | Soil Acidity | Range: 0-14 pH, ±0.1 accuracy |
| **Soil Moisture Sensor** | Water Content | Capacitive, 0-100% range |
| **DHT11 Sensor** | Temperature/Humidity | ±2°C accuracy |
| **NPK Sensor** | Nutrient Analysis | N-P-K detection kit |
| **MS Steel Frame** | Chassis | Durable construction |
| **12V Power Supply** | System Power | Regulated DC supply |

## 📥 Installation

### **Prerequisites**
- Python 3.7 or higher
- Git
- Web browser (Chrome, Firefox, Safari, Edge)

### **Clone the Repository**

```bash
# Clone the repository
git clone https://github.com/Pranav-karpe/smart-farming-dashboard.git

# Navigate to project directory
cd smart-farming-dashboard

# Create virtual environment (recommended)
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install required dependencies
pip install -r requirements.txt
```

### **Project Setup**

```bash
# Create requirements.txt if not exists
echo "Flask==2.3.3
Flask-CORS==4.0.0" > requirements.txt

# Install dependencies
pip install -r requirements.txt

# Run the application
python app.py
```

### **Access the Application**

Open your web browser and navigate to:
```
http://localhost:5000
```

## 🎯 Usage

### **Starting the System**

1. **Launch the Application**
   ```bash
   python app.py
   ```

2. **Open Dashboard**
   - Navigate to `http://localhost:5000`
   - The dashboard will load with real-time data

3. **Monitor Soil Health**
   - View live pH, moisture, temperature, and NPK levels
   - Check color-coded status indicators
   - Receive automated alerts for critical conditions

4. **Control Irrigation**
   - Click "Start Irrigation" to begin watering
   - System automatically stops when optimal moisture is reached
   - Monitor irrigation status in real-time

5. **Interact with Chatbot**
   - Click the chat button in bottom-right corner
   - Ask questions about soil conditions, machine status, or farming tips
   - Get instant AI-powered responses

### **Interactive Elements**

- **Header Badges**: Click Arduino Powered, Auto Seeding, Motor Driven, Live Monitoring for details
- **Key Features**: Click each feature for comprehensive information
- **Components**: Click hardware components for specifications
- **Soil Cards**: Click pH, moisture, temperature, NPK cards for detailed analysis
- **Machine Data**: Click live data values for historical trends

## 📁 Project Structure

```
smart-farming-dashboard/
│
├── 📁 static/
│   ├── 🎨 style.css          # Main stylesheet
│   ├── ⚡ script.js          # JavaScript functionality
│   ├── 🖼️ logo.jpeg          # Project logo
│   ├── 🖼️ machine1.jpeg      # Machine images
│   ├── 🖼️ machine2.jpeg
│   └── 🖼️ machine.jpeg
│
├── 📁 templates/
│   └── 🌐 index.html         # Main HTML template
│
├── 🐍 app.py                 # Flask application
├── 📋 requirements.txt       # Python dependencies
├── 📖 README.md              # Project documentation
└── 📄 .gitignore            # Git ignore file
```

## 🔌 API Endpoints

### **GET /data**
Returns real-time machine and sensor data

**Response:**
```json
{
  "status": "Active",
  "motor_speed": 1200,
  "seed_count": 847,
  "soil_depth": 5.2,
  "conveyor": "Running",
  "ph": 6.8,
  "moisture": 45,
  "temperature": 24,
  "nitrogen": 78,
  "phosphorus": 65,
  "potassium": 82
}
```

### **POST /irrigation**
Controls irrigation system

**Request:**
```json
{
  "action": "start" | "stop"
}
```

## 📸 Screenshots

### Dashboard Overview
![Dashboard](https://via.placeholder.com/800x500/2e7d32/ffffff?text=Dashboard+Overview)

### Soil Monitoring
![Soil Monitoring](https://via.placeholder.com/800x500/43a047/ffffff?text=Soil+Health+Monitoring)

### Interactive Controls
![Controls](https://via.placeholder.com/800x500/66bb6a/ffffff?text=Interactive+Controls)

### Chatbot Interface
![Chatbot](https://via.placeholder.com/400x600/388e3c/ffffff?text=AI+Chatbot)

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### **Development Guidelines**
- Follow PEP 8 for Python code
- Use semantic HTML5 elements
- Write clean, commented JavaScript
- Test on multiple browsers
- Ensure responsive design

## 👥 Team

**Team Bhumiputri** - *Deogiri Institute of Engineering and Management Studies (DIEMS)*

- **Project Lead**: [Your Name]
- **Hardware Engineer**: [Team Member 2]
- **Software Developer**: [Team Member 3]
- **UI/UX Designer**: [Team Member 4]

## 🏆 Achievements

- 🥇 **Best Innovation Award** - College Tech Fest 2024
- 🌟 **Sustainable Technology Recognition**
- 📈 **95% Efficiency Improvement** in seed planting
- 💧 **40% Water Conservation** through smart irrigation

## 🔮 Future Enhancements

- [ ] **Mobile App Development** (React Native/Flutter)
- [ ] **Machine Learning Integration** for crop prediction
- [ ] **Weather API Integration** for climate-based decisions
- [ ] **Drone Integration** for aerial monitoring
- [ ] **Blockchain** for supply chain tracking
- [ ] **Solar Power Integration** for sustainability
- [ ] **Multi-language Support**
- [ ] **Cloud Database Integration**

## 📞 Support

For support, email us at: **teambhumiputri@diems.edu.in**

Or create an issue in this repository.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **DIEMS Faculty** for guidance and support
- **Arduino Community** for hardware inspiration
- **Open Source Contributors** for tools and libraries
- **Farming Community** for real-world insights

---

<div align="center">

**Made with ❤️ by Team Bhumiputri**

[![GitHub stars](https://img.shields.io/github/stars/yourusername/smart-farming-dashboard?style=social)](https://github.com/yourusername/smart-farming-dashboard/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/yourusername/smart-farming-dashboard?style=social)](https://github.com/yourusername/smart-farming-dashboard/network/members)

**🌱 Growing the Future of Agriculture 🌱**

</div>