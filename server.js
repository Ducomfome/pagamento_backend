// server.js

// 1. Importar as ferramentas necessárias
require('dotenv').config(); // Para ler o arquivo .env
const express = require('express');
const fetch = require('node-fetch'); // Para fazer a chamada para a Pushin.app
const path = require('path');

// 2. Configurar o servidor
const app = express();
const PORT = process.env.PORT || 3000; // A porta que o servidor vai usar

// Pega o seu token secreto do arquivo .env
const PUSHIN_TOKEN = process.env.PUSHIN_TOKEN;

// 3. Configurar para servir os arquivos do seu site (index.html, js/, images/)
app.use(express.static(path.join(__dirname, '')));

// 4. Criar a rota que vai gerar o PIX
app.post('/gerar-pix', async (req, res) => {
    try {
        // --- INÍCIO DA LÓGICA DA PUSHIN.APP ---
        // Aqui você faria a chamada REAL para a API da Pushin.app
        // Você precisa consultar a documentação deles para os detalhes exatos.
        // O código abaixo é um EXEMPLO de como seria.

        const response = await fetch('https://api.pushin.app/v1/pix', { // URL de exemplo! Verifique a documentação da Pushin.app
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${PUSHIN_TOKEN}` // Usa o seu token secreto
            },
            body: JSON.stringify({
                amount: 19.99, // Defina o valor do seu produto aqui
                description: 'Acesso ao Clube Secreto' // Descrição que aparece no PIX
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Erro ao gerar PIX');
        }

        // Se a chamada for bem-sucedida, a 'data' terá o qr_code e o payload (copia e cola)
        // Ex: { "qr_code": "data:image/png;base64,...", "payload": "000201..." }
        
        // --- FIM DA LÓGICA DA PUSHIN.APP ---

        // Envia os dados do PIX de volta para o frontend
        res.json({
            qrCodeBase64: data.qr_code,
            copiaECola: data.payload
        });

    } catch (error) {
        console.error('Erro no servidor:', error);
        res.status(500).json({ error: 'Não foi possível gerar o PIX.' });
    }
});

// 5. Iniciar o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});