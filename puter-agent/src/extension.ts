import * as vscode from 'vscode';
import PuterAgent, { AgentFileAction } from './PuterAgent';

// Variável para armazenar o painel Webview principal
let puterAgentPanel: vscode.WebviewPanel | undefined;

/**
 * Cria o conteúdo HTML inicial e injetável para a Webview do Agente.
 */
function getWebviewContent(aiResponse: string = ''): string {
    const formattedResponse = aiResponse.replace(/\n/g, '<br>');

    return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Puter-Agent</title>
    <style>
        body { font-family: var(--vscode-font-family); padding: 10px; background-color: var(--vscode-editor-background); color: var(--vscode-editor-foreground); }
        h1 { color: var(--vscode-gitDecoration-untrackedResourceForeground); border-bottom: 2px solid var(--vscode-editorGroup-border); padding-bottom: 5px; margin-bottom: 10px; }
        #response-container { margin-top: 20px; padding: 15px; border-radius: 6px; background-color: var(--vscode-editorWidget-background); border: 1px solid var(--vscode-focusBorder); white-space: pre-wrap; }
        .action-button { background-color: var(--vscode-button-background); color: var(--vscode-button-foreground); border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer; margin-right: 10px; }
        .action-button:hover { background-color: var(--vscode-button-hoverBackground); }
        .loading { color: var(--vscode-terminal-ansiBrightYellow); }
        .error { color: var(--vscode-errorForeground); }
    </style>
</head>
<body>
    <h1>🤖 Puter-Agent (Cline Concept + Puter.js)</h1>
    <p>Descreva a tarefa que você deseja que o agente execute (ex: "Criar um formulário de login em React").</p>

    <input type="text" id="user-task" style="width: 70%; padding: 8px; border: 1px solid var(--vscode-input-border); background: var(--vscode-input-background);" placeholder="Ex: Crie um servidor Express.js simples" />
    <button id="execute-button" class="action-button" style="width: 25%;">Executar Tarefa</button>

    <div id="response-container">
        <strong>Aguardando tarefa...</strong>
    </div>

    <script>
        const vscode = acquireVsCodeApi();
        const executeButton = document.getElementById('execute-button');
        const userTaskInput = document.getElementById('user-task');
        const responseContainer = document.getElementById('response-container');

        executeButton.addEventListener('click', () => {
            const task = userTaskInput.value.trim();
            if (task) {
                responseContainer.innerHTML = '<strong class="loading">Iniciando Agente...</strong>';
                executeButton.disabled = true;
                vscode.postMessage({ command: 'executeAgent', text: task });
            }
        });

        window.addEventListener('message', event => {
            const message = event.data;
            switch (message.command) {
                case 'agentResponse':
                    responseContainer.innerHTML = message.text;
                    executeButton.disabled = false;
                    break;
                case 'agentError':
                    responseContainer.innerHTML = '<strong class="error">ERRO:</strong> ' + message.text;
                    executeButton.disabled = false;
                    break;
            }
        });
    </script>
</body>
</html>`;
}

/**
 * Funções de controle da Extensão
 */
export function activate(context: vscode.ExtensionContext) {
    console.log('Puter-Agent (Cline Concept + Puter.js) está ativo!');

    let disposable = vscode.commands.registerCommand('PuterAgent.openPanel', () => {
        if (puterAgentPanel) {
            puterAgentPanel.reveal(vscode.ViewColumn.One);
            return;
        }

        puterAgentPanel = vscode.window.createWebviewPanel(
            'puterAgent',
            '🤖 Puter-Agent',
            vscode.ViewColumn.One,
            { enableScripts: true }
        );

        puterAgentPanel.webview.html = getWebviewContent();

        // Listener para a Webview se comunicar com o código Node.js da extensão
        puterAgentPanel.webview.onDidReceiveMessage(
            async message => {
                if (message.command === 'executeAgent') {
                    const task = message.text;
                    try {
                        const aiResponse = await PuterAgent.executeTask(task);
                        const actions = PuterAgent.parseFileActions(aiResponse);

                        // Atualiza o painel com a resposta (Plano de Ação)
                        puterAgentPanel!.webview.postMessage({
                            command: 'agentResponse',
                            text: aiResponse
                        });

                        // Inicia a execução do Agente (Criação de Arquivos)
                        await executeFileActions(actions);

                    } catch (error) {
                        puterAgentPanel!.webview.postMessage({
                            command: 'agentError',
                            text: `Falha na execução: ${error instanceof Error ? error.message : 'Erro desconhecido.'}`
                        });
                    }
                }
            },
            undefined,
            context.subscriptions
        );

        puterAgentPanel.onDidDispose(() => {
            puterAgentPanel = undefined;
        }, null, context.subscriptions);
    });

    context.subscriptions.push(disposable);
}

/**
 * Cria ou atualiza arquivos no espaço de trabalho com o conteúdo fornecido pela IA.
 */
async function executeFileActions(actions: AgentFileAction[]) {
    if (actions.length === 0) {
        vscode.window.showWarningMessage('O Agente não retornou ações de arquivo válidas.');
        return;
    }

    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (!workspaceFolders) {
        vscode.window.showErrorMessage('Nenhum workspace aberto. O Agente precisa de um diretório.');
        return;
    }

    const rootUri = workspaceFolders[0].uri;

    // Confirmação para garantir que o Agente não sobrescreva arquivos sem permissão
    const confirmation = await vscode.window.showWarningMessage(
        `O Agente planeja criar/editar ${actions.length} arquivos. Deseja prosseguir com as alterações no disco?`,
        { modal: true },
        'Sim, Executar'
    );

    if (confirmation !== 'Sim, Executar') {
        vscode.window.showInformationMessage('Execução cancelada pelo usuário.');
        return;
    }

    for (const action of actions) {
        try {
            const fileUri = vscode.Uri.joinPath(rootUri, action.file);
            const contentBytes = new TextEncoder().encode(action.content);

            // Cria/sobrescreve o arquivo no disco
            await vscode.workspace.fs.writeFile(fileUri, contentBytes);
            vscode.window.showInformationMessage(`✅ Agente criou/atualizou: ${action.file}`);

            // Abre o arquivo para o usuário ver o resultado
            const document = await vscode.workspace.openTextDocument(fileUri);
            await vscode.window.showTextDocument(document, vscode.ViewColumn.Beside, false);

        } catch (error) {
            vscode.window.showErrorMessage(`Falha ao criar arquivo ${action.file}: ${error}`);
        }
    }

    vscode.window.showInformationMessage(`🚀 Puter-Agent concluiu a tarefa! ${actions.length} arquivos processados. (Modelo: Claude Opus 4.1 via Puter.js)`);
}


export function deactivate() {
    if (puterAgentPanel) {
        puterAgentPanel.dispose();
    }
}
