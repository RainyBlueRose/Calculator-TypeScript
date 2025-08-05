//ตัวแปร
const firstElement = document.getElementById("First-Element") as HTMLInputElement;
const secondElement = document.getElementById("Second-Element") as HTMLInputElement;
const calButton = document.getElementById("Cal-Button") as HTMLButtonElement;
const answer = document.getElementById("Answer") as HTMLElement;

//ฟังก์ชั่น
calButton.addEventListener("click", () => {
    const num1 = parseFloat(firstElement.value);
    const num2 = parseFloat(secondElement.value);
    const cal = (document.querySelector('input[name=operation]:checked') as HTMLInputElement)?.value;
    let result: number | string;

    if (isNaN(num1) || isNaN(num2)) {
        result = "กรุณากรอกตัวเลขให้ถูกต้อง"
    } else if (!cal) {
        result = "กรุณาเลือกรายการดำเนินการ"
    } else {
        switch (cal) {
            case "add":
                result = num1 + num2;
                break;
            case "subtract" :
                result = num1 - num2;
                break;
            case "multiply" :
                result = num1 * num2;
                break;
            case "divide" :
                result = num2 !== 0? num1/num2 : "ไม่สามารถหารด้วย 0 ได้";
                break;
            default:
                result = "การดำเนินการไม่ถูกต้อง"; 
        }
    }
    answer.textContent = String(result);
});