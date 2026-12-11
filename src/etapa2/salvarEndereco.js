import fs from 'fs';
import axios from 'axios';

async function salvarEndereco() {
  try {
    const arquivo = fs.readFileSync('./src/cep.json', 'utf-8');
    const dados = JSON.parse(arquivo);

    const resposta = await axios.get(`https://viacep.com.br/ws/${dados.cep}/json/`);

    const textoJson = JSON.stringify(resposta.data, null, 2);
    fs.writeFileSync(`./src/endereco.json`, textoJson);

    console.log('Endereço salvo com sucesso!');
  } catch (erro) {
    console.log('Erro ao processar o CEP.');
  }
}

salvarEndereco();