// Dữ liệu tài liệu
const documents = [
    {
        title: "HTML Cơ bản (PDF)",
        description: "Tìm hiểu về cấu trúc trang web, thẻ, thuộc tính, và form.",
        // KHẮC PHỤC LỖI TẢI: Dùng URL hợp lệ hoặc thay bằng "tai-lieu/html-co-ban.pdf" nếu tệp có sẵn
        link: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", 
        icon: "fa-solid fa-file-pdf"
    },
    {
        title: "CSS Thiết kế (Ebook)",
        description: "Học cách tạo kiểu, bố cục Flexbox và Grid, và Responsive Design.",
        link: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", 
        icon: "fa-solid fa-book"
    },
    {
        title: "JavaScript Nhập môn (Bài giảng)",
        description: "Giới thiệu về biến, hàm, vòng lặp, và thao tác DOM cơ bản.",
        link: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", 
        icon: "fa-solid fa-code"
    },
    {
        title: "Tổng hợp Tài nguyên (ZIP)",
        description: "Các công cụ, cheatsheet và mã nguồn mẫu.",
        link: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", 
        icon: "fa-solid fa-folder-open"
    }
];

// Lấy các phần tử DOM cần thiết
const taiLieuList = document.querySelector('.tai-lieu-list');
const navLinks = document.querySelectorAll('.nav-links a');
const pages = document.querySelectorAll('.page');
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');


// --- LOGIC CHUYỂN ĐỔI TRANG (Navigation) ---
function navigateTo(pageId) {
    // 1. Ẩn tất cả các trang
    pages.forEach(page => {
        page.classList.add('hidden');
        page.classList.remove('active');
    });

    // 2. Hiện trang được chọn
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.remove('hidden');
        targetPage.classList.add('active');
    }

    // 3. Cập nhật trạng thái active trên menu
    navLinks.forEach(link => {
        link.classList.remove('active-link');
        if (link.getAttribute('href').substring(1) === pageId) {
             link.classList.add('active-link');
        }
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
}


// --- LOGIC HIỂN THỊ TÀI LIỆU ---
function renderDocuments() {
    documents.forEach(doc => {
        const item = document.createElement('div');
        item.classList.add('tai-lieu-item');

        item.innerHTML = `
            <h3><i class="${doc.icon}"></i> ${doc.title}</h3>
            <p>${doc.description}</p>
            <a href="${doc.link}" target="_blank" download>Tải về ngay <i class="fa-solid fa-download"></i></a>
        `;
        // KHẮC PHỤC LỖI TẢI: Thêm thuộc tính target="_blank" để mở link trong tab mới, 
        // và thuộc tính download để trình duyệt tự động tải về.

        taiLieuList.appendChild(item);
    });
}


// --- XỬ LÝ SỰ KIỆN ---

// Xử lý click trên menu để chuyển trang
navLinks.forEach(link => {
    link.addEventListener('click', function(event) {
        event.preventDefault();
        const pageId = this.getAttribute('href').substring(1); 
        navigateTo(pageId);
    });
});

// Xử lý nút "Khám phá" trên Trang Chủ
document.querySelector('.btn-primary').addEventListener('click', function(event) {
    event.preventDefault();
    navigateTo('tai-lieu');
});

// Xử lý Form Liên hệ
contactForm.addEventListener('submit', function(event) {
    event.preventDefault(); 
    
    formMessage.textContent = `Cảm ơn bạn! Góp ý của bạn đã được ghi nhận.`;
    formMessage.classList.remove('hidden-msg');
    
    setTimeout(() => {
        contactForm.reset();
        formMessage.classList.add('hidden-msg');
    }, 4000);
});

// --- KHỞI TẠO DỰ ÁN ---
document.addEventListener('DOMContentLoaded', () => {
    renderDocuments();
    navigateTo('trang-chu'); 
});