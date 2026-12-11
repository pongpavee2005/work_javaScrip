// สร้างไฟล์ index.html และไฟล์ app.js ไว้ในโฟลเดอร์เดียวกัน
// ใน index.html เชื่อมไฟล์ JavaScript ด้วยแท็ก <script src="app.js"></script>
// ใน app.js ประกาศตัวแปร car ด้วย const และกำหนดค่าเป็น Object ที่มี property ดังนี้:
// brand มีค่าเป็น "Toyota" (String)
// year มีค่าเป็น 2024 (Number)
// colors มีค่าเป็น array ["White", "Black", "Silver"] (Array)
// isElectric มีค่าเป็น false (Boolean)
// แสดงผล car ด้วย console.log()
const car = {
    brand: "Toyota",
    year: 2024,
    colors: ["White", "Black", "Silver"],
    isElectric: false
};
console.log(car);

// ใช้ operator typeof ตรวจสอบ ชนิดข้อมูลของ car
// แสดงผลด้วย console.log()
// ใช้ Dot Notation เข้าถึง property colors แล้วดึง สมาชิกตัวแรก ของ array ออกมา
// แสดงผลด้วย console.log()
// ใช้ Bracket Notation เข้าถึง property isElectric
// แสดงผลด้วย console.log()
console.log(typeof car);
console.log(car.colors[0]);
console.log(car["isElectric"]);

// แสดงผลค่า brand ปัจจุบันด้วย console.log()
// เปลี่ยน ค่า brand เป็น "Honda" และแสดงผลภายในคำสั่ง console.log() เดียวกัน
// ให้เขียนการกำหนดค่าไว้ในวงเล็บ ( ) ภายใน console.log()
console.log((car.brand = "Honda"));

// เพิ่ม property ใหม่ชื่อ model ให้กับ car โดยมีค่าเป็น "Civic"
// แสดงผล car ด้วย console.log()
// สังเกตว่า brand และ model เปลี่ยนไปจาก Step 1 อย่างไร
car.model = "Civic";
console.log(car);