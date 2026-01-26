export interface SubLesson {
  id: string;
  title: string;
  description: string;
  duration: string;
  content: string;
}

export interface Lesson {
  id: number;
  title: string;
  description: string;
  icon: string;
  subLessons: SubLesson[];
}

export const courseData: Lesson[] = [
  {
    id: 1,
    title: "Lição 1: Fundamentos do Gerenciamento de Projetos",
    description: "Compreenda os conceitos fundamentais e a base do gerenciamento de projetos",
    icon: "📚",
    subLessons: [
      {
        id: "1A",
        title: "Fundamentos",
        description: "Conceitos básicos e definições essenciais do gerenciamento de projetos",
        duration: "45 min",
        content: `
# Fundamentos do Gerenciamento de Projetos

## O que é um Projeto?

Um projeto é um esforço temporário empreendido para criar um produto, serviço ou resultado único. Características principais:

- **Temporário**: Tem início e fim definidos
- **Único**: Cada projeto é diferente
- **Progressivo**: Desenvolvido em etapas incrementais

## O que é Gerenciamento de Projetos?

É a aplicação de conhecimentos, habilidades, ferramentas e técnicas às atividades do projeto para atender aos seus requisitos.

## Áreas de Conhecimento

1. Integração
2. Escopo
3. Cronograma
4. Custos
5. Qualidade
6. Recursos
7. Comunicações
8. Riscos
9. Aquisições
10. Partes Interessadas

## Grupos de Processos

- Iniciação
- Planejamento
- Execução
- Monitoramento e Controle
- Encerramento

## Exercícios Práticos

1. Identifique 3 projetos que você já participou
2. Liste as características que os tornam projetos
3. Reflita sobre os desafios enfrentados
        `
      },
      {
        id: "1B",
        title: "Alinhamento Estratégico",
        description: "Como alinhar projetos com a estratégia organizacional",
        duration: "40 min",
        content: `
# Alinhamento Estratégico

## Por que o Alinhamento é Importante?

Projetos devem estar alinhados com os objetivos estratégicos da organização para maximizar valor e garantir suporte.

## Portfólio, Programa e Projeto

- **Portfólio**: Conjunto de projetos e programas alinhados aos objetivos estratégicos
- **Programa**: Grupo de projetos relacionados gerenciados de forma coordenada
- **Projeto**: Esforço temporário para criar resultado único

## Escritório de Gerenciamento de Projetos (PMO)

Tipos de PMO:
- **Suporte**: Fornece templates e melhores práticas
- **Controle**: Exige conformidade com metodologias
- **Diretivo**: Assume o gerenciamento direto dos projetos

## Business Case

Documento que justifica o investimento no projeto:
- Análise de viabilidade
- Retorno sobre investimento (ROI)
- Alinhamento estratégico
- Riscos e benefícios

## Exercícios

1. Analise como um projeto se alinha à estratégia da sua organização
2. Identifique o tipo de PMO da sua empresa
3. Crie um business case simplificado para um projeto
        `
      },
      {
        id: "1C",
        title: "Benefícios e Valor do Projeto",
        description: "Identificação e realização de benefícios e valor",
        duration: "35 min",
        content: `
# Benefícios e Valor do Projeto

## O que é Valor?

Valor é a importância, utilidade ou benefício de algo para as partes interessadas. Pode ser:
- Tangível (financeiro, mensurável)
- Intangível (reputação, satisfação)

## Gerenciamento de Benefícios

Processo de identificar, planejar, medir e rastrear benefícios desde o início até o encerramento do projeto.

### Ciclo de Vida dos Benefícios

1. **Identificação**: Quais benefícios esperamos?
2. **Análise**: Como medir esses benefícios?
3. **Planejamento**: Quando serão realizados?
4. **Execução**: Como garantir a realização?
5. **Transição**: Como transferir para operações?

## Métricas de Valor

- ROI (Return on Investment)
- VPL (Valor Presente Líquido)
- TIR (Taxa Interna de Retorno)
- Payback
- Benefícios não financeiros

## Realização de Valor

O valor pode ser realizado:
- Durante o projeto
- Ao final do projeto
- Após o encerramento (benefícios de longo prazo)

## Exercícios

1. Liste 5 benefícios tangíveis e 5 intangíveis de um projeto
2. Defina como medir cada benefício
3. Crie um plano de realização de benefícios
        `
      },
      {
        id: "1D",
        title: "Cultura Organizacional e Gerenciamento de Mudanças",
        description: "Impacto da cultura e gestão de mudanças em projetos",
        duration: "50 min",
        content: `
# Cultura Organizacional e Gerenciamento de Mudanças

## Cultura Organizacional

Conjunto de valores, crenças, comportamentos e normas compartilhados que influenciam como o trabalho é realizado.

### Tipos de Cultura

- **Funcional**: Hierárquica, processos bem definidos
- **Projetizada**: Focada em projetos, gerentes têm autoridade
- **Matricial**: Combinação de funcional e projetizada

## Impacto da Cultura nos Projetos

- Autoridade do gerente de projetos
- Disponibilidade de recursos
- Processos de tomada de decisão
- Comunicação e colaboração

## Gerenciamento de Mudanças

Abordagem estruturada para transição de indivíduos, equipes e organizações de um estado atual para um estado futuro desejado.

### Modelo ADKAR

- **A**wareness (Consciência): Por que mudar?
- **D**esire (Desejo): Quero mudar?
- **K**nowledge (Conhecimento): Como mudar?
- **A**bility (Habilidade): Consigo mudar?
- **R**einforcement (Reforço): Como manter a mudança?

## Resistência à Mudança

Causas comuns:
- Medo do desconhecido
- Perda de controle
- Falta de confiança
- Comunicação inadequada

### Como Superar

- Comunicação clara e frequente
- Envolvimento das partes interessadas
- Treinamento e suporte
- Celebração de vitórias rápidas

## Exercícios

1. Identifique a cultura da sua organização
2. Analise um projeto de mudança que você participou
3. Aplique o modelo ADKAR a uma mudança atual
        `
      },
      {
        id: "1E",
        title: "Governança do Projeto",
        description: "Estruturas e processos de governança em projetos",
        duration: "40 min",
        content: `
# Governança do Projeto

## O que é Governança?

Framework de estruturas, processos e práticas que guiam as atividades do projeto para alcançar objetivos organizacionais.

## Elementos da Governança

### 1. Estrutura Organizacional
- Papéis e responsabilidades
- Autoridade e prestação de contas
- Hierarquia de decisões

### 2. Processos de Governança
- Aprovações e autorizações
- Revisões de portfólio
- Auditorias e compliance

### 3. Comitês de Governança
- Comitê Diretor (Steering Committee)
- Comitê de Mudanças
- Comitê de Qualidade

## Papéis na Governança

### Patrocinador (Sponsor)
- Fornece recursos
- Remove impedimentos
- Toma decisões estratégicas

### Gerente de Projetos
- Executa o projeto
- Reporta progresso
- Gerencia equipe e stakeholders

### Comitê Diretor
- Supervisiona o projeto
- Aprova mudanças significativas
- Resolve conflitos de alto nível

## Documentos de Governança

- Termo de Abertura do Projeto
- Plano de Gerenciamento do Projeto
- Relatórios de Desempenho
- Registros de Decisões

## Tomada de Decisão

Níveis de autoridade:
1. **Gerente de Projetos**: Decisões operacionais
2. **Patrocinador**: Decisões táticas
3. **Comitê Diretor**: Decisões estratégicas

## Exercícios

1. Desenhe a estrutura de governança de um projeto
2. Identifique os papéis e responsabilidades
3. Defina critérios para escalação de decisões
        `
      },
      {
        id: "1F",
        title: "Conformidade do Projeto",
        description: "Garantindo conformidade com normas e regulamentações",
        duration: "35 min",
        content: `
# Conformidade do Projeto

## O que é Conformidade?

Aderência a leis, regulamentos, políticas, procedimentos e padrões aplicáveis ao projeto.

## Tipos de Conformidade

### 1. Regulatória
- Leis e regulamentos governamentais
- Normas da indústria
- Requisitos legais

### 2. Organizacional
- Políticas internas
- Procedimentos corporativos
- Padrões de qualidade

### 3. Contratual
- Termos e condições
- Acordos de nível de serviço (SLA)
- Obrigações contratuais

## Áreas Críticas de Conformidade

### Segurança e Saúde
- OSHA (Occupational Safety and Health Administration)
- Normas de segurança do trabalho
- Proteção ambiental

### Privacidade de Dados
- LGPD (Lei Geral de Proteção de Dados)
- GDPR (General Data Protection Regulation)
- Segurança da informação

### Financeira
- SOX (Sarbanes-Oxley)
- Auditoria financeira
- Controles internos

## Gerenciamento de Conformidade

### Processo
1. **Identificar** requisitos de conformidade
2. **Documentar** políticas e procedimentos
3. **Implementar** controles
4. **Monitorar** aderência
5. **Auditar** regularmente
6. **Corrigir** não conformidades

## Consequências da Não Conformidade

- Multas e penalidades
- Danos à reputação
- Perda de licenças
- Ações judiciais
- Cancelamento do projeto

## Melhores Práticas

- Envolver especialistas em conformidade cedo
- Documentar tudo
- Treinar a equipe
- Realizar auditorias regulares
- Manter registros atualizados

## Exercícios

1. Identifique requisitos de conformidade para seu projeto
2. Crie uma checklist de conformidade
3. Desenvolva um plano de auditoria
        `
      }
    ]
  },
  {
    id: 2,
    title: "Lição 2: Início do Projeto",
    description: "Aprenda como iniciar projetos de forma eficaz",
    icon: "🚀",
    subLessons: [
      {
        id: "2A",
        title: "Identificar e Engajar as Partes Interessadas",
        description: "Técnicas para identificação e engajamento de stakeholders",
        duration: "50 min",
        content: `
# Identificar e Engajar as Partes Interessadas

## O que são Partes Interessadas?

Indivíduos, grupos ou organizações que podem afetar, ser afetados ou se perceberem afetados por uma decisão, atividade ou resultado do projeto.

## Tipos de Partes Interessadas

### Internas
- Patrocinador
- Equipe do projeto
- Gerência executiva
- Outros departamentos

### Externas
- Clientes
- Fornecedores
- Órgãos reguladores
- Comunidade

## Processo de Identificação

### 1. Brainstorming
- Sessões com a equipe
- Revisão de documentos
- Análise de projetos similares

### 2. Análise de Stakeholders
- Poder/Interesse
- Influência/Impacto
- Apoio/Resistência

### 3. Registro de Partes Interessadas
Informações a coletar:
- Nome e cargo
- Papel no projeto
- Expectativas
- Nível de influência
- Estratégia de engajamento

## Matriz Poder/Interesse

| Alta Influência | Gerenciar de Perto | Manter Satisfeito |
|-----------------|-------------------|-------------------| 
| Baixa Influência| Manter Informado  | Monitorar         |
|                 | Baixo Interesse   | Alto Interesse    |

## Estratégias de Engajamento

### Desconhecido → Consciente
- Comunicação inicial
- Apresentação do projeto

### Resistente → Apoiador
- Entender preocupações
- Envolver em decisões
- Demonstrar benefícios

### Neutro → Líder
- Delegar responsabilidades
- Reconhecer contribuições
- Criar senso de propriedade

## Plano de Engajamento

Componentes:
- Objetivos de engajamento
- Estratégias por stakeholder
- Frequência de comunicação
- Métodos de comunicação
- Responsáveis

## Exercícios

1. Identifique 10 stakeholders de um projeto
2. Classifique-os na matriz Poder/Interesse
3. Desenvolva estratégias de engajamento para cada grupo
        `
      },
      {
        id: "2B",
        title: "Formação da Equipe",
        description: "Como montar e estruturar equipes de projeto eficazes",
        duration: "45 min",
        content: `
# Formação da Equipe

## Estruturas de Equipe

### Dedicada
- Membros trabalham 100% no projeto
- Alta produtividade
- Melhor comunicação
- Custo mais alto

### Compartilhada
- Membros dividem tempo entre projetos
- Mais econômica
- Desafios de priorização
- Requer coordenação

### Híbrida
- Combinação de dedicados e compartilhados
- Flexibilidade
- Otimização de recursos

## Papéis na Equipe

### Gerente de Projetos
- Lidera e coordena
- Toma decisões
- Remove impedimentos

### Líder Técnico
- Orientação técnica
- Revisão de qualidade
- Mentoria da equipe

### Especialistas
- Conhecimento específico
- Execução de tarefas
- Consultoria técnica

### Analista de Negócios
- Requisitos
- Interface com stakeholders
- Validação de entregas

## Aquisição de Recursos

### Fontes
- Recursos internos
- Contratação externa
- Terceirização
- Consultores

### Critérios de Seleção
- Habilidades técnicas
- Experiência
- Disponibilidade
- Custo
- Fit cultural

## Matriz RACI

Ferramenta para definir responsabilidades:

- **R**esponsible (Responsável): Executa
- **A**ccountable (Aprovador): Presta contas
- **C**onsulted (Consultado): Fornece input
- **I**nformed (Informado): Mantido atualizado

Exemplo:
| Atividade | GP | Dev | QA | Cliente |
|-----------|----|----|-----|---------| 
| Requisitos| A  | C  | C   | R       |
| Desenvolvimento| A | R | C | I     |
| Testes    | A  | C  | R   | I       |

## Desenvolvimento da Equipe

### Estágios de Tuckman

1. **Forming (Formação)**
   - Conhecimento mútuo
   - Definição de papéis
   - Estabelecimento de normas

2. **Storming (Conflito)**
   - Divergências
   - Competição
   - Resistência

3. **Norming (Normalização)**
   - Cooperação
   - Confiança
   - Processos estabelecidos

4. **Performing (Desempenho)**
   - Alta produtividade
   - Autonomia
   - Foco em resultados

5. **Adjourning (Encerramento)**
   - Conclusão
   - Celebração
   - Transição

## Exercícios

1. Monte uma equipe para um projeto de TI
2. Crie uma matriz RACI para 5 atividades principais
3. Identifique em qual estágio de Tuckman sua equipe está
        `
      },
      {
        id: "2C",
        title: "Criar um Entendimento Comum",
        description: "Estabelecendo visão compartilhada e alinhamento",
        duration: "40 min",
        content: `
# Criar um Entendimento Comum

## Por que é Importante?

Um entendimento comum garante que todos trabalhem na mesma direção, reduzindo retrabalho e conflitos.

## Elementos do Entendimento Comum

### 1. Visão do Projeto
Declaração clara e inspiradora do que o projeto pretende alcançar.

**Exemplo**: "Criar uma plataforma de e-learning que democratize o acesso à educação de qualidade"

### 2. Objetivos SMART
- **S**pecific (Específico)
- **M**easurable (Mensurável)
- **A**chievable (Alcançável)
- **R**elevant (Relevante)
- **T**ime-bound (Temporal)

### 3. Escopo do Projeto
- O que está incluído
- O que está excluído
- Limites e restrições

### 4. Critérios de Sucesso
Como saberemos que o projeto foi bem-sucedido?
- Métricas quantitativas
- Indicadores qualitativos
- Aceitação dos stakeholders

## Ferramentas para Criar Entendimento

### Termo de Abertura do Projeto (Project Charter)

Documento que autoriza formalmente o projeto e contém:
- Justificativa
- Objetivos
- Requisitos de alto nível
- Riscos iniciais
- Orçamento preliminar
- Gerente do projeto e autoridade
- Patrocinador

### Declaração de Escopo

Descrição detalhada do trabalho a ser realizado:
- Descrição do produto
- Entregas
- Critérios de aceitação
- Exclusões
- Restrições
- Premissas

### Reunião de Kickoff

Primeira reunião formal com toda a equipe e stakeholders:

**Agenda típica:**
1. Apresentações
2. Visão e objetivos
3. Escopo e entregas
4. Cronograma macro
5. Papéis e responsabilidades
6. Comunicação e governança
7. Próximos passos
8. Q&A

## Técnicas de Facilitação

### 1. Workshops Colaborativos
- Envolver stakeholders chave
- Facilitar discussões
- Construir consenso

### 2. Prototipagem
- Mockups visuais
- Protótipos funcionais
- Validação iterativa

### 3. User Stories
Formato: "Como [usuário], eu quero [funcionalidade] para [benefício]"

**Exemplo**: "Como aluno, eu quero acessar videoaulas offline para estudar sem internet"

## Documentação Visual

- Diagramas de contexto
- Mapas mentais
- Infográficos
- Roadmaps visuais

## Exercícios

1. Escreva uma visão inspiradora para um projeto
2. Crie 5 objetivos SMART
3. Desenvolva uma agenda de kickoff meeting
4. Escreva 10 user stories para um sistema
        `
      },
      {
        id: "2D",
        title: "Decidir a Abordagem/Metodologia do Projeto",
        description: "Escolhendo a metodologia adequada para o projeto",
        duration: "55 min",
        content: `
# Decidir a Abordagem/Metodologia do Projeto

## Tipos de Abordagens

### 1. Preditiva (Cascata)
- Planejamento detalhado no início
- Execução sequencial
- Mudanças controladas
- Entregas no final

**Quando usar:**
- Requisitos bem definidos
- Tecnologia madura
- Baixa incerteza
- Regulamentação rígida

### 2. Adaptativa (Ágil)
- Planejamento iterativo
- Execução incremental
- Mudanças esperadas
- Entregas frequentes

**Quando usar:**
- Requisitos emergentes
- Inovação
- Alta incerteza
- Feedback contínuo necessário

### 3. Híbrida
- Combinação de preditiva e adaptativa
- Flexibilidade
- Adaptação ao contexto

**Quando usar:**
- Partes do projeto com diferentes características
- Transição para agilidade
- Conformidade com governança tradicional

## Frameworks Ágeis

### Scrum
- Sprints de 1-4 semanas
- Papéis: Product Owner, Scrum Master, Dev Team
- Cerimônias: Planning, Daily, Review, Retrospective
- Artefatos: Product Backlog, Sprint Backlog, Increment

### Kanban
- Fluxo contínuo
- Limite de WIP (Work in Progress)
- Visualização do trabalho
- Melhoria contínua

### XP (Extreme Programming)
- Práticas de engenharia
- Pair programming
- TDD (Test-Driven Development)
- Integração contínua

### SAFe (Scaled Agile Framework)
- Agilidade em escala
- Múltiplas equipes
- Alinhamento estratégico
- Program Increment (PI)

## Fatores de Decisão

### 1. Características do Projeto
- Tamanho e complexidade
- Duração
- Criticidade
- Inovação

### 2. Requisitos
- Clareza
- Estabilidade
- Complexidade
- Regulamentação

### 3. Organização
- Cultura
- Maturidade
- Recursos
- Governança

### 4. Equipe
- Experiência
- Localização
- Tamanho
- Autonomia

### 5. Stakeholders
- Envolvimento
- Disponibilidade
- Expectativas
- Tolerância a mudanças

## Matriz de Decisão

| Fator | Preditiva | Ágil | Híbrida |
|-------|-----------|------|---------| 
| Requisitos claros | ✓✓✓ | ✓ | ✓✓ |
| Requisitos emergentes | ✓ | ✓✓✓ | ✓✓ |
| Baixa incerteza | ✓✓✓ | ✓ | ✓✓ |
| Alta incerteza | ✓ | ✓✓✓ | ✓✓ |
| Conformidade rígida | ✓✓✓ | ✓ | ✓✓ |
| Inovação | ✓ | ✓✓✓ | ✓✓ |

## Tailoring (Adaptação)

Processo de adaptar a metodologia ao contexto específico:

### Passos
1. Selecionar metodologia base
2. Avaliar contexto do projeto
3. Identificar práticas aplicáveis
4. Adaptar processos
5. Documentar abordagem
6. Obter aprovação
7. Treinar equipe

### Exemplos de Tailoring
- Scrum com releases trimestrais (híbrido)
- Cascata com protótipos iterativos
- Kanban com cerimônias de retrospectiva
- SAFe simplificado para 3 equipes

## Ciclo de Vida do Projeto

### Preditivo
Iniciação → Planejamento → Execução → Encerramento

### Iterativo
Iniciação → [Planejamento → Execução → Revisão] × N → Encerramento

### Incremental
Iniciação → Planejamento → [Execução → Entrega] × N → Encerramento

### Ágil (Iterativo + Incremental)
Iniciação → [Planning → Execução → Review → Retro] × N → Encerramento

## Exercícios

1. Analise 3 projetos e determine a melhor abordagem para cada
2. Justifique sua escolha usando os fatores de decisão
3. Crie um plano de tailoring para um projeto híbrido
4. Compare Scrum e Kanban para um projeto de desenvolvimento de software
        `
      }
    ]
  },
  {
    id: 3,
    title: "Lição 3: Planejamento do Projeto",
    description: "Domine as técnicas de planejamento de projetos",
    icon: "📋",
    subLessons: [
      {
        id: "3A",
        title: "Planejamento do Projeto",
        description: "Visão geral e importância do planejamento",
        duration: "40 min",
        content: `
# Planejamento do Projeto

## Por que Planejar?

"Falhar em planejar é planejar para falhar" - Benjamin Franklin

### Benefícios do Planejamento
- Reduz incertezas
- Melhora comunicação
- Facilita coordenação
- Identifica riscos antecipadamente
- Estabelece baseline para controle
- Aumenta probabilidade de sucesso

## Plano de Gerenciamento do Projeto

Documento integrado que consolida todos os planos subsidiários:

### Componentes Principais
1. Plano de Gerenciamento do Escopo
2. Plano de Gerenciamento do Cronograma
3. Plano de Gerenciamento de Custos
4. Plano de Gerenciamento da Qualidade
5. Plano de Gerenciamento de Recursos
6. Plano de Gerenciamento das Comunicações
7. Plano de Gerenciamento de Riscos
8. Plano de Gerenciamento das Aquisições
9. Plano de Gerenciamento das Partes Interessadas

### Baselines
- Baseline de Escopo
- Baseline de Cronograma
- Baseline de Custos

## Níveis de Planejamento

### Estratégico (Alto Nível)
- Visão e objetivos
- Justificativa de negócio
- Alinhamento organizacional

### Tático (Médio Nível)
- Fases e entregas principais
- Recursos necessários
- Orçamento macro

### Operacional (Detalhado)
- Atividades específicas
- Responsáveis
- Datas e durações

## Planejamento Progressivo (Rolling Wave)

Técnica de planejamento iterativo:
- Detalhar o que está próximo
- Manter alto nível o que está distante
- Refinar conforme mais informações

**Exemplo:**
- Mês 1: Planejamento detalhado
- Mês 2-3: Planejamento médio
- Mês 4-6: Planejamento macro

## Planejamento Ágil

### Níveis de Planejamento
1. **Visão do Produto**: Objetivo de longo prazo
2. **Roadmap**: Releases planejadas
3. **Release Planning**: Funcionalidades por release
4. **Sprint Planning**: Trabalho da iteração
5. **Daily Planning**: Trabalho do dia

### Product Backlog
Lista priorizada de funcionalidades:
- User stories
- Bugs
- Melhorias técnicas
- Pesquisas

### Sprint Backlog
Trabalho comprometido para a sprint:
- User stories selecionadas
- Tarefas detalhadas
- Estimativas

## Ferramentas de Planejamento

### Software
- MS Project
- Jira
- Asana
- Trello
- Monday.com

### Técnicas Visuais
- Gantt
- Kanban board
- Burndown chart
- Roadmap visual

## Processo de Planejamento

### 1. Coletar Requisitos
- Entrevistas
- Workshops
- Questionários
- Observação

### 2. Definir Escopo
- WBS (Work Breakdown Structure)
- Dicionário da WBS
- Critérios de aceitação

### 3. Sequenciar Atividades
- Dependências
- Restrições
- Marcos

### 4. Estimar Recursos e Durações
- Analogia
- Paramétrica
- Três pontos
- Bottom-up

### 5. Desenvolver Cronograma
- Caminho crítico
- Nivelamento de recursos
- Compressão

### 6. Estimar Custos
- Custos diretos
- Custos indiretos
- Reservas

### 7. Planejar Qualidade
- Padrões
- Métricas
- Checklists

### 8. Planejar Recursos
- Organograma
- Matriz RACI
- Calendário de recursos

### 9. Planejar Comunicações
- Stakeholders
- Frequência
- Métodos

### 10. Planejar Riscos
- Identificação
- Análise
- Respostas

## Aprovação do Plano

### Processo
1. Revisão interna com equipe
2. Ajustes e refinamentos
3. Apresentação aos stakeholders
4. Incorporação de feedback
5. Aprovação formal
6. Baseline estabelecida

## Exercícios

1. Liste os 10 componentes do Plano de Gerenciamento
2. Crie um cronograma de planejamento progressivo para 6 meses
3. Desenvolva um Product Backlog com 20 itens priorizados
4. Desenhe um fluxo de aprovação de plano para sua organização
        `
      },
      {
        id: "3B",
        title: "Escopo",
        description: "Definição e gerenciamento do escopo do projeto",
        duration: "50 min",
        content: "Conteúdo sobre gerenciamento de escopo será adicionado em breve."
      },
      {
        id: "3C",
        title: "Cronograma",
        description: "Desenvolvimento e controle do cronograma do projeto",
        duration: "55 min",
        content: "Conteúdo sobre gerenciamento de cronograma será adicionado em breve."
      },
      {
        id: "3D",
        title: "Recursos",
        description: "Planejamento e gerenciamento de recursos do projeto",
        duration: "45 min",
        content: "Conteúdo sobre gerenciamento de recursos será adicionado em breve."
      },
      {
        id: "3E",
        title: "Orçamento",
        description: "Estimativa e controle de custos do projeto",
        duration: "50 min",
        content: "Conteúdo sobre gerenciamento de custos será adicionado em breve."
      },
      {
        id: "3F",
        title: "Riscos",
        description: "Identificação e gerenciamento de riscos do projeto",
        duration: "55 min",
        content: "Conteúdo sobre gerenciamento de riscos será adicionado em breve."
      },
      {
        id: "3G",
        title: "Qualidade",
        description: "Planejamento e garantia da qualidade do projeto",
        duration: "45 min",
        content: "Conteúdo sobre gerenciamento de qualidade será adicionado em breve."
      },
      {
        id: "3H",
        title: "Integração dos Planos",
        description: "Consolidação e integração de todos os planos do projeto",
        duration: "40 min",
        content: "Conteúdo sobre integração de planos será adicionado em breve."
      }
    ]
  },
  {
    id: 4,
    title: "Lição 4: Liderar a Equipe do Projeto",
    description: "Desenvolva habilidades de liderança e gestão de equipes",
    icon: "👥",
    subLessons: [
      {
        id: "4A",
        title: "Desenvolvimento de seu Estilo de Liderança",
        description: "Descobrindo e aprimorando seu estilo de liderança",
        duration: "50 min",
        content: "Conteúdo sobre desenvolvimento de estilo de liderança será adicionado em breve."
      },
      {
        id: "4B",
        title: "Criação de um Ambiente Colaborativo",
        description: "Fomentando colaboração e trabalho em equipe",
        duration: "45 min",
        content: "Conteúdo sobre criação de ambiente colaborativo será adicionado em breve."
      },
      {
        id: "4C",
        title: "Capacitação da Equipe",
        description: "Empoderamento e desenvolvimento de competências",
        duration: "40 min",
        content: "Conteúdo sobre capacitação da equipe será adicionado em breve."
      },
      {
        id: "4D",
        title: "Apoio ao Desempenho dos Membros",
        description: "Suporte e coaching para alta performance",
        duration: "45 min",
        content: "Conteúdo sobre apoio ao desempenho será adicionado em breve."
      },
      {
        id: "4E",
        title: "Comunicação e Colaboração com Stakeholders",
        description: "Estratégias eficazes de comunicação",
        duration: "50 min",
        content: "Conteúdo sobre comunicação com stakeholders será adicionado em breve."
      },
      {
        id: "4F",
        title: "Treinamento de Membros e Stakeholders",
        description: "Desenvolvimento de capacidades e conhecimentos",
        duration: "40 min",
        content: "Conteúdo sobre treinamento será adicionado em breve."
      },
      {
        id: "4G",
        title: "Gerenciamento de Conflitos",
        description: "Técnicas para resolver conflitos construtivamente",
        duration: "45 min",
        content: "Conteúdo sobre gerenciamento de conflitos será adicionado em breve."
      }
    ]
  },
  {
    id: 5,
    title: "Lição 5: Apoio ao Desempenho da Equipe",
    description: "Monitore e melhore o desempenho do projeto",
    icon: "📊",
    subLessons: [
      {
        id: "5A",
        title: "Implementação de Melhorias Contínuas",
        description: "Cultura de melhoria e aprendizado contínuo",
        duration: "45 min",
        content: "Conteúdo sobre melhorias contínuas será adicionado em breve."
      },
      {
        id: "5B",
        title: "Apoio ao Desempenho",
        description: "Monitoramento e suporte ao desempenho",
        duration: "40 min",
        content: "Conteúdo sobre apoio ao desempenho será adicionado em breve."
      },
      {
        id: "5C",
        title: "Avaliação do Progresso do Projeto",
        description: "Métricas e indicadores de progresso",
        duration: "50 min",
        content: "Conteúdo sobre avaliação de progresso será adicionado em breve."
      },
      {
        id: "5D",
        title: "Lidar com Questões e Impedimentos",
        description: "Resolução de problemas e remoção de bloqueios",
        duration: "45 min",
        content: "Conteúdo sobre questões e impedimentos será adicionado em breve."
      },
      {
        id: "5E",
        title: "Gerenciamento de Mudanças",
        description: "Controle e adaptação a mudanças",
        duration: "50 min",
        content: "Conteúdo sobre gerenciamento de mudanças será adicionado em breve."
      }
    ]
  },
  {
    id: 6,
    title: "Lição 6: Encerramento de Projeto/Fase",
    description: "Finalize projetos e capture lições aprendidas",
    icon: "🎯",
    subLessons: [
      {
        id: "6A",
        title: "Encerramento do Projeto/Fase",
        description: "Processos formais de encerramento",
        duration: "45 min",
        content: "Conteúdo sobre encerramento será adicionado em breve."
      },
      {
        id: "6B",
        title: "Concretização dos Benefícios",
        description: "Realização e medição de benefícios",
        duration: "40 min",
        content: "Conteúdo sobre concretização de benefícios será adicionado em breve."
      },
      {
        id: "6C",
        title: "Transferência de Conhecimento",
        description: "Documentação e compartilhamento de aprendizados",
        duration: "50 min",
        content: "Conteúdo sobre transferência de conhecimento será adicionado em breve."
      }
    ]
  }
];

export function getLessonById(lessonId: number): Lesson | undefined {
  return courseData.find(lesson => lesson.id === lessonId);
}

export function getSubLessonById(lessonId: number, subLessonId: string): SubLesson | undefined {
  const lesson = getLessonById(lessonId);
  return lesson?.subLessons.find(sub => sub.id === subLessonId);
}

export function getTotalLessons(): number {
  return courseData.length;
}

export function getTotalSubLessons(): number {
  return courseData.reduce((total, lesson) => total + lesson.subLessons.length, 0);
}
