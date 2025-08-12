const qrCodeContainer = document.getElementById('qr-code-container');
const qrCode = document.getElementById('qrCode');
const generateBtn = document.getElementById('generate-btn');
const textInput = document.getElementById('text-input');

function generateQRCode() {

    if (textInput.value.length > 0) {
    qrCode.src = "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=" + textInput.value;
    qrCode.classList.add("show-img");
    } else {
        textInput.classList.add("error");
        setTimeout(() => {
            textInput.classList.remove("error");
        }, 3000);
    }
}