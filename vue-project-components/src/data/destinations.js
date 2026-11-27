const unsplash = (id, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const destinations = {
  irani: {
    id: 'irani', shortName: 'Irani', name: 'Irani', title: 'Minha cidade é', titleAccent: 'Irani, meu lugar.',
    eyebrow: 'SANTA CATARINA · BRASIL', context: '⌂ Minha cidade atual', location: 'Irani, Santa Catarina', heroNote: 'A CIDADE ONDE EU MORO',
    heroImage: 'https://aguasdooestecatarinense.com.br/uploads/municipios/fotos/27_64ca8bb880246.jpeg',
    heroImageSource: 'https://aguasdooestecatarinense.com.br/4-irani-sc/municipio/', heroImageCredit: 'Águas do Oeste Catarinense',
    description: 'Eu moro em Irani, uma cidade tranquila do interior de Santa Catarina. É daqui que vêm muitas das minhas histórias e lembranças.',
    intro: 'Irani é a cidade onde eu moro e tenho muito carinho. Gosto da tranquilidade daqui e também acho importante conhecer a história que faz parte do lugar.',
    sectionKicker: 'LUGARES DA MINHA CIDADE', placesTitle: 'Lugares que fazem parte de Irani',
    placesIntro: 'Separei alguns lugares que mostram um pouco da história, da cultura e das paisagens da cidade onde eu moro.',
    places: [
      { name: 'Museu Histórico do Contestado', category: 'História', area: 'Sítio Histórico do Contestado', note: 'Memória de Irani', image: 'https://aguasdooestecatarinense.com.br/uploads/municipios/fotos_ponto_turistico/1340220318_Museu_do_Contestado_-_Flavio_de_Melo.JPG', alt: 'Museu Histórico do Contestado, construção de madeira em meio à área verde', description: 'Escolhi o museu porque ele ajuda a entender uma parte importante da história da nossa região. Lá estão reunidos registros e informações sobre o Contestado.', imageSource: 'https://aguasdooestecatarinense.com.br/uploads/municipios/fotos_ponto_turistico/1340220318_Museu_do_Contestado_-_Flavio_de_Melo.JPG', imageCredit: 'Águas do Oeste Catarinense' },
      { name: 'Monumento do Contestado', category: 'História', area: 'Sítio Histórico do Contestado', note: 'Símbolo de Irani', image: 'https://irani.sc.gov.br/uploads-amauc/sites/427/2025/02/475254419_1017764197057132_5966439964565607169_n.jpg', alt: 'Monumento do Contestado em Irani: mãos de cimento sustentando uma cruz', description: 'Esse monumento é um dos símbolos de Irani e lembra a Guerra do Contestado. Acho que conhecer esse lugar ajuda a entender por que essa história é tão importante para a cidade.', imageSource: 'https://turismo.irani.sc.gov.br/post-6873/', imageCredit: 'Portal Municipal de Turismo de Irani' },
      { name: 'Igreja Matriz São João Batista', category: 'Cultura', area: 'Centro', note: 'Um ponto de referência', image: 'https://aguasdooestecatarinense.com.br/uploads/municipios/fotos/51_6418964a297d8.jpeg', alt: 'Fachada contemporânea da Igreja Matriz São João Batista de Irani', description: 'A igreja fica no centro e é um dos pontos de referência da cidade. Gosto de incluí-la no guia porque ela também faz parte do dia a dia de quem vive aqui.', imageSource: 'https://aguasdooestecatarinense.com.br/uploads/municipios/fotos/51_6418964a297d8.jpeg', imageCredit: 'Águas do Oeste Catarinense' },
      { name: 'Prainha e Lago Municipal', category: 'Natureza', area: 'Irani', note: 'Um passeio ao ar livre', image: 'https://aguasdooestecatarinense.com.br/uploads/municipios/fotos_ponto_turistico/13_1_641897a6cb5d5.jpeg', alt: 'Lago Municipal de Irani cercado por vegetação', description: 'A Prainha é uma opção para curtir a natureza e passar um tempo ao ar livre sem sair de Irani. É um dos lugares que eu lembraria de recomendar para quem quer conhecer a cidade.', imageSource: 'https://aguasdooestecatarinense.com.br/4-irani-sc/turismo/pontos-turisticos/32-prainha-lago-municipal', imageCredit: 'Águas do Oeste Catarinense' },
    ],
  },
  nyc: {
    id: 'nyc', shortName: 'Nova York', name: 'Nova York', title: 'Um lugar que eu', titleAccent: 'ainda quero conhecer.',
    eyebrow: 'ESTADOS UNIDOS · AMÉRICA DO NORTE', context: '✧ Um destino dos meus sonhos', location: 'Nova York, Estados Unidos', heroNote: 'UM DOS MEUS DESTINOS DOS SONHOS',
    heroImage: unsplash('photo-1496442226666-8d4d0e62e6e9'),
    description: 'Nova York é um dos lugares que eu mais sonho conhecer. Tenho curiosidade de ver de perto os cenários que conheço dos filmes e sentir o ritmo da cidade.',
    intro: 'Quando penso em Nova York, imagino as luzes da Times Square, os passeios pelo Central Park e a vista da cidade a partir das pontes. É um destino que espero conhecer um dia.',
    sectionKicker: 'MEU ROTEIRO DOS SONHOS', placesTitle: 'Lugares que quero conhecer',
    placesIntro: 'Escolhi alguns pontos turísticos que me chamam atenção e que eu gostaria de visitar quando conhecer Nova York.',
    places: [
      { name: 'Central Park', category: 'Natureza', area: 'Manhattan', note: 'Um parque que quero conhecer', image: 'https://d2wsrtli9cxkek.cloudfront.net/media/images/160-Years-of-Central-Park-A-Brief-History.jpg?auto=compress%2Cformat&crop=focalpoint&fit=crop&fp-x=0.4954&fp-y=0.6306&h=767.44186046512&q=80&w=1650&s=77eec8c0bbcca1177c986f4ed71845b9', alt: 'Vista aérea do Central Park cercado pelos edifícios', description: 'Quero passear pelo Central Park e conhecer esse enorme espaço verde no meio de Manhattan. Imagino que seja um lugar ótimo para descansar um pouco da correria da cidade.' },
      { name: 'Times Square', category: 'Pontos turísticos', area: 'Midtown Manhattan', note: 'As luzes da cidade', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/New_york_times_square-terabass.jpg/960px-New_york_times_square-terabass.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail', alt: 'Painéis luminosos e movimento nas ruas de Nova York', description: 'É um dos primeiros lugares que me vêm à cabeça quando penso em Nova York. Quero ver de perto os telões, os teatros e todo aquele movimento.' },
      { name: 'Brooklyn Bridge', category: 'Pontos turísticos', area: 'Manhattan · Brooklyn', note: 'Uma caminhada que quero fazer', image: unsplash('photo-1452796651103-7c07fca7a2c1'), alt: 'Torres de pedra e cabos da Brooklyn Bridge diante do skyline de Manhattan', description: 'Tenho vontade de atravessar a ponte a pé e aproveitar a vista do rio e dos prédios de Manhattan. Com certeza levaria a câmera para registrar o passeio.' },
      { name: 'Empire State Building', category: 'Pontos turísticos', area: 'Midtown Manhattan', note: 'Vista do alto da cidade', image: unsplash('photo-1768295984005-b24f24679c3f'), alt: 'Empire State Building iluminado pelo sol do fim da tarde entre os prédios de Manhattan', description: 'Quero conhecer o Empire State Building e ver Nova York lá de cima. É um dos prédios mais famosos da cidade e imagino que a vista do observatório seja inesquecível.' },
    ],
  },
  italia: {
    id: 'italia', shortName: 'Itália', name: 'a Itália', title: 'Outro lugar que', titleAccent: 'sonho conhecer.',
    eyebrow: 'EUROPA · UM SONHO ITALIANO', context: '✧ Um destino dos meus sonhos', location: 'Itália, Europa', heroNote: 'UM DESTINO QUE ESTÁ NA MINHA LISTA',
    heroImage: unsplash('photo-1516483638261-f4dbaf036963'),
    description: 'A Itália está na minha lista de viagens dos sonhos também por causa da minha descendência italiana. Quero conhecer de perto um pouco da história e da cultura que fazem parte das minhas raízes.',
    intro: 'Tenho descendência italiana, e isso aumentou ainda mais a minha vontade de conhecer o país. Quero ver o Coliseu em Roma, passear pelos canais de Veneza e caminhar pelas ruas de Florença.',
    sectionKicker: 'MEU ROTEIRO DOS SONHOS', placesTitle: 'Lugares que quero conhecer',
    placesIntro: 'Estes são alguns dos lugares da Itália que mais despertam a minha curiosidade e que eu gostaria de incluir numa viagem.',
    places: [
      { name: 'Coliseu de Roma', category: 'História', area: 'Roma, Lácio', note: 'Quero ver de perto', image: unsplash('photo-1552832230-c0197dd311b5'), alt: 'Coliseu de Roma sob a luz do fim de tarde', description: 'Tenho muita vontade de conhecer o Coliseu e imaginar como era a vida na Roma Antiga. É um daqueles monumentos que sempre quis ver pessoalmente.' },
      { name: 'Canais de Veneza', category: 'Pontos turísticos', area: 'Veneza, Vêneto', note: 'Um passeio dos sonhos', image: unsplash('photo-1514890547357-a9ee288728e0'), alt: 'Canal veneziano com gôndolas e edifícios coloridos', description: 'Quero passear pelas ruas e pontes de Veneza e ver de perto os canais e as gôndolas. As fotos da cidade já são lindas, mas imagino que pessoalmente seja ainda mais especial.' },
      { name: 'Costa Amalfitana', category: 'Natureza', area: 'Campânia', note: 'Paisagens que quero ver', image: unsplash('photo-1533587851505-d119e13fa0d7'), alt: 'Casas coloridas construídas sobre uma encosta costeira', description: 'A Costa Amalfitana me chama atenção pelas casas coloridas junto ao mar. Seria incrível conhecer esses vilarejos e aproveitar a paisagem com calma.' },
      { name: 'Florença e a arte', category: 'Cultura', area: 'Florença, Toscana', note: 'Arte e arquitetura', image: unsplash('photo-1579127208280-ee7baf6d9270'), alt: 'Fachada de mármore colorido da Catedral de Santa Maria del Fiore em Florença', description: 'Eu gostaria de caminhar pelo centro de Florença, conhecer a catedral e visitar os museus. Tenho curiosidade de ver de perto tanta arte e arquitetura renascentista.' },
    ],
  },
}

