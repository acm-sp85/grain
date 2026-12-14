export interface FeaturedCredit {
  name: string;
  href: string;
  person?: string;
}

export const SITE_LINKS = {
  instagram: "https://www.instagram.com/grainthemovie/",
  trailerYoutube: "https://www.youtube.com/watch?v=VraRuNJ6T5k",
  trailerYoutubeId: "VraRuNJ6T5k",
  alexContell: "https://www.alexcontell.com",
  tommasoSacconi: "https://www.tommasosacconi.com",
  docNyc: "https://www.docnyc.net/film/grain/",
  imdb: "https://www.imdb.com/title/tt16262836/?ref_=fn_al_tt_2",
};

export const STREAMING_PLATFORMS = [
  {
    name: "Amazon Prime Video",
    href: "https://www.amazon.com/Grain-Analog-Renaissance-Daniel-Arnold/dp/B0CW18HLVT",
    logo: "/images/home/grain-analog-renaissance---amazon-prime-video---1.png",
  },
  {
    name: "Tubi",
    href: "https://tubitv.com/movies/100020170/grain-analog-renaissance",
    logo: "/images/home/grain-analog-renaissance---tubi---1.png",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/watch?v=6k2nmh3-ug4",
    logo: "/images/home/grain-analog-renaissance---youtube---1.png",
  },
  {
    name: "Filmin",
    href: "https://www.filmin.es/pelicula/grain-resistencia-analogica",
    logo: "/images/home/grain-filmin-01c_1.png",
  },
];

export const FEATURED_PHOTOGRAPHERS: FeaturedCredit[] = [
  { name: "ALEC SOTH", href: "http://alecsoth.com/photography/" },
  { name: "ANDRE D. WAGNER", href: "https://andredwagner.com" },
  { name: "BRUCE GILDEN", href: "https://www.brucegilden.com" },
  { name: "DANIEL ARNOLD", href: "http://www.daniel-arnold.org" },
  { name: "DRIELY CARTER", href: "http://drielys.com" },
  { name: "JENS INGVARRSON", href: "http://www.jensingvarsson.com" },
  { name: "JONI STERNBACH", href: "http://jonisternbach.com" },
  { name: "NATALIE HAIL", href: "https://www.nataliehail.com" },
  {
    name: "RENATO D’AGOSTIN",
    href: "https://www.renatodagostin.com/renato-d-agostin/home",
  },
  { name: "STUART WINECOFF", href: "http://www.stuartwinecoff.com" },
  { name: "THOMAS ROMA", href: "https://thomasroma.com" },
  { name: "YOJIRO IMASAKA", href: "http://yojiroimasaka.com" },
  {
    name: "VIKTOR VAUTHIER",
    href: "http://www.the-art-board.com/artist/26/portfolio-photography/viktor-vauthier.html",
  },
];

export const FEATURED_INSTITUTIONS: FeaturedCredit[] = [
  {
    person: "LUCIA ROLLOW",
    name: "BUSHWICK COMMUNITY DARKROOM",
    href: "https://www.bushwickcommunitydarkroom.com",
  },
  {
    person: "ALBERT ROIG",
    name: "CARMENCITA FILM LAB",
    href: "https://carmencitafilmlab.com",
  },
  {
    person: "DAVID BIAS",
    name: "FILM FERRANIA",
    href: "http://www.filmferrania.it/italian/",
  },
  {
    person: "NEIL HAMAMOTO",
    name: "FREE FILM: USA",
    href: "https://www.freefilmusa.com",
  },
  {
    person: "RACHEL JUN",
    name: "GOWANUS DARKROOM",
    href: "https://www.gowanusdarkroom.com",
  },
  {
    person: "CHARLIE GRIFFIN",
    name: "GRIFFIN EDITIONS",
    href: "https://www.griffineditions.com",
  },
  {
    person: "ICP AT THE POINT",
    name: "ICP COMMUNITY PARTNERSHIP WITH THE POINT CDC",
    href: "https://thepoint.org/photography/",
  },
  {
    person: "DARIN MICKEY",
    name: "INTERNATIONAL CENTER OF PHOTOGRAPHY (ICP)",
    href: "https://www.icp.org/users/darinmickey",
  },
  {
    person: "KEN A. MARKS",
    name: "KODAK",
    href: "https://www.kodak.com/corp/default.htm",
  },
  {
    person: "MATTHIAS FIEGL / SALLY BIBAWY",
    name: "LOMOGRAPHY",
    href: "http://lomography.com",
  },
  {
    person: "GEOFFREY BERLINER / JOLENE LUPO",
    name: "PENUMBRA FOUNDATION",
    href: "https://www.penumbrafoundation.org",
  },
  {
    person: "TARIK LAAZIZ",
    name: "THE COLOR HOUSE",
    href: "http://thecolorhouseny.com",
  },
];

export const PRODUCERS = [
  {
    name: "Gloss Studio",
    href: "https://www.glossstudio.com",
    logo: "/images/home/gloss_03.png",
  },
  {
    name: "Lilian Films",
    href: "https://www.lilianfilms.com",
    logo: "/images/home/lilian-films_01.png",
  },
  {
    name: "Sylvain",
    href: "https://www.sylvain.co",
    logo: "/images/home/sylvain_01.png",
  },
];
