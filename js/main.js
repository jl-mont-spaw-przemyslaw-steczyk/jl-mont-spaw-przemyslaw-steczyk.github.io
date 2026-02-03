// Translations
const translations = {
    pl: {
        nav: {
            home: "Start",
            services: "Usługi",
            about: "O nas",
            contact: "Kontakt"
        },
        hero: {
            title: "Profesjonalne <span>Spawanie</span>",
            subtitle: "J&L MontSpaw Przemysław Steczyk - wieloletnie doświadczenie w spawaniu, żłobieniu i szlifowaniu. Jakość i precyzja w każdym projekcie.",
            btn1: "Nasze Usługi",
            btn2: "Kontakt"
        },
        services: {
            title: "Nasze Usługi",
            subtitle: "Kompleksowe usługi spawalnicze",
            welding: {
                title: "Spawanie",
                desc: "Profesjonalne spawanie różnych metali metodami MIG/MAG, TIG oraz elektrodą. Precyzja i trwałość każdego spoiny."
            },
            gouging: {
                title: "Żłobienie",
                desc: "Żłobienie łukowe i plazmowe. Przygotowanie materiału do spawania oraz usuwanie wadliwych spoin."
            },
            grinding: {
                title: "Szlifowanie",
                desc: "Szlifowanie spoin i powierzchni metalowych. Wykończenie i przygotowanie elementów do dalszej obróbki."
            },
            acetylene: {
                title: "Cięcie i Odtapianie",
                desc: "Cięcie i odtapianie palnikiem acetylenowym. Precyzyjne cięcie metali oraz odtapianie elementów metalowych."
            }
        },
        about: {
            title: "O Firmie",
            heading: "Jakość i Profesjonalizm",
            text1: "Firma J&L MontSpaw specjalizuje się w usługach spawalniczych najwyższej jakości. Łączymy tradycyjne rzemiosło z nowoczesnymi technologiami spawania.",
            text2: "Dbamy o każdy detal, przestrzegamy norm bezpieczeństwa i dotrzymujemy terminów. Każde zlecenie traktujemy z takim samym zaangażowaniem i profesjonalizmem.",
            stat1: "Zaangażowania",
            stat2: "Specjalizacje",
            stat3: "Gwarancja Jakości"
        },
        contact: {
            title: "Kontakt",
            subtitle: "Skontaktuj się z nami",
            heading: "Dane Kontaktowe"
        },
        footer: {
            copyright: "&copy; 2026 J&L MontSpaw Przemysław Steczyk. Wszelkie prawa zastrzeżone."
        }
    },
    en: {
        nav: {
            home: "Home",
            services: "Services",
            about: "About",
            contact: "Contact"
        },
        hero: {
            title: "Professional <span>Welding</span>",
            subtitle: "J&L MontSpaw Przemysław Steczyk - years of experience in welding, gouging and grinding. Quality and precision in every project.",
            btn1: "Our Services",
            btn2: "Contact"
        },
        services: {
            title: "Our Services",
            subtitle: "Comprehensive welding services",
            welding: {
                title: "Welding",
                desc: "Professional welding of various metals using MIG/MAG, TIG and electrode methods. Precision and durability in every weld."
            },
            gouging: {
                title: "Gouging",
                desc: "Arc and plasma gouging. Material preparation for welding and removal of defective welds."
            },
            grinding: {
                title: "Grinding",
                desc: "Grinding of welds and metal surfaces. Finishing and preparation of elements for further processing."
            },
            acetylene: {
                title: "Cutting & Thawing",
                desc: "Acetylene torch cutting and thawing. Precise metal cutting and thawing of metal elements."
            }
        },
        about: {
            title: "About Us",
            heading: "Quality and Professionalism",
            text1: "J&L MontSpaw specializes in high-quality welding services. We combine traditional craftsmanship with modern welding technologies.",
            text2: "We care about every detail, comply with safety standards and meet deadlines. We treat every order with the same commitment and professionalism.",
            stat1: "Commitment",
            stat2: "Specializations",
            stat3: "Quality Guarantee"
        },
        contact: {
            title: "Contact",
            subtitle: "Get in touch with us",
            heading: "Contact Details"
        },
        footer: {
            copyright: "&copy; 2026 J&L MontSpaw Przemysław Steczyk. All rights reserved."
        }
    },
    nl: {
        nav: {
            home: "Home",
            services: "Diensten",
            about: "Over ons",
            contact: "Contact"
        },
        hero: {
            title: "Professioneel <span>Lassen</span>",
            subtitle: "J&L MontSpaw Przemysław Steczyk - jarenlange ervaring in lassen, gutsen en slijpen. Kwaliteit en precisie in elk project.",
            btn1: "Onze Diensten",
            btn2: "Contact"
        },
        services: {
            title: "Onze Diensten",
            subtitle: "Uitgebreide lasdiensten",
            welding: {
                title: "Lassen",
                desc: "Professioneel lassen van diverse metalen met MIG/MAG, TIG en elektrode methoden. Precisie en duurzaamheid in elke las."
            },
            gouging: {
                title: "Gutsen",
                desc: "Boog- en plasmagutsen. Materiaalvoorbereiding voor lassen en verwijdering van defecte lassen."
            },
            grinding: {
                title: "Slijpen",
                desc: "Slijpen van lassen en metalen oppervlakken. Afwerking en voorbereiding van elementen voor verdere verwerking."
            },
            acetylene: {
                title: "Snijden & Ontdooien",
                desc: "Snijden en ontdooien met acetyleen brander. Nauwkeurig snijden van metalen en ontdooien van metalen elementen."
            }
        },
        about: {
            title: "Over Ons",
            heading: "Kwaliteit en Professionaliteit",
            text1: "J&L MontSpaw is gespecialiseerd in hoogwaardige lasdiensten. Wij combineren traditioneel vakmanschap met moderne lastechnologieën.",
            text2: "Wij letten op elk detail, voldoen aan veiligheidsnormen en halen deadlines. Elke opdracht behandelen wij met dezelfde toewijding en professionaliteit.",
            stat1: "Toewijding",
            stat2: "Specialisaties",
            stat3: "Kwaliteitsgarantie"
        },
        contact: {
            title: "Contact",
            subtitle: "Neem contact met ons op",
            heading: "Contactgegevens"
        },
        footer: {
            copyright: "&copy; 2026 J&L MontSpaw Przemysław Steczyk. Alle rechten voorbehouden."
        }
    }
};

function getTranslation(lang, key) {
    const keys = key.split('.');
    let value = translations[lang];
    for (const k of keys) {
        if (value && value[k]) {
            value = value[k];
        } else {
            return null;
        }
    }
    return value;
}

function setLanguage(lang) {
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = getTranslation(lang, key);
        if (translation) {
            element.innerHTML = translation;
        }
    });

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });

    localStorage.setItem('language', lang);
}

document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        setLanguage(lang);
    });
});

const savedLang = localStorage.getItem('language') || 'en';
setLanguage(savedLang);

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
