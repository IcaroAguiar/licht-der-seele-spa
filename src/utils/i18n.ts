export const languages = {
  'pt-br': 'Português (BR)',
  'pt-pt': 'Português (PT)',
  'de-ch': 'Deutsch (CH)',
  'en': 'English'
} as const;

export type Locale = keyof typeof languages;

export const defaultLocale: Locale = 'pt-br';

export const BRAND_NAME = "Daiane Holistique";

export const translations = {
  'pt-br': {
    seo: {
      title: "Daiane Holistique | Rituais e Bem-Estar Holístico",
      description: "Apoio holístico e ferramentas tangíveis para integrar o autocuidado à sua rotina diária no coração de Zurique e online."
    },
    nav: {
      therapies: "Terapias",
      products: "Produtos",
      about: "Sobre",
      book: "Reservar",
      home: "Home",
      shop: "Loja",
      terms: "Termos de Uso",
      privacy: "Privacidade",
      contact: "Contato",
      faq: "FAQ",
      copyright: "© 2026 Daiane Holistique. Todos os direitos reservados."
    },
    hero: {
      tagline: "Holismo Moderno",
      location: "Zurique, CH",
      h1_start: "Rituais para cuidar da ",
      h1_highlight: "sua energia",
      description: "Apoio holístico e ferramentas tangíveis para integrar o autocuidado à sua rotina diária.",
      description_mobile: "Holismo luminoso para o seu bem-estar profundo.",
      book_btn: "Agendar sessão",
      book_btn_mobile: "Agendar Ritual",
      products_btn: "Ver produtos",
      view_boutique: "Ver Boutique Completa"
    },
    promise: {
      quote: "Acreditamos que a clareza mental e a paz espiritual não são destinos, mas rituais diários de intenção e presença."
    },
    store: {
      tagline: "A Loja",
      title: "Ferramentas de Intenção",
      view_all: "Ver coleção completa",
      page_title: "Coleção completa",
      page_desc: "Sabonetes artesanais e combos para levar o ritual de cuidado para o seu dia a dia.",
      page_cta: "Falar com a Daiane",
      sabonetes: {
        title: "Sabonetes Energéticos",
        desc: "Feitos à mão com óleos essenciais e ervas específicas para limpeza áurica e proteção energética.",
        badge: "Limpeza"
      },
      combo: {
        title: "Combo 4 Sabonetes",
        desc: "Quatro sabonetes energéticos à escolha com desconto especial. Presente perfeito — para você ou para presentear.",
        badge: "MAIS PEDIDO"
      },
      banhos: { title: "Banhos de Ervas", desc: "Misturas ancestrais para infusão." },
      oleos: { title: "Óleos Essenciais", desc: "Blends exclusivos para meditação e foco.", badge: "Foco" },
      kits: { title: "Kits de Ritual", desc: "Experiências completas de cura." },
      ebooks: { title: "E-books & Guias", desc: "Conhecimento para sua jornada." }
    },
    services: {
      tagline: "Experiências",
      title: "Terapias que elevam a alma",
      desc_desktop: "Sessões individuais focadas no equilíbrio energético e autoconhecimento profundo.",
      desc_mobile: "Práticas ancestrais para o homem moderno.",
      book_btn: "Agendar Consultoria",
      radionica: {
        title: "Mesa Radiônica",
        desc: "Sessão individual conduzida com a mesa radiônica, personalizada de acordo com as necessidades do seu momento.",
        price: "CHF 150",
        duration: "1h45 a 2h30",
        badge: "Energia",
        image_alt: "Pêndulo sobre uma mesa radiônica durante uma sessão."
      }
    },
    local: {
      tagline: "Onde nos encontrar",
      title: "Onde nos encontrar",
      online_titulo: "Atendimento online",
      online: "Disponível para qualquer localidade via videochamada",
      domicilio_titulo: "Atendimento em domicílio",
      domicilio: "Possível mediante taxa de deslocamento de acordo com a localização (combinar previamente com a Daiane)"
    },
    founder: {
      tagline: "A Alma por trás",
      title: "Nossa Missão em Zurique",
      page_title: "Nossa Missão em Zurique",
      page_desc: "Conheça Daiane e a missão da Daiane Holistique no nosso refúgio de bem-estar holístico em Zurique.",
      desc1: "Daiane Holistique nasceu do desejo de criar uma ponte entre a espiritualidade ancestral e a vida contemporânea acelerada.",
      desc2: "Em nosso refúgio em Zurique, selecionamos cada erva, cada óleo e cada técnica para garantir que sua jornada de cura seja tão luxuosa quanto eficaz. Não buscamos curas rápidas, mas transformações sustentáveis.",
      page_extra: "Com raízes na espiritualidade brasileira e uma vida construída na Suíça, Daiane une acolhimento, sabedoria ancestral e cuidado contemporâneo em cada sessão.",
      badge: "Fundado em Zurique por Daiane, uma jornada de volta à essência.",
      link: "Conheça minha história",
      page_cta: "Agendar uma conversa"
    },
    journey: {
      title: "Sua Jornada de Cuidado",
      subtitle: "Simplicidade e intenção em cada passo.",
      step1: {
        title: "Agende seu tempo",
        desc: "Escolha a terapia que mais ressoa com seu momento atual através do nosso sistema online."
      },
      step2: {
        title: "Receba o Cuidado",
        desc: "Uma sessão personalizada, seja presencial ou online, focada inteiramente na sua energia."
      },
      step3: {
        title: "Ritualize em casa",
        desc: "Mantenha a vibração com nossos produtos exclusivos e orientações pós-sessão."
      }
    },
    testimonials: {
      title: "O que dizem sobre nós",
      subtitle: "Histórias reais de quem se permitiu pausar.",
      items: [
        { quote: "Os sabonetes energéticos são um ritual sagrado para mim agora. A qualidade das ervas é visível em cada detalhe." }
      ]
    },
    cta: {
      title: "Inicie sua jornada de clareza",
      desc_desktop: "Estamos prontos para acolher você e sua energia. Reserve seu espaço de cura hoje mesmo.",
      desc_mobile: "Permita-se um momento de pausa autêntica no coração de Zurique.",
      btn: "Agendar Agora",
      footer_desc: "Harmonizando espaços e almas através de rituais conscientes."
    },
    checkout: {
      title: "Iniciar minha jornada com a Daiane",
      description: "Preencha abaixo para entrar em contato. A Daiane responde dentro de 24 horas para combinar os detalhes da sua sessão.",
      form_name: "Nome completo",
      form_name_ph: "Seu nome",
      form_contact: "WhatsApp ou e-mail",
      form_contact_ph: "Para a Daiane entrar em contato e confirmar",
      form_subject: "O que você está buscando?",
      form_subjects: ["Mesa Radiônica", "Produtos", "Tenho dúvidas, quero conversar"],
      form_preference: "Preferência de atendimento",
      form_preferences: ["Online", "Em domicílio", "Sem preferência"],
      form_message: "Mensagem (opcional)",
      form_message_ph: "Conte um pouco sobre o que você está vivendo ou o que busca no atendimento",
      submit_btn: "Enviar minha solicitação",
      back_btn: "Voltar"
    },
    success: {
      title: "Recebido com carinho",
      description: "A Daiane entrará em contato em até 24 horas pelo canal que você informou.",
      card_title: "Sua solicitação",
      ritual: "Interesse",
      ritual_val: "Solicitação de contato",
      therapist: "Terapeuta",
      therapist_val: "Daiane",
      datetime: "Prazo de resposta",
      datetime_val: "Até 24 horas",
      location: "Local",
      location_val: "A combinar com a Daiane",
      prep_title: "Preparando seu Espaço Interno",
      step1_title: "Hidrate-se",
      step1_desc: "Beba água pura e fresca antes da nossa sessão.",
      step2_title: "Silêncio",
      step2_desc: "Escolha um local tranquilo, sereno e sem interrupções.",
      step3_title: "Intenção",
      step3_desc: "Reserve 5 minutos antes para respirar e definir sua intenção.",
      back_home: "Voltar para Home",
      dashboard: "Acessar meu Dashboard"
    }
  },
  'pt-pt': {
    seo: {
      title: "Daiane Holistique | Rituais e Bem-Estar Holístico",
      description: "Apoio holístico e ferramentas tangíveis para integrar o autocuidado na sua rotina diária no coração de Zurique e online."
    },
    nav: {
      therapies: "Terapias",
      products: "Produtos",
      about: "Sobre",
      book: "Agendar",
      home: "Home",
      shop: "Loja",
      terms: "Termos de Utilização",
      privacy: "Privacidade",
      contact: "Contacto",
      faq: "FAQ",
      copyright: "© 2026 Daiane Holistique. Todos os direitos reservados."
    },
    hero: {
      tagline: "Holismo Moderno",
      location: "Zurique, CH",
      h1_start: "Rituais para cuidar da ",
      h1_highlight: "sua energia",
      description: "Apoio holístico e ferramentas tangíveis para integrar o autocuidado na sua rotina diária.",
      description_mobile: "Holismo luminoso para o seu bem-estar profundo.",
      book_btn: "Agendar sessão",
      book_btn_mobile: "Agendar Ritual",
      products_btn: "Ver produtos",
      view_boutique: "Ver Boutique Completa"
    },
    promise: {
      quote: "Acreditamos que a clareza mental e a paz espiritual não são destinos, mas sim rituais diários de intenção e presença."
    },
    store: {
      tagline: "A Loja",
      title: "Ferramentas de Intenção",
      view_all: "Ver coleção completa",
      page_title: "Coleção completa",
      page_desc: "Sabonetes artesanais e combos para integrar o ritual de cuidado no seu dia a dia.",
      page_cta: "Falar com a Daiane",
      sabonetes: {
        title: "Sabonetes Energéticos",
        desc: "Feitos à mão com óleos essenciais e ervas específicas para limpeza áurica e proteção energética.",
        badge: "Limpeza"
      },
      combo: {
        title: "Combo 4 Sabonetes",
        desc: "Quatro sabonetes energéticos à escolha com desconto especial. Presente perfeito — para si ou para oferecer.",
        badge: "MAIS PEDIDO"
      },
      banhos: { title: "Banhos de Ervas", desc: "Misturas ancestrais para infusão." },
      oleos: { title: "Óleos Essenciais", desc: "Blends exclusivos para meditação e foco.", badge: "Foco" },
      kits: { title: "Kits de Ritual", desc: "Experiências completas de cura." },
      ebooks: { title: "E-books & Guias", desc: "Conhecimento para a sua jornada." }
    },
    services: {
      tagline: "Experiências",
      title: "Terapias que elevam a alma",
      desc_desktop: "Sessões individuais focadas no equilíbrio energético e autoconhecimento profundo.",
      desc_mobile: "Práticas ancestrais para o homem moderno.",
      book_btn: "Agendar Consulta",
      radionica: {
        title: "Mesa Radiônica",
        desc: "Sessão individual conduzida com a mesa radiônica, personalizada de acordo com as necessidades do seu momento.",
        price: "CHF 150",
        duration: "1h45 a 2h30",
        badge: "Energia",
        image_alt: "Pêndulo sobre uma mesa radiônica durante uma sessão."
      }
    },
    local: {
      tagline: "Onde nos encontrar",
      title: "Onde nos encontrar",
      online_titulo: "Atendimento online",
      online: "Disponível para qualquer localidade via videochamada",
      domicilio_titulo: "Atendimento em domicílio",
      domicilio: "Possível mediante taxa de deslocação de acordo com a localização (combinar previamente com a Daiane)"
    },
    founder: {
      tagline: "A Alma por trás",
      title: "Nossa Missão em Zurique",
      page_title: "Nossa Missão em Zurique",
      page_desc: "Conheça Daiane e a missão da Daiane Holistique no nosso refúgio de bem-estar holístico em Zurique.",
      desc1: "Daiane Holistique nasceu do desejo de criar uma ponte entre a espiritualidade ancestral e a vida contemporânea acelerada.",
      desc2: "No nosso refúgio em Zurique, selecionamos cada erva, cada óleo e cada técnica para garantir que a sua jornada de cura seja tão luxuosa quanto eficaz. Não buscamos curas rápidas, mas transformações sustentáveis.",
      page_extra: "Com raízes na espiritualidade brasileira e uma vida construída na Suíça, a Daiane une acolhimento, sabedoria ancestral e cuidado contemporâneo em cada sessão.",
      badge: "Fundado em Zurique por Daiane, uma jornada de volta à essência.",
      link: "Conheça a minha história",
      page_cta: "Agendar uma conversa"
    },
    journey: {
      title: "Sua Jornada de Cuidado",
      subtitle: "Simplicidade e intenção em cada passo.",
      step1: {
        title: "Agende o seu tempo",
        desc: "Escolha a terapia que mais ressoa com o seu momento atual através do nosso sistema online."
      },
      step2: {
        title: "Receba o Cuidado",
        desc: "Uma sessão personalizada, seja presencial ou online, focada inteiramente na sua energia."
      },
      step3: {
        title: "Ritualize em casa",
        desc: "Mantenha a vibração com os nossos produtos exclusivos e orientações pós-sessão."
      }
    },
    testimonials: {
      title: "O que dizem sobre nós",
      subtitle: "Histórias reais de quem se permitiu uma pausa.",
      items: [
        { quote: "Os sabonetes energéticos são um ritual sagrado para mim agora. A qualidade das ervas é visível em cada detalhe." }
      ]
    },
    cta: {
      title: "Inicie a sua jornada de clareza",
      desc_desktop: "Estamos prontos para acolher a si e à sua energia. Reserve o seu espaço de cura hoje mesmo.",
      desc_mobile: "Permita-se um momento de pausa autêntica no coração de Zurique.",
      btn: "Agendar Agora",
      footer_desc: "Harmonizando espaços e almas através de rituais conscientes."
    },
    checkout: {
      title: "Iniciar a minha jornada com a Daiane",
      description: "Preencha abaixo para entrar em contacto. A Daiane responde dentro de 24 horas para combinar os detalhes da sua sessão.",
      form_name: "Nome completo",
      form_name_ph: "O seu nome",
      form_contact: "WhatsApp ou e-mail",
      form_contact_ph: "Para a Daiane entrar em contacto e confirmar",
      form_subject: "O que está à procura?",
      form_subjects: ["Mesa Radiônica", "Produtos", "Tenho dúvidas, quero conversar"],
      form_preference: "Preferência de atendimento",
      form_preferences: ["Online", "Em domicílio", "Sem preferência"],
      form_message: "Mensagem (opcional)",
      form_message_ph: "Conte um pouco sobre o que está a viver ou o que procura no atendimento",
      submit_btn: "Enviar a minha solicitação",
      back_btn: "Voltar"
    },
    success: {
      title: "Recebido com carinho",
      description: "A Daiane entrará em contacto em até 24 horas pelo canal que indicou.",
      card_title: "A sua solicitação",
      ritual: "Interesse",
      ritual_val: "Solicitação de contacto",
      therapist: "Terapeuta",
      therapist_val: "Daiane",
      datetime: "Prazo de resposta",
      datetime_val: "Até 24 horas",
      location: "Local",
      location_val: "A combinar com a Daiane",
      prep_title: "Preparando o seu Espaço Interno",
      step1_title: "Hidrate-se",
      step1_desc: "Beba água pura e fresca antes da nossa sessão.",
      step2_title: "Silêncio",
      step2_desc: "Escolha um local tranquilo, sereno e sem interrupções.",
      step3_title: "Intenção",
      step3_desc: "Reserve 5 minutos antes para respirar e definir a sua intenção.",
      back_home: "Voltar para Home",
      dashboard: "Aceder ao meu Dashboard"
    }
  },
  'de-ch': {
    seo: {
      title: "Daiane Holistique | Rituale & ganzheitliches Wohlbefinden",
      description: "Ganzheitliche Begleitung und greifbare Werkzeuge zur Integration der Selbstfürsorge in Ihren Alltag im Herzen von Zürich und online."
    },
    nav: {
      therapies: "Therapien",
      products: "Produkte",
      about: "Über uns",
      book: "Buchen",
      home: "Home",
      shop: "Shop",
      terms: "Nutzungsbedingungen",
      privacy: "Datenschutz",
      contact: "Kontakt",
      faq: "FAQ",
      copyright: "© 2026 Daiane Holistique. Alle Rechte vorbehalten."
    },
    hero: {
      tagline: "Ganzheitliche Pflege",
      location: "Zürich, CH",
      h1_start: "Rituale zur Pflege ",
      h1_highlight: "Ihrer Energie",
      description: "Ganzheitliche Begleitung und greifbare Werkzeuge zur Integration der Selbstfürsorge in Ihren Alltag.",
      description_mobile: "Lichtvoller Holismus für Ihr tiefes Wohlbefinden.",
      book_btn: "Sitzung buchen",
      book_btn_mobile: "Ritual buchen",
      products_btn: "Produkte ansehen",
      view_boutique: "Ganze Boutique ansehen"
    },
    promise: {
      quote: "Wir glauben, dass mentale Klarheit und spiritueller Frieden keine Ziele sind, sondern tägliche Rituale der Absicht und Präsenz."
    },
    store: {
      tagline: "Der Shop",
      title: "Werkzeuge der Absicht",
      view_all: "Vollständige Kollektion ansehen",
      page_title: "Vollständige Kollektion",
      page_desc: "Handgemachte Seifen und Sets für Ihr tägliches Ritual der Selbstfürsorge.",
      page_cta: "Daiane kontaktieren",
      sabonetes: {
        title: "Energetische Seifen",
        desc: "Handgemacht mit ätherischen Ölen und spezifischen Kräutern für aurische Reinigung und energetischen Schutz.",
        badge: "Reinigung"
      },
      combo: {
        title: "Set 4 Seifen",
        desc: "Vier energetische Seifen nach Wahl mit Sonder rabatt. Perfektes Geschenk — für sich selbst oder zum Verschenken.",
        badge: "AM BELIEBTESTEN"
      },
      banhos: { title: "Kräuterbäder", desc: "Traditionelle Mischungen zum Aufgiessen." },
      oleos: { title: "Ätherische Öle", desc: "Exklusive Blends für Meditation und Fokus.", badge: "Fokus" },
      kits: { title: "Ritual-Sets", desc: "Vollständige Heilungserlebnisse." },
      ebooks: { title: "E-Books & Ratgeber", desc: "Wissen für Ihre Reise." }
    },
    services: {
      tagline: "Erlebnisse",
      title: "Therapien, die die Seele erheben",
      desc_desktop: "Einzelsitzungen mit Fokus auf energetisches Gleichgewicht und tiefe Selbsterkenntnis.",
      desc_mobile: "Traditionelle Praktiken für den modernen Menschen.",
      book_btn: "Beratung buchen",
      radionica: {
        title: "Radionischer Tisch",
        desc: "Individuelle Sitzung mit dem radionischen Tisch, abgestimmt auf die Bedürfnisse Ihres aktuellen Lebensmoments.",
        price: "CHF 150",
        duration: "1 Std. 45–2 Std. 30",
        badge: "Energie",
        image_alt: "Pendel über einem radionischen Tisch während einer Sitzung."
      }
    },
    local: {
      tagline: "Wo Sie uns finden",
      title: "Wo Sie uns finden",
      online_titulo: "Online-Beratung",
      online: "Verfügbar für jeden Ort per Videoanruf",
      domicilio_titulo: "Hausbesuch",
      domicilio: "Möglich gegen Fahrtkostenpauschale je nach Wohnort (vorher mit Daiane vereinbaren)"
    },
    founder: {
      tagline: "Die Seele dahinter",
      title: "Unsere Mission in Zürich",
      page_title: "Unsere Mission in Zürich",
      page_desc: "Lernen Sie Daiane kennen und die Mission von Daiane Holistique in unserem ganzheitlichen Wohlfühlrefugium in Zürich.",
      desc1: "Daiane Holistique entstand aus dem Wunsch, eine Brücke zwischen traditioneller Spiritualität und dem beschleunigten modernen Leben zu schlagen.",
      desc2: "In unserer Oase in Zürich wählen wir jedes Kraut, jedes Öl und jede Technik sorgfältig aus, um sicherzustellen, dass Ihre Heilungsreise ebenso luxuriös wie wirksam ist. Wir suchen keine schnellen Heilungen, sondern nachhaltige Veränderungen.",
      page_extra: "Mit Wurzeln in brasilianischer Spiritualität und einem Leben in der Schweiz verbindet Daiane Geborgenheit, ancestrale Weisheit und zeitgemässe Fürsorge in jeder Sitzung.",
      badge: "Gegründet in Zürich von Daiane, eine Reise zurück zur Essenz.",
      link: "Lernen Sie meine Geschichte kennen",
      page_cta: "Gespräch vereinbaren"
    },
    journey: {
      title: "Ihre Pflege-Reise",
      subtitle: "Einfachheit und Absicht bei jedem Schritt.",
      step1: {
        title: "Buchen Sie Ihre Zeit",
        desc: "Wählen Sie über unser Online-System die Therapie, die am besten zu Ihrem aktuellen Zustand passt."
      },
      step2: {
        title: "Erhalten Sie Zuwendung",
        desc: "Eine massgeschneiderte Sitzung, entweder persönlich oder online, ganz auf Ihre Energie ausgerichtet."
      },
      step3: {
        title: "Zuhause ritualisieren",
        desc: "Halten Sie die Schwingung hoch mit unseren exklusiven Produkten und Empfehlungen nach der Sitzung."
      }
    },
    testimonials: {
      title: "Was Kundinnen sagen",
      subtitle: "Echte Geschichten von Menschen, die innegehalten haben.",
      items: [
        { quote: "Die energetischen Seifen sind jetzt ein heiliges Ritual für mich. Die Qualität der Kräuter ist in jedem Detail spürbar." }
      ]
    },
    cta: {
      title: "Beginnen Sie Ihre Reise zur Klarheit",
      desc_desktop: "Wir sind bereit, Sie und Ihre Energie willkommen zu heissen. Reservieren Sie noch heute Ihren Heilungsraum.",
      desc_mobile: "Gönnen Sie sich einen Moment echter Pause im Herzen von Zürich.",
      btn: "Jetzt buchen",
      footer_desc: "Räume und Seelen durch bewusste Rituale harmonisieren."
    },
    checkout: {
      title: "Meine Reise mit Daiane beginnen",
      description: "Füllen Sie das Formular aus, um Kontakt aufzunehmen. Daiane antwortet innerhalb von 24 Stunden, um die Details Ihrer Sitzung zu klären.",
      form_name: "Vollständiger Name",
      form_name_ph: "Ihr Name",
      form_contact: "WhatsApp oder E-Mail",
      form_contact_ph: "Damit Daiane Sie kontaktieren und bestätigen kann",
      form_subject: "Wonach suchen Sie?",
      form_subjects: ["Radionischer Tisch", "Produkte", "Ich habe Fragen, ich möchte sprechen"],
      form_preference: "Bevorzugte Beratung",
      form_preferences: ["Online", "Hausbesuch", "Keine Präferenz"],
      form_message: "Nachricht (optional)",
      form_message_ph: "Erzählen Sie kurz, was Sie erleben oder im Beratungsgespräch suchen",
      submit_btn: "Meine Anfrage senden",
      back_btn: "Zurück"
    },
    success: {
      title: "Mit Liebe erhalten",
      description: "Daiane wird sich innerhalb von 24 Stunden über den von Ihnen angegebenen Kanal melden.",
      card_title: "Ihre Anfrage",
      ritual: "Interesse",
      ritual_val: "Kontaktanfrage",
      therapist: "Therapeutin",
      therapist_val: "Daiane",
      datetime: "Antwortzeit",
      datetime_val: "Bis 24 Stunden",
      location: "Ort",
      location_val: "Mit Daiane zu klären",
      prep_title: "Ihren inneren Raum vorbereiten",
      step1_title: "Trinken Sie",
      step1_desc: "Trinken Sie vor unserer Sitzung frisches, reines Wasser.",
      step2_title: "Stille",
      step2_desc: "Wählen Sie einen ruhigen, friedlichen Ort ohne Unterbrechungen.",
      step3_title: "Absicht",
      step3_desc: "Nehmen Sie sich 5 Minuten vorher Zeit zum Atmen und setzen Sie Ihre Absicht.",
      back_home: "Zurück zur Startseite",
      dashboard: "Zu meinem Dashboard"
    }
  },
  'en': {
    seo: {
      title: "Daiane Holistique | Rituals & Holistic Well-being",
      description: "Holistic support and tangible tools to integrate self-care into your daily routine in the heart of Zurich and online."
    },
    nav: {
      therapies: "Therapies",
      products: "Products",
      about: "About",
      book: "Book",
      home: "Home",
      shop: "Shop",
      terms: "Terms of Use",
      privacy: "Privacy Policy",
      contact: "Contact",
      faq: "FAQ",
      copyright: "© 2026 Daiane Holistique. All rights reserved."
    },
    hero: {
      tagline: "Modern Holism",
      location: "Zurich, CH",
      h1_start: "Rituals to care for ",
      h1_highlight: "your energy",
      description: "Holistic support and tangible tools to integrate self-care into your daily routine.",
      description_mobile: "Luminous holism for your deep well-being.",
      book_btn: "Book a session",
      book_btn_mobile: "Book a Ritual",
      products_btn: "View products",
      view_boutique: "View Full Boutique"
    },
    promise: {
      quote: "We believe that mental clarity and spiritual peace are not destinations, but daily rituals of intention and presence."
    },
    store: {
      tagline: "The Shop",
      title: "Tools of Intention",
      view_all: "View full collection",
      page_title: "Full collection",
      page_desc: "Handcrafted soaps and combos to bring your care ritual into everyday life.",
      page_cta: "Talk to Daiane",
      sabonetes: {
        title: "Energetic Soaps",
        desc: "Handcrafted with essential oils and specific herbs for auric cleansing and energetic protection.",
        badge: "Cleansing"
      },
      combo: {
        title: "Combo 4 Soaps",
        desc: "Four energetic soaps of your choice with a special discount. The perfect gift — for yourself or to give.",
        badge: "MOST ORDERED"
      },
      banhos: { title: "Herbal Baths", desc: "Ancestral blends for infusion." },
      oleos: { title: "Essential Oils", desc: "Exclusive blends for meditation and focus.", badge: "Focus" },
      kits: { title: "Ritual Kits", desc: "Complete healing experiences." },
      ebooks: { title: "E-books & Guides", desc: "Knowledge for your journey." }
    },
    services: {
      tagline: "Experiences",
      title: "Therapies that elevate the soul",
      desc_desktop: "Individual sessions focused on energy balance and deep self-knowledge.",
      desc_mobile: "Ancestral practices for the modern human.",
      book_btn: "Book a Consultation",
      radionica: {
        title: "Radionic Table",
        desc: "An individual session using the radionic table, tailored to the needs of your present moment.",
        price: "CHF 150",
        duration: "1h 45m–2h 30m",
        badge: "Energy",
        image_alt: "Pendulum over a radionic table during a session."
      }
    },
    local: {
      tagline: "Where to find us",
      title: "Where to find us",
      online_titulo: "Online attendance",
      online: "Available for any location via video call",
      domicilio_titulo: "Home attendance",
      domicilio: "Possible with a travel fee depending on location (arrange in advance with Daiane)"
    },
    founder: {
      tagline: "The Soul behind",
      title: "Our Mission in Zurich",
      page_title: "Our Mission in Zurich",
      page_desc: "Meet Daiane and discover the mission of Daiane Holistique at our holistic wellness sanctuary in Zurich.",
      desc1: "Daiane Holistique was born from the desire to create a bridge between ancestral spirituality and fast-paced contemporary life.",
      desc2: "In our sanctuary in Zurich, we carefully select each herb, oil, and technique to ensure your healing journey is as luxurious as it is effective. We do not seek quick fixes, but sustainable transformations.",
      page_extra: "Rooted in Brazilian spirituality and a life built in Switzerland, Daiane blends warmth, ancestral wisdom, and contemporary care in every session.",
      badge: "Founded in Zurich by Daiane, a journey back to essence.",
      link: "Learn my story",
      page_cta: "Schedule a conversation"
    },
    journey: {
      title: "Your Care Journey",
      subtitle: "Simplicity and intention in every step.",
      step1: {
        title: "Schedule your time",
        desc: "Choose the therapy that resonates most with your current moment through our online system."
      },
      step2: {
        title: "Receive Care",
        desc: "A personalized session, either in-person or online, fully focused on your energy."
      },
      step3: {
        title: "Ritualize at home",
        desc: "Maintain the vibration with our exclusive products and post-session guidance."
      }
    },
    testimonials: {
      title: "What clients say",
      subtitle: "Real stories from those who allowed themselves to pause.",
      items: [
        { quote: "The energetic soaps are a sacred ritual for me now. The quality of the herbs is visible in every detail." }
      ]
    },
    cta: {
      title: "Start your journey to clarity",
      desc_desktop: "We are ready to welcome you and your energy. Reserve your healing space today.",
      desc_mobile: "Allow yourself a moment of authentic pause in the heart of Zurich.",
      btn: "Book Now",
      footer_desc: "Harmonizing spaces and souls through conscious rituals."
    },
    checkout: {
      title: "Start my journey with Daiane",
      description: "Fill out the form below to get in touch. Daiane replies within 24 hours to arrange the details of your session.",
      form_name: "Full name",
      form_name_ph: "Your name",
      form_contact: "WhatsApp or email",
      form_contact_ph: "For Daiane to contact you and confirm",
      form_subject: "What are you looking for?",
      form_subjects: ["Radionic Table", "Products", "I have questions, I'd like to talk"],
      form_preference: "Attendance preference",
      form_preferences: ["Online", "At home", "No preference"],
      form_message: "Message (optional)",
      form_message_ph: "Tell us a bit about what you are experiencing or what you seek in the session",
      submit_btn: "Send my request",
      back_btn: "Back"
    },
    success: {
      title: "Received with care",
      description: "Daiane will contact you within 24 hours through the channel you provided.",
      card_title: "Your request",
      ritual: "Interest",
      ritual_val: "Contact request",
      therapist: "Therapist",
      therapist_val: "Daiane",
      datetime: "Response time",
      datetime_val: "Within 24 hours",
      location: "Location",
      location_val: "To be arranged with Daiane",
      prep_title: "Preparing Your Inner Space",
      step1_title: "Hydrate",
      step1_desc: "Drink pure, fresh water before our session.",
      step2_title: "Silence",
      step2_desc: "Choose a quiet, serene place without interruptions.",
      step3_title: "Intention",
      step3_desc: "Take 5 minutes beforehand to breathe and set your intention.",
      back_home: "Back to Home",
      dashboard: "Access My Dashboard"
    }
  }
} as const;

export function getTranslations(lang: string | undefined) {
  const code = (lang && lang.toLowerCase() in translations ? lang.toLowerCase() : defaultLocale) as Locale;
  return translations[code];
}

export function getLocalePath(path: string, lang: string | undefined) {
  const code = (lang && lang.toLowerCase() in translations ? lang.toLowerCase() : defaultLocale) as Locale;

  // Normalize path
  let cleanPath = path;
  if (!cleanPath.startsWith('/') && !cleanPath.startsWith('#')) {
    cleanPath = '/' + cleanPath;
  }

  if (code === defaultLocale) {
    return cleanPath;
  }

  // If it's a hash, we need to prefix it with the locale path: /locale#hash
  if (cleanPath.startsWith('#')) {
    return `/${code}/${cleanPath}`;
  }

  return `/${code}${cleanPath === '/' ? '' : cleanPath}`;
}
