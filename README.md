
# 🎯 DEMO INTERACTION LAYER

## 📌 Giới thiệu
Project DEMO INTERACTION LAYER là một ứng dụng web nhỏ sử dụng JavaScript và jQuery nhằm minh họa cách hoạt động của Interaction Layer (tầng tương tác) trong phát triển giao diện người dùng (UI).

Mục tiêu chính:
- Hiểu cách người dùng tương tác với giao diện
- Xử lý sự kiện (event handling)
- Tạo hiệu ứng động (animation, DOM manipulation)
- Áp dụng jQuery để tối ưu code

---

## 🧠 Kiến thức áp dụng

Project này tập trung vào các khái niệm:

- Event Handling (click, hover, submit...)
- DOM Manipulation
- Form Validation
- jQuery selectors & methods
- UI Effects (hide/show, fade, slide...)
- AJAX (nếu có)

Interaction Layer đóng vai trò trung gian giữa người dùng và hệ thống, xử lý các hành động như click, nhập liệu, và phản hồi UI.

---

## ⚙️ Công nghệ sử dụng

- HTML5
- CSS3
- JavaScript (ES6)
- jQuery

---

## 📂 Cấu trúc thư mục

DEMO-INTERACTION-LAYER/
│── index.html
│── style.css
│── script.js
│── data.txt

---

## 🚀 Chức năng chính

- Click button hiển thị nội dung
- Toggle (ẩn/hiện)
- Form validation
- Hiệu ứng animation
- Xử lý sự kiện người dùng
- (Optional) AJAX call

---

## 🖥️ Demo

Link demo: https://demo-interaction-layer-lap-trinh-web.vercel.app/

---

## 📸 Hình ảnh minh họa

<img width="1733" height="1340" alt="image" src="https://github.com/user-attachments/assets/d0dc9961-e001-4bdc-b745-ad97dfd27b30" />


---

## ▶️ Cách chạy project

1. Clone repo:
git clone https://github.com/vuth9808/DEMO-INTERACTION-LAYER.git

2. Mở file:
index.html

3. Chạy trên trình duyệt

---

## 📚 Ví dụ code

### jQuery Click

$("#btnClick").click(function() {
    $("#content").toggle();
});

---

### Form Validation

$("#form").submit(function(e) {
    if ($("#name").val() == "") {
        alert("Vui lòng nhập tên");
        e.preventDefault();
    }
});

---

## 🎯 Mục tiêu học tập

- Hiểu rõ Interaction Layer
- Thành thạo jQuery cơ bản
- Biết cách xử lý tương tác UI

---

## 👨‍💻 Tác giả

- To Hoang Vu
- GitHub: https://github.com/vuth9808

---

## 📄 License

Dự án phục vụ mục đích học tập.
