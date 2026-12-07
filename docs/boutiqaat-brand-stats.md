# Boutiqaat — Statistik Brand & Katalog (Women, Kuwait)

Snapshot: **7 Desember 2026**, storefront `boutiqaat.com/en-kw/women/`.
Sumber: data yang dimuat halaman situs sendiri (Next.js page data) saat dibuka di browser biasa — daftar brand dari halaman **Brands** ("Showing 2169 results"), jumlah produk per kategori dari halaman kategori.

---

## 1. Ringkasan brand per grup

| Grup | Jumlah brand | % brand | Total `product_count` | % produk | Median produk/brand | Brand dengan ≤5 produk |
|---|---:|---:|---:|---:|---:|---:|
| **Global** | 1.598 | 73,7% | 583.301 | 90,9% | 28 | 258 |
| **KSE** | 437 | 20,1% | 52.308 | 8,1% | 12 | 148 |
| **Korea** | 134 | 6,2% | 6.355 | 1,0% | 29 | 7 |
| **Total** | **2.169** | 100% | **641.964** | 100% | — | 413 |

- Brand yang namanya cocok dengan nama selebriti/boutique di situs: **192** (191 masuk KSE, 1 masuk Korea: *Lady Rain*).
- `product_count` adalah angka per brand dari data situs. Angka ini besar untuk brand fashion/sport (mis. Nike 81.273) karena kemungkinan menghitung varian/ukuran — pakai sebagai perbandingan relatif, bukan jumlah produk unik.

### Definisi grup
- **KSE** = brand asal **Kuwait, Saudi Arabia, UAE, Qatar, Bahrain, Oman, Iraq, Jordan**.
- **Korea** = brand asal Korea Selatan.
- **Global** = selain dua di atas (termasuk brand Lebanon, Turki, Mesir, dll.).

### Cara klasifikasi (penting — baca sebelum dipakai)
Situs **tidak menyimpan negara asal brand**, jadi grup ditentukan dengan aturan berikut, berurutan:
1. **Korea** — brand yang muncul di filter Brand halaman **Korea Town**, dikurangi brand yang jelas bukan Korea (brand selebriti lokal, Estée Lauder, Lancôme, Givenchy, Erborian, Chupa Chups, dll.), ditambah brand Korea yang dikenal tapi tidak muncul di filter itu (Missha, The Face Shop, Skinfood, Purito, Petitfee, Lador, Peach C, Moremo, Dr.Ceuracle, Standard Seoul).
2. **KSE** — salah satu dari: nama cocok dengan selebriti/boutique di situs; nama berbahasa Arab/Teluk (Al-, Atyab, Dar, Oud, Bint, nama orang Arab, "kw", Dubai, Bahrain, Arabizi seperti 3/9); atau brand Teluk yang dikenal (Ajmal, Lattafa, Swiss Arabian, Arabian Oud, Abdul Samad Al Qurashi, SQUATWOLF, The Giving Movement, Naseej, dll.).
3. **Global** — sisanya. Koreksi manual: L'Oréal (2 brand), Eda Taspinar, Majda Bekkali → Global; Boutiqaat, The Giving Movement → KSE.

**Tingkat keyakinan:** Korea dan brand global besar = tinggi. KSE = sedang; sebagian brand kecil berbahasa Inggris milik pelaku lokal kemungkinan masih masuk Global (jadi angka KSE cenderung **di bawah** kenyataan), dan beberapa nama Arab bisa berasal dari luar 8 negara (mis. Aline Watfa, Lebanon). Daftar lengkap KSE & Korea ada di lampiran untuk dicek.

---

## 2. Top 15 brand per grup (berdasarkan `product_count`)

| # | Global | KSE | Korea |
|---:|---|---|---|
| 1 | Nike — 81.273 | The Giving Movement — 17.977 | FORENCOS — 220 |
| 2 | adidas — 55.410 | SQUATWOLF — 7.153 | Dasique — 215 |
| 3 | Jack & Jones — 40.385 | Naseej — 2.296 | TIRTIR — 211 |
| 4 | PUMA — 34.173 | Deer&Dear® — 2.156 | Some by Mi — 198 |
| 5 | adidas Originals — 31.188 | Ateej — 1.812 | B.O.M — 187 |
| 6 | New Balance — 28.793 | Bella — 1.091 | medicube — 184 |
| 7 | Under Armour — 20.327 | Fazeena — 827 | Skin79 — 171 |
| 8 | ASICS — 16.968 | Hanan Dashti Professional Make-Up — 734 | Skinfood — 164 |
| 9 | Jordan — 11.239 | Ulta3 — 586 | BRAYE — 158 |
| 10 | Vero Moda — 10.823 | Venus by Nesreen — 572 | Missha — 157 |
| 11 | Only — 8.794 | AYAAM Perfumes — 512 | COSRX — 145 |
| 12 | Calvin Klein Jeans — 8.505 | Nouba — 493 | G9 Skin — 142 |
| 13 | Tommy Jeans — 8.115 | Dar Al Teeb — 448 | THE ARTISTS SELECTION — 142 |
| 14 | Skechers — 7.718 | Spiriti Felici — 447 | Etude — 126 |
| 15 | Cole Haan — 5.950 | Dahab — 425 | Kundal — 116 |

---

## 3. Statistik situs lainnya

| Data | Jumlah |
|---|---:|
| Total brand (halaman Brands) | 2.169 |
| Brand featured | 13 |
| Selebriti / boutique | 2.871 (2.023 CELEBRITY + 848 MICRO_CELEBRITY) |
| Koleksi "Boutiqaat Exclusive" (View All di homepage) | 58 produk |
| Kategori di data situs | 506 (17 utama · 135 sub · 354 sub-sub) |

**Produk per kategori utama** (dari `total_items` halaman kategori):

| Kategori | Produk |
|---|---:|
| Makeup | 9.380 |
| Arabic Fragrances | 7.890 |
| Skin Care | 5.988 |
| International Fragrances | 2.927 |
| Niche Fragrances | 611 |
| Korea Town | ±3.126 (Skin Care 1.385 · Makeup 1.155 · Hair Care 266 · Bath & Body 191 · Sets & Mini Kits 129) |
| Hair, Bath & Body, Eyewear, dll. | belum terambil (halaman error di Chrome karena bentrok extension) |

**Exclusive:** setiap produk punya penanda `exclusive` (0/1), tetapi situs tidak menampilkan total produk exclusive di mana pun; angka 58 di atas hanya koleksi kurasi homepage.

---

## Lampiran A — Brand Korea (134)

3Words 8Letters (16), About Me (11), absoloop (6), Accoje (59), acwell (46), Alternative Stereo (24), Amill (12), Amos Professional (90), Anillo (22), Arthborne Pearlie (2), AUF AUF (6), AXIS-Y (43), AYUNCHE (98), B.O.M (187), Banila Co. (75), Barulab (60), Beauty of Joseon (55), Berrisom (40), BLANCMUSE (5), BLUSH and Flush (6), Bohicare (9), BRAYE (158), British M (28), By Level (1), C'NEW LAB (17), CAYCLLY (14), celimax (26), Cell by Cell (21), CHICHO (13), Chrome Hair (13), CLAPS (5), CLENCEL (8), COSRX (145), d'Alba (73), Dasique (215), DERMAFiX (11), DOCTOB (20), Dr. Different (45), Dr.Althea (38), Dr.Ceuracle (28), DRYOPE (21), DumiDang (12), EcoBe (28), Elishacoy (87), EQQUALBERRY (30), Espoir (29), Etude (126), Face MEDCINE (36), FEEV (47), FORENCOS (220), G9 Skin (142), GroundPlan (18), haruharu wonder (74), Hince (26), House of Hur (27), HUXLEY (66), illiyoon (24), ilso (17), Inward (13), ISNTREE (31), Julioly (9), keenoniks (12), KLAVUU (70), Kundal (116), L.O.C (4), Lador (44), Lady Rain (56), LANNUE (6), Lassie'el (27), Longtake (20), LU'PIUM (70), LUMIXIA (12), LUVUM (28), Macqueen New York (112), MAI OHW MAI (17), Mary&May (85), MAY COOP (7), medicube (184), MENOKIN (8), MIBA (24), MIGUHARA (31), MIHWANGHOO (18), MILKTOUCH (42), mise en scène (36), Missha (157), MOLVANY (20), Mongdies (50), Moonseal (7), Moremo (46), mySTICK (2), NEEDLY (46), NOWATER (10), O!GET! (36), Oddtype (40), Omitted (7), ONAGRINE (36), One Thing (36), One-day's you (44), ONME (9), PASSIONCAT (31), Peach C (9), Pestlo (34), Petitfee (50), PH-Repairo (11), Plu (56), Purito (27), Round Lab (90), SAM'U (49), Secret Key (20), SEEDBEE (19), Sioris (53), SKIN U (19), SKIN1004 (88), Skin79 (171), Skinfood (164), Some by Mi (198), sonboda (31), Standard Seoul (8), SUNGBOON EDITOR (37), Tallo (6), TERS (14), THE ARTISTS SELECTION (142), The Face Shop (77), The Pure Lotus (49), TINAZANA (10), TIRTIR (211), Ultru (74), underwater (1), VELLA (31), Vely Vely (113), viegano (7), VProve (21), vvbetter (17), WONJIN EFFECT (8)

## Lampiran B — Brand KSE (437)

3ijba (11), A3jooba Makeup (5), AB Derma KW (1), Abdul Rashid (22), Abdul Samad Al Qurashi (422), Abdullah Bakhsh (1), Abdulmohsen & Abdulrahman (1), Abeer Al Yaseen (19), Abeer Al Yousefi (6), Abeer Alshatti (19), Abiah (3), Abjad (11), Ahlam (33), Ahlam Aljaberi (3), Ahlam Cosmetics (6), Ahlam X Al Sultana (12), Ahlam X Malini Ramani (5), Ahmed Al Maghribi (80), Aida Hassan (4), Ajmal (193), Al Dana Beauty (28), Al Ghurair Perfumes (91), Al Homoud Couture (3), Al Jawhara (16), Al Kayed (7), Al Khaleej Coal (1), Al Maghribi (6), Al Majed Oud (298), Al Maysan (3), Al Mzoon (1), Al Oraiman Perfumes (6), Al Seef Neugala (28), Al Shamkhah (4), Al Shaya Perfumes (424), Al-Dabbous Perfumes (10), Al-Fayez Perfumes (46), Alaa Al Hendi (9), Alaa Artist (16), Alaa Dashti Choice (182), AlAJOBAH (116), Alanoud (2), AlDakheel Oud (88), Aldur Al Manthoor (126), Alghali (4), Alia AlKohaji (1), Alia Touch (193), Aline Watfa (13), Aljaze Alhajraf (3), AlJood Coal (6), Almaha 3abaya (8), Always on Trend (1), ALWIDAD (44), Amal Al Ansari (31), Amal Al Awadhi (30), Amal Al Kuwait (258), Amal Mohamed (2), Amber Oud (17), Ananline (3), Anaqah (36), Anfasic Dokhoon (125), Ansam Alkhalaf (7), Ansam Beauty (1), Anwar Alrashidi (1), Aoud AlBokhor (21), Aouj (34), Aqeel Star (36), Arabian Attars (2), Arabian Oud (142), Armaf (71), Armaf Perfumes (2), Asateer (298), Asayel (9), Aseel Boutique (21), Asma Al Brek (22), Asmaa alazmi (1), Asmaa AlTamimi (1), Asrar AlSaeed (3), Ateej (1812), Athari AlSalem (3), Athari Line (1), Ather Perfume (11), Atyab Al Kout (10), Atyab Al Marshoud (168), Atyab Al Messila (12), Atyab Al Rukn Al Yamani (15), Atyab Al Saeed (119), Atyab Al-Bidea (2), Atyab Al-Sheikh (103), Atyab alanjeri (3), Atyab Bukannan (19), Atyab Saadah (17), AYAAM Perfumes (512), Ayat Al Yahya (1), Azhar Alsaboun (146), Azzah Alqahtani (27), Bader (5), Bait Almarshoud (33), Barod (7), Bas 3ood (8), Bashayer Aleed (1), Bashayer Alhajraf (3), Beast (7), beeba (63), Bella (1091), Bent Alhashemi (18), Bibi Beauty (12), Blue Oud (2), bntalsouq (77), Boutiqaat (7), brightontrends (26), Brouj Perfumes (63), Bshayir Fahad (2), Bugsha (12), Buthaina Alraisi (1), By AlNoori (10), By Farah (12), By Fouz (186), By Mays (58), By Pretty (2), By Razan (32), By Sara (1), By Seen Line (38), By Shaden (2), By Sharfaa (2), By Shouq (17), By Touches (2), BySara. (2), Byshaima (1), Chadan (32), Dahab (425), Daihaniya (3), Dalalii AlQabandi (1), Dalalii's (27), Dalaly (19), Dana AlTwairish (69), Dana Glam (1), Dana Majesty (5), Danat Perfumes (12), Dar Al Musk (13), Dar Al Noor (143), Dar Al Teeb (448), Dar Al-Riviera (1), Dar Alattar (3), Dar Alzain2018 (7), Dar Amna (9), Dar Dubai (7), Dar Hessa (4), Deer&Dear® (2156), Dhabab (13), Dhuhaa Bookstore (281), Diamokwt (42), Dkhan (117), Dkhoun (154), Dodo Artist Beauty (156), Dr. Kholoudiii (67), Dr. Youmi (5), Duha AL Rashidi (60), Dukhoon (24), Elegant Store (4), Eleven by Jenan (35), Elham Collection (50), Eman Al Yafiee (2), Eman Faisal (3), Esla (30), Esraa Al Hajri (22), Esraa Al Temeemi (2), Essraa_Makeup (1), Ezz (9), Fahad Almohaisn (1), Faiha Gangs (11), Fajer Awadh (2), Fajer Ismaeil (1), Fatema Almuhana (1), Fatema alnajjar (1), Fatima Al Ateeqi (37), Fatima Al Momen (16), Fatma Alnajar (4), Fatma Alsafi (3), Fay by Fay (12), Fazeena (827), Felwah (4), FKHM Perfumes (22), Flourish (16), Fn By Fn (195), Ftami Buhamad (3), FYN (10), Fz Perfume (8), Garami (1), Ghadeer Al Barjas (45), Ghadeer Sultan (73), Ghain Ghada (4), Ghalati Perfumes (46), Ghalia (10), Ghaliah Beauty (1), Gissah (210), Glorious (1), Glory Perfumes (115), GLOW & GO (22), Gulf Society (2), Gulnar (1), Hadeel Artist (27), Haj Jewelry (11), Hajer Al Asaf (7), Hamad Albraidi (7), Hameez Binjabi (1), Hammam Sharki (258), Hanadi Al Kanderi (1), Hanadi Burhama (2), Hanan Bilal (11), Hanan Dashti Professional Make-Up (734), Haneen Alsaify (43), Hanoooody (2), Hanouf Artist (12), Harayer Design (6), Heba Almundi (5), Hermajeesty (1), Hessa Al Falasi (17), Hessa Al Sane3 (10), Hessa Alzamil (2), Hessah Alhajraf (2), Hessah Alloughani (13), Hessah Bin Awdh (2), Hind Al Oud (78), Hind Artist (14), House Of Oud (8), Huda Miss Make Up (3), Humoud Alfadhli (4), Huroof (2), IBRAQ Ibraheem Al Qurashi (368), itsaisha (10), Jakh Fabrics (177), Jakh Perfumes (16), Jamal Collection (94), Jazi Perfumes (7), Jenan Style (4), Jihan Bawi (2), Jmela Soap (48), Jood Aziz (12), Joud al Namlah (1), Junah (22), Kaftani (110), Karma Beauty (80), Kashkhah by Eman (27), kauthareria (1), Kesrat (6), Kesrt Bo Meshal (46), Khadeeja Ejbara (1), Khaleet (186), Khales (27), Khaltat (130), Khannenah Perfumes (16), Khat Gallery (68), Khawater (21), KHINNAH (35), Koot (19), Koub (108), kozy.kuwait (13), Kunooz al Teeb (43), Lady Aysha (3), Laila Alyafie (25), Lattafa (24), Lawni (138), Lenoun Kw (34), Life of Sara (3), Lootah (16), Lulu AlBedaiwi (10), Lulu Touch (7), M By Meem (13), Maalem Perfumes (70), Maghateer (22), Mahira Abdelaziz (1), Mahra Abdulla (2), Maitha Abduljalil (1), Maitha Alansari (10), Maitha Alhashmi (1), Maitha Mohammed (1), Maitha Na9er (10), Makeup by Fajr (1), Makeup DY (8), Makeup Toshi (1), Malameh Perfume (29), Malik Al Oud (12), Manaly Artist (2), Maqami (7), Mariam Mohammed (13), Marly Oud & Perfume (26), Maryam Al Ameri (1), Maryam Almahmeed (26), Mashael Artist (42), Mashaer (19), Mazaj Perfumes (51), Mecca Al Mukarramah Perfumes (49), Mezna Hamdan (32), Mhra Alawadhi (5), Mishary Alafasy (68), MISK (12), MM1 (3), Mmriiiooom (8), Mohammd Algharib (1), Mona Alnoman (3), Mona Alsabri (2), Monai (7), Moodi Scent (111), Mothers Goals (2), MrMr (93), Mubkhar Boutique (49), mubkhar. (74), Muneera Aldaihani (2), Mutheer (15), MWASM (4), Nada Fadel (46), Najwa (1), Najwan Perfumes (6), Naseej (2296), Nazaka Perfumes (21), Nazek Gifts (166), Nina (1), NKA (25), Noha Nabil (30), Nojoum Dubai (7), Nona (30), Noor Alazawi (5), Noor Beauty (3), Nora Alhajri (13), Nouba (493), Nouf (1), Nouf AlAsfour (3), Nouf Albuti (23), Nouf Alqattan (10), Nour Beauty (13), Noura AlMansorii (35), Nourah by Miss Dior (1), Nouran Boutique (2), Om Essa (2), Om Khokha (3), Omamah (1), Ornateo (289), Othmani Soap (25), Oud Boutique (9), Oudure (11), Oudy (18), Owayshi (21), Pocahontas (160), Qout (2), Qout Lashes (3), Rahmah Mubarak (2), Ramz AlFakhamah (25), Randa Hajjaj (39), Rashuf (25), Rathath (18), Rawayeh (92), Rayanch (93), Rayooms (26), RAZEEN OUD (8), Reef Perfumes (222), Reeham Bnat o Bas (1), Reem Al Shammari (20), Reem Alashrafi (28), Rehab Abdulla (13), Reveskw (31), Risala (18), Roudha Alshamsi (10), Royal Elite (60), Rumooz Perfumes (31), S By Sayedati (15), Sahari (8), Saleh Alayan (6), Salma Dahmani (1), Sara Alaradah (1), Sara Aldehaini (1), Sara Alshamsi (2), Sara Alsubaie (3), Sara Artist (2), Sara Faisal (10), Sarah Alduhaim (5), Sarah Eshaq (4), Saray (323), Shadana (6), Shahad Alzahrani (27), Shahinaz Al Bouchi (1), Shaikhaaet (6), Shayoma (14), Shoug Borashed (6), Shouq Al Qahtani Lashes (27), Shouq Beauty (25), Shoushou Review (7), Shwigan Makeup (6), Snafya (2), SNOW (2), Sohooni (22), Sondos Al Qattan (63), Spiriti Felici (447), SQUATWOLF (7153), Sudfa Perfumes (33), Suheir Mageed (6), Sulaiman Al Qassar (30), Sweet Pinkish (44), Swiss Arabian (48), Taaterat Junaid (5), tafaseel (48), Tahani Almkhyal (12), Tahani AlOmar (1), Talal Basem (4), Tareq Al Ali (4), Tarteeb (73), Tassels Bahrain (1), THAHAB (32), Thameen (57), Tharwa (7), The Giving Movement (17977), The Real Fouz (35), Thorns (15), Thorns GCC (144), Thuraya (15), Tooq Al-Sahli (9), Twaaq Fragrances (165), Twinz Fragrances (12), Ulta3 (586), Um Touli (17), Venus by Nesreen (572), Waad Al Turki (25), Wafaa Al Mutairi (14), Wahash (1), Wasl (6), Yourcloset_kw (4), Zahia (15), Zahra Bahrain (4), Zaina (2), Zainab Al Alwan (22), Zainab Albastki (2), Zainab Almuabber (1), Zaineb al Failakawi (2), Zawaya (227), Zone Scent (132), Zori Ashkanani (20), Zoya (226), Zoya Boutique (5)

## Lampiran C — Global (1.598)
Semua brand lain dari daftar 2.169 di halaman Brands yang tidak tercantum di Lampiran A atau B.
