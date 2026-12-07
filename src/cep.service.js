import axios from 'axios';

export async function consultarCep(cep) {
  const cepLimpo = String(cep).replace(/\D/g, '');
  if (cepLimpo.length !== 8) {
    throw new Error(`CEP inválido: ${cep}`);
  }

  try {
    const { data } = await axios.get(`https://viacep.com.br/ws/${cepLimpo}/json/`);
    if (data.erro) throw new Error(`CEP não encontrado: ${cepLimpo}`);
    return data;
  } catch (error) {
    throw new Error(`Erro ao consultar CEP ${cepLimpo}: ${error.message}`);
  }
}