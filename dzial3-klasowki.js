/* Dział III (klasa 5, „W świecie figur płaskich”): klasówki o układzie prawdziwej z Edurangi, grupa B (9 zadań, 33 p.).
 * Jedno źródło dla strony w aplikacji (klasowki3.html) i dla kartek do druku (narzedzia/zrob-dzial3.cjs).
 * Klucze liczy kod z liczb, rysunki są w milimetrach (viewBox w mm), więc kąt do zmierzenia jest prawdziwy także na wydruku. */
(function (root) {
  'use strict';
  const PKT = [3, 4, 4, 2, 3, 6, 4, 3, 4], MAX = 33, NA_KONIEC = [3, 5];
  // Grupa B przepisana ze zdjęcia (5d, nr 18). Pozostałe: ten sam układ, inne liczby.
  const K = {
    B: { opis: 'prawdziwa grupa B od koleżanki', z1: [27, 112], z2: [70, 137], z3: [48, 8], z4: [20000, 5], z5: ['Wisła', 1047, 3000000],
      z6: [[3, 'cm', 'mm'], [17, 'cm', 'mm'], [2, 'dm', 'cm'], [15, 'dm', 'cm'], [2, 'm', 'cm'], [4, 'km', 'm']], z7: [42, 55, 136],
      z8: [['cm', [12, 8, 22], 1, 'n', 'P'], ['dm', [8.8, 5.4, 10.4], 1, 'a', 'L'], ['m', [12, 9.6, 9, 15], 2, 'l', 'Q']], z9: [16, [1, 4], [1, 8], [2, 1], [3, 1]] },
    C: { opis: 'próbna, nowe liczby', z1: [35, 118], z2: [50, 125], z3: [40, 3], z4: [10000, 8], z5: ['Pewna rzeka', 900, 3000000],
      z6: [[4, 'cm', 'mm'], [12, 'cm', 'mm'], [3, 'dm', 'cm'], [25, 'dm', 'cm'], [5, 'm', 'cm'], [7, 'km', 'm']], z7: [38, 65, 124],
      z8: [['cm', [11, 9, 15], 1, 'k', 'A'], ['dm', [6, 4.5, 7.2], 1, 'b', 'B'], ['m', [8.5, 7, 12], 1, 'm', 'C']], z9: [12, [1, 2], [1, 3], [2, 1], [4, 1]] },
    D: { opis: 'próbna, nowe liczby', z1: [30, 105], z2: [40, 145], z3: [20, 5], z4: [50000, 4], z5: ['Pewna rzeka', 600, 2000000],
      z6: [[6, 'cm', 'mm'], [25, 'cm', 'mm'], [4, 'dm', 'cm'], [13, 'dm', 'cm'], [3, 'm', 'cm'], [2, 'km', 'm']], z7: [47, 70, 145],
      z8: [['cm', [6, 10, 7.5], 0, 'p', 'D'], ['dm', [5, 3.5, 4.2], 1, 'q', 'E'], ['m', [14, 11, 12.5], 1, 'r', 'F']], z9: [20, [1, 4], [1, 5], [2, 1], [3, 1]] },
    E: { opis: 'próbna, nowe liczby', z1: [25, 130], z2: [80, 110], z3: [30, 2], z4: [25000, 6], z5: ['Pewna rzeka', 850, 5000000],
      z6: [[9, 'cm', 'mm'], [30, 'cm', 'mm'], [6, 'dm', 'cm'], [21, 'dm', 'cm'], [8, 'm', 'cm'], [5, 'km', 'm']], z7: [33, 48, 152],
      z8: [['cm', [7, 5, 9.5], 1, 's', 'G'], ['dm', [6.2, 8, 9], 0, 't', 'H'], ['m', [10, 8, 13], 1, 'u', 'J']], z9: [24, [1, 2], [1, 6], [2, 1], [3, 1]] },
    F: { opis: 'próbna, nowe liczby', z1: [40, 100], z2: [30, 160], z3: [50, 4], z4: [20000, 3], z5: ['Pewna rzeka', 1200, 4000000],
      z6: [[7, 'cm', 'mm'], [14, 'cm', 'mm'], [8, 'dm', 'cm'], [11, 'dm', 'cm'], [6, 'm', 'cm'], [9, 'km', 'm']], z7: [52, 60, 128],
      z8: [['cm', [9, 7, 12], 1, 'e', 'K'], ['dm', [4, 5.5, 6], 0, 'f', 'M'], ['m', [13, 10, 16], 1, 'g', 'N']], z9: [16, [1, 2], [1, 8], [2, 1], [4, 1]] },
  };
  const NAZWY = Object.keys(K);
  const liczba = x => { const s = (Math.round(x * 100) / 100).toString().replace('.', ','); const [c, u] = s.split(','); return (c.length > 4 ? c.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') : c) + (u ? ',' + u : ''); };
  const ZER = { km: 3, m: 0, dm: -1, cm: -2, mm: -3 }; // potęga dziesięciu w metrach
  const zamien = (v, z, na) => v * Math.pow(10, ZER[z] - ZER[na]);
  const schodki = (z, na) => ZER[z] - ZER[na];

  // ---------- Rysunki: milimetry, oś y w dół ----------
  const R = d => d * Math.PI / 180;
  const pkt = (c, a, r) => [c[0] + r * Math.cos(R(a)), c[1] - r * Math.sin(R(a))];
  function Rys() { this.e = []; this.x0 = 1e9; this.y0 = 1e9; this.x1 = -1e9; this.y1 = -1e9; }
  Rys.prototype.ob = function (...ps) { for (const [x, y] of ps) { this.x0 = Math.min(this.x0, x); this.y0 = Math.min(this.y0, y); this.x1 = Math.max(this.x1, x); this.y1 = Math.max(this.y1, y); } };
  Rys.prototype.linia = function (a, b, w) { this.ob(a, b); this.e.push(`<line x1="${a[0].toFixed(2)}" y1="${a[1].toFixed(2)}" x2="${b[0].toFixed(2)}" y2="${b[1].toFixed(2)}" stroke="currentColor" stroke-width="${w || 0.35}" stroke-linecap="round"/>`); };
  Rys.prototype.przez = function (c, a, r1, r2) { this.linia(pkt(c, a, r1), pkt(c, a + 180, r2)); };
  Rys.prototype.luk = function (c, a1, a2, r) {
    let d = ((a2 - a1) % 360 + 360) % 360; const p = pkt(c, a1, r), q = pkt(c, a1 + d, r);
    this.e.push(`<path d="M${p[0].toFixed(2)} ${p[1].toFixed(2)} A${r} ${r} 0 ${d > 180 ? 1 : 0} 0 ${q[0].toFixed(2)} ${q[1].toFixed(2)}" fill="none" stroke="currentColor" stroke-width="0.3"/>`);
  };
  Rys.prototype.napis = function (p, t, w) { this.ob([p[0] - 4, p[1] - 3], [p[0] + 4, p[1] + 2]); this.e.push(`<text x="${p[0].toFixed(2)}" y="${p[1].toFixed(2)}" font-size="${w || 3.4}" text-anchor="middle" dominant-baseline="central" fill="currentColor" font-family="Arial, sans-serif">${t}</text>`); };
  Rys.prototype.kat = function (c, a1, a2, r, t, rt) { this.luk(c, a1, a2, r); const d = ((a2 - a1) % 360 + 360) % 360; this.napis(pkt(c, a1 + d / 2, rt || r + (d < 40 ? 5.5 : 3.6)), t); };
  Rys.prototype.prosty = function (c, a, s) { // kwadracik z kropką między kierunkami a i a+90
    const p = pkt(c, a, s), q = pkt(c, a + 90, s), m = pkt(p, a + 90, s); const k = pkt(c, a + 45, s * 0.7);
    this.e.push(`<polyline points="${p.map(v => v.toFixed(2)).join(',')} ${m.map(v => v.toFixed(2)).join(',')} ${q.map(v => v.toFixed(2)).join(',')}" fill="none" stroke="currentColor" stroke-width="0.3"/><circle cx="${k[0].toFixed(2)}" cy="${k[1].toFixed(2)}" r="0.45" fill="currentColor"/>`);
  };
  Rys.prototype.kropka = function (p, t, a) { this.ob(p); this.e.push(`<circle cx="${p[0].toFixed(2)}" cy="${p[1].toFixed(2)}" r="0.7" fill="currentColor"/>`); if (t) this.napis(pkt(p, a === undefined ? 90 : a, 3.6), `<tspan font-style="italic">${t}</tspan>`); };
  Rys.prototype.svg = function (opis) {
    const m = 3, w = this.x1 - this.x0 + 2 * m, h = this.y1 - this.y0 + 2 * m;
    return `<svg class="rys" viewBox="${(this.x0 - m).toFixed(1)} ${(this.y0 - m).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" width="${w.toFixed(1)}mm" height="${h.toFixed(1)}mm" role="img" aria-label="${opis}">${this.e.join('')}</svg>`;
  };
  const st = a => a + '°';

  // Zad. 1: dwie proste przecięte w P (kąt a1 u góry), poziomą prostą przecina jedna z nich w Q (kąt a2 nad prostą po prawej).
  function rys1([a1, a2]) {
    const r = new Rys(), Q = [60, 40], P = pkt(Q, a2, 33), g = a2 - a1;
    r.linia([10, 40], [104, 40]); r.przez(Q, a2, 44, 12); r.przez(P, g, 11, 46);
    r.kat(P, g, a2, 7, st(a1), 15); r.kat(P, g + 180, a2 + 180, 6, 'β');
    r.kat(Q, 0, a2, 6, st(a2)); r.kat(Q, a2, 180, 5, 'γ', 9); r.kat(Q, 180, a2 + 180, 7, 'α');
    return r.svg('Trzy proste, kąty ' + a1 + '° i ' + a2 + '°');
  }
  // Zad. 2: kąt do zmierzenia, ramię poziome w prawo, drugie pod kątem m. Ramiona 45 mm (kątomierz się mieści).
  function rys2(m, nazwy) {
    const r = new Rys(), O = [0, 0], A = pkt(O, 0, 46), B = pkt(O, m, 40);
    r.linia(O, A); r.linia(O, B); r.luk(O, 0, m, 7);
    if (nazwy) { r.kropka(O, 'O', 225); r.kropka(pkt(O, 0, 34), 'K', -90); r.kropka(pkt(O, m, 34), 'B', m + 90); }
    else { r.napis(pkt(O, m / 2, 11), 'α'); r.ob([-6, 4]); }
    return r.svg('Kąt do zmierzenia kątomierzem');
  }
  // Zad. 7: dwie przecinające się proste; dany kąt g w obszarze o środku m, szukany w obszarze przyległym albo wierzchołkowym.
  function rysX(g, m, dany, szukane) {
    const r = new Rys(), C = [0, 0], u = m - g / 2, v = m + g / 2;
    r.przez(C, u, 22, 22); r.przez(C, v, 22, 22);
    const reg = [[u, v], [v, u + 180], [u + 180, v + 180], [v + 180, u + 360]];
    r.kat(C, reg[0][0], reg[0][1], 5, st(dany));
    for (const [i, t] of szukane) r.kat(C, reg[i][0], reg[i][1], i % 2 ? 4.5 : 5.5, t);
    return r.svg('Dwie przecinające się proste');
  }
  // Zad. 8: punkt, prosta i kilka odcinków; jeden prostopadły (z kwadracikiem). Długości to liczby z etykiet.
  function rys8([jedn, dl, ip, prosta, punktN], obrot) {
    const r = new Rys(), h = dl[ip], s = (dl.length > 3 ? 40 : 30) / Math.max(...dl);
    const P = [0, 0], dol = -90 + obrot, stopa = pkt(P, dol, h * s);
    const po = dl.map((d, i) => i === ip ? 0 : Math.sqrt(Math.max(d * d - h * h, 0)) * s * (i < ip ? -1 : 1));
    const prawo = Math.max(...po, 0), lewo = Math.max(...po.map(x => -x), 0);
    r.przez(stopa, obrot, prawo + 7, lewo + 7);
    r.napis(pkt(stopa, obrot, prawo + 9), '<tspan font-style="italic">' + prosta + '</tspan>');
    r.kropka(P, punktN, 90 + obrot);
    const kon = po.map(p => pkt(stopa, obrot, p));
    const kat = kon.map(k => Math.atan2(-(k[1] - P[1]), k[0] - P[0]) * 180 / Math.PI);
    const rozn = (x, y) => Math.abs(((x - y) % 360 + 540) % 360 - 180);
    dl.forEach((d, i) => {
      const k = kon[i]; r.linia(P, k, 0.3);
      // Strona podpisu: ta, po której do sąsiedniego odcinka jest więcej miejsca.
      let lewyK = 999, prawyK = 999;
      kat.forEach((q, j) => { if (j === i) return; const dd = ((q - kat[i]) % 360 + 360) % 360; if (dd < 180) lewyK = Math.min(lewyK, dd); else prawyK = Math.min(prawyK, 360 - dd); });
      const strona = lewyK >= prawyK ? 90 : -90, txt = liczba(d) + '\u00a0' + jedn;
      if (i === ip) { const n = R(kat[i] + strona), w = txt.length * 1.55; r.napis(pkt(pkt(P, kat[i], d * s * 0.5), kat[i] + strona, 1.6 + w / 2 * Math.abs(Math.cos(n)) + 1.6 * Math.abs(Math.sin(n))), txt, 2.8); return; }
      const sr = pkt(P, kat[i], d * s * 0.6), q = pkt(sr, kat[i] + strona, 2.1);
      let obr = -kat[i]; if (obr > 90) obr -= 180; if (obr < -90) obr += 180;
      r.ob([q[0] - 5, q[1] - 3], [q[0] + 5, q[1] + 3]);
      r.e.push('<text x="' + q[0].toFixed(2) + '" y="' + q[1].toFixed(2) + '" font-size="2.8" text-anchor="middle" dominant-baseline="central" fill="currentColor" font-family="Arial, sans-serif" transform="rotate(' + obr.toFixed(1) + ' ' + q[0].toFixed(2) + ' ' + q[1].toFixed(2) + ')">' + txt + '</text>');
    });
    r.prosty(stopa, obrot, 2.2);
    return r.svg('Punkt i prosta, odcinki z długościami');
  }

  // ---------- Zadania ----------
  const pamiec = {};
  function zadania(n) {
    if (pamiec[n]) return pamiec[n];
    const d = K[n], z = [];
    const [a1, a2] = d.z1;
    z.push({ tekst: 'Jakie miary mają kąty oznaczone na rysunku literami greckimi? [[Wpisz]] w każdą lukę właściwą miarę kąta.', panele: [{ svg: rys1(d.z1), rzad: true, linie: ['α = ____°', 'β = ____°', 'γ = ____°'] }],
      jedn: [{ lit: 'α', klucz: st(a2), uwaga: 'wierzchołkowy do ' + st(a2) + ': naprzeciw, więc tyle samo' }, { lit: 'β', klucz: st(a1), uwaga: 'wierzchołkowy do ' + st(a1) }, { lit: 'γ', klucz: st(180 - a2), uwaga: 'przyległy do ' + st(a2) + ': 180 − ' + a2 + ' = ' + (180 - a2) }] });
    const [m1, m2] = d.z2, rodzaj = m => m < 90 ? 'ostry' : m === 90 ? 'prosty' : 'rozwarty';
    z.push({ tekst: '[[Zmierz]] podany kąt i [[określ jego rodzaj]]. Wpisz w każdą lukę właściwą informację.', panele: [{ svg: rys2(m1, true), linie: ['|∢BOK| = ______', 'Rodzaj kąta: __________'] }, { svg: rys2(m2, false), linie: ['α = ______', 'Rodzaj kąta: __________'] }],
      zasada: 'Miara: dobrze, gdy różni się najwyżej o 2°.',
      jedn: [{ lit: 'a', klucz: st(m1), uwaga: 'kątomierz: środek na O, zero na ramieniu OK' }, { lit: 'a', klucz: rodzaj(m1), uwaga: m1 < 90 ? 'mniejszy od kąta prostego (rogu kartki)' : 'większy od kąta prostego' }, { lit: 'b', klucz: st(m2), uwaga: 'kąt rozwarty, więc więcej niż 90°: czytaj skalę, która przy poziomym ramieniu ma 0' }, { lit: 'b', klucz: rodzaj(m2), uwaga: 'większy od kąta prostego' }] });
    const [r3, k3] = d.z3, a = (180 - r3) / 2, b = 180 / (k3 + 1);
    z.push({ tekst: 'Oblicz miary [[kątów przyległych]], jeżeli:', pod: ['jeden z nich jest o ' + r3 + '° mniejszy od drugiego,', 'jeden z nich jest ' + k3 + ' razy większy od drugiego.'], miejsce: 16,
      zasada: '2 p. za podpunkt: obie miary dobrze. 1 p.: dobry sposób albo jedna miara.',
      jedn: [{ lit: 'a', max: 2, klucz: st(a) + ' i ' + st(180 - a), uwaga: '180 − ' + r3 + ' = ' + (180 - r3) + ', połowa to ' + a + ', drugi ' + a + ' + ' + r3 + ' = ' + (180 - a) }, { lit: 'b', max: 2, klucz: st(b) + ' i ' + st(180 - b), uwaga: '1 + ' + k3 + ' = ' + (k3 + 1) + ' kawałków, 180 : ' + (k3 + 1) + ' = ' + b + ', drugi ' + k3 + ' · ' + b + ' = ' + (180 - b) }] });
    const [s4, l4] = d.z4, cm4 = s4 * l4, m4 = cm4 / 100;
    const teren = m4 >= 1000 ? (m4 % 1000 ? Math.floor(m4 / 1000) + ' km ' + (m4 % 1000) + ' m' : m4 / 1000 + ' km') : m4 + ' m';
    z.push({ tekst: 'Na [[planie]] wykonanym w skali 1 : ' + liczba(s4) + ' biblioteka jest oddalona od domu Zosi o ' + l4 + ' cm. Jaka jest odległość w terenie biblioteki od domu Zosi? [[Zapisz obliczenia i sformułuj odpowiedź.]]', miejsce: 18,
      zasada: '1 p. obliczenia, 1 p. odpowiedź z jednostką.',
      jedn: [{ lit: 'Obl.', klucz: l4 + ' · ' + liczba(s4) + ' = ' + liczba(cm4) + ' cm = ' + liczba(m4) + ' m', uwaga: 'pomnóż cyfry, dopisz zera; skreśl 2 zera: centymetry na metry' }, { lit: 'Odp.', klucz: 'Biblioteka jest ' + teren + ' od domu Zosi.', uwaga: '1000 m = 1 km' }] });
    const [rz, dl5, s5] = d.z5, cm5 = dl5 * 100000, mapa = cm5 / s5;
    z.push({ tekst: rz + ' ma długość ' + liczba(dl5) + ' km. Jaką długość będzie miała ' + (rz === 'Wisła' ? 'Wisła' : 'ta rzeka') + ' na [[mapie]] w skali 1 : ' + liczba(s5) + '? [[Zapisz obliczenia i sformułuj odpowiedź.]]', miejsce: 28,
      zasada: '1 p. zamiana km na cm, 1 p. dzielenie przez skalę, 1 p. odpowiedź z jednostką.',
      jedn: [{ lit: 'Obl.', max: 3, klucz: liczba(dl5) + ' km = ' + liczba(cm5) + ' cm; ' + liczba(cm5) + ' : ' + liczba(s5) + ' = ' + (Number.isInteger(mapa) ? mapa + ' cm' : Math.floor(mapa) + ' cm ' + Math.round((mapa - Math.floor(mapa)) * 10) + ' mm') + '. Odp. Na mapie ' + (rz === 'Wisła' ? 'Wisła' : 'rzeka') + ' będzie miała ' + (Number.isInteger(mapa) ? mapa + ' cm' : Math.floor(mapa) + ' cm ' + Math.round((mapa - Math.floor(mapa)) * 10) + ' mm') + '.', uwaga: 'km na cm: dopisz 5 zer; potem skreśl tyle samo zer w obu liczbach i podziel, co zostało' }] });
    z.push({ tekst: '[[Zamień jednostki.]] Wpisz w każdą lukę odpowiednią liczbę.', luki: d.z6.map(([v, j, na]) => v + ' ' + j + ' = ______ ' + na),
      jedn: d.z6.map(([v, j, na], i) => ({ lit: 'abcdef'[i], klucz: liczba(zamien(v, j, na)) + ' ' + na, uwaga: schodki(j, na) + (schodki(j, na) === 1 ? ' schodek w dół: dopisz 1 zero' : schodki(j, na) === 3 ? ' schodki w dół (km → m): dopisz 3 zera' : ' schodki w dół: dopisz ' + schodki(j, na) + ' zera') })) });
    const [g7a, g7b, g7c] = d.z7;
    z.push({ tekst: 'Oblicz miary kątów α, β, γ, δ. Wpisz w każdą lukę właściwą liczbę.', panele: [
      { svg: rysX(g7a, 185, g7a, [[3, 'α'], [2, 'β']]), linie: ['Kąt α ma miarę ____°', 'Kąt β ma miarę ____°'] },
      { svg: rysX(g7b, 350, g7b, [[1, 'γ']]), linie: ['Kąt γ ma miarę ____°'] },
      { svg: rysX(g7c, 95, g7c, [[1, 'δ']]), linie: ['Kąt δ ma miarę ____°'] }],
      jedn: [{ lit: 'α', klucz: st(180 - g7a), uwaga: 'przyległy: 180 − ' + g7a + ' = ' + (180 - g7a) }, { lit: 'β', klucz: st(g7a), uwaga: 'wierzchołkowy: tyle samo' }, { lit: 'γ', klucz: st(180 - g7b), uwaga: 'przyległy: 180 − ' + g7b }, { lit: 'δ', klucz: st(180 - g7c), uwaga: 'przyległy: 180 − ' + g7c }] });
    z.push({ tekst: 'Odczytaj [[odległość punktu od prostej]] i zapisz ją w luce pod rysunkiem. Wpisz w każdą lukę właściwą liczbę [[wraz z jednostką]].', panele: d.z8.map((p, i) => ({ svg: rys8(p, [0, 40, 90][i]), linie: ['____________'] })),
      jedn: d.z8.map(([j, dl, ip], i) => ({ lit: 'abc'[i], klucz: liczba(dl[ip]) + ' ' + j, uwaga: 'odcinek z kwadracikiem (prostopadły), z jednostką' })) });
    const [l9, ...sk] = d.z9;
    z.push({ tekst: 'Uzupełnij zdania. Wpisz w każdą lukę właściwą liczbę.', pod: sk.map(([p, q]) => 'Odcinek o długości ' + l9 + ' cm na rysunku w [[skali ' + p + ' : ' + q + ']] ma długość ____ cm.'),
      jedn: sk.map(([p, q], i) => ({ lit: 'abcd'[i], klucz: liczba(l9 * p / q) + ' cm', uwaga: p === 1 ? '1 z przodu: pomniejszamy, ' + l9 + ' : ' + q : '1 z tyłu: powiększamy, ' + l9 + ' · ' + p })) });
    z.forEach((x, i) => { x.nr = i + 1; x.pkt = PKT[i]; x.jedn.forEach((u, j) => { u.id = x.nr + '-' + j; u.max = u.max || 1; }); });
    return (pamiec[n] = z);
  }
  // Szacunkowa skala procentowa (szkoła Mai: 50% = 3−, 59% = 3). Poniżej 30% oceny nie ma.
  function ocena(p) {
    const r = p / MAX * 100;
    for (const [g, o] of [[100, '6'], [96, '5+'], [90, '5'], [85, '5−'], [81, '4+'], [75, '4'], [70, '4−'], [65, '3+'], [55, '3'], [50, '3−'], [45, '2+'], [35, '2'], [30, '2−']]) if (r >= g) return o;
    return '';
  }
  const TEMATY = {
    jednostki: { nazwa: 'Jednostki', rada: 'Schodki km, m, dm, cm, mm. W dół dopisujesz zera: jeden schodek to jedno zero, km na m to trzy zera.' },
    odleglosc: { nazwa: 'Odległość od prostej', rada: 'Szukasz odcinka z kwadracikiem i kropką. Przepisujesz jego liczbę razem z jednostką.' },
    skala: { nazwa: 'Odcinek w skali', rada: '1 z przodu (1 : 4): pomniejszamy, dzielisz. 1 z tyłu (2 : 1): powiększamy, mnożysz.' },
    katy: { nazwa: 'Kąty przyległe i wierzchołkowe', rada: 'Naprzeciw: tyle samo. Obok na prostej: razem 180°, więc 180 minus dany.' },
    katomierz: { nazwa: 'Kątomierz', rada: 'Środek na wierzchołku, zero na ramieniu. Ostry ma mniej niż 90°, rozwarty więcej.' },
    mapa: { nazwa: 'Plan i mapa', rada: 'Pomnóż przez skalę, potem skreśl zera: 2 zera to metry, 5 zer to kilometry. Napisz „Odp.”.' },
    nie: { nazwa: 'Na sam koniec', rada: 'Trudniejsze. Zrób na końcu, jeśli zostanie czas. Coś napisz: sposób też daje punkt.' },
  };
  const TEMAT_ZAD = ['katy', 'katomierz', 'nie', 'mapa', 'nie', 'jednostki', 'katy', 'odleglosc', 'skala'];
  const KOLEJNOSC = [6, 8, 9, 7, 1, 2, 4, 3, 5];
  const api = { PKT, MAX, NA_KONIEC, K, NAZWY, zadania, ocena, TEMATY, TEMAT_ZAD, KOLEJNOSC, liczba, zamien, rys: { rys1, rys2, rysX, rys8 } };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Dzial3 = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);