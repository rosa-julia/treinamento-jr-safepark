import { mkdir, writeFile } from 'node:fs/promises';

export async function exportarJson(nomeArquivo, dados) {
  await mkdir('./output', { recursive: true });
  const caminho = `./output/${nomeArquivo}`;
  await writeFile(caminho, JSON.stringify(dados, null, 2), 'utf-8');
  return caminho;
}