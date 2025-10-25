const form = document.getElementById('form-hilda-23552011273');

const inputs = {
    nama: document.getElementById('nama-hilda-23552011273'),
    email: document.getElementById('email-hilda-23552011273'),
    nim: document.getElementById('nim-hilda-23552011273'),
    telp: document.getElementById('telp-hilda-23552011273'),
    univ: document.getElementById('univ-hilda-23552011273'),
    prodi: document.getElementById('prodi-hilda-23552011273'),
    agreement: document.getElementById('agreement-hilda-23552011273')
};

const errors = {
    nama: document.getElementById('error-nama'),
    email: document.getElementById('error-email'),
    nim: document.getElementById('error-nim'),
    telp: document.getElementById('error-telp'),
    univ: document.getElementById('error-univ'),
    prodi: document.getElementById('error-prodi'),
    agreement: document.getElementById('error-agreement')
};

function clearErrors() {
    Object.values(errors).forEach(el => el.textContent = '');
}

function clearInputStyles() {
    Object.values(inputs).forEach(inputEl => {

        if (inputEl.type !== 'checkbox') {
            inputEl.classList.remove('input-error');
        }
    });
}

function markError(inputElement) {
    inputElement.classList.add('input-error');
}

function clearForm() {
    form.reset();
}

function validateForm(event) {
    event.preventDefault(); 
    clearErrors(); 
    clearInputStyles();
    let isValid = true;

    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    const numberRegex = /^\d+$/;

    
    if (inputs.nama.value.trim() === '') {
        errors.nama.textContent = 'Nama lengkap harus diisi!';
        markError(inputs.nama);
        isValid = false;
    }

   
    if (inputs.email.value.trim() === '') {
        errors.email.textContent = 'Email harus diisi!';
        markError(inputs.email);
        isValid = false;
    } else if (!emailRegex.test(inputs.email.value.trim())) {
        
        errors.email.textContent = 'Format email harus sesuai!';
        markError(inputs.email);
        isValid = false;
    }

    
    if (inputs.nim.value.trim() === '') {
        errors.nim.textContent = 'NIM harus diisi!';
        markError(inputs.nim);
        isValid = false;
    } else if (!numberRegex.test(inputs.nim.value.trim())) {
        errors.nim.textContent = 'Input harus berupa angka, bukan huruf atau simbol';
        markError(inputs.nim);
        isValid = false;
    }

   
    if (inputs.telp.value.trim() === '') {
        errors.telp.textContent = 'No tlp/whatsapp harus diisi!';
        markError(inputs.telp);
        isValid = false;
    } else if (!numberRegex.test(inputs.telp.value.trim())) {
        errors.telp.textContent = 'Input harus berupa angka, bukan huruf atau simbol';
        markError(inputs.telp);
        isValid = false;
    }

    
    if (inputs.univ.value === '') {
        errors.univ.textContent = 'Universitas harus dipilih!';
        markError(inputs.univ);
        isValid = false;
    }

    
    if (inputs.prodi.value === '') {
        errors.prodi.textContent = 'Program Studi harus dipilih!';
        markError(inputs.prodi);
        isValid = false;
    }

    
    if (!inputs.agreement.checked) {
        errors.agreement.textContent = 'Harap setujui syarat dan ketentuan!';
        isValid = false;
    }

    
    if (isValid) {
        alert('Pendaftaran berhasil!!');
        clearForm(); 
        clearErrors(); 
        clearInputStyles();
    }
}


form.addEventListener('submit', validateForm);