import axios from 'axios';

async function consultarCep(cep) {
  try {
    const resposta = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
    console.log(resposta.data);
  } catch (erro) {
    console.log('Erro ao buscar o CEP.');
  }
}

consultarCep('71200010');