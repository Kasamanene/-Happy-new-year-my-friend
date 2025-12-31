// อ้างอิงจากโค้ดในคลิปที่คุณส่งมา
const giftBox = document.getElementById('gift-box');
const message = document.getElementById('happy-new-year');

giftBox.addEventListener('click', () => {
    const tl = gsap.timeline();

    // 1. ดีดฝากล่องออก
    tl.to(".lid", {
        y: -200,
        opacity: 0,
        rotation: 45,
        duration: 0.5,
        ease: "power2.out"
    });

    // 2. ขยายกล่องและทำให้หายไป
    tl.to(".gift-box", {
        scale: 0,
        opacity: 0,
        duration: 0.3
    }, "-=0.2");

    // 3. แสดงข้อความ Happy New Year แบบกระเด้งขึ้นมา
    tl.to(message, {
        opacity: 1,
        y: -100, // ปรับตำแหน่งให้ลอยขึ้น
        scale: 1.2,
        duration: 1,
        ease: "back.out(1.7)" // เอฟเฟกต์การเด้ง
    });

    // 4. เพิ่มลูกเล่นตัวอักษรแยกกัน (เลียนแบบลูปในคลิป)
    // หากคุณแยกตัวอักษรเป็น <span> จะทำได้สวยขึ้น
});