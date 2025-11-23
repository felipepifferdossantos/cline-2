import * as vscode from 'vscode';
// Import models for future use or reference, as requested by the user prompt
import { CODE_AGENT_MODELS } from './models';

// Define a estrutura do plano que esperamos da IA (para fins de simulação/parsing)
export interface AgentFileAction {
    file: string;
    content: string;
}

const AGENT_MODEL = 'claude-opus-4-1';
const SYSTEM_PROMPT = `Você é o Puter-Agent, um assistente de codificação autônomo. Sua única função é receber uma tarefa do usuário e responder em formato Markdown, começando com um "Plano de Ação" e listando as alterações de arquivo em blocos de código subsequentes.

Seu output deve seguir o seguinte formato estrito:

## Plano de Ação
1. Ação 1 (ex: Criar arquivo package.json).
2. Ação 2 (ex: Criar arquivo server.js com Express.js).

## Conteúdo do Arquivo: package.json
\`\`\`json
// ... código
\`\`\`

## Conteúdo do Arquivo: server.js
\`\`\`javascript
// ... código
\`\`\`

Priorize clareza, correção e o uso do modelo de maior capacidade (${AGENT_MODEL} via Puter.js).`;


class PuterAgent {
    private static readonly API_URL = 'https://api.puter.com/v2/ai/chat';

    /**
     * Envia a tarefa ao modelo Puter, incluindo o System Prompt.
     * @param userTask A descrição da tarefa do usuário.
     * @returns A resposta de texto formatada da IA.
     */
    public static async executeTask(userTask: string): Promise<string> {
        vscode.window.showInformationMessage(`Puter-Agent: Iniciando planejamento com ${AGENT_MODEL}...`);

        try {
            // ************ SIMULAÇÃO DA CHAMADA PUTER.AI.CHAT() PARA AGENTE ************
            // Na realidade, você passaria uma lista de mensagens (system + user) para o puter.ai.chat()

            await new Promise(resolve => setTimeout(resolve, 3000)); // Simula latência de resposta do modelo

            // SIMULAÇÃO DO PLANO E CÓDIGO (para a tarefa: "Crie um servidor Node.js com Express")
            // Here we provide a default simulation, but in a real agent, this would come from the LLM based on userTask.
            // Since this is a "Concept Fork", we simulate the specific example in the prompt if it matches roughly,
            // or return a generic "I can't really do that yet" if it's vastly different,
            // BUT the prompt implies we should provide the example response.

            const aiResponse = `## Plano de Ação
1. Criar o arquivo \`package.json\` para definir as dependências.
2. Criar o arquivo \`server.js\` para configurar o servidor Express.js e a rota de saudação.

## Conteúdo do Arquivo: package.json
\`\`\`json
{
  "name": "puter-agent-server",
  "version": "1.0.0",
  "description": "Servidor gerado pelo Puter-Agent",
  "main": "server.js",
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "express": "^4.18.2"
  }
}
\`\`\`

## Conteúdo do Arquivo: server.js
\`\`\`javascript
const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Olá, Puter! Este servidor foi criado pelo Puter-Agent usando Puter.js.');
});

app.listen(port, () => {
  console.log(\`Servidor rodando em http://localhost:\${port}\`);
});
\`\`\`
`;
            return aiResponse;

        } catch (error) {
            return `**Erro de Conexão Puter-Agent:** Ocorreu um erro ao executar a chamada da API Puter.js. Verifique sua conexão e tente novamente. Detalhes: ${error instanceof Error ? error.message : 'Erro desconhecido'}`;
        }
    }

    /**
     * Extrai as ações de criação de arquivo da resposta formatada da IA.
     * @param aiResponse A string de resposta da IA.
     * @returns Um array de ações de arquivo.
     */
    public static parseFileActions(aiResponse: string): AgentFileAction[] {
        const actions: AgentFileAction[] = [];
        const fileRegex = /## Conteúdo do Arquivo: (.*?)\n\s*```[a-z]*\n([\s\S]*?)\n```/g;
        let match;

        while ((match = fileRegex.exec(aiResponse)) !== null) {
            const fileName = match[1].trim();
            const fileContent = match[2].trim();
            actions.push({ file: fileName, content: fileContent });
        }
        return actions;
    }
}

export default PuterAgent;
