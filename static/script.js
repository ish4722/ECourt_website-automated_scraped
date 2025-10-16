let appState = {
    stateValue: '', stateName: '',
    districtValue: '', districtName: '',
    courtComplexValue: '', courtComplexName: '',
    establishmentValue: '', establishmentName: '',
    courtValue: '', courtName: '',
    pdfFile: ''
};

// Utility Functions
function showAlert(message, type = 'error') {
    const alertContainer = document.getElementById('alertContainer');
    const icons = {
        success: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`,
        error: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`,
        warning: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>`
    };
    
    const colors = {
        success: 'bg-green-50 border-green-200 text-green-800',
        error: 'bg-red-50 border-red-200 text-red-800',
        warning: 'bg-yellow-50 border-yellow-200 text-yellow-800'
    };
    
    const alert = document.createElement('div');
    alert.className = `${colors[type]} border-2 px-5 py-4 rounded-xl mb-3 shadow-lg alert-slide-in`;
    alert.innerHTML = `
        <div class="flex items-center justify-between">
            <div class="flex items-center">
                <div class="mr-3">${icons[type]}</div>
                <span class="font-semibold text-sm">${message}</span>
            </div>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-xl font-bold hover:opacity-70 transition-opacity">&times;</button>
        </div>
    `;
    alertContainer.appendChild(alert);
    setTimeout(() => alert.remove(), 6000);
}

function showLoading(button) {
    button.disabled = true;
    const originalHTML = button.innerHTML;
    button.setAttribute('data-original-html', originalHTML);
    button.innerHTML = '<div class="loading mr-3"></div> <span>Processing...</span>';
}

function hideLoading(button) {
    button.disabled = false;
    const originalHTML = button.getAttribute('data-original-html');
    if (originalHTML) {
        button.innerHTML = originalHTML;
    }
}

function updateStepIndicator(step, completed = false, active = false) {
    const indicator = document.getElementById(`step${step}-indicator`);
    indicator.classList.remove('active');
    if (completed) {
        indicator.classList.add('completed');
        const progressLine = document.getElementById(`progress${step}`);
        if (progressLine) {
            progressLine.classList.add('completed');
        }
    }
    if (active) {
        indicator.classList.add('active');
    }
}

function enableStep(stepId) {
    document.getElementById(stepId).classList.remove('disabled');
}

// API Calls
async function apiCall(endpoint, data = {}) {
    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return await response.json();
    } catch (error) {
        throw new Error(`Network error: ${error.message}`);
    }
}

// Step 1: Initialize
document.getElementById('initBtn').addEventListener('click', async function() {
    showLoading(this);
    updateStepIndicator(1, false, true);
    
    try {
        const result = await apiCall('/initialize');
        if (result.success) {
            const stateSelect = document.getElementById('stateSelect');
            stateSelect.innerHTML = '<option value="">Select State</option>';
            result.states.forEach(state => {
                const option = document.createElement('option');
                option.value = state.value;
                option.textContent = state.text;
                option.setAttribute('data-text', state.text);
                stateSelect.appendChild(option);
            });
            
            enableStep('step2');
            updateStepIndicator(1, true);
            updateStepIndicator(2, false, true);
            showAlert('✓ Connection established! Please select your state.', 'success');
        } else {
            showAlert('Failed to initialize: ' + (result.error || 'Unknown error'), 'error');
        }
    } catch (error) {
        showAlert('Connection failed: ' + error.message, 'error');
    } finally {
        hideLoading(this);
    }
});

// State Selection
document.getElementById('stateSelect').addEventListener('change', async function() {
    const value = this.value;
    if (!value) return;
    
    appState.stateValue = value;
    appState.stateName = this.options[this.selectedIndex].text;
    document.getElementById('summaryState').textContent = appState.stateName;
    
    const districtSelect = document.getElementById('districtSelect');
    districtSelect.disabled = true;
    districtSelect.innerHTML = '<option value="">Loading districts...</option>';
    
    try {
        const result = await apiCall('/select_state', { state_value: value });
        if (result.success) {
            districtSelect.innerHTML = '<option value="">Select District</option>';
            result.districts.forEach(district => {
                const option = document.createElement('option');
                option.value = district.value;
                option.textContent = district.text;
                option.setAttribute('data-text', district.text);
                districtSelect.appendChild(option);
            });
            districtSelect.disabled = false;
            showAlert(`✓ ${result.districts.length} districts loaded. Select one to continue.`, 'success');
        } else {
            showAlert('Failed to load districts: ' + result.error, 'error');
        }
    } catch (error) {
        showAlert('Error loading districts: ' + error.message, 'error');
    }
});

// District Selection
document.getElementById('districtSelect').addEventListener('change', async function() {
    const value = this.value;
    if (!value) return;
    
    appState.districtValue = value;
    appState.districtName = this.options[this.selectedIndex].text;
    document.getElementById('summaryDistrict').textContent = appState.districtName;
    
    const complexSelect = document.getElementById('courtComplexSelect');
    complexSelect.disabled = true;
    complexSelect.innerHTML = '<option value="">Loading court complexes...</option>';
    
    try {
        const result = await apiCall('/select_district', { district_value: value });
        if (result.success) {
            complexSelect.innerHTML = '<option value="">Select Court Complex</option>';
            result.court_complexes.forEach(complex => {
                const option = document.createElement('option');
                option.value = complex.value;
                option.textContent = complex.text;
                option.setAttribute('data-text', complex.text);
                complexSelect.appendChild(option);
            });
            complexSelect.disabled = false;
            showAlert(`✓ ${result.court_complexes.length} court complexes loaded.`, 'success');
        } else {
            showAlert('Failed to load court complexes: ' + result.error, 'error');
        }
    } catch (error) {
        showAlert('Error loading court complexes: ' + error.message, 'error');
    }
});

// Court Complex Selection
document.getElementById('courtComplexSelect').addEventListener('change', async function() {
    const value = this.value;
    if (!value) return;
    
    appState.courtComplexValue = value;
    appState.courtComplexName = this.options[this.selectedIndex].text;
    document.getElementById('summaryComplex').textContent = appState.courtComplexName;
    
    updateStepIndicator(2, true);
    updateStepIndicator(3, false, true);
    enableStep('step3');
    
    try {
        const result = await apiCall('/select_court_complex', { court_complex_value: value });
        if (result.success) {
            if (result.establishment_required && result.establishments.length > 0) {
                const estDiv = document.getElementById('establishmentDiv');
                const estSelect = document.getElementById('establishmentSelect');
                estDiv.classList.remove('hidden');
                estSelect.innerHTML = '<option value="">Select Establishment</option>';
                result.establishments.forEach(est => {
                    const option = document.createElement('option');
                    option.value = est.value;
                    option.textContent = est.text;
                    option.setAttribute('data-text', est.text);
                    estSelect.appendChild(option);
                });
                showAlert('✓ Please select a court establishment to continue.', 'warning');
            } else {
                loadCourts(null);
            }
        } else {
            showAlert('Failed to process court complex: ' + result.error, 'error');
        }
    } catch (error) {
        showAlert('Error processing court complex: ' + error.message, 'error');
    }
});

// Establishment Selection
document.getElementById('establishmentSelect').addEventListener('change', async function() {
    const value = this.value;
    if (!value) return;
    
    appState.establishmentValue = value;
    appState.establishmentName = this.options[this.selectedIndex].text;
    document.getElementById('summaryEstablishment').textContent = appState.establishmentName;
    document.getElementById('summaryEstRow').style.display = 'block';
    
    loadCourts(value);
});

// Load Courts
async function loadCourts(establishment) {
    const courtSelect = document.getElementById('courtSelect');
    courtSelect.disabled = true;
    courtSelect.innerHTML = '<option value="">Loading courts...</option>';
    
    try {
        const result = await apiCall('/select_establishment', { establishment_value: establishment });
        if (result.success) {
            courtSelect.innerHTML = '<option value="">Select Court</option>';
            result.courts.forEach(court => {
                const option = document.createElement('option');
                option.value = court.value;
                option.textContent = court.text;
                option.setAttribute('data-text', court.text);
                courtSelect.appendChild(option);
            });
            courtSelect.disabled = false;
            showAlert(`✓ ${result.courts.length} courts available. Select one to continue.`, 'success');
        } else {
            showAlert('Failed to load courts: ' + result.error, 'error');
        }
    } catch (error) {
        showAlert('Error loading courts: ' + error.message, 'error');
    }
}

// Court Selection
document.getElementById('courtSelect').addEventListener('change', async function() {
    const value = this.value;
    if (!value) return;
    
    appState.courtValue = value;
    appState.courtName = this.options[this.selectedIndex].text;
    document.getElementById('summaryCourt').textContent = appState.courtName;
    
    updateStepIndicator(3, true);
    updateStepIndicator(4, false, true);
    
    try {
        const result = await apiCall('/select_court', { court_value: value });
        if (result.success) {
            document.getElementById('captchaImage').src = result.captcha_image;
            document.getElementById('captchaImage').style.display = 'block';
            document.getElementById('dateInput').value = result.default_date;
            document.getElementById('refreshCaptcha').disabled = false;
            document.getElementById('submitBtn').disabled = false;
            showAlert('✓ Court selected! Enter the CAPTCHA code and submit to extract the cause list.', 'success');
        } else {
            showAlert('Failed to load court details: ' + result.error, 'error');
        }
    } catch (error) {
        showAlert('Error loading court details: ' + error.message, 'error');
    }
});

// Refresh CAPTCHA
document.getElementById('refreshCaptcha').addEventListener('click', async function() {
    this.disabled = true;
    try {
        const result = await apiCall('/refresh_captcha');
        if (result.success) {
            document.getElementById('captchaImage').src = result.captcha_image;
            document.getElementById('captchaInput').value = '';
            showAlert('✓ CAPTCHA refreshed successfully', 'success');
        } else {
            showAlert('Failed to refresh CAPTCHA: ' + result.error, 'error');
        }
    } catch (error) {
        showAlert('Error refreshing CAPTCHA: ' + error.message, 'error');
    } finally {
        this.disabled = false;
    }
});

// Submit Form
document.getElementById('submitBtn').addEventListener('click', async function() {
    const captcha = document.getElementById('captchaInput').value.trim();
    const date = document.getElementById('dateInput').value.trim();
    const caseType = document.querySelector('input[name="caseType"]:checked').value;
    
    if (!captcha) {
        showAlert('⚠ Please enter the CAPTCHA code before submitting', 'warning');
        document.getElementById('captchaInput').focus();
        return;
    }
    
    showLoading(this);
    
    try {
        const result = await apiCall('/submit', {
            captcha: captcha,
            date: date,
            case_type: caseType,
            state_name: appState.stateName,
            district_name: appState.districtName,
            court_complex_name: appState.courtComplexName,
            establishment_name: appState.establishmentName,
            court_name: appState.courtName
        });
        
        if (result.success) {
            updateStepIndicator(4, true);
            appState.pdfFile = result.pdf_file;
            
            displayResults(result.data, result.total_records);
            showAlert(`✓ Successfully extracted ${result.total_records} cause list records!`, 'success');
        } else {
            showAlert('⚠ ' + (result.error || 'Failed to fetch cause list. Please verify CAPTCHA and try again.'), 'error');
            // Refresh CAPTCHA on error
            document.getElementById('refreshCaptcha').click();
        }
    } catch (error) {
        showAlert('Error during extraction: ' + error.message, 'error');
    } finally {
        hideLoading(this);
    }
});

// Display Results
function displayResults(data, total) {
    const tbody = document.getElementById('resultsTableBody');
    tbody.innerHTML = '';
    
    let currentCategory = null;
    
    data.forEach((entry, index) => {
        if (entry.Category && entry.Category !== currentCategory) {
            currentCategory = entry.Category;
            const categoryRow = document.createElement('tr');
            categoryRow.className = 'bg-gradient-to-r from-indigo-100 to-purple-100';
            categoryRow.innerHTML = `
                <td colspan="5" class="py-3 px-6 font-bold text-indigo-900 text-base">
                    <div class="flex items-center">
                        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
                        </svg>
                        ${entry.Category}
                    </div>
                </td>
            `;
            tbody.appendChild(categoryRow);
        }
        
        const row = document.createElement('tr');
        row.className = 'border-b table-row-hover ' + (index % 2 === 0 ? 'bg-white' : 'bg-gray-50');
        row.innerHTML = `
            <td class="py-4 px-6 text-sm font-semibold text-gray-700">${entry['Sr No']}</td>
            <td class="py-4 px-6 text-sm font-medium text-gray-900">${entry['Case Number']}</td>
            <td class="py-4 px-6 text-sm text-gray-700">${entry['Next Hearing Date']}</td>
            <td class="py-4 px-6 text-sm text-gray-700">${entry['Party Name']}</td>
            <td class="py-4 px-6 text-sm text-gray-700">${entry['Advocate']}</td>
        `;
        tbody.appendChild(row);
    });
    
    document.getElementById('totalRecords').textContent = `${total} records extracted`;
    document.getElementById('resultsSection').classList.remove('hidden');
    
    // Smooth scroll to results
    setTimeout(() => {
        document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
}

// Download PDF
document.getElementById('downloadBtn').addEventListener('click', function() {
    if (appState.pdfFile) {
        window.location.href = `/download/${appState.pdfFile}`;
        showAlert('✓ PDF download started!', 'success');
    }
});

// Enter key support for CAPTCHA input
document.getElementById('captchaInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && !document.getElementById('submitBtn').disabled) {
        document.getElementById('submitBtn').click();
    }
});