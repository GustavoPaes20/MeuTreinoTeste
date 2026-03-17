# Meu Treino - Rastreamento de Fitness

## Visão Geral

Este aplicativo, "Meu Treino," é um rastreador de fitness projetado para ajudar os usuários a registrar e gerenciar seus treinos. A versão inicial foca no registro de exercícios com séries e repetições, com dados armazenados e recuperados do Firebase Firestore. Futuras melhorias incluirão autenticação de usuários, rastreamento de progresso e recursos sociais.

## Funcionalidades

### Versão 1.0 (Atual)

*   **Registro de Exercícios:** Os usuários podem inserir o nome do exercício, séries e repetições.
*   **Lista de Exercícios:** Os exercícios registrados são exibidos em uma lista em tempo real.
*   **Integração com Firebase:** O aplicativo se conecta ao Firebase Firestore para armazenar e recuperar dados de treino.

## Design e Estilo

*   **Paleta de Cores:**
    *   Fundo: `#f0f2f5`
    *   Container: `white`
    *   Texto Primário: `#333`
    *   Acentos: `#4CAF50` (verde para botões e destaques)
*   **Tipografia:**
    *   Fontes: 'Roboto', sans-serif
    *   Títulos: 32px, negrito
    *   Texto do Corpo: 16px
*   **Layout:**
    *   Design centrado com um `max-width` de 800px para o conteúdo principal.
    *   Layout responsivo que se adapta a telas de dispositivos móveis.
    *   Uso de `box-shadow` para dar profundidade aos containers.

## Plano de Implementação (Atual)

*   **HTML (`index.html`):** Estrutura da página com formulário de entrada e lista de exercícios.
*   **CSS (`style.css`):** Estilos para o layout, tipografia e cores.
*   **JavaScript (`app.js`):**
    *   Manipulação do DOM para adicionar e exibir exercícios.
    *   Integração com o Firebase Firestore para criar, ler e atualizar dados.
*   **Firebase (`firebase-config.js`):** Configuração e inicialização do Firebase.