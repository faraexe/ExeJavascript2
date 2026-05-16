
//Bài 1: Danh sách sinh viên

const students = ["Nguyễn Văn An", "Trần Thị Bình", "Lê Văn Chương"];
const studentList = document.getElementById('student-list');

students.forEach(student => {
    const liHTML = `<li><span>${student}</span> <button class="btn-delete">Xóa</button></li>`;
    studentList.insertAdjacentHTML('beforeend', liHTML);
});

studentList.addEventListener('click', function(event) {
    if (event.target.classList.contains('btn-delete')) {
        event.target.closest('li').remove();
    }
});

// Bài 2: Thay đổi kích thước văn bản
let fontSize = 16;
const content = document.getElementById('content');
const btnUp = document.getElementById('btn-up');
const btnDown = document.getElementById('btn-down');

content.style.fontSize = fontSize + 'px';

btnUp.addEventListener('click', () => {
    if (fontSize < 40) {
        fontSize++;
        content.style.fontSize = fontSize + 'px';
    }
});

btnDown.addEventListener('click', () => {
    if (fontSize > 10) {
        fontSize--;
        content.style.fontSize = fontSize + 'px';
    }
});

// Bài 3: Kiểm tra mật khẩu

const pwdInput = document.getElementById('pwd');
const msg = document.getElementById('msg');

pwdInput.addEventListener('input', (e) => {
    const value = e.target.value;
    const length = value.length;
    
    let hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(value);

    msg.className = '';
    
    if (length > 0 && length < 6) {
        msg.textContent = "Mật khẩu quá ngắn! (Cần > 6)";
        msg.classList.add('text-danger');
        msg.style.color = "red";
    } else if (length >= 8 && hasSpecial) {
        msg.textContent = "Mật khẩu mạnh!";
        msg.classList.add('text-success');
        msg.style.color = "green";
    } else {
        msg.textContent = `Độ dài mật khẩu: ${length}`;
        msg.style.color = "black";
    }
});

//Bài 4: Album ảnh

const mainImg = document.getElementById('main-img');
const thumbnails = document.querySelectorAll('.thumb');

thumbnails.forEach(thumb => {
    thumb.addEventListener('click', function() {
        mainImg.src = this.src;
        thumbnails.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
    });
});