import 'dotenv/config';
import axios from 'axios';
import nodemailer from 'nodemailer';

const email = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: Number(process.env.MAIL_PORT),
  auth: { user: process.env.MAIL_USERNAME, pass: process.env.MAIL_PASSWORD },
});

try {
  const { data } = await axios.post('https://app.omie.com.br/api/v1/financas/contareceber/', {
    call: 'ListarContasReceber',
    app_key: process.env.OMIE_APP_KEY,
    app_secret: process.env.OMIE_APP_SECRET,
    param: [{ pagina: 1, registros_por_pagina: 20, filtrar_por_data_de: '01/11/2026', filtrar_por_data_ate: '02/12/2026' }],
  });

  const atrasadas = (data.conta_receber_cadastro || []).filter(c => c.status_titulo === 'ATRASADO');
  console.log('Atrasadas:', atrasadas.length);
  console.log(atrasadas[0])

  if (atrasadas.length > 0) {
    await email.sendMail({
      from: process.env.MAIL_USERNAME, 
      to: process.env.EMAIL_TESTE,
      cc: process.env.EMAIL_TI,
      subject: `Cobrança - Pedido vencido (${atrasadas[0].data_vencimento})`,
      text: `Olá, você possui um pedido vencido no valor de R$ ${atrasadas[0].valor_documento}.`,
    });
    console.log('E-mail enviado!');
  }
} catch (erro) {
  await email.sendMail({ /// Envia e-mail para TI com o erro 
    from: process.env.MAIL_USERNAME, 
    to: process.env.EMAIL_TI,
    subject: 'Erro na API Omie',
    text: JSON.stringify(erro.response?.data || erro.message),
  });
  console.log('Erro enviado para TI.');
}