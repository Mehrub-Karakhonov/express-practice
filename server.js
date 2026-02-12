const express = require('express');
const app = express();

// ===== MIDDLEWARE =====
// Парсинг JSON и данных форм
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===== ЗАДАНИЕ 1 =====
app.get('/', (req, res) => {
    res.send('Hello, Express!');
});

// ===== ЗАДАНИЕ 2 =====
app.get('/user/:id', (req, res) => {
    res.json({ id: req.params.id });
});

// ===== ЗАДАНИЕ 3 =====
app.get('/book/:author/:title', (req, res) => {
    res.json({
        author: req.params.author,
        title: req.params.title
    });
});

// ===== ЗАДАНИЕ 4 =====
app.get('/search', (req, res) => {
    res.json({
        query: req.query.q,
        limit: req.query.limit
    });
});

// ===== ЗАДАНИЕ 5 =====
app.post('/echo', (req, res) => {
    res.json(req.body);
});

// ===== ЗАДАНИЕ 6 =====
app.post('/form', (req, res) => {
    res.json(req.body);
});

// ===== ЗАДАНИЕ 7 =====
app.get('/data', (req, res) => {
    res.json({ method: 'GET' });
});

app.post('/data', (req, res) => {
    res.json({
        method: 'POST',
        body: req.body
    });
});

// ===== ЗАДАНИЕ 8 =====
app.get('/check/:number', (req, res) => {
    const number = parseInt(req.params.number);
    const result = number % 2 === 0 ? 'even' : 'odd';
    res.json({ result });
});

// ===== ЗАДАНИЕ 9 =====
app.post('/analyze', (req, res) => {
    const { text, numbers } = req.body;
    
    const length = text.length;
    const sum = numbers.reduce((acc, num) => acc + num, 0);
    const average = sum / numbers.length;
    
    res.json({
        length,
        sum,
        average
    });
});

// ===== ЗАДАНИЕ 10 =====
app.get('/calc/:operation/:a/:b', (req, res) => {
    const { operation, a, b } = req.params;
    const num1 = parseFloat(a);
    const num2 = parseFloat(b);
    let result;

    switch (operation) {
        case 'add':
            result = num1 + num2;
            break;
        case 'sub':
            result = num1 - num2;
            break;
        case 'mul':
            result = num1 * num2;
            break;
        case 'div':
            result = num1 / num2;
            break;
        default:
            return res.json({ error: "Unknown operation" });
    }
    
    res.json({ result });
});

// ===== ЗАПУСК СЕРВЕРА =====
const PORT = 3000;
app.listen(PORT, () => {
    console.log('=================================');
    console.log(`✅ СЕРВЕР ЗАПУЩЕН НА ПОРТУ ${PORT}`);
    console.log('=================================');
    console.log('📌 ЗАДАНИЕ 1: GET  /');
    console.log('📌 ЗАДАНИЕ 2: GET  /user/:id');
    console.log('📌 ЗАДАНИЕ 3: GET  /book/:author/:title');
    console.log('📌 ЗАДАНИЕ 4: GET  /search?q=&limit=');
    console.log('📌 ЗАДАНИЕ 5: POST /echo');
    console.log('📌 ЗАДАНИЕ 6: POST /form');
    console.log('📌 ЗАДАНИЕ 7: GET/POST /data');
    console.log('📌 ЗАДАНИЕ 8: GET  /check/:number');
    console.log('📌 ЗАДАНИЕ 9: POST /analyze');
    console.log('📌 ЗАДАНИЕ 10: GET /calc/:operation/:a/:b');
    console.log('=================================');
    console.log('🚀 Примеры запросов:');
    console.log('   GET  http://localhost:3000/');
    console.log('   GET  http://localhost:3000/user/123');
    console.log('   GET  http://localhost:3000/book/Толстой/ВойнаИМир');
    console.log('   GET  http://localhost:3000/search?q=nodejs&limit=10');
    console.log('   POST http://localhost:3000/echo (JSON: {"message":"Hello"})');
    console.log('   POST http://localhost:3000/form (form: name=Alice&age=25)');
    console.log('   GET  http://localhost:3000/check/4');
    console.log('   POST http://localhost:3000/analyze (JSON: {"text":"Hello","numbers":[1,2,3]})');
    console.log('   GET  http://localhost:3000/calc/add/5/3');
    console.log('=================================');
});