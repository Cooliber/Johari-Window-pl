import React from 'react';
import type { Quadrant, ExplorationTool, CognitiveBias, QuizQuestion, FounderPersona, FounderScenario } from './types';

const iconClasses = "w-8 h-8 text-white";

export const QUADRANT_DATA: Quadrant[] = [
  {
    title: "Strefa Otwarta",
    known: "Znane sobie i znane innym",
    description: "Reprezentuje cechy, zachowania i informacje, które są jawne. To obszar efektywnej komunikacji i zaufania.",
    bgColor: "bg-cyan-500/10",
    borderColor: "hover:border-cyan-400",
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className={iconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
    ),
  },
  {
    title: "Ślepa Plamka",
    known: "Nieznane sobie, ale znane innym",
    description: "Obejmuje to, co inni w Tobie widzą, a czego Ty nie jesteś świadom/a - nawyki, maniery, nieuświadomione reakcje.",
    bgColor: "bg-yellow-500/10",
    borderColor: "hover:border-yellow-400",
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className={iconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59" />
        </svg>
    ),
  },
  {
    title: "Strefa Ukryta",
    known: "Znane sobie, ale nieznane innym",
    description: "Twoje prywatne myśli, uczucia, tajemnice i lęki, które świadomie lub nieświadomie ukrywasz przed światem.",
    bgColor: "bg-blue-500/10",
    borderColor: "hover:border-blue-400",
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className={iconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
    ),
  },
  {
    title: "Strefa Nieznana",
    known: "Nieznane sobie i nieznane innym",
    description: "Ukryty potencjał, nieodkryte talenty, wyparte lęki. To obszar największych możliwości i głębokiego rozwoju.",
    bgColor: "bg-green-500/10",
    borderColor: "hover:border-green-400",
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className={iconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    ),
  },
];

const toolIconClasses = "w-10 h-10 text-purple-300";

export const EXPLORATION_TOOLS: ExplorationTool[] = [
    {
        title: "Ciekawość",
        description: "Silnik całego procesu. Zadawaj pytania, na które nikt, łącznie z Tobą, nie zna odpowiedzi.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={toolIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
        )
    },
    {
        title: "Eksperyment",
        description: "Celowo wchodź w nowe sytuacje. Zmień środowisko, podejmij się trudnego zadania, przetestuj swoje granice.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={toolIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 15.75v-1.5M3.75 9.75v-1.5M15 3.75l-7.5 7.5 7.5 7.5M20.25 3.75l-7.5 7.5 7.5 7.5" />
            </svg>
        )
    },
    {
        title: "Introspekcja",
        description: "Praca z coachem lub terapeutą, medytacja i głęboka refleksja mogą przynieść nagłe wglądy (aha-moments).",
        icon: (
             <svg xmlns="http://www.w3.org/2000/svg" className={toolIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.115 5.19l.319 1.913A6 6 0 0012 12h0a6 6 0 005.566-4.897l.319-1.913m-11.432 0a9.97 9.97 0 0111.432 0m-11.432 0c-.091.34-.16.69-.208 1.052A9.962 9.962 0 0012 15a9.962 9.962 0 005.792-1.948c-.048-.362-.117-.712-.208-1.052M6.115 5.19A9.971 9.971 0 0012 3c1.227 0 2.397.23 3.5.645A9.971 9.971 0 006.115 5.19z" />
            </svg>
        )
    },
    {
        title: "Obserwacja",
        description: "Analizuj swoje reakcje na kryzys. Nieznane zdolności adaptacyjne i przywódcze często objawiają się pod presją.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={toolIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path d="M12 17.25c-3.145 0-6-1.785-6-4.5s2.855-4.5 6-4.5 6 1.785 6 4.5-2.855 4.5-6 4.5z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 17.25c-3.145 0-6-1.785-6-4.5s2.855-4.5 6-4.5 6 1.785 6 4.5-2.855 4.5-6 4.5z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75a.75.75 0 100-1.5.75.75 0 000 1.5z" />
            </svg>
        )
    },
    {
        title: "Nauka Nowej Umiejętności",
        description: "Opanowanie czegoś zupełnie nowego (język, instrument) tworzy nowe ścieżki neuronowe i odkrywa ukryte zdolności.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={toolIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5z" />
            </svg>
        )
    },
    {
        title: "Podróże",
        description: "Zanurzenie w obcej kulturze kwestionuje Twoje fundamentalne założenia i odkrywa nieznane aspekty tożsamości.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={toolIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 0 0 9-9 9 9 0 0 0-9-9 9 9 0 0 0-9 9 9 9 0 0 0 9 9z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 9a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v0a3 3 0 0 1-3 3v0a3 3 0 0 1-3-3v0z" />
                <path d="M1 12h22" />
            </svg>
        )
    },
    {
        title: "Mentorstwo",
        description: "Bycie mentorem lub podopiecznym otwiera lustro, w którym możesz zobaczyć swoje nieuświadomione kompetencje.",
        icon: (
             <svg xmlns="http://www.w3.org/2000/svg" className={toolIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
        )
    },
    {
        title: "Pisanie Dziennika",
        description: "Regularne zapisywanie myśli bez cenzury jest jak sejsmograf dla podświadomości, który ujawnia ukryte wzorce.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={toolIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
        )
    },
    {
        title: "Kreatywna Ekspresja",
        description: "Malowanie, muzyka, taniec. Wyrażanie siebie bez słów omija logiczny umysł, dając dostęp do głębszych prawd.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={toolIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.62a8.983 8.983 0 013.361-6.867 8.21 8.21 0 00-2.422-1.332z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V3m6 6h3m-6 6v3m-6-6H3m12-6l2.12-2.12M6 18l-2.12 2.12M18 6l2.12 2.12M6 6l-2.12-2.12" />
            </svg>
        )
    },
    {
        title: "Wolontariat",
        description: "Działanie na rzecz innych w nowym kontekście może ujawnić nieznane dotąd pokłady empatii, cierpliwości i talentów.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={toolIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
        )
    },
    {
        title: "Praca z Ciałem",
        description: "Poprzez jogę, taniec czy sztuki walki uczysz się, jak emocje i wspomnienia są zapisane w ciele, uwalniając je.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={toolIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.91 15.148a3 3 0 01-4.242 0l-1.06-1.06a3 3 0 010-4.242l4.242-4.243a3 3 0 014.242 0l1.06 1.06a3 3 0 010 4.242l-4.242 4.243z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.646 16.354a3 3 0 010-4.242l2.122-2.121a3 3 0 014.242 0l1.06 1.06" />
            </svg>
        )
    },
    {
        title: "Dekonstrukcja Przekonań",
        description: "Aktywne kwestionowanie fundamentalnych przekonań o sobie i świecie. Co jeśli to, w co wierzysz, nie jest prawdą?",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={toolIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                 <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
            </svg>
        )
    },
     {
        title: "Grupy Mastermind",
        description: "Dzielenie się wyzwaniami w zaufanej grupie daje dostęp do zbiorowej mądrości, która oświetla Twoje ślepe punkty.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={toolIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
    {
        title: "Storytelling",
        description: "Opowiadanie historii swojego życia innym pozwala przeformułować narrację i odkryć w sobie bohatera, nie ofiarę.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={toolIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                 <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 3h9.75m-9.75 3h9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
    {
        title: "Czas w Naturze",
        description: "Regularne odłączanie się od cywilizacji i technologii pozwala usłyszeć cichy głos intuicji i wewnętrznej mądrości.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={toolIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
            </svg>
        )
    },
    {
        title: "Praktyka Wdzięczności",
        description: "Codzienne skupianie się na tym, co masz, a nie na tym, czego Ci brakuje, odkrywa nieznane zasoby siły i odporności.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={toolIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.5c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V3a.75.75 0 01.75-.75A2.25 2.25 0 0118 4.5v.75a2.25 2.25 0 01-2.25 2.25H15M6.633 10.5c-1.636 0-2.967.74-3.633 1.667v2.417c0 .621.504 1.125 1.125 1.125h3.75c.621 0 1.125-.504 1.125-1.125V12.167c-.666-.927-1.997-1.667-3.633-1.667z" />
            </svg>
        )
    },
    {
        title: "Mówienie 'Tak'",
        description: "Zgadzaj się na propozycje i możliwości, które normalnie byś odrzucił/a. To autostrada do wyjścia ze strefy komfortu.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={toolIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                 <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 15l3-3m0 0l-3-3m3 3h-7.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
    {
        title: "Myślenie Systemowe",
        description: "Analizowanie siebie jako elementu większych systemów (rodzina, firma, społeczeństwo) ujawnia nieświadome role i dynamiki.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={toolIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
            </svg>
        )
    },
    {
        title: "Aktywne Słuchanie",
        description: "Słuchanie innych, aby zrozumieć, a nie żeby odpowiedzieć. W ich historiach często znajdujemy echa własnych nieznanych prawd.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={toolIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
            </svg>
        )
    },
    {
        title: "Cyfrowy Detox",
        description: "Świadome, okresowe odłączenie się od strumienia informacji z zewnątrz pozwala usłyszeć sygnały płynące z Twojego wnętrza.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={toolIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m12 4.5-1.5-1.5m-9-3l-1.5-1.5M15 5.25l-1.5 1.5m-6 3l-1.5 1.5M3 12a9 9 0 1118 0 9 9 0 01-18 0z" />
            </svg>
        )
    }
];

export const FOUNDER_PERSONAS: FounderPersona[] = [
    {
        id: 'overwhelmed_ceo',
        name: 'Overwhelmed CEO',
        description: 'Jesteś założycielem, który czuje się przytłoczony codziennymi obowiązkami, walcząc z zarządzaniem czasem i delegowaniem zadań.',
        blindSpotFocus: ['micromanaging', 'procrastination', 'overconfidence'],
        color: 'bg-red-500/20',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-red-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
        )
    },
    {
        id: 'micromanaging_founder',
        name: 'Micromanaging Founder',
        description: 'Jesteś założycielem, który ma trudności z delegowaniem zadań i ufaniem zespołowi, co prowadzi do wypalenia i hamuje wzrost firmy.',
        blindSpotFocus: ['delegation', 'trust', 'control'],
        color: 'bg-orange-500/20',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-orange-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
    {
        id: 'procrastinating_innovator',
        name: 'Procrastinating Innovator',
        description: 'Jesteś założycielem z wizją, ale masz tendencję do odkładania decyzji strategicznych i zadań operacyjnych.',
        blindSpotFocus: ['procrastination', 'decision_making', 'execution'],
        color: 'bg-purple-500/20',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-purple-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    }
];


const biasIconClasses = "w-10 h-10 text-orange-300";

export const COGNITIVE_BIASES_DATA: CognitiveBias[] = [
    {
        title: "Efekt Potwierdzenia",
        description: "Tendencja do szukania i interpretowania informacji w sposób, który potwierdza nasze wcześniejsze przekonania.",
        example: "Osoba wierząca, że picie kawy jest zdrowe, będzie czytać tylko artykuły potwierdzające tę tezę, ignorując te, które wskazują na jej szkodliwość.",
        mitigation: "Aktywnie szukaj argumentów i dowodów przeczących Twoim przekonaniom. Zadaj sobie pytanie: 'Co musiałoby się stać, abym zmienił zdanie?'.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10 10.5l2 2 4-4" />
            </svg>
        )
    },
    {
        title: "Efekt Zakotwiczenia",
        description: "Poleganie w zbyt dużym stopniu na pierwszej otrzymanej informacji ('kotwicy') przy podejmowaniu decyzji.",
        example: "Pierwsza cena, jaką widzisz za produkt (np. 1000 zł), staje się punktem odniesienia. Cena 700 zł wydaje się okazją, nawet jeśli realna wartość produktu to 500 zł.",
        mitigation: "Przed podjęciem decyzji, zbadaj temat z różnych źródeł, aby ustalić własny punkt odniesienia. Świadomie kwestionuj pierwszą informację.",
        icon: (
             <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6.375l-2.25 2.25L9 7.5l-2.25 2.25L4.5 12l2.25 2.25L9 16.5l2.25-2.25L13.5 16.5l2.25-2.25L18 12l-2.25-2.25L13.5 7.5l-2.25-2.25L9 3.75z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25" />
            </svg>
        )
    },
    {
        title: "Heurystyka Dostępności",
        description: "Przecenianie znaczenia informacji, które łatwiej przychodzą nam do głowy (bo są świeże, emocjonalne lub medialne).",
        example: "Po obejrzeniu wiadomości o katastrofie lotniczej, boimy się latać samolotem, mimo że statystycznie jest to bezpieczniejsze niż jazda samochodem.",
        mitigation: "Podejmując decyzje, opieraj się na danych statystycznych i faktach, a nie na anegdotach czy emocjonalnych historiach. Zastanów się, jak często dane zdarzenie faktycznie występuje.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 004.472-1.548.75.75 0 01.819.162l.32.32a.75.75 0 01-.226 1.078A10.5 10.5 0 0112 21a10.5 10.5 0 01-9-5.462.75.75 0 011.078-.226l.32-.32zM12 9a.75.75 0 01.75.75v5.25a.75.75 0 01-1.5 0V9.75A.75.75 0 0112 9z" />
            </svg>
        )
    },
    {
        title: "Efekt Dunninga-Krugera",
        description: "Osoby niewykwalifikowane mają tendencję do przeceniania swoich umiejętności, a eksperci do ich niedoceniania.",
        example: "Ktoś, kto przeczytał jeden artykuł o inwestowaniu, uważa się za eksperta, podczas gdy doświadczony makler stale podkreśla ryzyko i swoją niewiedzę.",
        mitigation: "Bądź pokorny wobec wiedzy. Zawsze zakładaj, że jest coś, czego jeszcze nie wiesz. Proś o feedback i słuchaj ekspertów, jednocześnie kwestionując własne kompetencje.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
            </svg>
        )
    },
    {
        title: "Błąd Przeżywalności",
        description: "Koncentrowanie się na osobach/rzeczach, które 'przetrwały' proces, ignorując te, które odpadły (a które często stanowią większość).",
        example: "Słuchając historii sukcesu Billa Gatesa i myśląc, że rzucenie studiów to dobry pomysł, ignorujemy tysiące osób, które rzuciły studia i nie odniosły sukcesu.",
        mitigation: "Zawsze szukaj 'cichych dowodów' – co stało się z tymi, którym się nie udało? Analizuj porażki równie wnikliwie jak sukcesy, aby uzyskać pełen obraz.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path d="M12 12.75c-1.148 0-2.08.932-2.08 2.08s.932 2.08 2.08 2.08 2.08-.932 2.08-2.08-.932-2.08-2.08-2.08z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25c-2.3 0-4.16 2.03-4.16 4.5s1.86 4.5 4.16 4.5 4.16-2.03 4.16-4.5-1.86-4.5-4.16-4.5zM12 21a9 9 0 100-18 9 9 0 000 18z" />
            </svg>
        )
    },
    {
        title: "Efekt Podczepienia",
        description: "Tendencja do robienia lub wierzenia w coś, ponieważ wiele innych osób tak robi lub w to wierzy. Inaczej 'mentalność stada'.",
        example: "Inwestowanie w akcje firmy, która jest popularna, bez analizy jej fundamentów, tylko dlatego, że 'wszyscy to robią'.",
        mitigation: "Podejmuj decyzje w oparciu o własną analizę i wartości, a nie popularność. Zadaj pytanie: 'Czy nadal bym tak uważał, gdyby nikt inny tego nie robił?'.",
        icon: (
             <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.512 2.72a3 3 0 01-4.682-2.72 9.094 9.094 0 013.741-.479m7.512 2.72c-.873.34-1.845.548-2.88.548s-2.007-.208-2.88-.548m4.382 5.253a9.043 9.043 0 01-9.284 0M12 3a3 3 0 013 3v.015c0 .63.136 1.238.38 1.799a4.5 4.5 0 011.01 2.518c0 .356.074.703.21 1.025l.89 1.83a3 3 0 01-5.01 2.738M9 3a3 3 0 00-3 3v.015c0 .63-.136 1.238-.38 1.799a4.5 4.5 0 00-1.01 2.518c0 .356-.074.703-.21 1.025l-.89 1.83a3 3 0 005.01 2.738" />
            </svg>
        )
    },
    {
        title: "Podstawowy Błąd Atrybucji",
        description: "Skłonność do przypisywania cudzych zachowań cechom osobowości, a niedocenianie wpływu czynników sytuacyjnych.",
        example: "Ktoś Cię mija na drodze – myślisz 'co za arogant!', a nie 'może wiezie kogoś do szpitala'. Własne błędy tłumaczymy sytuacją ('spóźniłem się, bo były korki').",
        mitigation: "Ćwicz empatię. Zanim ocenisz czyjeś zachowanie, zastanów się, jakie czynniki sytuacyjne mogły na nie wpłynąć. Daj ludziom kredyt zaufania (zasada życzliwości).",
        icon: (
             <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5l-3-3m0 0l-3 3m3-3v12" />
            </svg>
        )
    },
    {
        title: "Efekt Aureoli",
        description: "Pozytywne lub negatywne wrażenie na temat jednej cechy danej osoby wpływa na naszą ocenę jej innych, niepowiązanych cech.",
        example: "Uważamy, że atrakcyjna fizycznie osoba jest również inteligentna i godna zaufania, mimo braku dowodów.",
        mitigation: "Oceniaj każdą cechę lub umiejętność oddzielnie. Staraj się opierać ocenę na konkretnych danych i zachowaniach, a nie na ogólnym wrażeniu.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.62a8.983 8.983 0 013.361-6.867 8.21 8.21 0 00-2.422-1.332z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V3m6 6h3m-6 6v3m-6-6H3" />
            </svg>
        )
    },
     {
        title: "Błąd Utopionych Kosztów",
        description: "Kontynuowanie działania lub inwestycji z powodu już poniesionych kosztów (czasu, pieniędzy, emocji), nawet jeśli jest to nieracjonalne.",
        example: "Siedzisz w kinie na złym filmie, ale zostajesz do końca, bo 'szkoda pieniędzy za bilet'. Kontynuujesz nierentowny projekt, 'bo już tyle w niego włożyłem'.",
        mitigation: "Podejmuj decyzje w oparciu o przyszłe koszty i korzyści, ignorując to, co już zostało zainwestowane. Zadaj pytanie: 'Gdybym dzisiaj zaczynał od zera, czy podjąłbym tę samą decyzję?'.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                 <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        )
    },
    {
        title: "Efekt Negatywności",
        description: "Większy wpływ negatywnych doświadczeń, informacji i emocji na nasz stan psychiczny niż tych pozytywnych o tej samej sile.",
        example: "Dostajesz 10 komplementów i jedną krytyczną uwagę – przez cały dzień myślisz tylko o tej jednej krytyce.",
        mitigation: "Świadomie praktykuj wdzięczność. Aktywnie celebruj i zapamiętuj pozytywne momenty. Stosuj technikę 'reframingu' – szukania pozytywnych aspektów w negatywnych sytuacjach.",
        icon: (
             <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 12H6" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.364 15.364A9 9 0 115.636 5.636" />
            </svg>
        )
    },
    {
        title: "Błąd Optymizmu",
        description: "Nierealistyczna wiara, że jest się mniej narażonym na negatywne zdarzenia i bardziej na pozytywne niż inni ludzie.",
        example: "'Mnie się to nie przydarzy' – myślenie o wypadkach, chorobach czy uzależnieniach. Przecenianie szans na wygraną w loterii.",
        mitigation: "Stosuj 'premortem' – wyobraź sobie, że Twój plan się nie powiódł i zastanów się, co mogło do tego doprowadzić. Analizuj ryzyko w sposób obiektywny, opierając się na danych.",
        icon: (
             <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                 <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636" />
            </svg>
        )
    },
    {
        title: "Błąd Wstecznej Pewności",
        description: "Postrzeganie przeszłych wydarzeń jako bardziej przewidywalnych, niż były w rzeczywistości. 'Wiedziałem, że tak będzie'.",
        example: "Po ogłoszeniu wyników wyborów, wiele osób twierdzi, że 'od początku było wiadomo', kto wygra, chociaż przed wyborami sondaże były niepewne.",
        mitigation: "Prowadź dziennik decyzyjny – zapisuj swoje przewidywania i powody, które za nimi stały. Pozwoli to obiektywnie ocenić, co faktycznie wiedziałeś w danym momencie.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
    {
        title: "Błąd Ślepej Plamki",
        description: "Tendencja do dostrzegania błędów poznawczych u innych, przy jednoczesnym niedostrzeganiu ich u siebie.",
        example: "'Mój szef kompletnie ulega efektowi potwierdzenia, ale ja jestem całkowicie obiektywny w swoich ocenach'.",
        mitigation: "Zaakceptuj fakt, że Ty również jesteś podatny na błędy poznawcze. Proś innych o szczery feedback na temat Twojego procesu decyzyjnego. Regularnie kwestionuj własne myślenie.",
        icon: (
             <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.25A3 3 0 018.25 3h7.5a3 3 0 013 3v7.5a3 3 0 01-3 3h-7.5a3 3 0 01-3-3v-7.5zM12 12a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
     {
        title: "Efekt Fałszywego Konsensusu",
        description: "Przecenianie stopnia, w jakim inni ludzie podzielają nasze opinie, przekonania i zachowania.",
        example: "Zakładanie, że wszyscy Twoi znajomi zgadzają się z Twoimi poglądami politycznymi, a potem bycie zszokowanym, gdy okazuje się inaczej.",
        mitigation: "Pamiętaj, że Twoja perspektywa jest tylko jedną z wielu. Angażuj się w rozmowy z ludźmi o odmiennych poglądach, aby lepiej zrozumieć różnorodność opinii.",
        icon: (
             <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.512 2.72a3 3 0 01-4.682-2.72 9.094 9.094 0 013.741-.479M12 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        )
    },
    {
        title: "Błąd Planowania",
        description: "Tendencja do niedoceniania czasu, kosztów i ryzyka przyszłych działań, a przeceniania ich korzyści.",
        example: "Myślisz, że remont kuchni zajmie tydzień i 5000 zł. W rzeczywistości trwa miesiąc i kosztuje 10000 zł.",
        mitigation: "Planując, pomnóż swoje szacunki czasowe i budżetowe (np. przez 1.5). Rozbijaj duże projekty na mniejsze zadania. Analizuj podobne projekty z przeszłości.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18" />
            </svg>
        )
    },
    {
        title: "Efekt Ramki (Framing)",
        description: "Sposób przedstawienia informacji (ramka) wpływa na nasze decyzje, nawet jeśli treść merytoryczna jest taka sama.",
        example: "Produkt '80% beztłuszczowy' sprzedaje się lepiej niż 'zawiera 20% tłuszczu'. 'Szansa na przeżycie 90%' brzmi lepiej niż '10% ryzyko śmierci'.",
        mitigation: "Staraj się przeformułować problem na kilka różnych sposobów. Zastanów się, jak alternatywne przedstawienie informacji wpłynęłoby na Twoją decyzję. Patrz na liczby bezwzględne.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 4.5v15m6-15v15m-10.5-6H19.5M3 21h18M3 3h18" />
            </svg>
        )
    },
    {
        title: "Myślenie Grupowe",
        description: "Dążenie do zgody i spójności w grupie kosztem racjonalnej oceny alternatyw. Prowadzi do podejmowania złych decyzji.",
        example: "Zespół projektowy kontynuuje pracę nad skazanym na porażkę produktem, bo nikt nie chce być 'tym negatywnym' i zaburzać harmonii.",
        mitigation: "Wprowadź rolę 'adwokata diabła', który ma za zadanie kwestionować dominujące opinie. Zachęcaj do anonimowego wyrażania obaw. Lider powinien wstrzymać się z wyrażeniem własnej opinii na początku.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
        )
    },
    {
        title: "Efekt Autorytetu",
        description: "Skłonność do przypisywania większej wagi opinii osób postrzeganych jako autorytety, bez krytycznej oceny ich argumentów.",
        example: "Wiara w poradę medyczną celebryty, a nie lekarza. Przyjmowanie założeń szefa bez kwestionowania, nawet jeśli wydają się błędne.",
        mitigation: "Oddzielaj osobę od argumentu. Oceniaj meritum wypowiedzi, a nie tytuły czy status osoby, która ją wygłasza. Zawsze pytaj o dowody i uzasadnienie.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        )
    },
    {
        title: "Klątwa Wiedzy",
        description: "Gdy już coś wiemy, trudno nam sobie wyobrazić, że ktoś inny może tego nie wiedzieć. Utrudnia to skuteczną komunikację.",
        example: "Ekspert IT tłumaczący problem laikowi, używając technicznego żargonu i zakładając, że podstawy są oczywiste dla wszystkich.",
        mitigation: "Tłumacząc coś, zawsze zaczynaj od podstaw. Używaj prostego języka i analogii. Poproś odbiorcę, aby powtórzył to, co zrozumiał, aby sprawdzić, czy komunikacja była skuteczna.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
            </svg>
        )
    },
    {
        title: "Iluzja Kontroli",
        description: "Tendencja do przeceniania swojej zdolności do kontrolowania lub wpływania na zdarzenia, które są w rzeczywistości losowe.",
        example: "Wybieranie 'szczęśliwych' numerów w lotto. Gracz w kasynie rzucający kostką mocniej, gdy chce uzyskać wysoki wynik.",
        mitigation: "Rozróżniaj to, na co masz wpływ, od tego, co jest poza Twoją kontrolą (stoicka dychotomia kontroli). Skupiaj się na procesie i decyzjach, a nie na losowych wynikach.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.82m5.84-2.56a12.022 12.022 0 01-11.68 0M12 2.25a2.985 2.985 0 00-2.23 4.93l-3.3 3.3a2.25 2.25 0 00-3.18 3.18l3.3 3.3c1.37 1.37 3.59 1.37 4.96 0l3.3-3.3a2.985 2.985 0 004.93-2.23c0-.82-.33-1.58-.88-2.13l-4.24-4.24-.88-.88A2.985 2.985 0 0012 2.25z" />
            </svg>
        )
    },
    {
        title: "Efekt Posiadania",
        description: "Przypisujemy wyższą wartość rzeczom, które posiadamy, w porównaniu do identycznych rzeczy, których nie posiadamy.",
        example: "Sprzedając swój używany kubek, żądasz za niego 20 zł, ale sam byłbyś gotów zapłacić za taki sam kubek tylko 10 zł.",
        mitigation: "Podejmując decyzję o sprzedaży, zadaj sobie pytanie: 'Ile byłbym gotów zapłacić, aby dzisiaj kupić ten przedmiot?'. To pomaga oddzielić emocjonalne przywiązanie od realnej wartości rynkowej.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a2.25 2.25 0 01-2.25 2.25H5.25a2.25 2.25 0 01-2.25-2.25v-8.25M12 4.875A2.625 2.625 0 1014.625 7.5H12V4.875z" />
                 <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.875c-1.28 0-2.394.8-2.73 1.898m4.982.254a2.625 2.625 0 01-2.252-1.354M12 12.75v6" />
            </svg>
        )
    },
    {
        title: "Efekt Skupienia",
        description: "Tendencja do przywiązywania zbyt dużej wagi do jednego, wyróżniającego się aspektu zjawiska, ignorując inne, równie ważne.",
        example: "Myślenie, że przeprowadzka do słonecznej Kalifornii uczyni nas szczęśliwszymi, skupiając się na pogodzie i ignorując koszty życia, korki i odległość od rodziny.",
        mitigation: "Twórz listy 'za' i 'przeciw'. Analizuj problem z wielu różnych perspektyw. Zastanów się, jakie inne czynniki, oprócz tego jednego, mają znaczenie.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                 <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 1.92.854 3.633 2.188 4.755V18a2.25 2.25 0 002.25 2.25h1.5a2.25 2.25 0 002.25-2.25v-2.25a.75.75 0 00-1.5 0v2.25a.75.75 0 01-.75.75h-1.5a.75.75 0 01-.75-.75V13.5a.75.75 0 00-.01-1.033 4.484 4.484 0 001.99 0 .75.75 0 00-.01 1.033V18a2.25 2.25 0 002.25 2.25h1.5a2.25 2.25 0 002.25-2.25v-4.505c1.334-1.122 2.188-2.835 2.188-4.755z" />
            </svg>
        )
    },
    {
        title: "Złudzenie Prawdy Iluzorycznej",
        description: "Tendencja do wierzenia w informację jako prawdziwą po wielokrotnym jej usłyszeniu, niezależnie od jej faktycznej prawdziwości.",
        example: "Powtarzane w mediach hasło reklamowe lub fake news zaczyna być postrzegane jako fakt, nawet jeśli na początku budziło wątpliwości.",
        mitigation: "Zawsze weryfikuj źródła informacji, zwłaszcza tych, które słyszysz wielokrotnie. Nie myl powszechności z prawdziwością. Pytaj: 'Skąd to wiem i jakie są na to dowody?'.",
        icon: (
             <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z" />
            </svg>
        )
    },
    {
        title: "Efekt Czystej Ekspozycji",
        description: "Tendencja do preferowania rzeczy tylko dlatego, że są nam znane lub często je widzimy.",
        example: "Piosenka, która na początku nam się nie podobała, po wielokrotnym usłyszeniu w radiu zaczyna 'wpadać w ucho'. Głosowanie na znanego polityka, nie znając jego programu.",
        mitigation: "Podejmując wybór, świadomie rozważ nowe, nieznane opcje. Porównuj cechy i zalety, a nie tylko 'znajomość' marki czy osoby.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12.75l-6-6-9 13.5" />
            </svg>
        )
    },
    {
        title: "Heurystyka Afektu",
        description: "Podejmowanie decyzji w oparciu o emocje (afekt), a nie obiektywną analizę. 'Jeśli czuję się z tym dobrze, to musi to być dobra decyzja'.",
        example: "Inwestowanie w firmę, która produkuje lubiane przez nas produkty, ignorując jej słabe wyniki finansowe. Unikanie pożytecznego, ale nieprzyjemnego zabiegu medycznego.",
        mitigation: "Oddziel emocje od faktów. Przed podjęciem ważnej decyzji, daj sobie czas na ochłonięcie. Stwórz listę obiektywnych kryteriów oceny.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0 4.5 4.5 0 010-6.364l6.364-6.364a4.5 4.5 0 016.364 6.364l-6.364 6.364zm-6.364-6.364a4.5 4.5 0 00-6.364 0 4.5 4.5 0 000 6.364l6.364 6.364a4.5 4.5 0 006.364-6.364l-6.364-6.364z" />
            </svg>
        )
    },
    {
        title: "Błąd Koniunkcji",
        description: "Błędne przekonanie, że wystąpienie dwóch zdarzeń jednocześnie jest bardziej prawdopodobne niż wystąpienie jednego z nich osobno.",
        example: "Słuchając opisu: 'Anna jest inteligentna i interesuje się sprawiedliwością społeczną', ludzie częściej uznają za bardziej prawdopodobne, że 'Anna jest feministką i pracuje w banku' niż to, że 'Anna pracuje w banku'.",
        mitigation: "Pamiętaj o podstawach prawdopodobieństwa: prawdopodobieństwo wystąpienia A i B nigdy nie może być większe niż prawdopodobieństwo wystąpienia samego A. Upraszczaj problemy.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94A3 3 0 1119.5 7.372L8.552 18.32m.009-.01l-.01.01m5.699-9.94l-7.693 7.693a4.5 4.5 0 006.364 6.364l10.94-10.94A3 3 0 1013.5 4.628L2.552 15.574" />
            </svg>
        )
    },
    {
        title: "Efekt Kontrastu",
        description: "Zmiana naszej oceny czegoś w zależności od tego, z czym to porównujemy bezpośrednio przed lub po.",
        example: "Dom o przeciętnej cenie wydaje się tani, jeśli najpierw oglądaliśmy bardzo drogie nieruchomości. Kandydat do pracy wydaje się świetny po serii bardzo słabych rozmów.",
        mitigation: "Oceniaj każdą opcję na podstawie jej własnych, obiektywnych zalet, a nie tylko w porównaniu z inną. Używaj stałych, zdefiniowanych wcześniej kryteriów.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
        )
    },
    {
        title: "Efekt Zerowego Ryzyka",
        description: "Preferowanie opcji, która całkowicie eliminuje jedno małe ryzyko, nad opcją, która znacznie redukuje większe ryzyko, ale nie do zera.",
        example: "Wybór produktu spożywczego, który eliminuje 0.01% ryzyka zatrucia, zamiast tego, który redukuje o 50% znacznie częstsze ryzyko problemów z sercem.",
        mitigation: "Myśl w kategoriach oczekiwanej wartości i redukcji ryzyka w ujęciu procentowym. Porównuj bezwzględne korzyści różnych opcji, a nie tylko fakt, że jedna z nich eliminuje coś do zera.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.6-3.75M12 6c3.245 0 6.222-1.3 8.4-3.4" />
            </svg>
        )
    },
    {
        title: "Efekt Forera (Horoskopowy)",
        description: "Tendencja do oceniania ogólnych i wieloznacznych opisów osobowości jako trafnych i odnoszących się do nas samych.",
        example: "Czytanie horoskopu lub wyniku testu osobowości i myślenie 'To dokładnie ja!', podczas gdy opis jest tak ogólny, że pasuje do prawie każdego.",
        mitigation: "Bądź sceptyczny wobec ogólnikowych stwierdzeń. Szukaj konkretnych, mierzalnych i unikalnych cech, a nie stwierdzeń typu 'czasami bywasz nieśmiały, ale potrafisz być duszą towarzystwa'.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
            </svg>
        )
    },
    {
        title: "Błąd Aktora-Obserwatora",
        description: "Tendencja do tłumaczenia własnych działań czynnikami zewnętrznymi, a działań innych osób ich cechami wewnętrznymi (rozszerzenie Podstawowego Błędu Atrybucji).",
        example: "Gdy potkniesz się na chodniku, myślisz 'kto tu zostawił tę nierówną płytę?'. Gdy widzisz, że ktoś inny się potyka, myślisz 'ale niezdara'.",
        mitigation: "Staraj się analizować własne zachowania tak, jakbyś był zewnętrznym obserwatorem. Pytaj: 'Jakie moje cechy mogły przyczynić się do tej sytuacji?'. Jednocześnie, jak w Podstawowym Błędzie Atrybucji, bądź wyrozumiały dla innych.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
        )
    },
    {
        title: "Iluzja Grupowania",
        description: "Dostrzeganie wzorców i regularności w zdarzeniach, które są w rzeczywistości całkowicie losowe.",
        example: "Gracz w ruletkę widzi, że 5 razy z rzędu wypadło 'czerwone' i jest przekonany, że teraz 'musi' wypaść 'czarne'. Każdy obrót jest zdarzeniem niezależnym.",
        mitigation: "Naucz się podstaw statystyki i prawdopodobieństwa. Zrozum, czym jest losowość. Bądź sceptyczny wobec 'serii' i 'wzorców' w losowych danych.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 6.75C6.75 5.64543 7.64543 4.75 8.75 4.75H15.25C16.3546 4.75 17.25 5.64543 17.25 6.75V17.25C17.25 18.3546 16.3546 19.25 15.25 19.25H8.75C7.64543 19.25 6.75 18.3546 6.75 17.25V6.75Z" />
                 <path strokeLinecap="round" strokeLinejoin="round" d="M9 9h6v6H9z" />
            </svg>
        )
    },
    {
        title: "Pareidolia",
        description: "Dopatrywanie się znanych kształtów (np. twarzy, zwierząt) w przypadkowych strukturach, takich jak chmury, plamy czy wzory na tostach.",
        example: "Widzenie twarzy na Marsie na zdjęciach z sondy kosmicznej. Dostrzeganie postaci w kształcie chmur.",
        mitigation: "Traktuj to jako ciekawostkę działania ludzkiego mózgu, który jest 'zaprogramowany' do szukania wzorców. Świadomość tego mechanizmu wystarczy, aby nie przypisywać mu nadprzyrodzonego znaczenia.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25z" />
            </svg>
        )
    },
    {
        title: "Błąd Projekcji",
        description: "Nieświadome zakładanie, że inni podzielają nasze obecne stany emocjonalne, myśli i wartości.",
        example: "Gdy jesteś głodny, kupujesz w supermarkecie o wiele więcej jedzenia, niż potrzebujesz, zakładając, że Twoje 'przyszłe ja' będzie równie głodne.",
        mitigation: "Podejmując decyzje dotyczące przyszłości, staraj się wyobrazić sobie siebie w neutralnym stanie emocjonalnym. Zastanów się, jak oceniłbyś sytuację, gdybyś nie czuł tego, co czujesz teraz.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75l-2.489-2.489m0 0a3.375 3.375 0 10-4.773-4.773 3.375 3.375 0 004.774 4.774zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
     {
        title: "Dewaluacja Reaktywna",
        description: "Niedocenianie lub odrzucanie propozycji tylko dlatego, że pochodzi od strony postrzeganej jako przeciwnik lub rywal.",
        example: "Polityk odrzuca dobry pomysł legislacyjny tylko dlatego, że został on zaproponowany przez opozycyjną partię.",
        mitigation: "Oceniaj propozycje i pomysły na podstawie ich merytorycznej wartości, a nie źródła. Zadaj pytanie: 'Czy poparłbym ten pomysł, gdyby wyszedł od kogoś, kogo lubię i szanuję?'.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
            </svg>
        )
    },
     {
        title: "Racjonalizacja Post-Factum",
        description: "Przekonywanie samego siebie po dokonaniu zakupu (lub innej decyzji), że była to słuszna decyzja, aby uniknąć dysonansu poznawczego.",
        example: "Po kupieniu drogiego telefonu, szukasz recenzji, które potwierdzają jego zalety, i ignorujesz te, które go krytykują, aby poczuć się lepiej ze swoim wyborem.",
        mitigation: "Bądź świadomy tej tendencji. Zamiast szukać potwierdzenia, obiektywnie oceń swoją decyzję po fakcie. Czasem trzeba przyznać się do błędu, aby wyciągnąć wnioski na przyszłość.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c.51 0 .962-.328 1.09-.834l1.681-6.945H6.615" />
            </svg>
        )
    },
     {
        title: "Błąd Konformizmu",
        description: "Tendencja do dostosowywania swoich opinii i zachowań do norm i oczekiwań grupy, nawet jeśli są one sprzeczne z naszymi.",
        example: "W słynnym eksperymencie Ascha, uczestnicy podawali błędną odpowiedź na proste pytanie, tylko dlatego, że wszyscy inni w grupie (podstawieni aktorzy) tak robili.",
        mitigation: "Miej odwagę cywilną. Zaufaj własnej ocenie. Pamiętaj, że prawda nie jest kwestią głosowania. Jeśli coś wydaje Ci się złe, wyraź swoją opinię, nawet jeśli jesteś w mniejszości.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                 <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-4.663l.001.109m-8.232 3.663a4.5 4.5 0 016.364 0" />
            </svg>
        )
    },
    {
        title: "Błąd Informacji",
        description: "Tendencja do poszukiwania dodatkowych informacji, nawet jeśli nie mają one wpływu na decyzję. Prowadzi do paraliżu analitycznego.",
        example: "Spędzanie tygodni na czytaniu recenzji dwóch bardzo podobnych modeli smartfonów, podczas gdy każda kolejna informacja nie wnosi już nic istotnego do wyboru.",
        mitigation: "Ustal punkt 'wystarczająco dobrych informacji'. Zadaj sobie pytanie: 'Czy ta nowa informacja faktycznie może zmienić moją decyzję?'. Naucz się podejmować decyzje przy niepełnej informacji.",
        icon: (
             <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                 <path strokeLinecap="round" strokeLinejoin="round" d="M12 10.5h.01M12 15h.01M12 21a9 9 0 110-18 9 9 0 010 18z" />
             </svg>
        )
    },
    {
        title: "Self-Serving Bias",
        description: "Tendencja do przypisywania pozytywnych wyników własnym umiejętnościom lub wysiłkom, podczas gdy negatywne wyniki obwinia się na czynniki zewnętrzne lub niedociągnięcia innych.",
        example: "Uczeń, który dobrze napisze egzamin, przypisuje to swojej inteligencji i ciężkiej pracy, ale jeśli obleje, obwinia nauczyciela za złe nauczanie lub niesprawiedliwość egzaminu.",
        mitigation: "Praktykuj autorefleksję poprzez prowadzenie dziennika zarówno sukcesów, jak i porażek; szukaj feedbacku od innych; używaj obiektywnych metryk do oceny wydajności.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
    {
        title: "Social Comparison Bias",
        description: "Nawyk oceniania siebie poprzez porównywanie do innych, co często prowadzi do zniekształconej samooceny i nierealistycznych oczekiwań.",
        example: "Ciągłe porównywanie postępów w karierze do udanych kolegów na mediach społecznościowych, co prowadzi do uczuć niedowartościowości pomimo osobistych osiągnięć.",
        mitigation: "Ogranicz ekspozycję na media społecznościowe; skupiaj się na osobistych celach zamiast porównań; świętuj indywidualne kamienie milowe postępów.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
        )
    },
    {
        title: "Status Quo Bias",
        description: "Preferencja utrzymania obecnej sytuacji zamiast wprowadzania zmian, nawet gdy zmiana mogłaby być korzystna, z powodu strachu przed stratą lub niepewnością.",
        example: "Pozostawanie w niesatysfakcjonującej pracy, ponieważ zmiana kariery wydaje się ryzykowna, pomimo możliwości lepszego work-life balance gdzie indziej.",
        mitigation: "Ustalaj małe, stopniowe cele zmian; obiektywnie waż korzyści i wady; szukaj rady mentorów na temat potencjalnych korzyści zmian.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
    {
        title: "Overconfidence Effect",
        description: "Przecenianie własnych umiejętności, wiedzy lub dokładności przekonań, co prowadzi do złych decyzji i nierealistycznych oczekiwań.",
        example: "Kierowca, który wierzy, że jest powyżej średniej pod względem bezpieczeństwa, co prowadzi do ryzykownych zachowań jak przekraczanie prędkości lub nie zakładanie pasa.",
        mitigation: "Szukaj sprzecznych dowodów; śledź przeszłe przewidywania vs. wyniki; konsultuj ekspertów przed ważnymi decyzjami.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        )
    },
    {
        title: "Impact Bias",
        description: "Przecenianie emocjonalnego wpływu przyszłych wydarzeń, zarówno pozytywnych, jak i negatywnych, co prowadzi do złych przewidywań wpływu wydarzeń na dobrostan.",
        example: "Wierzenie, że wygrana na loterii sprawi, że będziesz permanentnie szczęśliwy, ignorując jak szybko ludzie adaptują się do nowych okoliczności.",
        mitigation: "Reflektuj nad przeszłymi doświadczeniami i reakcjami emocjonalnymi; czytaj studia o adaptacji hedonistycznej; praktykuj mindfulness, aby pozostać obecnym.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
        )
    },
    {
        title: "Empathy Gap",
        description: "Niedocenianie wpływu stanów emocjonalnych na zachowanie i podejmowanie decyzji, szczególnie przy przewidywaniu uczuć innych lub własnych w przyszłości.",
        example: "W spokojnym stanie niedocenianie, jak głodny będziesz później, co prowadzi do złego planowania posiłków lub impulsywnego jedzenia.",
        mitigation: "Rozważaj stany emocjonalne przy planowaniu; używaj przypomnień lub aplikacji na przyszłe potrzeby; praktykuj ćwiczenia perspektywy.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
        )
    },
    {
        title: "Present Bias",
        description: "Priorytetowanie natychmiastowych nagród nad większymi przyszłymi korzyściami, co prowadzi do prokrastynacji i złego długoterminowego planowania.",
        example: "Wybieranie oglądania TV teraz zamiast ćwiczeń, pomimo wiedzy, że ćwiczenia poprawią długoterminowe zdrowie.",
        mitigation: "Używaj urządzeń zobowiązań jak aplikacje blokujące rozproszenia; dziel cele na mniejsze, natychmiastowe kroki; wizualizuj przyszłe konsekwencje.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
    {
        title: "Loss Aversion",
        description: "Tendencja do preferowania unikania strat nad zdobywaniem równoważnych zysków, co często prowadzi do zachowań unikających ryzyka.",
        example: "Trzymanie przegrywających akcji w nadziei na odzyskanie, zamiast sprzedaży i inwestowania w lepsze okazje.",
        mitigation: "Formułuj decyzje w kategoriach zysków; używaj myślenia probabilistycznego; ustal predefiniowane punkty wyjścia dla strat.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
        )
    },
    {
        title: "Regret Aversion",
        description: "Unikanie decyzji lub działań z powodu strachu przed przyszłym żalem, co może zapobiegać koniecznym zmianom lub okazjom.",
        example: "Nie zaproszenie kogoś na randkę z powodu strachu przed odrzuceniem i następującym żalem.",
        mitigation: "Akceptuj, że jakiś żal jest nieunikniony; skupiaj się na uczeniu z decyzji; używaj scenariuszy 'co jeśli', aby znormalizować potencjalne wyniki.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
        )
    },
    {
        title: "Functional Fixedness",
        description: "Niemożność widzenia przedmiotów lub sytuacji poza ich tradycyjnymi zastosowaniami, co ogranicza kreatywność i rozwiązywanie problemów.",
        example: "Borykanie się z użyciem spinacza jako narzędzia, ponieważ myślisz o nim tylko do trzymania papierów.",
        mitigation: "Praktykuj burzę mózgów alternatywnych zastosowań; angażuj się w ćwiczenia kreatywne; eksponuj się na różnorodne podejścia do rozwiązywania problemów.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
        )
    },
    {
        title: "Hyperbolic Discounting",
        description: "Ceniowanie natychmiastowych nagród wyżej niż przyszłych, z wartością zmniejszającą się wykładniczo wraz z upływem czasu.",
        example: "Wybieranie 100 zł teraz nad 150 zł za miesiąc, ale potem wybieranie 150 zł za dwa miesiące nad 100 zł za miesiąc od teraz.",
        mitigation: "Używaj automatycznych planów oszczędnościowych; skupiaj się na długoterminowych celach z wizualnymi trackerami postępów; praktykuj ćwiczenia opóźnionej gratyfikacji.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
            </svg>
        )
    },
    {
        title: "Normalcy Bias",
        description: "Niedocenianie prawdopodobieństwa lub wpływu katastrof z powodu wiary, że rzeczy będą kontynuować się normalnie.",
        example: "Ignorowanie ostrzeżeń ewakuacyjnych podczas huraganu, ponieważ 'nigdy się tu nie zdarzyło.'",
        mitigation: "Badaj historyczne precedensy; twórz plany contingency; bądź informowany przez wiarygodne źródła; praktykuj planowanie scenariuszy.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className={biasIconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
        )
    }
];

export const FOUNDER_SCENARIOS: FounderScenario[] = [
    {
        bias: COGNITIVE_BIASES_DATA.find(b => b.title === 'Efekt Dunninga-Krugera') || COGNITIVE_BIASES_DATA[0],
        quadrant: QUADRANT_DATA[1], // Blind Spot
        scenario: 'Jako założyciel startupu, jesteś przekonany, że doskonale rozumiesz rynek i potrzeby klientów. Ignorujesz feedback od zespołu i inwestorów.',
        founderContext: 'W kontekście founderskim: Założyciele często przeceniają swoją wiedzę o rynku, co prowadzi do błędnych decyzji strategicznych.',
        visualization: { type: 'animation', data: { type: 'overconfidence' } },
        questions: ['Jak często prosisz o feedback od zespołu?', 'Czy uwzględniasz opinie innych w decyzjach strategicznych?'],
        outcomes: [
            {
                choice: 'Ignoruję feedback i idę własną drogą',
                result: 'Firma traci kluczowych klientów, a zespół zaczyna się buntować.',
                biasActivated: true,
                reflectionPrompt: 'Jak Twoja pewność siebie wpływa na relacje z zespołem?'
            },
            {
                choice: 'Aktywnie zbieram i analizuję feedback',
                result: 'Firma rozwija się zrównoważenie, a Ty uczysz się pokory.',
                biasActivated: false,
                reflectionPrompt: 'Co nauczyłeś się o wartości różnorodnych perspektyw?'
            }
        ]
    },
    {
        bias: COGNITIVE_BIASES_DATA.find(b => b.title === 'Błąd Utopionych Kosztów') || COGNITIVE_BIASES_DATA[0],
        quadrant: QUADRANT_DATA[1], // Blind Spot
        scenario: 'Włożyłeś już 2 lata i 500 tys. zł w projekt, który nie przynosi rezultatów. Mimo to, kontynuujesz inwestowanie czasu i pieniędzy.',
        founderContext: 'Founders często kontynuują projekty z powodu emocjonalnego zaangażowania, ignorując obiektywne wskaźniki.',
        visualization: { type: 'chart', data: { sunkCosts: 500000, potential: 100000 } },
        questions: ['Czy projekt ma realne szanse na sukces?', 'Jakie są alternatywne opcje wykorzystania zasobów?'],
        outcomes: [
            {
                choice: 'Kontynuuję projekt, bo już tyle zainwestowałem',
                result: 'Tracisz dodatkowe 300 tys. zł i rok czasu, ostatecznie projekt upada.',
                biasActivated: true,
                reflectionPrompt: 'Jak emocjonalne zaangażowanie wpływa na Twoje decyzje biznesowe?'
            },
            {
                choice: 'Przeprowadzam obiektywną analizę i ewentualnie pivotuję',
                result: 'Znajdujesz nowy kierunek rozwoju i firma odnosi sukces.',
                biasActivated: false,
                reflectionPrompt: 'Kiedy warto przyznać się do błędu i zmienić kurs?'
            }
        ]
    },
    {
        bias: COGNITIVE_BIASES_DATA.find(b => b.title === 'Efekt Potwierdzenia') || COGNITIVE_BIASES_DATA[0],
        quadrant: QUADRANT_DATA[1], // Blind Spot
        scenario: 'Szukasz inwestora dla swojego startupu. Czytasz tylko pozytywne recenzje o potencjalnych inwestorach i ignorujesz ostrzeżenia.',
        founderContext: 'Founders często szukają potwierdzenia swoich decyzji, co prowadzi do wyboru nieodpowiednich partnerów.',
        visualization: { type: 'chart', data: { positive: 80, negative: 20 } },
        questions: ['Czy sprawdzasz referencje inwestorów?', 'Jak reagujesz na krytyczne opinie?'],
        outcomes: [
            {
                choice: 'Ignoruję negatywne informacje i podpisuję umowę',
                result: 'Inwestor okazuje się toksyczny i firma traci kontrolę.',
                biasActivated: true,
                reflectionPrompt: 'Dlaczego szukasz potwierdzenia zamiast obiektywnej prawdy?'
            },
            {
                choice: 'Dokładnie sprawdzam wszystkie informacje',
                result: 'Znajdujesz idealnego partnera i firma rośnie.',
                biasActivated: false,
                reflectionPrompt: 'Jak zbudować odporność na efekt potwierdzenia?'
            }
        ]
    },
    {
        bias: COGNITIVE_BIASES_DATA.find(b => b.title === 'Błąd Planowania') || COGNITIVE_BIASES_DATA[0],
        quadrant: QUADRANT_DATA[1], // Blind Spot
        scenario: 'Planujesz wprowadzenie nowego produktu na rynek. Szacujesz, że zajmie to 3 miesiące i 100 tys. zł.',
        founderContext: 'Founders często niedoceniają czasu i kosztów rozwoju produktów.',
        visualization: { type: 'chart', data: { estimated: 3, actual: 8, costEstimated: 100000, costActual: 350000 } },
        questions: ['Czy uwzględniłeś bufor na nieprzewidziane okoliczności?', 'Jakie są realistyczne terminy na podstawie przeszłych projektów?'],
        outcomes: [
            {
                choice: 'Idę z optymistycznymi szacunkami',
                result: 'Projekt spóźnia się o 5 miesięcy, koszty rosną trzykrotnie.',
                biasActivated: true,
                reflectionPrompt: 'Dlaczego przeceniasz wyzwania?'
            },
            {
                choice: 'Dodaję 50% buforu na czas i koszty',
                result: 'Projekt kończy się w terminie, a firma buduje zaufanie.',
                biasActivated: false,
                reflectionPrompt: 'Jak nauczyć się realistycznego planowania?'
            }
        ]
    },
    {
        bias: COGNITIVE_BIASES_DATA.find(b => b.title === 'Efekt Podczepienia') || COGNITIVE_BIASES_DATA[0],
        quadrant: QUADRANT_DATA[1], // Blind Spot
        scenario: 'Wszyscy Twoi znajomi founders inwestują w AI. Czujesz presję, by również wprowadzić AI do swojego biznesu, choć nie pasuje do Twojej strategii.',
        founderContext: 'Founders często podążają za trendami bez analizy dopasowania do własnej firmy.',
        visualization: { type: 'chart', data: { trend: 'AI', yourBusiness: 'E-commerce' } },
        questions: ['Czy AI rozwiązuje rzeczywisty problem Twojej firmy?', 'Jakie są koszty vs korzyści?'],
        outcomes: [
            {
                choice: 'Wdrażam AI, bo wszyscy to robią',
                result: 'Tracisz 200 tys. zł na niepotrzebną technologię.',
                biasActivated: true,
                reflectionPrompt: 'Jak presja grupy wpływa na Twoje decyzje?'
            },
            {
                choice: 'Analizuję dopasowanie do strategii firmy',
                result: 'Znajdujesz lepsze rozwiązanie dla swoich potrzeb.',
                biasActivated: false,
                reflectionPrompt: 'Jak zachować niezależność myślenia w środowisku founderskim?'
            }
        ]
    }
];

export const COGNITIVE_BIASES_QUIZ_DATA: QuizQuestion[] = [
    {
        question: "Po obejrzeniu wiadomości o ataku rekina, rezygnujesz z wakacji nad morzem, mimo że statystycznie wypadki samochodowe są o wiele częstsze. Jaki błąd popełniasz?",
        options: [
            { text: "Efekt Zakotwiczenia", biasTitle: "Efekt Zakotwiczenia" },
            { text: "Heurystyka Dostępności", biasTitle: "Heurystyka Dostępności" },
            { text: "Błąd Przeżywalności", biasTitle: "Błąd Przeżywalności" },
            { text: "Błąd Optymizmu", biasTitle: "Błąd Optymizmu" }
        ],
        correctAnswer: 1,
        explanation: "To Heurystyka Dostępności. Medialna i emocjonalna historia o ataku rekina staje się bardziej 'dostępna' w Twojej pamięci niż suche statystyki o wypadkach, co prowadzi do przeszacowania ryzyka."
    },
    {
        question: "Twój przyjaciel kupił akcje firmy X i stracił pieniądze. Mówisz mu: 'Od początku wiedziałem, że to zły pomysł!'. Jaki błąd przejawiasz?",
        options: [
            { text: "Efekt Dunninga-Krugera", biasTitle: "Efekt Dunninga-Krugera" },
            { text: "Błąd Utopionych Kosztów", biasTitle: "Błąd Utopionych Kosztów" },
            { text: "Błąd Wstecznej Pewności", biasTitle: "Błąd Wstecznej Pewności" },
            { text: "Efekt Potwierdzenia", biasTitle: "Efekt Potwierdzenia" }
        ],
        correctAnswer: 2,
        explanation: "To Błąd Wstecznej Pewności. Po fakcie wydarzenia wydają się znacznie bardziej przewidywalne, niż były w rzeczywistości. Łatwo jest twierdzić, że 'wiedziało się', gdy zna się już wynik."
    },
    {
        question: "Wchodzisz do sklepu i widzisz torebkę za 5000 zł. Następnie widzisz podobną za 800 zł i myślisz, że to świetna okazja. Jaki efekt na Ciebie zadziałał?",
        options: [
            { text: "Efekt Podczepienia", biasTitle: "Efekt Podczepienia" },
            { text: "Efekt Zakotwiczenia", biasTitle: "Efekt Zakotwiczenia" },
            { text: "Efekt Posiadania", biasTitle: "Efekt Posiadania" },
            { text: "Efekt Ramki (Framing)", biasTitle: "Efekt Ramki (Framing)" }
        ],
        correctAnswer: 1,
        explanation: "To Efekt Zakotwiczenia. Pierwsza, absurdalnie wysoka cena (5000 zł) stała się 'kotwicą', która sprawiła, że druga, wciąż wysoka cena (800 zł), wydała Ci się atrakcyjna w porównaniu."
    },
    {
        question: "Wszyscy w Twoim biurze zaczynają pić nowy rodzaj herbaty. Kupujesz ją i Ty, zakładając, że musi być dobra, skoro wszyscy ją piją. Co to za błąd?",
        options: [
            { text: "Myślenie Grupowe", biasTitle: "Myślenie Grupowe" },
            { text: "Efekt Czystej Ekspozycji", biasTitle: "Efekt Czystej Ekspozycji" },
            { text: "Efekt Podczepienia", biasTitle: "Efekt Podczepienia" },
            { text: "Podstawowy Błąd Atrybucji", biasTitle: "Podstawowy Błąd Atrybucji" }
        ],
        correctAnswer: 2,
        explanation: "To Efekt Podczepienia (Bandwagon Effect). Podejmujesz decyzję lub przyjmujesz przekonanie, ponieważ robi to duża grupa ludzi, podążając za 'stadem'."
    },
    {
        question: "Jesteś przekonany/a, że Twoja ulubiona drużyna sportowa jest najlepsza. Czytasz tylko artykuły sportowe, które chwalą jej grę, a ignorujesz te krytyczne. To przykład...",
        options: [
            { text: "Efektu Potwierdzenia", biasTitle: "Efekt Potwierdzenia" },
            { text: "Efektu Aureoli", biasTitle: "Efekt Aureoli" },
            { text: "Błędu Optymizmu", biasTitle: "Błąd Optymizmu" },
            { text: "Heurystyki Afektu", biasTitle: "Heurystyka Afektu" }
        ],
        correctAnswer: 0,
        explanation: "To klasyczny Efekt Potwierdzenia. Aktywnie szukasz informacji, które wspierają Twoje istniejące przekonania, i unikasz tych, które mogłyby je podważyć, co utwierdza Cię w pierwotnym poglądzie."
    }
];