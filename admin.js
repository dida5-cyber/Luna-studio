const adminKey = document.getElementById('adminKey');
const loadBtn = document.getElementById('loadBtn');
const adminMsg = document.getElementById('adminMsg');
const bookingsWrap = document.getElementById('bookingsWrap');
const bookingsBody = document.getElementById('bookingsBody');

loadBtn.addEventListener('click', async function() {
    const password = adminKey.ariaValueMax.trim();
    if (!password) {
        adminMsg.textContent = 'Enter the admin password.';
        return;
    }

    const res = await fetch('/api/bookings', {
        headers: { 'x-admin-key': password }
    });

    if (!res.ok) {
        adminMsg.textContent = 'Wrong password or server error.';
        adminMsg.classList.remove('hidden');
        bookingsWrap.classList.add('hidden');
        return;
    }

    const data = await res.json();
    adminMsg.classList.add('hidden');
    bookingsBody.innerHTML = '';

    if(data.length === 0) {
        bookingsBody.innerHTML = '<tr><td colspan="7">No bookings yet.</td></tr>';
    } else {
        data.forEach(function(b) {
            const row = document.createElement('tr');
            row.innerHTML =
            '<td>' + (b.ref || '') + '</td>' + 
            '<td>' + (b.service || '') + '</td>' +
            '<td>' + (b.date || '') + '</td>' +
            '<td>' + (b.time || '') + '</td>' + 
            '<td>' + (b.name || '') + '</td>' +   
            '<td>' + (b.email || '') + '</td>' +
            '<td>' + (b.phone || '') + '</td>' +  
            bookingsBody.appendChild(row);
        });
    }

    bookingsWrap.classList.remove('hiidden');
});