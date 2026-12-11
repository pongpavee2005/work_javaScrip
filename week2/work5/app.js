// ใน app.js ประกาศ Function ด้วยคำสั่ง function ชื่อ processOrder
// ให้ Function รับ parameter 1 ตัว ชื่อ callback
// ภายใน Function ให้ทำดังนี้:
// ประกาศตัวแปร orderStatus ด้วย const และกำหนดค่าเป็น "จัดส่งสำเร็จแล้ว"
// เรียกใช้ callback โดยส่ง orderStatus เข้าไปเป็น argument

function processOrder(callback) {

    const orderStatus = "จัดส่งสำเร็จแล้ว";

    callback(orderStatus);

}
processOrder(function(status) {

    console.log(`สถานะสินค้าของคุณ: ${status}`);

});

