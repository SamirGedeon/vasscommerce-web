export class ApiError extends Error {
  constructor(message, status, fields) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fields = fields
  }
}

export async function request(caminho, { method = 'GET', body, signal, validarResposta } = {}) {
  let resposta
  try {
    resposta = await fetch('/api' + caminho, {
      method,
      signal,
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch (erro) {
    if (erro.name === 'AbortError') throw erro
    throw new ApiError('A API não respondeu. Confira se ela está rodando na porta 8080.')
  }

  if (resposta.status === 204 && !validarResposta) return null
  let dados = null
  if (resposta.headers.get('content-type')?.includes('application/json')) {
    try {
      dados = await resposta.json()
    } catch (erro) {
      if (erro.name === 'AbortError') throw erro
    }
  }

  if (!resposta.ok) {
    const mensagem = resposta.status >= 500
      ? 'A API não respondeu. Confira se ela está rodando na porta 8080.'
      : 'A requisição falhou (HTTP ' + resposta.status + ').'
    throw new ApiError(dados?.error || mensagem, resposta.status, dados?.fields)
  }
  if (dados === null || (validarResposta && !validarResposta(dados))) {
    const mensagem = method === 'GET'
      ? 'A API enviou uma resposta inválida. Tente novamente.'
      : 'A API confirmou a operação, mas enviou uma resposta inválida. Confira a vitrine antes de enviar novamente.'
    throw new ApiError(mensagem, resposta.status)
  }
  return dados
}
