document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const fullName = document.getElementById("fullName").value.trim();
            const email = document.getElementById("email").value.trim();
            const subject = document.getElementById("subject").value.trim();
            const message = document.getElementById("message").value.trim();

            if (fullName === "" || email === "" || subject === "" || message === "") {
                alert("กรุณากรอกข้อมูลให้ครบถ้วนทุกช่องก่อนส่งข้อความครับ");
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                alert("กรุณากรอกรูปแบบอีเมลให้ถูกต้อง (เช่น example@email.com)");
                return;
            }

            alert("ส่งข้อความเสร็จสิ้น ขอบคุณที่ติดต่อครับ!");
            contactForm.reset();
        });
    }
});
