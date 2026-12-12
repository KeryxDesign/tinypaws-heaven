import type { Locale } from './config';

export interface SiteCopy {
  langLabel: string;
  nav: {
    cats: string;
    how: string;
    happy: string;
    about: string;
    adopt: string;
    menuLabel: string;
    closeLabel: string;
  };
  footer: {
    payoff: string;
    note: string;
    pagesTitle: string;
    contactTitle: string;
    copyright: string;
  };
  meta: {
    home: { title: string; description: string };
    cats: { title: string; description: string };
    how: { title: string; description: string };
    happy: { title: string; description: string };
    about: { title: string; description: string };
    adopt: { title: string; description: string };
    notFound: { title: string; description: string };
  };
  home: {
    kicker: string;
    h1: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    heroCaption: string;
    heroPhotoBadge: string;
    trustbar: Array<{ title: string; text: string }>;
    nora: {
      badge: string;
      h2: string;
      text: string;
      details: string;
      btnPrimary: string;
      btnSecondary: string;
    };
    how: {
      h2: string;
      steps: Array<{ title: string; text: string }>;
      moneyTitle: string;
      moneyP1: string;
      moneyP2: string;
      link: string;
    };
    happy: {
      h2: string;
      subtitle: string;
      cards: Array<{ name: string; text: string; photoKey: string; caption: string }>;
      link: string;
    };
    about: {
      h2: string;
      text: string;
      link: string;
      socialLead: string;
      socialMiddle: string;
      socialEnd: string;
    };
  };
  cats: {
    badge: string;
    h1: string;
    subtitle: string;
    gallery: Array<{ photoKey: string; caption: string }>;
    storyTitle: string;
    storyP1: string;
    storyP2: string;
    personalityTitle: string;
    personality: Array<{ label: string; text: string }>;
    healthTitle: string;
    health: Array<{ label: string; text: string; done: boolean }>;
    compatTitle: string;
    compat: Array<{ label: string; text: string }>;
    ctaTitle: string;
    ctaText: string;
    ctaBtn: string;
    ctaSecondary: string;
  };
  how: {
    h1: string;
    subtitle: string;
    stepsTitle: string;
    steps: Array<{ title: string; text: string }>;
    moneyTitle: string;
    moneyIntro: string;
    weCoverTitle: string;
    weCover: string[];
    youCoverTitle: string;
    youCover: string[];
    moneyClosing: string;
    notDoTitle: string;
    notDo: Array<{ label: string; text: string }>;
    ctaTitle: string;
    ctaBtn: string;
  };
  happy: {
    h1: string;
    subtitle: string;
    stories: Array<{
      name: string;
      badge: string;
      photoKey: string;
      caption: string;
      story: string;
    }>;
    ctaTitle: string;
    ctaText: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  about: {
    h1: string;
    subtitle: string;
    photoCaption: string;
    whyTitle: string;
    whyP1: string;
    whyP2: string;
    oneTitle: string;
    oneText: string;
    noDonationsTitle: string;
    noDonationsText: string;
    contactTitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  adopt: {
    h1: string;
    subtitle: string;
    quickContactLead: string;
    quickContactMid1: string;
    quickContactMid2: string;
    quickContactEnd: string;
    steps: [string, string, string];
    btnNext: string;
    btnBack: string;
    btnSubmit: string;
    sendingLabel: string;
    step1Title: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    contactLabel: string;
    contactHint: string;
    contactPlaceholder: string;
    locationLabel: string;
    locationOptions: [string, string, string];
    locationNote: string;
    householdLabel: string;
    householdOptions: [string, string, string, string];
    kidsAgeLabel: string;
    step2Title: string;
    housingLabel: string;
    housingOptions: [string, string];
    landlordLabel: string;
    landlordOptions: [string, string];
    indoorLabel: string;
    indoorOptions: [string, string, string];
    netsLabel: string;
    netsOptions: [string, string, string];
    otherPetsLabel: string;
    otherPetsOptions: [string, string];
    otherPetsInfoLabel: string;
    hoursLabel: string;
    hoursOptions: [string, string, string];
    step3Title: string;
    whyLabel: string;
    whyPlaceholder: string;
    agreementsTitle: string;
    agreements: [string, string, string];
    privacyNote: string;
    errors: {
      required: string;
      email: string;
      agreements: string;
      technical: string;
    };
    thankYou: {
      h2: string;
      p1: string;
      p2: string;
      backHome: string;
      readHappy: string;
    };
  };
  notFound: {
    kicker: string;
    h1: string;
    text: string;
    linkCats: string;
    linkAdopt: string;
    linkHappy: string;
  };
}

export const copy: Record<Locale, SiteCopy> = {
  en: {
    langLabel: 'English',
    nav: {
      cats: 'Meet Nora',
      how: 'How it works',
      happy: 'Happy Tails',
      about: 'About us',
      adopt: 'Apply to Adopt',
      menuLabel: 'Open menu',
      closeLabel: 'Close menu',
    },
    footer: {
      payoff: 'Foster. Rehome. Repeat.',
      note: 'Two of us in Tirana, Albania. Not a shelter, no donations accepted: we foster one stray kitten at a time until we find the right home.',
      pagesTitle: 'Explore',
      contactTitle: 'Get in touch',
      copyright: '© 2026 Tiny Paws Haven · Tirana, Albania',
    },
    meta: {
      home: {
        title: 'Tiny Paws Haven | Adopt a Rescue Kitten in Tirana',
        description:
          'Two of us in Tirana fostering one stray kitten at a time. Meet Nora, learn how adoption works, and apply in 3 minutes.',
      },
      cats: {
        title: 'Meet Nora | Tiny Paws Haven',
        description:
          'Nora is a black-and-white female kitten rescued in Tirana on December 10, 2026. Read her story, health status, and apply to adopt.',
      },
      how: {
        title: 'How Adoption Works | Tiny Paws Haven',
        description:
          'Simple, personal, and honest from the first message. See all 5 steps and what we cover vs. what you cover before applying.',
      },
      happy: {
        title: 'Happy Tails | Tiny Paws Haven',
        description:
          'Three tiny strays from Tirana, now safe in their forever homes: Mochi, Pashëm (formerly Mushi), and Koko (formerly Cinnamon).',
      },
      about: {
        title: 'About Us | Tiny Paws Haven',
        description:
          'Two people in Tirana, one stray kitten at a time. Foster. Rehome. Repeat.',
      },
      adopt: {
        title: 'Apply to Adopt Nora | Tiny Paws Haven',
        description:
          'Apply to adopt Nora in 2-3 minutes. A few practical questions to start our chat; we reply within 24-48 hours.',
      },
      notFound: {
        title: 'Page Not Found | Tiny Paws Haven',
        description:
          'Looks like a kitten walked across the keyboard. Nora is still waiting for you just one click away.',
      },
    },
    home: {
      kicker: 'Tirana, Albania · Foster. Rehome. Repeat.',
      h1: 'Found in the freezing rain. Ready for your sofa.',
      subtitle:
        'We are two cat lovers in Tirana. We take in one stray kitten at a time in our home in Tirana, get them clean and checked by our vet, and find them the right family. Right now, Nora is waiting for you.',
      ctaPrimary: 'Meet Nora',
      ctaSecondary: 'Apply to Adopt',
      heroCaption: 'Nora, black-and-white kitten rescued in Tirana on December 10, 2026.',
      heroPhotoBadge: '~2 months old · Ready now',
      trustbar: [
        {
          title: 'Raised in our home',
          text: 'One kitten at a time, used to daily life and cuddles.',
        },
        {
          title: 'Vet-checked first',
          text: 'Flea bath, deworming, and a local vet visit before adoption.',
        },
        {
          title: 'Matched with care',
          text: 'No rush, no guesswork. We talk first to make sure it fits.',
        },
      ],
      nora: {
        badge: '~2 months old · Ready for adoption',
        h2: 'Meet Nora',
        text: 'On December 10, 2026, we found Nora (about 2 months old) curled up in the freezing Tirana rain, soaked, dirty, and covered in fleas. Five minutes after we picked her up, she was already purring. She loves cuddles, stayed calm through her first flea bath (rewarded with Churu), and is ready for her new home: deworming is scheduled right before pick-up, while vaccinations are still to be done with your vet.',
        details: 'Female · ~2 months old · Ready now · Tirana / Albania',
        btnPrimary: "Read Nora's full story",
        btnSecondary: 'Apply to adopt Nora',
      },
      how: {
        h2: 'How adoption works (and what you pay for)',
        steps: [
          {
            title: 'Send a short form',
            text: 'Takes 2-3 minutes. Tell us about your home and routine.',
          },
          {
            title: 'Quick chat or video call',
            text: 'We answer within 24-48 hours and talk honestly about Nora.',
          },
          {
            title: 'Pick-up day',
            text: 'Meet in Tirana, or agree on safe travel together before pick-up.',
          },
        ],
        moneyTitle: 'The money part, up front',
        moneyP1:
          'There is no adoption fee, and we never ask for donations. Before adoption, we cover the flea bath, vet check-up, deworming, and the start of the vaccine cycle if our vet recommends it.',
        moneyP2:
          'As her adopter, you cover her remaining vaccine boosters, future spaying, daily care, and travel costs if you live outside Tirana. Clear from day one, zero surprises.',
        link: 'See all 5 steps and details',
      },
      happy: {
        h2: 'Happy Tails',
        subtitle: 'Three tiny strays from Tirana, now safe in their forever homes.',
        cards: [
          {
            name: 'Mochi',
            text: 'Rescued in August 2026 with Animal Rescue Albania (@arsalbania), fostered for 6 weeks, adopted on October 1, 2026. Growing fast and sending happy photo updates.',
            photoKey: 'mochi',
            caption: 'Mochi, safe and growing fast in his new home.',
          },
          {
            name: 'Mushi, now Pashëm',
            text: 'Polite, affectionate, and adopted on July 24, 2026 by a friend who named him Pashëm ("handsome" in Albanian).',
            photoKey: 'pashem',
            caption: 'Pashëm (formerly Mushi), living up to his new name.',
          },
          {
            name: 'Cinnamon, now Koko',
            text: 'Found alone near a bar in Tirana in July 2025, weighing just 600 grams. Adopted over a year ago by an American family.',
            photoKey: 'koko',
            caption: 'Koko (formerly Cinnamon), from 600 grams near a bar in Tirana to a loved family cat.',
          },
        ],
        link: 'Read all Happy Tails',
      },
      about: {
        h2: 'Just two people, one kitten at a time',
        text: 'We are two people living in Tirana. Tiny Paws Haven is not a shelter and we do not collect donations. We foster one kitten in our apartment until we find a home where they truly belong. Want to help? Adopt Nora, or share her page with someone looking for a cat.',
        link: 'More about us',
        socialLead: "Follow Nora's daily updates on ",
        socialMiddle: ' and ',
        socialEnd: '.',
      },
    },
    cats: {
      badge: '~2 months old · Ready for adoption now',
      h1: 'Nora',
      subtitle: 'Black-and-white female kitten, about 2 months old · Ready for adoption in Tirana',
      gallery: [
        {
          photoKey: 'nora-1',
          caption: 'Nora right after drying off from her first flea bath.',
        },
        {
          photoKey: 'nora-2',
          caption: 'Curled up and purring, five minutes after leaving the rain behind.',
        },
        {
          photoKey: 'nora-3',
          caption: 'Snack time: Churu was her well-earned reward.',
        },
      ],
      storyTitle: 'Her rescue story',
      storyP1:
        'We found Nora on December 10, 2026, curled up in the freezing rain in Tirana, trying to stay warm. She was soaked, very dirty, covered in fleas, and almost certainly without her mum.',
      storyP2:
        'We expected her to be terrified. Instead, less than five minutes after we picked her up, she had already turned on her purr. She just wanted to be warm and close to someone.',
      personalityTitle: 'Personality',
      personality: [
        {
          label: 'Full of love',
          text: 'Super affectionate and eager to be near you.',
        },
        {
          label: 'Surprisingly calm',
          text: 'She handled her very first flea bath like a champ (helped along with a Churu treat).',
        },
        {
          label: 'House-ready vibe',
          text: 'Living inside our home right now, getting used to everyday sounds, people, and plenty of cuddles.',
        },
      ],
      healthTitle: 'Health status (honest and up to date)',
      health: [
        {
          label: 'Flea bath & cleaning',
          text: 'Done. She is clean, dry, and flea-free.',
          done: true,
        },
        {
          label: 'Vet check-up & deworming',
          text: 'Deworming is coming up right before she leaves for her new home, with our local Tirana vet.',
          done: true,
        },
        {
          label: 'Still to do with your vet',
          text: 'Nora still needs her vaccinations and future spaying. Both will be arranged and paid for by you with your own vet.',
          done: false,
        },
      ],
      compatTitle: 'Compatibility & Location',
      compat: [
        {
          label: 'Kids, other cats, or dogs',
          text: 'To be checked together. Tell us who lives in your home when you apply, and we will talk through how to introduce her safely.',
        },
        {
          label: 'Where she can go',
          text: 'Ready for adoption in Tirana and across Albania (travel agreed together, costs covered by the adopter). Live abroad? Taking a kitten out of Albania requires export vaccines, documents, and waiting times, so write to us only if you can wait and cover all travel and paperwork costs.',
        },
      ],
      ctaTitle: 'Think Nora belongs on your sofa?',
      ctaText: 'A few practical questions (2-3 minutes) to see if Nora would be happy with you. Not a test, just the start of our chat.',
      ctaBtn: 'Apply to adopt Nora',
      ctaSecondary: 'Read how adoption works first',
    },
    how: {
      h1: 'How adoption works',
      subtitle:
        'Simple, personal, and honest from the first message. Here is every step from your application to bringing your kitten home.',
      stepsTitle: 'The 5 steps',
      steps: [
        {
          title: 'Fill out the short form',
          text: 'It takes 2-3 minutes. We ask about your home, your daily routine, and what caught your eye about Nora.',
        },
        {
          title: 'We reply for a quick chat or video call',
          text: 'Expect a reply from us within 24-48 hours. We hop on a short call or message back and forth to get to know each other.',
        },
        {
          title: 'We talk openly about personality and needs',
          text: "No sales pitch. We share Nora's real habits, energy level, vet status, and check together if your home is the right match.",
        },
        {
          title: 'Pick-up in Tirana (or travel plan together)',
          text: 'If you are in Tirana, we arrange an easy handover in person. If you live outside Tirana, we agree together on safe travel before pick-up day.',
        },
        {
          title: 'Forever home (and stay in touch)',
          text: "You take Nora home. We are always a message away if you have questions, and we love getting photo updates, just like we still do from Mochi's family.",
        },
      ],
      moneyTitle: 'The money part, up front',
      moneyIntro:
        'We want you to know exactly what we cover and what you cover before you apply, with zero fine print.',
      weCoverTitle: 'What we cover before adoption:',
      weCover: [
        'Flea bath and cleaning',
        'Local vet check-up and deworming',
        'Starting the vaccine cycle, if our vet recommends it at her age',
        'Food, litter, and love while she stays with us',
      ],
      youCoverTitle: 'What you cover as her adopter:',
      youCover: [
        'The remaining vaccine boosters with your vet (the cycle is started if advised, never finished)',
        'Future spaying when she is old enough',
        'Daily food, litter, and future vet care',
        'Travel costs, if you live outside Tirana (Tiny Paws Haven does not pay for transport)',
      ],
      moneyClosing:
        'We do not charge an adoption fee and we do not accept donations. We simply ask that you are ready for the real costs of raising a healthy cat.',
      notDoTitle: 'What we do not do',
      notDo: [
        {
          label: 'We are not a shelter',
          text: 'We are two people fostering one kitten at a time inside our own home.',
        },
        {
          label: 'We do not collect donations',
          text: 'No fundraising links, no GoFundMe, no adoption fees.',
        },
        {
          label: 'We do not hand over a kitten without talking first',
          text: 'A short chat protects both you and the kitten.',
        },
        {
          label: 'We do not ship kittens at our expense',
          text: 'Outside Tirana, travel is planned together and covered by the adopter.',
        },
      ],
      ctaTitle: 'Ready to say hi?',
      ctaBtn: 'Apply to Adopt',
    },
    happy: {
      h1: 'Happy Tails',
      subtitle:
        'Every kitten who leaves our apartment takes a piece of our heart and gets a real home of their own. Here are the cats who already made it.',
      stories: [
        {
          name: 'Mochi',
          badge: 'Adopted · October 1, 2026',
          photoKey: 'mochi',
          caption: 'Mochi, safe and growing fast in his new home.',
          story:
            'Mochi was rescued in August 2026 with the help of Animal Rescue Albania (@arsalbania). He stayed with us for about six weeks, turning our living room into his personal playground, before heading to his forever home on October 1, 2026. His new family still sends us photos and updates: he has grown so much, and he is safe, spoiled, and happy.',
        },
        {
          name: 'Mushi, now Pashëm',
          badge: 'Adopted · July 24, 2026',
          photoKey: 'pashem',
          caption: 'Pashëm (formerly Mushi), living up to his new name.',
          story:
            'Mushi was the politest, most affectionate little gentleman you could hope to meet. On July 24, 2026, he was adopted by a friend of ours who renamed him Pashëm, which means "handsome" in Albanian. Honestly, we could not have picked a better name ourselves.',
        },
        {
          name: 'Cinnamon, now Koko',
          badge: 'Adopted · Over a year ago',
          photoKey: 'koko',
          caption: 'Koko (formerly Cinnamon), from 600 grams near a bar in Tirana to a loved family cat.',
          story:
            'We found Cinnamon all alone near a bar in Tirana in July 2025. She weighed barely 600 grams, tiny enough to curl up in our hands. Today she goes by Koko and has been living happily for over a year with an American family who adore her.',
        },
      ],
      ctaTitle: 'Want to be the next Happy Tail?',
      ctaText: 'Nora is with us right now and ready to meet her forever person.',
      ctaPrimary: 'Meet Nora',
      ctaSecondary: 'Apply to Adopt',
    },
    about: {
      h1: 'Two people, one kitten at a time',
      subtitle: 'Two people in Tirana, one stray kitten at a time. Foster. Rehome. Repeat.',
      photoCaption: 'Nora relaxing at home in Tirana.',
      whyTitle: 'Why we started Tiny Paws Haven',
      whyP1:
        'Living in Tirana, you see stray kittens on the streets every week. We cannot save every cat in the city, and we are not trying to run a shelter. What we can do is open our own apartment to one kitten at a time.',
      whyP2:
        'When a tiny stray comes through our door, they get a warm bath, a check-up with our local vet, deworming, safe space to relax, and all the cuddles they need until they are ready for their real family.',
      oneTitle: 'Why one kitten at a time?',
      oneText:
        'Because taking in just one means we actually get to know them. We learn how they sleep, how they play, whether they are shy or bold, and what kind of home will make them thrive. Once they settle into their forever family, we open the door to the next one.',
      noDonationsTitle: 'No donations, only adoptions',
      noDonationsText:
        'Tiny Paws Haven is our personal project. We do not ask for money and we do not accept donations. The best way you can help us is simple: adopt our current kitten if you are ready, or share her page with a friend who has room on their sofa.',
      contactTitle: 'Get in touch',
      ctaPrimary: 'Meet Nora',
      ctaSecondary: 'Apply to Adopt',
    },
    adopt: {
      h1: 'Apply to adopt Nora',
      subtitle:
        'A few practical questions (2-3 minutes) to see if Nora would be happy with you. Not a test, just the start of our chat. We reply within 24-48 hours.',
      quickContactLead: 'Prefer to ask a quick question first? Write to us on ',
      quickContactMid1: ', ',
      quickContactMid2: ', or email ',
      quickContactEnd: '.',
      steps: [
        'Step 1 of 3: About you',
        'Step 2 of 3: Your home',
        'Step 3 of 3: Commitment & chat',
      ],
      btnNext: 'Next step',
      btnBack: 'Back',
      btnSubmit: 'Send my application',
      sendingLabel: 'Sending...',
      step1Title: 'About you and where you live',
      nameLabel: 'Your name',
      namePlaceholder: 'e.g. Sara',
      emailLabel: 'Your email',
      emailPlaceholder: 'you@example.com',
      contactLabel: 'WhatsApp number or Instagram handle',
      contactHint: 'so we can reach you easily',
      contactPlaceholder: '+355... or @username',
      locationLabel: 'Where do you live?',
      locationOptions: ['Tirana', 'Elsewhere in Albania', 'Abroad'],
      locationNote:
        'Good to know: Tiny Paws Haven does not pay for transport. Within Albania we plan pick-up together; for adoptions abroad, export vaccines, paperwork, and waiting times are required and covered by the adopter.',
      householdLabel: 'Who lives in your home?',
      householdOptions: ['I live alone', 'With my partner', 'With roommates', 'With kids'],
      kidsAgeLabel: 'How old are the kids?',
      step2Title: 'Your home and safety',
      housingLabel: 'Do you own or rent your home?',
      housingOptions: ['I own my home', 'I rent'],
      landlordLabel: 'Has your landlord already said yes to a cat?',
      landlordOptions: ['Yes', 'Not yet, I will ask'],
      indoorLabel: 'Will Nora live indoors only, or have outdoor access?',
      indoorOptions: ['Indoors only', 'Indoors with balcony or terrace', 'Outdoor access'],
      netsLabel: 'Do your windows and balconies have safety nets or mosquito screens?',
      netsOptions: ['Yes', 'No, but I can install them', 'No'],
      otherPetsLabel: 'Do you currently have other pets?',
      otherPetsOptions: ['No', 'Yes'],
      otherPetsInfoLabel:
        'Tell us briefly about them: species, and whether they are vaccinated and spayed/neutered.',
      hoursLabel: 'Roughly how many hours a day would Nora be home alone?',
      hoursOptions: ['0-4 hours', '4-8 hours', '8+ hours'],
      step3Title: 'Commitment & chat',
      whyLabel: 'What caught your eye about Nora?',
      whyPlaceholder: 'A couple of sentences is plenty.',
      agreementsTitle: 'Three quick agreements before sending:',
      agreements: [
        "I understand that Nora's remaining vaccine boosters and future spaying are my responsibility and cost.",
        'I am happy to have a short chat or video call with us before adoption.',
        'If for any reason I can no longer keep Nora in the future, I promise to contact Tiny Paws Haven first so we can help rehome her safely.',
      ],
      privacyNote:
        'We use your answers only to evaluate this adoption. No newsletters, no sharing with third parties. Want your data deleted at any time? Email tinypawshaven7@gmail.com.',
      errors: {
        required: 'Please fill in this field so we can get back to you.',
        email: 'That does not look like a valid email address. Mind checking it?',
        agreements: 'Please tick all three boxes before sending.',
        technical:
          'Something went wrong while sending. Please try again, or email us directly at tinypawshaven7@gmail.com.',
      },
      thankYou: {
        h2: 'Thank you! We got your application.',
        p1: 'We will read it and get back to you within 24-48 hours via email, WhatsApp, or Instagram.',
        p2: "While you wait, you can follow Nora's daily moments on Instagram (@tinypawshaven7) or read our Happy Tails.",
        backHome: 'Back to Home',
        readHappy: 'Read Happy Tails',
      },
    },
    notFound: {
      kicker: '404 · Page not found',
      h1: 'Looks like a kitten walked across the keyboard.',
      text: 'This page is not here anymore (or never was). No worries: Nora is still waiting for you just one click away.',
      linkCats: 'Meet Nora',
      linkAdopt: 'Apply to Adopt',
      linkHappy: 'Read Happy Tails',
    },
  },

  it: {
    langLabel: 'Italiano',
    nav: {
      cats: 'Conosci Nora',
      how: 'Come funziona',
      happy: 'Storie felici',
      about: 'Chi siamo',
      adopt: 'Candidati',
      menuLabel: 'Apri menu',
      closeLabel: 'Chiudi menu',
    },
    footer: {
      payoff: 'Foster. Rehome. Repeat.',
      note: 'Due persone a Tirana, Albania. Non siamo un rifugio e non accettiamo donazioni: teniamo in casa un gattino randagio alla volta finché trova la famiglia giusta.',
      pagesTitle: 'Esplora',
      contactTitle: 'Contatti',
      copyright: '© 2026 Tiny Paws Haven · Tirana, Albania',
    },
    meta: {
      home: {
        title: 'Tiny Paws Haven | Adotta un gattino salvato a Tirana',
        description:
          "Due persone a Tirana che prendono in stallo un gattino randagio alla volta. Conosci Nora, scopri come funziona l'adozione e candidati in 3 minuti.",
      },
      cats: {
        title: 'Conosci Nora | Tiny Paws Haven',
        description:
          'Nora è una cucciola bianco e nera salvata a Tirana il 10 dicembre 2026. Leggi la sua storia, lo stato di salute e candidati per adottarla.',
      },
      how: {
        title: "Come funziona l'adozione | Tiny Paws Haven",
        description:
          "Un percorso semplice, personale e chiaro fin dal primo messaggio. Scopri tutti i 5 passi e cosa resta a carico tuo prima di candidarti.",
      },
      happy: {
        title: 'Storie felici | Tiny Paws Haven',
        description:
          'Tre piccoli randagi di Tirana che oggi dormono al sicuro a casa loro: Mochi, Pashëm (ex Mushi) e Koko (ex Cinnamon).',
      },
      about: {
        title: 'Chi siamo | Tiny Paws Haven',
        description:
          'Due persone a Tirana, un gattino randagio alla volta. Foster. Rehome. Repeat.',
      },
      adopt: {
        title: 'Candidati per adottare Nora | Tiny Paws Haven',
        description:
          "Poche domande pratiche (2-3 minuti) per capire se Nora starebbe bene da te. Nessun esame, solo il punto di partenza per conoscerci. Ti rispondiamo entro 24-48 ore.",
      },
      notFound: {
        title: 'Pagina non trovata | Tiny Paws Haven',
        description:
          'Sembra che un gattino sia passato sulla tastiera. Nora ti sta aspettando a un clic da qui.',
      },
    },
    home: {
      kicker: 'Tirana, Albania · Foster. Rehome. Repeat.',
      h1: 'Trovata sotto la pioggia gelata. Pronta per il tuo divano.',
      subtitle:
        'Siamo due amanti dei gatti a Tirana. Accogliamo in casa nostra un gattino randagio alla volta, lo rimettiamo in sesto con il nostro veterinario e gli troviamo la famiglia giusta. Oggi ad aspettarti c’è Nora.',
      ctaPrimary: 'Conosci Nora',
      ctaSecondary: 'Candidati',
      heroCaption: 'Nora, cucciola bianco e nera salvata a Tirana il 10 dicembre 2026.',
      heroPhotoBadge: 'Circa 2 mesi · Già pronta',
      trustbar: [
        {
          title: 'Cresciuta in casa con noi',
          text: 'Un gattino alla volta, abituato alla vita domestica e alle coccole.',
        },
        {
          title: 'Controllata dal veterinario',
          text: "Bagnetto antipulci, sverminazione e visita veterinaria prima dell'adozione.",
        },
        {
          title: 'Abbinata con cura',
          text: "Nessuna fretta. Ci sentiamo prima per capire se siete fatti l'una per l'altro.",
        },
      ],
      nora: {
        badge: "Circa 2 mesi · Già pronta per l'adozione",
        h2: 'Conosci Nora',
        text: 'Il 10 dicembre 2026 abbiamo trovato Nora (circa 2 mesi) rannicchiata sotto la pioggia gelata a Tirana, sporchissima e piena di pulci. Cinque minuti dopo stava già facendo le fusa. È dolcissima, ha affrontato con calma il suo primo bagnetto antipulci (premiata con Churu) ed è già pronta per trovare casa: sta per fare la sverminazione prima del ritiro, mentre le vaccinazioni sono ancora da fare con il tuo veterinario.',
        details: 'Femmina · Circa 2 mesi · Già pronta · Tirana / Albania',
        btnPrimary: 'Leggi la storia di Nora',
        btnSecondary: 'Candidati per adottarla',
      },
      how: {
        h2: "Come funziona l'adozione (e cosa resta a carico tuo)",
        steps: [
          {
            title: 'Compili un breve form',
            text: 'Bastano 2-3 minuti per raccontarci di te e della tua casa.',
          },
          {
            title: 'Ci sentiamo in chat o videochiamata',
            text: 'Ti rispondiamo entro 24-48 ore e parliamo chiaro di Nora.',
          },
          {
            title: 'Giorno del ritiro',
            text: 'Ci incontriamo a Tirana, oppure organizziamo insieme il viaggio prima del ritiro.',
          },
        ],
        moneyTitle: 'I costi, detti chiari da subito',
        moneyP1:
          "Non chiediamo alcun contributo per l'adozione e non raccogliamo donazioni. Prima dell'affido pensiamo noi a bagnetto antipulci, visita veterinaria, sverminazione e inizio del ciclo vaccinale se il veterinario lo consiglia.",
        moneyP2:
          "A carico tuo restano i richiami vaccinali successivi, la sterilizzazione futura, le cure quotidiane e l'eventuale trasporto fuori Tirana. Tutto chiaro prima di iniziare.",
        link: 'Scopri tutti i 5 passi',
      },
      happy: {
        h2: 'Storie felici',
        subtitle: 'Tre piccoli randagi di Tirana che oggi dormono al sicuro a casa loro.',
        cards: [
          {
            name: 'Mochi',
            text: 'Recuperato ad agosto 2026 con Animal Rescue Albania (@arsalbania), in stallo per 6 settimane, adottato il 1° ottobre 2026. È cresciuto tantissimo e riceviamo ancora le sue foto.',
            photoKey: 'mochi',
            caption: 'Mochi, cresciuto tantissimo e al sicuro nella sua nuova casa.',
          },
          {
            name: 'Mushi, ora Pashëm',
            text: 'Educato e coccolone, adottato il 24 luglio 2026 da un’amica che lo ha chiamato Pashëm ("bello" in albanese).',
            photoKey: 'pashem',
            caption: 'Pashëm (ex Mushi), un nome che gli calza a pennello.',
          },
          {
            name: 'Cinnamon, ora Koko',
            text: 'Trovata da sola vicino a un bar a Tirana a luglio 2025, pesava appena 600 grammi. Adottata da oltre un anno da una famiglia americana.',
            photoKey: 'koko',
            caption: 'Koko (ex Cinnamon), da 600 grammi vicino a un bar di Tirana a gatta di casa.',
          },
        ],
        link: 'Leggi tutte le storie felici',
      },
      about: {
        h2: 'Due persone, un gattino alla volta',
        text: 'Siamo due persone che vivono a Tirana. Tiny Paws Haven non è un rifugio e non accetta donazioni: teniamo in casa un cucciolo alla volta finché troviamo la famiglia giusta. Vuoi darci una mano? Adotta Nora, o gira questa pagina a qualcuno che sta cercando un gatto.',
        link: 'Scopri chi siamo',
        socialLead: 'Segui gli aggiornamenti quotidiani di Nora su ',
        socialMiddle: ' e ',
        socialEnd: '.',
      },
    },
    cats: {
      badge: "Circa 2 mesi · Già pronta per l'adozione",
      h1: 'Nora',
      subtitle: "Cucciola femmina bianco e nera, circa 2 mesi · Già pronta per l'adozione a Tirana",
      gallery: [
        {
          photoKey: 'nora-1',
          caption: 'Nora subito dopo il suo primo bagnetto antipulci.',
        },
        {
          photoKey: 'nora-2',
          caption: 'Al caldo e già con le fusa accese, cinque minuti dopo la pioggia.',
        },
        {
          photoKey: 'nora-3',
          caption: 'Merenda meritata: il suo primo Churu.',
        },
      ],
      storyTitle: "Come l'abbiamo trovata",
      storyP1:
        'Abbiamo trovato Nora il 10 dicembre 2026 rannicchiata sotto la pioggia gelata a Tirana, mentre cercava di scaldarsi come poteva. Era zuppa, sporchissima, piena di pulci e con tutta probabilità senza mamma.',
      storyP2:
        'Pensavamo sarebbe rimasta spaventata per giorni. Invece, dopo nemmeno cinque minuti dal salvataggio, aveva già acceso le fusa. Voleva solo stare al caldo e vicino a qualcuno.',
      personalityTitle: 'Carattere',
      personality: [
        {
          label: "Piena d'amore",
          text: 'Super coccolona, cerca subito contatto e compagnia.',
        },
        {
          label: 'Sorprendentemente tranquilla',
          text: 'Ha affrontato il suo primo bagnetto antipulci con una calma incredibile (e si è guadagnata un Churu come premio).',
        },
        {
          label: 'Abituata alla casa',
          text: 'Vive con noi in appartamento, circondata da voci, ritmi quotidiani e tante coccole.',
        },
      ],
      healthTitle: 'Stato di salute (chiaro e aggiornato)',
      health: [
        {
          label: 'Pulizia e bagnetto antipulci',
          text: 'Fatto. Ora è pulita, asciutta e libera dalle pulci.',
          done: true,
        },
        {
          label: 'Visita veterinaria e sverminazione',
          text: "Sta per fare la sverminazione prima del ritiro con il nostro veterinario di quartiere a Tirana.",
          done: true,
        },
        {
          label: 'Da completare con il tuo veterinario',
          text: 'Le vaccinazioni e la sterilizzazione futura di Nora sono ancora da fare e restano a carico tuo, con il tuo veterinario.',
          done: false,
        },
      ],
      compatTitle: 'Compatibilità e zona di adozione',
      compat: [
        {
          label: 'Bambini, altri gatti o cani',
          text: 'Da verificare insieme. Raccontaci chi vive con te nel form e vedremo insieme come fare un inserimento sereno.',
        },
        {
          label: 'Dove può essere adottata',
          text: "Già pronta per l'adozione a Tirana e in Albania (ci accordiamo sul ritiro, spese di trasporto a carico tuo). Vivi all'estero? Portare un cucciolo fuori dall'Albania richiede vaccini di esportazione, documenti e tempi di attesa: scrivici solo se puoi aspettare e coprire tutti i costi di viaggio e pratiche.",
        },
      ],
      ctaTitle: 'Pensi che Nora possa stare bene a casa tua?',
      ctaText:
        'Poche domande pratiche (2-3 minuti) per capire se Nora starebbe bene da te. Nessun esame, solo il punto di partenza per conoscerci.',
      ctaBtn: 'Candidati per adottare Nora',
      ctaSecondary: "Scopri prima come funziona l'adozione",
    },
    how: {
      h1: "Come funziona l'adozione",
      subtitle:
        'Un percorso semplice, personale e chiaro fin dal primo messaggio. Ecco cosa succede dal form fino al giorno in cui porti a casa il gattino.',
      stepsTitle: 'I 5 passi',
      steps: [
        {
          title: 'Compili il breve form',
          text: 'Bastano 2-3 minuti. Ti chiediamo della tua casa, delle tue giornate e di cosa ti ha colpito di Nora.',
        },
        {
          title: 'Ci sentiamo in chat o videochiamata',
          text: 'Ti rispondiamo entro 24-48 ore. Facciamo una chiacchierata veloce o una breve videochiamata per conoscerci di persona.',
        },
        {
          title: 'Parliamo chiaro di carattere e bisogni',
          text: 'Nessuna pressione. Ti raccontiamo le abitudini reali di Nora, il suo carattere e lo stato veterinario, per capire insieme se è la scelta giusta per entrambi.',
        },
        {
          title: 'Ritiro a Tirana o accordo sul viaggio',
          text: "Se sei a Tirana, ci vediamo di persona per il passaggio. Se vivi fuori Tirana, ci mettiamo d'accordo insieme sul trasporto prima del giorno del ritiro.",
        },
        {
          title: 'Casa per sempre (e restiamo in contatto)',
          text: 'Nora entra nella sua nuova famiglia. Per qualsiasi dubbio ci trovi sempre su un messaggio, e ricevere foto di come cresce ci rende felicissimi.',
        },
      ],
      moneyTitle: 'I costi, detti chiari da subito',
      moneyIntro:
        'Preferiamo dirti prima di candidarti cosa paghiamo noi e cosa resta a carico tuo, senza sorprese.',
      weCoverTitle: "Di cosa ci occupiamo noi prima dell'adozione:",
      weCover: [
        'Bagnetto antipulci e pulizia',
        'Visita dal veterinario di quartiere e sverminazione',
        'Inizio del ciclo vaccinale, se il veterinario lo consiglia per la sua età',
        'Cibo, lettiera e cure mentre vive con noi',
      ],
      youCoverTitle: 'Cosa resta a carico tuo come adottante:',
      youCover: [
        'I richiami vaccinali successivi dal tuo veterinario (il ciclo può essere iniziato se consigliato, ma non è mai concluso)',
        "La sterilizzazione futura quando avrà l'età giusta",
        'Cibo, lettiera e visite veterinarie di tutti i giorni',
        'Le spese di viaggio, se vivi fuori Tirana (Tiny Paws Haven non paga il trasporto)',
      ],
      moneyClosing:
        "Non chiediamo soldi per l'adozione e non accettiamo donazioni. Ti chiediamo solo di essere pronto ai costi reali di un gatto sano e seguito bene.",
      notDoTitle: 'Cosa non facciamo',
      notDo: [
        {
          label: 'Non siamo un rifugio',
          text: 'Siamo due persone che ospitano un gattino alla volta nel proprio appartamento.',
        },
        {
          label: 'Non raccogliamo donazioni',
          text: 'Nessun link di raccolta fondi, nessun contributo di adozione.',
        },
        {
          label: 'Non affidiamo un gattino senza prima conoscerci',
          text: 'Una breve chiacchierata tutela sia te che il cucciolo.',
        },
        {
          label: 'Non paghiamo trasporti fuori Tirana',
          text: 'Fuori città il viaggio si organizza insieme ed è a carico di chi adotta.',
        },
      ],
      ctaTitle: 'Ti va di fare il primo passo?',
      ctaBtn: 'Candidati ora',
    },
    happy: {
      h1: 'Storie felici',
      subtitle:
        'Ogni gattino che esce da casa nostra ci lascia un pezzo di cuore e inizia la sua vita vera. Ecco chi ha già trovato la propria famiglia.',
      stories: [
        {
          name: 'Mochi',
          badge: 'Adottato · 1° ottobre 2026',
          photoKey: 'mochi',
          caption: 'Mochi, cresciuto tantissimo e al sicuro nella sua nuova casa.',
          story:
            "Mochi è stato recuperato ad agosto 2026 con l'aiuto di Animal Rescue Albania (@arsalbania). È rimasto in stallo da noi per circa sei settimane, trasformando il salotto nel suo parco giochi, prima di andare nella sua nuova casa il 1° ottobre 2026. La sua famiglia ci manda ancora foto e aggiornamenti: è cresciuto tantissimo ed è sereno e felice.",
        },
        {
          name: 'Mushi, ora Pashëm',
          badge: 'Adottato · 24 luglio 2026',
          photoKey: 'pashem',
          caption: 'Pashëm (ex Mushi), un nome che gli calza a pennello.',
          story:
            'Mushi era un piccolo gentiluomo educato e coccolone. Il 24 luglio 2026 è stato adottato da una nostra amica che lo ha chiamato Pashëm, che in albanese significa "bello". Non poteva scegliergli un nome più azzeccato.',
        },
        {
          name: 'Cinnamon, ora Koko',
          badge: 'Adottata · Da oltre un anno',
          photoKey: 'koko',
          caption: 'Koko (ex Cinnamon), da 600 grammi vicino a un bar di Tirana a gatta di casa.',
          story:
            'Abbiamo trovato Cinnamon da sola vicino a un bar a Tirana a luglio 2025. Pesava appena 600 grammi, le bastava il palmo di una mano per accoccolarsi. Oggi si chiama Koko e da oltre un anno vive felice con una famiglia americana che la adora.',
        },
      ],
      ctaTitle: 'Vuoi scrivere la prossima storia felice?',
      ctaText: "In questo momento c'è Nora con noi, pronta a conoscere la sua famiglia.",
      ctaPrimary: 'Conosci Nora',
      ctaSecondary: 'Candidati',
    },
    about: {
      h1: 'Due persone, un gattino alla volta',
      subtitle: 'Due persone a Tirana, un gattino randagio alla volta. Foster. Rehome. Repeat.',
      photoCaption: 'Nora al caldo a casa nostra a Tirana.',
      whyTitle: 'Perché è nato Tiny Paws Haven',
      whyP1:
        'Vivendo a Tirana si incontrano cuccioli randagi per strada ogni settimana. Non possiamo salvare tutti i gatti della città e non vogliamo improvvisarci un rifugio. Quello che possiamo fare bene è aprire casa nostra a un gattino alla volta.',
      whyP2:
        'Quando un piccolo entra dalla nostra porta trova un bagnetto caldo, una visita dal nostro veterinario di quartiere, la sverminazione, un posto tranquillo dove riprendersi e tutte le coccole di cui ha bisogno finché è pronto per la sua famiglia definitiva.',
      oneTitle: 'Perché un gattino alla volta?',
      oneText:
        'Perché ospitarne uno solo ci permette di conoscerlo davvero. Impariamo come dorme, come gioca, se è timido o curioso e che tipo di casa lo farà stare bene. Solo quando è al sicuro nella sua nuova famiglia, facciamo spazio al prossimo.',
      noDonationsTitle: 'Niente donazioni, solo adozioni',
      noDonationsText:
        'Tiny Paws Haven è un nostro progetto personale. Non chiediamo soldi e non accettiamo donazioni. Il modo più grande per aiutarci è semplice: adotta il gattino che abbiamo in stallo adesso se sei pronto, oppure condividi la sua scheda con un amico che sta pensando di prendere un gatto.',
      contactTitle: 'Dove ci trovi',
      ctaPrimary: 'Conosci Nora',
      ctaSecondary: 'Candidati',
    },
    adopt: {
      h1: 'Candidati per adottare Nora',
      subtitle:
        "Poche domande pratiche (2-3 minuti) per capire se Nora starebbe bene da te. Nessun esame, solo il punto di partenza per conoscerci. Ti rispondiamo entro 24-48 ore.",
      quickContactLead: 'Preferisci farci una domanda prima? Scrivici su ',
      quickContactMid1: ', ',
      quickContactMid2: ' o via email a ',
      quickContactEnd: '.',
      steps: [
        'Passo 1 di 3: Chi sei',
        'Passo 2 di 3: La tua casa',
        'Passo 3 di 3: Impegno e chiacchierata',
      ],
      btnNext: 'Avanti',
      btnBack: 'Indietro',
      btnSubmit: 'Invia la candidatura',
      sendingLabel: 'Invio in corso...',
      step1Title: 'Chi sei e dove vivi',
      nameLabel: 'Il tuo nome',
      namePlaceholder: 'es. Giulia',
      emailLabel: 'La tua email',
      emailPlaceholder: 'nome@esempio.it',
      contactLabel: 'Numero WhatsApp o profilo Instagram',
      contactHint: 'così ti rispondiamo più facilmente',
      contactPlaceholder: '+39... oppure @nomeutente',
      locationLabel: 'Dove vivi?',
      locationOptions: ['Tirana', 'Altrove in Albania', 'Estero'],
      locationNote:
        'Buono a sapersi: Tiny Paws Haven non paga il trasporto. In Albania ci accordiamo sul ritiro; per l’estero servono vaccini, documenti di esportazione e tempi di attesa, tutto a carico di chi adotta.',
      householdLabel: 'Con chi vivi?',
      householdOptions: ['Vivo da solo/a', 'In coppia', 'Con coinquilini', 'Con bambini'],
      kidsAgeLabel: 'Quanti anni hanno i bambini?',
      step2Title: 'La casa e la sicurezza',
      housingLabel: 'La casa è di proprietà o in affitto?',
      housingOptions: ['Di proprietà', 'In affitto'],
      landlordLabel: "Il proprietario di casa è già d'accordo ad avere un gatto?",
      landlordOptions: ['Sì', 'Non ancora, devo chiedere'],
      indoorLabel: "Nora vivrà solo in casa o avrà accesso all'esterno?",
      indoorOptions: ['Solo in casa', 'In casa con balcone o terrazzo', "Accesso all'esterno"],
      netsLabel: 'Finestre e balconi hanno reti di sicurezza o zanzariere?',
      netsOptions: ['Sì', 'No, ma posso metterle', 'No'],
      otherPetsLabel: 'Hai già altri animali in casa?',
      otherPetsOptions: ['No', 'Sì'],
      otherPetsInfoLabel:
        'Raccontaci brevemente di loro: che animali sono, e se sono vaccinati e sterilizzati.',
      hoursLabel: 'Circa quante ore al giorno resterebbe da sola Nora?',
      hoursOptions: ['0-4 ore', '4-8 ore', 'Più di 8 ore'],
      step3Title: 'Impegno e chiacchierata',
      whyLabel: 'Cosa ti ha colpito di Nora?',
      whyPlaceholder: 'Bastano un paio di righe.',
      agreementsTitle: 'Tre conferme chiare prima di inviare:',
      agreements: [
        'So che i richiami vaccinali successivi e la sterilizzazione futura di Nora saranno a mio carico.',
        "Sono disponibile a fare una breve chiacchierata o videochiamata conoscitiva con noi prima dell'adozione.",
        'Se in futuro, per qualsiasi motivo, non potessi più tenere Nora, mi impegno a ricontattare prima Tiny Paws Haven così da trovarle insieme una nuova casa sicura.',
      ],
      privacyNote:
        'Usiamo i tuoi dati solo per valutare questa adozione. Nessuna newsletter, nessuna cessione a terzi. Puoi chiederne la cancellazione in qualsiasi momento scrivendo a tinypawshaven7@gmail.com.',
      errors: {
        required: 'Compila questo campo così possiamo ricontattarti.',
        email: 'Questa email non sembra valida. Riesci a ricontrollarla?',
        agreements: 'Spunta tutte e tre le conferme prima di inviare.',
        technical:
          "Qualcosa è andato storto durante l'invio. Riprova tra un attimo oppure scrivici a tinypawshaven7@gmail.com.",
      },
      thankYou: {
        h2: 'Grazie! Abbiamo ricevuto la tua candidatura.',
        p1: 'La leggeremo e ti risponderemo entro 24-48 ore via email, WhatsApp o Instagram.',
        p2: 'Intanto puoi seguire le giornate di Nora su Instagram (@tinypawshaven7) o leggere le nostre storie felici.',
        backHome: 'Torna alla Home',
        readHappy: 'Leggi le storie felici',
      },
    },
    notFound: {
      kicker: '404 · Pagina non trovata',
      h1: 'Sembra che un gattino sia passato sulla tastiera.',
      text: "Questa pagina non c'è più (o non è mai esistita). Nessun problema: Nora ti sta aspettando a un clic da qui.",
      linkCats: 'Conosci Nora',
      linkAdopt: 'Candidati',
      linkHappy: 'Storie felici',
    },
  },

  sq: {
    langLabel: 'Shqip',
    nav: {
      cats: 'Njihu me Norën',
      how: 'Si funksionon',
      happy: 'Histori të lumtura',
      about: 'Rreth nesh',
      adopt: 'Apliko për birësim',
      menuLabel: 'Hap menunë',
      closeLabel: 'Mbyll menunë',
    },
    footer: {
      payoff: 'Foster. Rehome. Repeat.',
      note: "Dy njerëz në Tiranë, Shqipëri. Nuk jemi strehimore dhe nuk pranojmë donacione: marrim në shtëpi një kotele rruge në të njëjtën kohë derisa t'i gjejmë familjen e duhur.",
      pagesTitle: 'Zbulo',
      contactTitle: 'Kontakt',
      copyright: '© 2026 Tiny Paws Haven · Tiranë, Shqipëri',
    },
    meta: {
      home: {
        title: 'Tiny Paws Haven | Birëso një kotele të shpëtuar në Tiranë',
        description:
          'Dy njerëz në Tiranë që kujdesen për një kotele rruge në të njëjtën kohë. Njihu me Norën, shiko si funksionon birësimi dhe apliko në 3 minuta.',
      },
      cats: {
        title: 'Njihu me Norën | Tiny Paws Haven',
        description:
          'Nora është një kotele femër bardhë e zi e shpëtuar në Tiranë më 10 dhjetor 2026. Lexo historinë e saj, gjendjen shëndetësore dhe apliko për birësim.',
      },
      how: {
        title: 'Si funksionon birësimi | Tiny Paws Haven',
        description:
          'Një proces i thjeshtë, personal dhe i qartë që nga mesazhi i parë. Shiko 5 hapat dhe pjesën e shpenzimeve para se të aplikosh.',
      },
      happy: {
        title: 'Histori të lumtura | Tiny Paws Haven',
        description:
          'Tre kotele të vogla rruge nga Tirana, tani të sigurta në shtëpitë e tyre: Mochi, Pashëm (dikur Mushi) dhe Koko (dikur Cinnamon).',
      },
      about: {
        title: 'Rreth nesh | Tiny Paws Haven',
        description:
          'Dy njerëz në Tiranë, një kotele rruge në të njëjtën kohë. Foster. Rehome. Repeat.',
      },
      adopt: {
        title: 'Apliko për të birësuar Norën | Tiny Paws Haven',
        description:
          'Disa pyetje praktike (2-3 minuta) për të kuptuar nëse Nora do të ndihej mirë te ti. Nuk është provim, vetëm fillimi i bisedës sonë. Të përgjigjemi brenda 24-48 orësh.',
      },
      notFound: {
        title: 'Faqja nuk u gjet | Tiny Paws Haven',
        description:
          'Duket sikur një kotele ka ecur mbi tastierë. Nora po të pret vetëm një klikim larg.',
      },
    },
    home: {
      kicker: 'Tiranë, Shqipëri · Foster. Rehome. Repeat.',
      h1: 'E gjetur në shiun e akullt. Gati për divanin tënd.',
      subtitle:
        'Jemi dy dashamirës të maceve në Tiranë. Marrim në shtëpinë tonë një kotele rruge në të njëjtën kohë, e pastrojmë, e çojmë te veterineri dhe i gjejmë familjen e duhur. Sot është Nora ajo që po të pret.',
      ctaPrimary: 'Njihu me Norën',
      ctaSecondary: 'Apliko për birësim',
      heroCaption: 'Nora, kotele bardhë e zi e shpëtuar në Tiranë më 10 dhjetor 2026.',
      heroPhotoBadge: 'Rreth 2 muajshe · Gati tani',
      trustbar: [
        {
          title: 'E rritur në shtëpinë tonë',
          text: 'Një kotele në të njëjtën kohë, e mësuar me jetën e shtëpisë dhe përkëdheljet.',
        },
        {
          title: 'E kontrolluar te veterineri',
          text: 'Larje kundër pleshtave, dehelmim dhe vizitë te veterineri para birësimit.',
        },
        {
          title: 'E përshtatur me kujdes',
          text: 'Pa nxitim. Flasim bashkë më parë që të sigurohemi se përshtateni.',
        },
      ],
      nora: {
        badge: 'Rreth 2 muajshe · Gati për birësim',
        h2: 'Njihu me Norën',
        text: 'Më 10 dhjetor 2026 e gjetëm Norën (rreth 2 muajshe) të mbledhur kruspull në shiun e akullt të Tiranës, shumë të pisët dhe me pleshta. Pesë minuta më vonë nisi menjëherë të gërhiste me kënaqësi. Është super e dashur, qëndroi e qetë gjatë larjes kundër pleshtave (e shpërblyer me Churu) dhe është gati për shtëpinë e re: dehelmimi po bëhet para marrjes, ndërsa vaksinimet mbeten për t’u bërë me veterinerin tënd.',
        details: 'Femër · Rreth 2 muajshe · Gati tani · Tiranë / Shqipëri',
        btnPrimary: 'Lexo historinë e Norës',
        btnSecondary: 'Apliko për të birësuar Norën',
      },
      how: {
        h2: 'Si funksionon birësimi (dhe çfarë mbulon ti)',
        steps: [
          {
            title: 'Plotëso formularin e shkurtër',
            text: 'Zgjat 2-3 minuta. Na trego pak për veten dhe shtëpinë tënde.',
          },
          {
            title: 'Bisedë e shkurtër ose video-telefonatë',
            text: 'Të përgjigjemi brenda 24-48 orësh dhe flasim hapur për Norën.',
          },
          {
            title: 'Dita e marrjes',
            text: 'Takohemi në Tiranë, ose biem dakord bashkë për udhëtimin para ditës së marrjes.',
          },
        ],
        moneyTitle: 'Pjesa e shpenzimeve, e qartë që në fillim',
        moneyP1:
          'Nuk ka tarifë birësimi dhe nuk pranojmë donacione. Para birësimit, ne mbulojmë larjen kundër pleshtave, vizitën te veterineri, dehelmimin dhe fillimin e ciklit të vaksinimit nëse e këshillon veterineri.',
        moneyP2:
          'Përgjegjësia jote janë dozat e tjera të vaksinës, sterilizimi i ardhshëm, kujdesi i përditshëm dhe shpenzimet e transportit nëse jeton jashtë Tiranës. Gjithçka e qartë që në ditën e parë.',
        link: 'Shiko të gjitha 5 hapat',
      },
      happy: {
        h2: 'Histori të lumtura',
        subtitle: 'Tre kotele të vogla rruge nga Tirana, tani të sigurta në shtëpitë e tyre.',
        cards: [
          {
            name: 'Mochi',
            text: 'I shpëtuar në gusht 2026 me ndihmën e Animal Rescue Albania (@arsalbania), qëndroi me ne 6 javë dhe u birësua më 1 tetor 2026. Është rritur shumë dhe familja ende na dërgon foto.',
            photoKey: 'mochi',
            caption: 'Mochi, i sigurt dhe i rritur shumë në shtëpinë e tij të re.',
          },
          {
            name: 'Mushi, tani Pashëm',
            text: 'I urtë dhe shumë i dashur, i birësuar më 24 korrik 2026 nga një shoqe që e quajti Pashëm.',
            photoKey: 'pashem',
            caption: 'Pashëm (dikur Mushi), një emër që i shkon fiks.',
          },
          {
            name: 'Cinnamon, tani Koko',
            text: 'E gjetur vetëm pranë një lokali në Tiranë në korrik 2025, peshonte vetëm 600 gramë. E birësuar prej më shumë se një viti nga një familje amerikane.',
            photoKey: 'koko',
            caption: 'Koko (dikur Cinnamon), nga 600 gramë pranë një lokali në Tiranë në një mace të dashur familjeje.',
          },
        ],
        link: 'Lexo të gjitha historitë e lumtura',
      },
      about: {
        h2: 'Dy njerëz, një kotele në të njëjtën kohë',
        text: "Jemi dy njerëz që jetojmë në Tiranë. Tiny Paws Haven nuk është strehimore dhe nuk mbledh donacione: kujdesemi për një kotele në apartamentin tonë derisa t'i gjejmë familjen ku i takon vërtet. Do të na ndihmosh? Birëso Norën, ose shpërndaje këtë faqe me dikë që po kërkon një mace.",
        link: 'Më shumë rreth nesh',
        socialLead: 'Ndiq përditësimet e përditshme të Norës në ',
        socialMiddle: ' dhe ',
        socialEnd: '.',
      },
    },
    cats: {
      badge: 'Rreth 2 muajshe · Gati për birësim tani',
      h1: 'Nora',
      subtitle: 'Kotele femër bardhë e zi, rreth 2 muajshe · Gati për birësim në Tiranë',
      gallery: [
        {
          photoKey: 'nora-1',
          caption: 'Nora menjëherë pas larjes së parë kundër pleshtave.',
        },
        {
          photoKey: 'nora-2',
          caption: 'Në ngrohtësi dhe duke gërhitur, pesë minuta pasi lamë shiun pas.',
        },
        {
          photoKey: 'nora-3',
          caption: 'Shpërblimi i merituar pas banjës: Churu.',
        },
      ],
      storyTitle: 'Si e gjetëm',
      storyP1:
        'E gjetëm Norën më 10 dhjetor 2026 të mbledhur kruspull në shiun e akullt në Tiranë, duke u përpjekur të ngrohej. Ishte e lagur qull, shumë e pisët, me pleshta dhe me shumë gjasa pa nënë.',
      storyP2:
        'Mendonim se do të kishte frikë. Por as pesë minuta pasi e morëm, ajo kishte nisur të gërhiste nga kënaqësia. Dontë vetëm ngrohtësi dhe dikë pranë.',
      personalityTitle: 'Karakteri',
      personality: [
        {
          label: 'Plot dashuri',
          text: 'Super e përkëdhelur dhe kërkon gjithmonë shoqërinë tënde.',
        },
        {
          label: 'Çuditërisht e qetë',
          text: 'E përballoi larjen e saj të parë kundër pleshtave me një qetësi të pabesueshme (e shpërblyer me Churu).',
        },
        {
          label: 'E mësuar me shtëpinë',
          text: 'Po jeton në apartamentin tonë, mes zhurmave të përditshme, njerëzve dhe shumë përkëdheljeve.',
        },
      ],
      healthTitle: 'Gjendja shëndetësore (e qartë dhe e vërtetë)',
      health: [
        {
          label: 'Larja kundër pleshtave dhe pastrimi',
          text: 'E kryer. Tani është e pastër dhe pa pleshta.',
          done: true,
        },
        {
          label: 'Vizita te veterineri dhe dehelmimi',
          text: 'Dehelmimi po bëhet këto ditë para ditës së marrjes, me veterinerin tonë të lagjes në Tiranë.',
          done: true,
        },
        {
          label: "Çfarë mbetet për t'u bërë me veterinerin tënd",
          text: "Vaksinimet dhe sterilizimi i ardhshëm i Norës mbeten ende për t'u bërë dhe mbulohen nga ti me veterinerin tënd.",
          done: false,
        },
      ],
      compatTitle: 'Përshtatja dhe zona e birësimit',
      compat: [
        {
          label: 'Fëmijë, mace të tjera ose qen',
          text: "Për t'u verifikuar bashkë. Na trego kush jeton me ty kur plotëson formularin dhe flasim si ta bëjmë njohjen sa më të qetë.",
        },
        {
          label: 'Ku mund të birësohet',
          text: 'Gati për birësim në Tiranë dhe në Shqipëri (biem dakord bashkë për marrjen, shpenzimet e transportit mbulohen nga ti). Jeton jashtë vendit? Dalja e një koteleje jashtë Shqipërisë kërkon vaksina eksporti, dokumente dhe kohë pritjeje, ndaj na shkruaj vetëm nëse mund të presësh dhe të mbulosh të gjitha shpenzimet.',
        },
      ],
      ctaTitle: 'Mendon se Nora i përket divanit tënd?',
      ctaText: 'Disa pyetje praktike (2-3 minuta) për të kuptuar nëse Nora do të ndihej mirë te ti. Nuk është provim, vetëm fillimi i bisedës sonë.',
      ctaBtn: 'Apliko për të birësuar Norën',
      ctaSecondary: 'Lexo më parë si funksionon birësimi',
    },
    how: {
      h1: 'Si funksionon birësimi',
      subtitle:
        'Një proces i thjeshtë, personal dhe i qartë që nga mesazhi i parë. Ja çfarë ndodh nga formulari derisa të marrësh kotelen në shtëpi.',
      stepsTitle: '5 hapat',
      steps: [
        {
          title: 'Plotëson formularin e shkurtër',
          text: 'Merr vetëm 2-3 minuta. Të pyesim për shtëpinë tënde, rutinën e përditshme dhe çfarë të tërhoqi te Nora.',
        },
        {
          title: 'Flasim në mesazhe ose video-telefonatë',
          text: "Të përgjigjemi brenda 24-48 orësh. Bëjmë një bisedë të shkurtër ose video-telefonatë për t'u njohur.",
        },
        {
          title: 'Flasim hapur për karakterin dhe nevojat',
          text: 'Pa presion. Të tregojmë zakonet e vërteta të Norës, energjinë e saj dhe gjendjen te veterineri, që të vendosim bashkë nëse përshtateni.',
        },
        {
          title: 'Marrja në Tiranë ose marrëveshja për udhëtimin',
          text: 'Nëse jeton në Tiranë, takohemi bashkë për ta marrë. Nëse je jashtë Tiranës, biem dakord bashkë për udhëtimin para ditës së marrjes.',
        },
        {
          title: 'Shtëpi përgjithmonë (dhe mbajmë lidhje)',
          text: 'Nora nis jetën e saj të re me ty. Mund të na shkruash sa herë të kesh pyetje, dhe fotot e saj teksa rritet na bëjnë gjithmonë të lumtur.',
        },
      ],
      moneyTitle: 'Pjesa e shpenzimeve, e qartë që në fillim',
      moneyIntro:
        'Duam ta dish saktësisht çfarë mbulojmë ne dhe çfarë mbulon ti para se të aplikosh, pa asnjë surprizë.',
      weCoverTitle: 'Çfarë mbulojmë ne para birësimit:',
      weCover: [
        'Larjen kundër pleshtave dhe pastrimin',
        'Vizitën te veterineri i lagjes dhe dehelmimin',
        'Fillimin e ciklit të vaksinimit, nëse veterineri e këshillon për moshën e saj',
        'Ushqimin, rërën dhe kujdesin sa kohë qëndron me ne',
      ],
      youCoverTitle: 'Çfarë mbulon ti si birësues:',
      youCover: [
        'Dozën e dytë dhe dozat e tjera të vaksinës te veterineri yt (cikli mund të ketë nisur nëse këshillohet, por nuk është i përfunduar)',
        'Sterilizimin e ardhshëm kur të arrijë moshën e duhur',
        'Ushqimin, rërën dhe vizitat e përditshme te veterineri',
        'Shpenzimet e udhëtimit, nëse jeton jashtë Tiranës (Tiny Paws Haven nuk paguan transportin)',
      ],
      moneyClosing:
        'Nuk kërkojmë tarifë birësimi dhe nuk pranojmë donacione. Të kërkojmë vetëm të jesh gati për shpenzimet reale të rritjes së një maceje të shëndetshme.',
      notDoTitle: 'Çfarë nuk bëjmë',
      notDo: [
        {
          label: 'Nuk jemi strehimore',
          text: 'Jemi dy njerëz që kujdesemi për një kotele në të njëjtën kohë në shtëpinë tonë.',
        },
        {
          label: 'Nuk mbledhim donacione',
          text: 'Asnjë link për grumbullim fondesh, asnjë tarifë birësimi.',
        },
        {
          label: 'Nuk japim një kotele pa u njohur më parë',
          text: 'Një bisedë e shkurtër mbron si ty, ashtu edhe kotelen.',
        },
        {
          label: 'Nuk paguajmë transport jashtë Tiranës',
          text: 'Jashtë qytetit, udhëtimi planifikohet bashkë dhe mbulohet nga birësuesi.',
        },
      ],
      ctaTitle: 'Gati për të na shkruar?',
      ctaBtn: 'Apliko për birësim',
    },
    happy: {
      h1: 'Histori të lumtura',
      subtitle:
        'Çdo kotele që largohet nga apartamenti ynë merr me vete një pjesë të zemrës sonë dhe nis jetën e saj të vërtetë. Ja macet që e gjetën tashmë shtëpinë e tyre.',
      stories: [
        {
          name: 'Mochi',
          badge: 'I birësuar · 1 tetor 2026',
          photoKey: 'mochi',
          caption: 'Mochi, i sigurt dhe i rritur shumë në shtëpinë e tij të re.',
          story:
            'Mochi u shpëtua në gusht 2026 me ndihmën e Animal Rescue Albania (@arsalbania). Qëndroi me ne rreth gjashtë javë, para se të shkonte në familjen e tij të re më 1 tetor 2026. Familja e tij na dërgon ende foto dhe lajme: është rritur jashtëzakonisht shumë dhe është i sigurt e i lumtur.',
        },
        {
          name: 'Mushi, tani Pashëm',
          badge: 'I birësuar · 24 korrik 2026',
          photoKey: 'pashem',
          caption: 'Pashëm (dikur Mushi), një emër që i shkon fiks.',
          story:
            "Mushi ishte një kotele e urtë dhe shumë e dashur. Më 24 korrik 2026 u birësua nga një shoqja jonë, e cila e quajti Pashëm. Nuk mund t'i zgjidhte një emër më të bukur.",
        },
        {
          name: 'Cinnamon, tani Koko',
          badge: 'E birësuar · Prej më shumë se një viti',
          photoKey: 'koko',
          caption:
            'Koko (dikur Cinnamon), nga 600 gramë pranë një lokali në Tiranë në një mace të dashur familjeje.',
          story:
            'E gjetëm Cinnamon-in vetëm pranë një lokali në Tiranë në korrik 2025. Peshonte vetëm 600 gramë, aq e vogël sa futej në pëllëmbë të dorës. Sot quhet Koko dhe prej më shumë se një viti jeton e lumtur me një familje amerikane.',
        },
      ],
      ctaTitle: 'Do të jesh historia tjetër e lumtur?',
      ctaText: 'Tani me ne është Nora, gati për të njohur familjen e saj.',
      ctaPrimary: 'Njihu me Norën',
      ctaSecondary: 'Apliko për birësim',
    },
    about: {
      h1: 'Dy njerëz, një kotele në të njëjtën kohë',
      subtitle: 'Dy njerëz në Tiranë, një kotele rruge në të njëjtën kohë. Foster. Rehome. Repeat.',
      photoCaption: 'Nora duke u qetësuar në shtëpi në Tiranë.',
      whyTitle: 'Pse e nisëm Tiny Paws Haven',
      whyP1:
        'Duke jetuar në Tiranë, sheh kotele rruge pothuajse çdo javë. Nuk mund të shpëtojmë çdo mace të qytetit dhe nuk jemi strehimore. Ajo që mund të bëjmë mirë është të hapim derën e apartamentit tonë për një kotele në të njëjtën kohë.',
      whyP2:
        "Kur një kotele e vogël hyn në shtëpinë tonë, merr një larje të ngrohtë, vizitë te veterineri i lagjes, dehelmim, një vend të qetë për t'u qetësuar dhe gjithë përkëdheljet që i duhen derisa të jetë gati për familjen e saj.",
      oneTitle: 'Pse një kotele në të njëjtën kohë?',
      oneText:
        'Sepse kur kujdesesh për njërën, e njeh vërtet. Mësojmë si fle, si luan, nëse është e ndrojtur apo e guximshme dhe çfarë shtëpie do ta bënte të lumtur. Vetëm pasi vendoset e sigurt në familjen e saj të re, i hapim derën tjetrës.',
      noDonationsTitle: 'Pa donacione, vetëm birësime',
      noDonationsText:
        'Tiny Paws Haven është projekti ynë personal. Nuk kërkojmë para dhe nuk pranojmë donacione. Mënyra më e mirë për të na ndihmuar është e thjeshtë: birëso kotelen që kemi tani në kujdes nëse je gati, ose shpërndaje faqen e saj me një mik që po kërkon një mace.',
      contactTitle: 'Si të na kontaktosh',
      ctaPrimary: 'Njihu me Norën',
      ctaSecondary: 'Apliko për birësim',
    },
    adopt: {
      h1: 'Apliko për të birësuar Norën',
      subtitle:
        'Disa pyetje praktike (2-3 minuta) për të kuptuar nëse Nora do të ndihej mirë te ti. Nuk është provim, vetëm fillimi i bisedës sonë. Të përgjigjemi brenda 24-48 orësh.',
      quickContactLead: 'Ke një pyetje të shpejtë më parë? Na shkruaj në ',
      quickContactMid1: ', ',
      quickContactMid2: ' ose me email në ',
      quickContactEnd: '.',
      steps: [
        'Hapi 1 nga 3: Rreth teje',
        'Hapi 2 nga 3: Shtëpia jote',
        'Hapi 3 nga 3: Përkushtimi dhe biseda',
      ],
      btnNext: 'Vazhdo',
      btnBack: 'Prapa',
      btnSubmit: 'Dërgo aplikimin',
      sendingLabel: 'Duke dërguar...',
      step1Title: 'Kush je dhe ku jeton',
      nameLabel: 'Emri yt',
      namePlaceholder: 'p.sh. Era',
      emailLabel: 'Email-i yt',
      emailPlaceholder: 'emri@shembull.com',
      contactLabel: 'Numri i WhatsApp ose profili në Instagram',
      contactHint: 'që të të shkruajmë më lehtë',
      contactPlaceholder: '+355... ose @emri',
      locationLabel: 'Ku jeton?',
      locationOptions: ['Tiranë', 'Diku tjetër në Shqipëri', 'Jashtë vendit'],
      locationNote:
        'Mirë ta dish: Tiny Paws Haven nuk paguan transportin. Brenda Shqipërisë biem dakord për marrjen; për jashtë vendit kërkohen vaksina, dokumente eksporti dhe kohë pritjeje, të gjitha me shpenzimet e tua.',
      householdLabel: 'Me kë jeton?',
      householdOptions: ['Jetoj vetëm', 'Me partnerin/en', 'Me shokë/shoqe shtëpie', 'Me fëmijë'],
      kidsAgeLabel: 'Sa vjeç janë fëmijët?',
      step2Title: 'Shtëpia dhe siguria',
      housingLabel: 'Shtëpia është në pronësinë tënde apo me qira?',
      housingOptions: ['Në pronësinë time', 'Me qira'],
      landlordLabel: 'A është dakord pronari i shtëpisë që të mbash një mace?',
      landlordOptions: ['Po', 'Ende jo, do ta pyes'],
      indoorLabel: 'A do të jetojë Nora vetëm brenda, apo do të ketë dalje jashtë?',
      indoorOptions: ['Vetëm brenda në shtëpi', 'Brenda me ballkon ose verandë', 'Me dalje jashtë'],
      netsLabel: 'A kanë dritaret dhe ballkonet rrjeta mbrojtëse ose rrjeta kundër mushkonjave?',
      netsOptions: ['Po', "Jo, por mund t'i vendos", 'Jo'],
      otherPetsLabel: 'A ke kafshë të tjera në shtëpi?',
      otherPetsOptions: ['Jo', 'Po'],
      otherPetsInfoLabel:
        'Na trego shkurt për to: çfarë kafshësh janë dhe nëse janë të vaksinuara e të sterilizuara.',
      hoursLabel: 'Rreth sa orë në ditë do të qëndronte Nora vetëm në shtëpi?',
      hoursOptions: ['0-4 orë', '4-8 orë', 'Më shumë se 8 orë'],
      step3Title: 'Përkushtimi dhe biseda',
      whyLabel: 'Çfarë të tërhoqi te Nora?',
      whyPlaceholder: 'Mjaftojnë dy-tre fjali.',
      agreementsTitle: 'Tre konfirmime të qarta para dërgimit:',
      agreements: [
        'E kuptoj që dozat e tjera të vaksinës dhe sterilizimi i ardhshëm i Norës janë përgjegjësia dhe shpenzimi im.',
        'Jam i/e disponueshëm për një bisedë të shkurtër ose video-telefonatë njohëse me ne para birësimit.',
        "Nëse në të ardhmen, për çfarëdo arsye, nuk mund ta mbaj më Norën, premtoj t'ju kontaktoj më parë juve që t'i gjejmë bashkë një shtëpi të sigurt.",
      ],
      privacyNote:
        'Të dhënat e tua i përdorim vetëm për të vlerësuar këtë birësim. Asnjë buletin informativ, asnjë ndarje me palë të treta. Mund të kërkosh fshirjen e tyre në çdo kohë në tinypawshaven7@gmail.com.',
      errors: {
        required: 'Plotëso këtë fushë që të mund të të kontaktojmë.',
        email: 'Ky email nuk duket i vlefshëm. A mund ta kontrollosh edhe një herë?',
        agreements: 'Shëno të treja kutizat para se ta dërgosh.',
        technical:
          'Diçka shkoi keq gjatë dërgimit. Provo përsëri, ose na shkruaj drejtpërdrejt në tinypawshaven7@gmail.com.',
      },
      thankYou: {
        h2: 'Faleminderit! E morëm aplikimin tënd.',
        p1: 'Do ta lexojmë dhe do të të përgjigjemi brenda 24-48 orësh me email, WhatsApp ose Instagram.',
        p2: 'Ndërkohë mund të ndjekësh ditët e Norës në Instagram (@tinypawshaven7) ose të lexosh historitë tona të lumtura.',
        backHome: 'Kthehu në faqen kryesore',
        readHappy: 'Lexo historitë e lumtura',
      },
    },
    notFound: {
      kicker: '404 · Faqja nuk u gjet',
      h1: 'Duket sikur një kotele ka ecur mbi tastierë.',
      text: 'Kjo faqe nuk ekziston më (ose nuk ka qenë kurrë këtu). Pa merak: Nora po të pret vetëm një klikim larg.',
      linkCats: 'Njihu me Norën',
      linkAdopt: 'Apliko për birësim',
      linkHappy: 'Histori të lumtura',
    },
  },
};
