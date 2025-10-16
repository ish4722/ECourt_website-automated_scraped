# CourtSync - eCourts India Cause List Extractor

A powerful web automation tool built with Flask and Selenium to extract cause list data from the eCourts India portal. CourtSync provides an intuitive interface to navigate through states, districts, court complexes, and generate comprehensive PDF reports of cause lists.

## 🌟 Features

- **Automated Web Scraping**: Seamlessly extracts cause list data from eCourts India
- **Step-by-Step Wizard**: User-friendly interface with progress tracking
- **Smart Navigation**: Handles complex dropdown dependencies and modal popups
- **CAPTCHA Support**: Built-in CAPTCHA handling with refresh capability
- **Dual Case Type**: Support for both Civil and Criminal case lists
- **PDF Report Generation**: Professional, categorized PDF reports with complete details
- **Session Management**: Maintains browser sessions for reliable data extraction
- **Beautiful UI**: Modern gradient design with glassmorphism effects
- **Real-time Feedback**: Alert notifications and loading indicators

## 📋 Prerequisites

- Python 3.8 or higher
- Chrome Browser (latest version)
- ChromeDriver (matching your Chrome version)
- Internet connection

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/courtsync.git
cd courtsync
```

### 2. Create Virtual Environment

```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Linux/Mac
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install flask selenium reportlab
```

### 4. Install ChromeDriver

**Option A: Using Package Manager**
```bash
# Ubuntu/Debian
sudo apt-get install chromium-chromedriver

# Mac (using Homebrew)
brew install chromedriver
```

**Option B: Manual Installation**
1. Check your Chrome version: `chrome://version`
2. Download matching ChromeDriver from [ChromeDriver Downloads](https://chromedriver.chromium.org/downloads)
3. Add ChromeDriver to your PATH

### 5. Project Structure

Ensure your project has the following structure:

```
courtsync/
│
├── app.py                 # Main Flask application
├── templates/
│   └── index.html        # Frontend HTML template
├── static/
│   └── script.js         # JavaScript functionality
│   └── styles.css         #enhancing user experience
├── README.md             # This file
└── requirements.txt      # Python dependencies
```

## 📦 Dependencies

Create a `requirements.txt` file:

```txt
Flask==2.3.0
selenium==4.15.0
reportlab==4.0.7
```

Install all dependencies:
```bash
pip install -r requirements.txt
```

## 🎯 Usage

### Starting the Application

```bash
python app.py
```

The application will start on `http://localhost:5001`

### Step-by-Step Guide

1. **Initialize Connection**
   - Click "Start Extraction Process" button
   - Wait for the eCourts portal to load

2. **Select Location**
   - Choose your **State** from the dropdown
   - Select the **District**
   - Pick the **Court Complex**

3. **Court Details & Verification**
   - Select **Court Establishment** (if required)
   - Choose the specific **Court**
   - Enter the **Cause List Date** (format: DD-MM-YYYY)
   - Enter the **CAPTCHA** code displayed
   - Select **Case Type** (Civil or Criminal)

4. **Extract & Download**
   - Click "Extract Cause List"
   - Wait for data extraction to complete
   - View results in the table
   - Download PDF report

## 🔧 Configuration

### Port Configuration

Change the default port in `app.py`:

```python
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)
```

### Chrome Options

Modify Chrome options in the `get_driver()` function:

```python
chrome_options = Options()
chrome_options.add_argument("--headless")  # Run in headless mode
chrome_options.add_argument("--no-sandbox")
chrome_options.add_argument("--disable-dev-shm-usage")
```

### Session Management

The application uses Flask sessions to manage browser instances. Each user gets a unique session ID and dedicated browser instance.

## 📊 Output Format

### PDF Report Includes:
- **Header Information**: State, District, Court Complex, Establishment, Court Name, Date
- **Categorized Data**: Cases grouped by category
- **Complete Details**: 
  - Serial Number
  - Case Number
  - Next Hearing Date
  - Party Names
  - Advocate Names

### Table View:
Real-time display of extracted data with:
- Sortable columns
- Category headers
- Hover effects
- Responsive design

## 🛡️ Error Handling

The application handles:
- Network timeouts
- Missing elements
- Alert popups
- CAPTCHA failures
- Invalid form data
- No data scenarios

## 🔍 Troubleshooting

### Common Issues

**1. ChromeDriver Not Found**
```
Solution: Ensure ChromeDriver is in your PATH or specify the path explicitly
```

**2. CAPTCHA Errors**
```
Solution: Use the refresh button to get a new CAPTCHA. Ensure clear visibility and correct entry
```

**3. No Data Found**
```
Solution: Verify the date format (DD-MM-YYYY) and ensure a cause list exists for that date
```

**4. Session Timeout**
```
Solution: Refresh the page and restart the extraction process
```

**5. CSS Not Loading**
```
Solution: The CSS is embedded in the HTML. If issues persist, clear browser cache
```

## 🎨 UI Components

- **Glassmorphism Cards**: Modern frosted glass effect
- **Progress Indicators**: 4-step visual progress tracker
- **Gradient Buttons**: Smooth color transitions with hover effects
- **Alert System**: Success, error, and warning notifications
- **Loading Spinners**: Visual feedback during operations

## 🔐 Security Notes

- Session IDs are randomly generated UUIDs
- Browser instances are isolated per user
- CAPTCHA validation ensures human interaction
- No sensitive data is stored

## 📈 Performance

- **Average Extraction Time**: 15-30 seconds
- **Concurrent Users**: Supports multiple simultaneous users
- **Browser Cleanup**: Automatic cleanup after extraction
- **Memory Management**: Efficient driver instance handling



## 🙏 Acknowledgments

- eCourts India for providing the public portal
- Selenium WebDriver for automation capabilities
- Flask for the robust web framework
- ReportLab for PDF generation



## 🔄 Version History

### v1.0.0 (Current)
- Initial release
- Basic cause list extraction
- PDF report generation
- Session management
- Modern UI with progress tracking

---

**⚖️ Disclaimer**: This tool is for educational and research purposes only. Please ensure you comply with eCourts India's terms of service and applicable laws when using this application.

**Built with ❤️ using Flask, Selenium & ReportLab**