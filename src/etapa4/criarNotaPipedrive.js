import 'dotenv/config'; // Carrega o .env da raiz
import axios from 'axios'; // Faz a requisição para a API do Pipedrive
import nodemailer from 'nodemailer'; 

const email = nodemailer.createTransport({ // Envia e-mail para a TI 
  host: process.env.MAIL_HOST, 
  port: Number(process.env.MAIL_PORT),
  auth: { user: process.env.MAIL_USERNAME, pass: process.env.MAIL_PASSWORD },
});

try {
  // Endpoint oficial de Notas do Pipedrive (passando o token na URL)
  const url = `https://api.pipedrive.com/v1/notes?api_token=${process.env.PIPEDRIVE_API_TOKEN}`;

  const { data } = await axios.post(url, {
    content: 'Nota criada via integração Node.js teste', 
    deal_id: Number(process.env.PIPEDRIVE_DEAL_ID), // ID do negócio no funil de Teste
  });

  console.log('Nota criada com sucesso! ID da nota:', data.data.id);

  } catch (erro) {
  await email.sendMail({   //Envio do email, com um jsonStringify do erro, para a TI
    from: process.env.MAIL_USERNAME, 
    to: process.env.EMAIL_TI,
    subject: 'Erro na API Pipedrive - Etapa 4',
    text: JSON.stringify(erro.response?.data || erro.message),
  });
  console.log('Erro capturado e enviado para a TI.');
}