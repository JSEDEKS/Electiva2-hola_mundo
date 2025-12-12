const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send(`
        <html lang="es">
            <head>
                <meta charset="UTF-8">
                <title>Hola Mundo DevOps</title>
                <style>
                    body {
                        margin: 0;
                        padding: 0;
                        height: 100vh;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        font-family: Arial, sans-serif;
                        background: #f5f5f5;
                    }
                    .card {
                        background: white;
                        padding: 40px;
                        border-radius: 16px;
                        box-shadow: 0 4px 20px rgba(0,0,0,0.1);
                        text-align: center;
                    }
                    h1 {
                        margin-bottom: 10px;
                        font-size: 30px;
                        color: #333;
                    }
                    p {
                        margin: 0;
                        font-size: 18px;
                        color: #666;
                    }
                </style>
            </head>
            <body>
                <div class="card">
                    <h1>Hola Mundo 🌎</h1>
                    <p>Node.js + Docker + DevOps</p>
                    <p>Corriendo en render!</p>
                </div>
            </body>
        </html>     
    `);
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
