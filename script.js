const ID_MASTER = "master";
const PW_MASTER = "master12d";

document.addEventListener("DOMContentLoaded", function() {
    // 1. Tampilkan Tanggal
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('current-date').innerText = new Date().toLocaleDateString('id-ID', options);

    // 2. Highlight Hari Ini
    const dayIndex = new Date().getDay();
    document.getElementById(`day-${dayIndex}`).classList.add('active-day');

    // 3. Load Data
    loadData();
});

function showLogin() {
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('btn-login').style.display = 'none';
}

function checkLogin() {
    const id = document.getElementById('master-id').value;
    const pw = document.getElementById('master-pw').value;

    if (id === ID_MASTER && pw === PW_MASTER) {
        enableEdit(true);
        alert("Login Berhasil! Sekarang kamu bisa mengedit nama.");
    } else {
        alert("ID atau Password Salah!");
    }
}

function enableEdit(status) {
    const lists = document.querySelectorAll('.list-nama');
    lists.forEach(list => {
        list.contentEditable = status;
        if(status) list.classList.add('editing');
        else list.classList.remove('editing');
    });

    document.getElementById('login-form').style.display = 'none';
    document.getElementById('btn-logout').style.display = status ? 'inline-block' : 'none';
}

function logout() {
    // Simpan data sebelum keluar
    const lists = document.querySelectorAll('.list-nama');
    lists.forEach((list, index) => {
        localStorage.setItem('piket-v2-' + index, list.innerHTML);
    });
    
    enableEdit(false);
    document.getElementById('btn-login').style.display = 'inline-block';
    alert("Data tersimpan dan keluar dari mode admin.");
}

function loadData() {
    const lists = document.querySelectorAll('.list-nama');
    lists.forEach((list, index) => {
        const saved = localStorage.getItem('piket-v2-' + index);
        if (saved) list.innerHTML = saved;
    });
}
