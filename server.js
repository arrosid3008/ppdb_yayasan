const express = require('express');
const cors = require('cors');
const db = require('./koneksi');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) =>{
    res.send('Server API PPDB BUDI OETOMO sudah berhasil menyala');
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log ('Server berhasil berjalan di https://localhost:${PORT}');
});