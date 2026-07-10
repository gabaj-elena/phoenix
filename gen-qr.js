/* Генерация QR-кода пожертвования из платёжной строки ЦБ РФ */
const fs = require('fs');
const QRCode = require('qrcode');

const data = fs.readFileSync('qr-data.txt', 'utf8').trim();

const opts = {
    errorCorrectionLevel: 'M',   // средняя избыточность — код читается даже с логотипом
    type: 'png',
    margin: 2,                   // тихие поля для надёжного сканирования
    color: { dark: '#000000', light: '#FFFFFF' },
    scale: 20                    // крупные модули → чёткое сканирование камерой
};

QRCode.toFile('images/qr-donate-real.png', data, opts)
    .then(() => {
        console.log('OK: QR сохранён → images/qr-donate-real.png');
        console.log('Данные (' + data.length + ' симв.): ' + data.slice(0, 40) + '...');
    })
    .catch(err => {
        console.error('Ошибка генерации:', err);
        process.exit(1);
    });
