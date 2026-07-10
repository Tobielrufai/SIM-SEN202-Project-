const anonymousCheck = document.getElementById('anonymousCheck');
const userRole = document.getElementById('userRole');
const userName = document.getElementById('userName');
const userDept = document.getElementById('userDept');
const nameLabel = document.getElementById('nameLabel');
const deptLabel = document.getElementById('deptLabel');
const reportForm = document.getElementById('reportForm');
const successMessage = document.getElementById('successMessage');

anonymousCheck.addEventListener('change', function() {
    if (this.checked) {
        userName.value = 'Anonymous';
        userDept.value = 'N/A';
        
        userName.disabled = true;
        userDept.disabled = true;

        userName.removeAttribute('required');
        userDept.removeAttribute('required');

        nameLabel.classList.add('disabled-label');
        deptLabel.classList.add('disabled-label');
    } else {
        userName.value = '';
        userDept.value = '';
        
        userName.disabled = false;
        userDept.disabled = false;

        userName.setAttribute('required', '');
        userDept.setAttribute('required', '');

        nameLabel.classList.remove('disabled-label');
        deptLabel.classList.remove('disabled-label');
    }
});

reportForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        role: userRole.value,
        name: userName.value,
        departmentOrAddress: userDept.value,
        anonymous: anonymousCheck.checked,
        incidentType: document.getElementById('incidentType').value,
        location: document.getElementById('incidentLocation').value,
        reportDetails: document.getElementById('reportContent').value
    };

    console.log('SIM Payload Transmitted:', formData);

    successMessage.style.display = 'block';
    
    setTimeout(() => {
        reportForm.reset();
        successMessage.style.display = 'none';
        
        userName.disabled = false;
        userDept.disabled = false;
        
        nameLabel.classList.remove('disabled-label');
        deptLabel.classList.remove('disabled-label');
        
        userName.setAttribute('required', '');
        userDept.setAttribute('required', '');
    }, 3000);
});