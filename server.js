const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();
const PORT = 3000;
const filePath = 'black.json';

app.use(cors());
app.use(express.json());

// ✅ دالة قراءة آمنة من الملف
function readData() {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([]));
  }
  return JSON.parse(fs.readFileSync(filePath));
}

// ✅ دالة كتابة آمنة في الملف
function writeData(data) {
  fs.writeFileSync(filePath, JSON.stringify(data));
}

// ✅ إضافة ريل جديد
app.post('/add', (req, res) => {
  const { link } = req.body;
  const data = readData();
  data.push({ link });
  writeData(data);
  res.send({ success: true });
});

// ✅ عرض كل الريلز
app.get('/list', (req, res) => {
  try {
    const data = readData();
    res.send(data);
  } catch (err) {
    res.status(500).send({ error: 'Server error' });
  }
});

// ✅ حذف نسخة واحدة فقط من الريل
app.delete('/delete', (req, res) => {
  const { link } = req.body;
  let data = readData();

  const index = data.findIndex(item => item.link === link);
  if (index !== -1) {
    data.splice(index, 1); // حذف أول نسخة فقط
    writeData(data);
    res.send({ success: true });
  } else {
    res.send({ success: false, message: 'الرابط غير موجود' });
  }
});

// ✅ تشغيل السيرفر
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
let visits = 0;

app.get('/visit', (req, res) => {
  visits++;
  res.send({ count: visits });
});
