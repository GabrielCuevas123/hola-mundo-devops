const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(`
    <html>
      <head><title>Hola Mundo</title></head>
      <body style="font-family: Arial; text-align: center; margin-top: 100px;">
        <h1>¡Hola Mundo desde Docker! 🐳</h1>
       <p>Práctica DevOps - ITLA | Desplegado automáticamente con GitHub Actions 🚀</p>
      </body>
    </html>
  `);
});

server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});