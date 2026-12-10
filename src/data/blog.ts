import { pertoDeMimImage, encanador24hImage, piaCozinhaImage } from './blogImages';

export interface BlogPost {
  slug: string;
  title: string;
  h1: string;
  description: string;
  category: string;
  date: string;
  image: string;
  imageAlt: string;
  intro: string[];
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  faq: { question: string; answer: string }[];
  related: { label: string; href: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'desentupidora-perto-de-mim-em-curitiba',
    title: 'Desentupidora Perto de Mim em Curitiba | Água Fácil na CIC',
    h1: 'Desentupidora perto de mim em Curitiba',
    description: 'Procurando desentupidora perto de você em Curitiba? A Água Fácil sai da sede na CIC (Rua Luiz Maltaca, 36) e atende os 75 bairros e a RMC. WhatsApp (41) 98517-1966.',
    category: 'Outras pessoas pesquisaram',
    date: '2026-12-09',
    image: pertoDeMimImage,
    imageAlt: 'Técnico da Água Fácil chegando com máquina desentupidora em casa de bairro de Curitiba',
    intro: [
      'Quando a pia transborda, o vaso não desce ou o ralo devolve água, a primeira busca costuma ser "desentupidora perto de mim". O que resolve de verdade não é só a distância no mapa: é a empresa ter sede operacional na cidade, equipe própria e equipamento adequado para o tipo de obstrução.',
      'A Água Fácil Desentupidora tem sede na Rua Luiz Maltaca, 36, na CIC (Cidade Industrial), em Curitiba, e atende os 75 bairros oficiais da capital e municípios da Região Metropolitana, como São José dos Pinhais, Pinhais, Araucária e Colombo, mediante consulta de disponibilidade.',
    ],
    sections: [
      {
        heading: 'Por que a sede na CIC ajuda quem procura perto de si',
        paragraphs: [
          'A CIC fica na zona oeste de Curitiba, com saída rápida para bairros como no Pinheirinho, no Portão, no Novo Mundo, no Fazendinha, no Campo Comprido e no Santa Felicidade, além das vilas da própria Cidade Industrial. Para os demais bairros — no Centro, no Batel, no Água Verde, no Boqueirão, no Cajuru, no Bacacheri e no Sítio Cercado, por exemplo — o deslocamento é combinado no orçamento, sem taxa oculta.',
          'Antes de sair, a equipe faz uma avaliação prévia pelo WhatsApp: você envia o bairro, a rua e, se for seguro, uma foto ou vídeo do problema. Isso evita visita desnecessária e permite levar a máquina certa já na primeira ida.',
        ],
      },
      {
        heading: 'Quais entupimentos a Água Fácil resolve',
        paragraphs: ['O atendimento é mecânico, com máquinas desentupidoras elétricas industriais K-50 e K-500 com ponteiras mecânicas e, quando o caso pede, hidrojateamento de alta pressão — sem quebrar azulejos na maioria dos serviços.'],
        bullets: [
          'Pias de cozinha e lavatórios com gordura e restos de comida',
          'Vasos sanitários obstruídos, sem danificar a louça',
          'Ralos de banheiro, box, sacada, quintal e área de serviço',
          'Redes de esgoto, caixas de inspeção e ramais externos',
          'Caixas de gordura, com raspagem e desobstrução de entrada e saída',
          'Vazamentos, torneiras, registros e válvulas de descarga',
        ],
      },
      {
        heading: 'Como pedir atendimento perto de você',
        paragraphs: [
          'Chame no WhatsApp (41) 98517-1966 ou ligue na central (41) 3345-1194. Informe nome, bairro ou cidade e descreva o problema: onde está entupido, desde quando, se a água retorna em outro ponto e se há cheiro de esgoto. Com essas informações, a equipe confirma a disponibilidade de horário e informa o valor e o procedimento antes do serviço.',
          'O orçamento é definido pela gravidade da obstrução, pelo diâmetro da tubulação e pela máquina necessária. O pagamento é feito após a conclusão e a validação do serviço no local, por PIX, cartão de débito ou crédito.',
        ],
      },
      {
        heading: 'Sinais de que não vale esperar',
        paragraphs: [
          'Água retornando pelo ralo do banheiro quando a máquina de lavar centrifuga, borbulhas no vaso ao usar a pia e cheiro forte de esgoto dentro de casa indicam obstrução na rede principal, não só no ponto visível. Nesses casos, desentupir apenas a pia resolve por poucos dias.',
          'Se houver vazamento ativo, feche o registro geral do imóvel — geralmente perto do relógio da Sanepar ou na entrada do banheiro/cozinha — e só então chame a equipe. Isso evita alagamento enquanto o técnico se desloca.',
        ],
      },
    ],
    faq: [
      { question: 'A Água Fácil atende no meu bairro em Curitiba?', answer: 'Atende os 75 bairros oficiais de Curitiba, as vilas e loteamentos da CIC e 15 municípios da Região Metropolitana, mediante consulta de disponibilidade. Informe seu bairro pelo WhatsApp (41) 98517-1966 para confirmar.' },
      { question: 'Onde fica a sede da desentupidora?', answer: 'Na Rua Luiz Maltaca, 36, CIC (Cidade Industrial), Curitiba - PR, CEP 81310-060. É dessa base que as equipes saem para os atendimentos.' },
      { question: 'Precisa quebrar o piso ou a parede para desentupir?', answer: 'Na maioria dos casos, não. O desentupimento é mecânico, com máquinas K-50 e K-500 e ponteiras adequadas ao diâmetro do tubo, justamente para desobstruir sem quebrar azulejos.' },
      { question: 'Como o preço é definido?', answer: 'Pela gravidade da obstrução, pelo diâmetro da tubulação e pela máquina necessária (roto-rooter ou hidrojateamento). O valor e o procedimento são informados antes do serviço, e o pagamento ocorre após a conclusão e validação no local.' },
    ],
    related: [
      { label: 'Desentupidora em Curitiba', href: '/desentupidora-curitiba' },
      { label: 'Desentupidora na CIC (sede)', href: '/desentupidora-cic' },
      { label: 'Bairros atendidos', href: '/bairros' },
      { label: 'Cidades da Região Metropolitana', href: '/cidades' },
    ],
  },
  {
    slug: 'encanador-24h-em-curitiba',
    title: 'Encanador 24h em Curitiba (Plantão Sob Consulta) | Água Fácil',
    h1: 'Encanador 24h em Curitiba: plantão sob consulta',
    description: 'Vazamento ou entupimento fora do horário comercial em Curitiba? A Água Fácil trabalha com plantão sob consulta, sede na CIC e WhatsApp (41) 98517-1966.',
    category: 'Outras pessoas pesquisaram',
    date: '2026-12-09',
    image: encanador24hImage,
    imageAlt: 'Encanador consertando vazamento em tubulação embaixo de pia durante atendimento de plantão',
    intro: [
      'Vazamento não escolhe horário: registro que estoura à noite, vaso que transborda no fim de semana e pia que entope antes de receber visita são situações comuns em Curitiba. Por isso muita gente pesquisa "encanador 24h" — e é importante entender como esse plantão funciona na prática.',
      'A Água Fácil atende de segunda a sábado e mantém plantões sob consulta, inclusive atendimento 24 horas sob consulta, conforme a disponibilidade da equipe e a urgência do caso. A sede fica na Rua Luiz Maltaca, 36, na CIC, e o contato direto é pelo WhatsApp (41) 98517-1966 ou pela central (41) 3345-1194.',
    ],
    sections: [
      {
        heading: 'O que fazer nos primeiros minutos de uma urgência',
        paragraphs: [
          'Se a água não para de sair, feche o registro geral do imóvel imediatamente — ele costuma ficar próximo ao relógio da Sanepar ou na entrada do banheiro/cozinha. Em apartamento, feche o registro do banheiro ou da cozinha afetada e avise a portaria se houver risco de atingir o vizinho de baixo.',
          'Com a água contida, envie foto ou vídeo pelo WhatsApp mostrando o ponto do problema. Essa avaliação prévia ajuda a diferenciar reparo de encanamento (vazamento, registro, torneira) de desentupimento (pia, vaso, ralo, esgoto) e a orientar o próximo passo antes da visita.',
        ],
      },
      {
        heading: 'Serviços de encanador atendidos no plantão',
        paragraphs: ['O plantão cobre os reparos hidráulicos mais urgentes do dia a dia residencial, comercial e predial:'],
        bullets: [
          'Conserto de vazamentos em tubulações, torneiras e registros',
          'Troca e manutenção de torneiras, registros de gaveta e pressão',
          'Reparo de válvulas Hydra e caixas de descarga',
          'Desentupimento emergencial de pias, vasos e ralos',
          'Substituição de canos quebrados e instalação de louças e metais',
          'Inspeção preventiva para localizar a origem do vazamento',
        ],
      },
      {
        heading: 'Como funciona o orçamento fora do horário comercial',
        paragraphs: [
          'Você informa o bairro, a rua e o que mudou no uso da água: pressão que caiu, conta que subiu, mancha de umidade nova ou água retornando. A equipe confirma a disponibilidade do plantão e informa o valor e o procedimento antes de executar o serviço — sem taxa oculta.',
          'O pagamento é realizado após a conclusão e a validação do serviço no local, por PIX, cartão de débito ou crédito. Se o problema não for urgente, a própria equipe orienta agendar em horário comercial, quando a agenda é mais ampla.',
        ],
      },
      {
        heading: 'Área de atendimento do plantão',
        paragraphs: [
          'A base na CIC facilita o deslocamento para a zona oeste e sul da capital — no Pinheirinho, no Portão, no Novo Mundo, no Sítio Cercado e no Tatuquara, por exemplo — e o atendimento alcança os 75 bairros de Curitiba e cidades da Região Metropolitana mediante consulta.',
          'Para agilizar, já deixe separados: endereço completo com referência, foto do ponto do vazamento ou entupimento e informação sobre onde fica o registro geral do imóvel.',
        ],
      },
    ],
    faq: [
      { question: 'O atendimento é realmente 24 horas?', answer: 'A Água Fácil trabalha de segunda a sábado e com plantões sob consulta, incluindo atendimento 24 horas sob consulta conforme disponibilidade da equipe e urgência. Confirme pelo WhatsApp (41) 98517-1966.' },
      { question: 'O que faço primeiro em caso de vazamento urgente?', answer: 'Feche o registro geral do imóvel, geralmente próximo ao relógio da Sanepar ou na entrada do banheiro/cozinha, e em seguida chame a equipe pelo WhatsApp com foto do problema.' },
      { question: 'Quais serviços o encanador faz no plantão?', answer: 'Reparo de vazamentos, troca de torneiras e registros, válvulas de descarga, desentupimento emergencial de pias, vasos e ralos, substituição de canos e instalação de louças e metais sanitários.' },
      { question: 'Como pago pelo serviço?', answer: 'Após a conclusão e a validação do serviço no local, por PIX, cartão de débito ou crédito. O valor e o procedimento são informados antes da execução.' },
    ],
    related: [
      { label: 'Caça vazamentos e reparos', href: '/servicos/reparo-vazamentos' },
      { label: 'Troca de torneiras e registros', href: '/servicos/troca-torneiras-registros' },
      { label: 'Desentupidora perto de mim em Curitiba', href: '/blog/desentupidora-perto-de-mim-em-curitiba' },
      { label: 'Contato e orçamento', href: '/contato' },
    ],
  },
  {
    slug: 'pia-de-cozinha-entupida-o-que-fazer',
    title: 'Pia de Cozinha Entupida: o que Fazer e Quando Chamar Desentupidora',
    h1: 'Pia de cozinha entupida: o que fazer',
    description: 'Água parada na pia da cozinha? Entenda as causas, o que tentar em casa com segurança e quando chamar a Água Fácil em Curitiba pelo WhatsApp (41) 98517-1966.',
    category: 'Blog',
    date: '2026-12-09',
    image: piaCozinhaImage,
    imageAlt: 'Técnico desentupindo sifão de pia de cozinha com água acumulada em Curitiba',
    intro: [
      'A pia da cozinha é o entupimento mais comum em Curitiba — e também o que mais volta quando o serviço é feito só pela metade. Gordura de fritura, restos de comida e borra de café vão se acumulando na parede do tubo até fechar a passagem da água.',
      'Neste guia, a Água Fácil Desentupidora, com sede na Rua Luiz Maltaca, 36, na CIC, explica o que você pode tentar em casa com segurança, o que evitar e quais sinais mostram que o problema já está na tubulação ou na caixa de gordura.',
    ],
    sections: [
      {
        heading: 'Por que a pia da cozinha entope',
        paragraphs: [
          'A gordura quente desce líquida pelo ralo, mas esfria e solidifica dentro do sifão e do ramal, formando placas que seguram restos de alimento. Com o tempo, a passagem estreita: a água desce devagar, faz borbulha e, por fim, fica parada com cheiro forte.',
          'Em casas e comércios com caixa de gordura, o entupimento da pia muitas vezes é sintoma da caixa cheia. Limpar só o sifão nesses casos resolve por poucos dias, porque a gordura continua represada logo adiante.',
        ],
      },
      {
        heading: 'O que tentar em casa, com segurança',
        paragraphs: ['Se a água ainda desce, ainda que devagar, algumas medidas simples podem ajudar sem danificar a tubulação:'],
        bullets: [
          'Retire os restos sólidos da cuba e da válvula com luva, sem empurrar para dentro do ralo',
          'Despeje água bem quente aos poucos, para amolecer a gordura do sifão',
          'Use o desentupidor de borracha com a cuba parcialmente cheia, vedando bem a válvula',
          'Se tiver acesso e segurança, desrosqueie o sifão sobre um balde e limpe a gordura acumulada',
          'Evite produtos químicos agressivos: eles podem danificar tubos e anéis de vedação e dificultam o trabalho do técnico depois',
        ],
      },
      {
        heading: 'Quando chamar a desentupidora',
        paragraphs: [
          'Chame atendimento profissional quando a água não desce de jeito nenhum, quando retorna pelo ralo da área de serviço ou do banheiro, quando há cheiro de esgoto persistente ou quando o entupimento volta poucos dias depois da limpeza caseira. Esses sinais indicam obstrução no ramal, na rede principal ou na caixa de gordura.',
          'A Água Fácil faz o desentupimento mecânico com máquinas K-50 e K-500, removendo a gordura e os resíduos da parede do tubo sem quebrar azulejos. Se a origem estiver na caixa de gordura, o serviço inclui raspagem, remoção das placas e desobstrução dos ramais de entrada e saída.',
        ],
      },
      {
        heading: 'Como evitar que entupa de novo',
        paragraphs: [
          'Não despeje óleo de fritura na pia: guarde em garrafa e descarte em ponto de coleta. Use ralinho de proteção na válvula, limpe o sifão periodicamente e, em comércios e condomínios, mantenha a limpeza programada da caixa de gordura.',
          'Se mesmo assim a pia voltar a dar sinais — descida lenta, borbulha, cheiro —, envie foto pelo WhatsApp (41) 98517-1966 informando seu bairro em Curitiba ou na Região Metropolitana. A equipe avalia, informa o valor e o procedimento antes do serviço e o pagamento é feito após a conclusão, por PIX ou cartão.',
        ],
      },
    ],
    faq: [
      { question: 'Água quente desentope a pia da cozinha?', answer: 'Ajuda quando a obstrução é gordura recente no sifão e a água ainda desce devagar. Se a água está totalmente parada ou retorna em outro ralo, o problema está mais adiante na tubulação e pede desentupimento mecânico.' },
      { question: 'Posso usar soda cáustica ou produto químico?', answer: 'Não é o recomendado: produtos agressivos podem danificar tubos e vedações, oferecem risco de queimadura e tornam o atendimento técnico mais difícil. O desentupimento mecânico remove a obstrução sem esse risco.' },
      { question: 'A caixa de gordura pode ser a causa?', answer: 'Sim. Quando a caixa está cheia, a pia desce devagar, borbulha e volta a entupir poucos dias após a limpeza do sifão. Nesses casos é preciso limpar a caixa e desobstruir entrada e saída.' },
      { question: 'Como peço o desentupimento da pia em Curitiba?', answer: 'Pelo WhatsApp (41) 98517-1966 ou pela central (41) 3345-1194, informando bairro e enviando foto se for seguro. A Água Fácil atende os 75 bairros de Curitiba e a Região Metropolitana, com sede na Rua Luiz Maltaca, 36, na CIC.' },
    ],
    related: [
      { label: 'Desentupimento de pia', href: '/servicos/desentupimento-de-pia' },
      { label: 'Limpeza de caixa de gordura', href: '/servicos/desentupimento-caixa-de-gordura' },
      { label: 'Desentupidora perto de mim em Curitiba', href: '/blog/desentupidora-perto-de-mim-em-curitiba' },
      { label: 'Dúvidas frequentes', href: '/duvidas' },
    ],
  },
];
