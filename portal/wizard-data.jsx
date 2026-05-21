// FL Portal — Nova Cotação · data & options

const PRODUTOS = [
  { id:'eo',    name:'E&O',      full:'Errors & Omissions', desc:'Responsabilidade profissional para serviços e consultoria.', Icon: IconBriefcase },
  { id:'do',    name:'D&O',      full:'Directors & Officers', desc:'Cobertura para administradores, conselheiros e diretores.', Icon: IconShield },
  { id:'cyber', name:'Cyber',    full:'Cyber Risk',         desc:'Riscos cibernéticos, vazamento de dados e indisponibilidade.', Icon: IconChart },
  { id:'rcg',   name:'RC Geral', full:'Responsabilidade Civil', desc:'Responsabilidade civil geral por danos a terceiros.',   Icon: IconBuilding },
];

const TIPOS_POR_PRODUTO = {
  eo: [
    { id:'advogados',         name:'Advogados',              desc:'Sociedades de advogados e advogados autônomos' },
    { id:'contadores',        name:'Contadores',             desc:'Contadores, auditores e consultorias contábeis' },
    { id:'arq_eng',           name:'Arquitetos & Engenheiros', desc:'Projetos, fiscalização e consultoria técnica' },
    { id:'corretores_imov',   name:'Corretores de Imóveis',  desc:'Intermediação imobiliária e administração' },
    { id:'corretores_seg',    name:'Corretores de Seguros',  desc:'Corretagem e consultoria de seguros' },
    { id:'dentistas',         name:'Dentistas',              desc:'Atividade clínica e cirúrgica odontológica' },
    { id:'medicos',           name:'Médicos',                desc:'Atividade médica e clínicas' },
    { id:'ti',                name:'Tecnologia & Software',  desc:'Desenvolvimento, integração e SaaS' },
  ],
  do: [
    { id:'spa',           name:'Sociedade Anônima',     desc:'Capital aberto ou fechado' },
    { id:'ltda',          name:'Limitada',              desc:'Empresas de responsabilidade limitada' },
    { id:'inst_fin',      name:'Instituição Financeira', desc:'Bancos, gestoras e corretoras' },
    { id:'startups',      name:'Startups & VC-backed',  desc:'Empresas em rodadas de investimento' },
  ],
  cyber: [
    { id:'corp_pj',       name:'Pessoa Jurídica',       desc:'Empresas em geral' },
    { id:'fintech',       name:'Fintech',               desc:'Pagamentos, banking e ativos digitais' },
    { id:'saude',         name:'Saúde',                 desc:'Hospitais, clínicas e healthtechs' },
    { id:'ecommerce',     name:'E-commerce',            desc:'Varejo digital e marketplaces' },
  ],
  rcg: [
    { id:'comercial',     name:'Comercial',             desc:'Estabelecimentos comerciais' },
    { id:'industrial',    name:'Industrial',            desc:'Plantas industriais e fabris' },
    { id:'eventos',       name:'Eventos',               desc:'Operadoras e produtoras de eventos' },
    { id:'condominio',    name:'Condomínio',            desc:'Condomínios residenciais e comerciais' },
  ],
};

const MODALIDADES = [
  { id:'novo',       name:'Seguro novo',                    desc:'Primeira contratação ou cliente sem apólice ativa.',           Icon: IconPlus },
  { id:'renovacao',  name:'Renovação de outra seguradora',  desc:'Cliente vindo de apólice ativa em outra seguradora.', Icon: IconShield },
];

// Mock CNPJ database
const CNPJ_MOCK = {
  '12345678000190': {
    razao_social: 'Velaris & Associados Advogados S/S',
    nome_fantasia: 'Velaris Advogados',
    cnae: '6911-7/01 — Atividades jurídicas',
    porte: 'Médio Porte',
    endereco: 'Av. Paulista, 1.842, conj. 12 · Bela Vista',
    cidade: 'São Paulo / SP',
    cep: '01310-200',
    abertura: '14 / 03 / 2008',
    socios: '4 sócios · 18 advogados associados',
  },
};

const ESPECIALIDADES_ADV = [
  { id:'tributario', name:'Tributário' },
  { id:'trabalhista', name:'Trabalhista' },
  { id:'civil', name:'Cível' },
  { id:'familia', name:'Família e Sucessões' },
  { id:'empresarial', name:'Empresarial / Societário' },
  { id:'penal', name:'Penal' },
  { id:'consumidor', name:'Direito do Consumidor' },
  { id:'imobiliario', name:'Imobiliário' },
  { id:'ambiental', name:'Ambiental' },
];

const CONTROLES_ADV = [
  { id:'prazos',    q:'Possui sistema de gerenciamento de prazos legais',           hint:'Software dedicado a controle de prazos processuais' },
  { id:'manual',    q:'Possui manual interno de procedimentos e rotinas jurídicas', hint:'Procedimentos formalizados e revisados periodicamente' },
  { id:'conflito',  q:'Possui controle de conflito de interesse entre clientes',     hint:'Mecanismo formal de verificação prévia' },
  { id:'auditoria', q:'Possui auditoria interna ou externa',                          hint:'Auditoria contábil e/ou de processos' },
  { id:'lgpd',      q:'Possui programa formal de LGPD e proteção de dados',           hint:'DPO designado, registro de tratamento e treinamentos' },
  { id:'backup',    q:'Possui rotina de backup e plano de continuidade',              hint:'Backups versionados e plano de recuperação testado' },
];

const STEPS = [
  { id:'produto',    name:'Produto',         hint:'Linha de cobertura' },
  { id:'tipo',       name:'Tipo & Modalidade', hint:'Risco e tipo de seguro' },
  { id:'cliente',    name:'Cliente',         hint:'Dados cadastrais' },
  { id:'perfil',     name:'Perfil do risco', hint:'Especialidades e faturamento' },
  { id:'controles',  name:'Controles internos', hint:'Governança e processos' },
  { id:'limites',    name:'Limites & Condições', hint:'Garantia e comissão' },
  { id:'resumo',     name:'Resumo & análise', hint:'Revisar e enviar' },
];

Object.assign(window, {
  PRODUTOS, TIPOS_POR_PRODUTO, MODALIDADES, CNPJ_MOCK,
  ESPECIALIDADES_ADV, CONTROLES_ADV, STEPS,
});
