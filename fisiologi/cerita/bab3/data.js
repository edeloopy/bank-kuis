// Materi: 第三章 血液 (Buku 生理学速记汇总手册, hlm. 15–20)
var PAGES = [
{
 img:"img/p1.jpg", t:"1. Selamat Datang di Kota Darah", zh:"血液的组成与理化性质",
 story:[
  "Hai! Aku <b>Eri</b>, si sel darah merah (红细胞). Aku tinggal di Kota Darah — sungai merah yang mengalir ke seluruh tubuhmu.",
  "Lihat airnya yang kuning? Itu <b>plasma</b> (血浆), kira-kira <b>55%</b> isi kota. Sisanya <b>45%</b> adalah kami, para sel darah (血细胞): sel darah merah ±44%, sel darah putih + trombosit hanya ±1%.",
  "Plasma itu sebagian besar air (水 ±90–92%). Di dalamnya ada <b>protein plasma</b> (血浆蛋白) 60–80 g/L: <b>albumin</b> (白蛋白) 35–55 g/L, <b>globulin</b> (球蛋白) 20–30 g/L, dan <b>fibrinogen</b> (纤维蛋白原) 2–4 g/L untuk pembekuan. Ada juga elektrolit dan glukosa (空腹 3,9–6,1 mmol/L).",
  "Persentase volume sel darah merah dalam darah disebut <b>hematokrit</b> (血细胞比容): pria 40–50%, wanita 37–48%. Kalau tubuh <b>dehidrasi</b> (脱水), plasma berkurang → hematokrit naik <i>relatif</i>.",
  "Sifat kota kami: pH plasma <b>7,35–7,45</b>, dijaga terutama oleh pasangan penyangga <b>NaHCO₃/H₂CO₃</b>. Berat jenis darah utuh 1,050–1,060; plasma 1,025–1,030. Viskositas darah utuh 4–5, plasma 1,6–2,4 (air = 1)."
 ],
 terms:[["血浆","xuèjiāng","plasma"],["血细胞","xuè xìbāo","sel darah"],["血细胞比容","xuèxìbāo bǐróng","hematokrit"],["白蛋白","bái dànbái","albumin"],["纤维蛋白原","xiānwéi dànbáiyuán","fibrinogen"]],
 hafal:"<b>55 : 45</b> → \"Plasma lima-lima, sel empat-lima.\"<br>pH darah <b>7,4 ± 0,05</b>. Penyangga utama: <b>NaHCO₃/H₂CO₃</b> (\"Bikarbonat bos penyangga\").",
 quiz:[
  {q:"Plasma (血浆) menempati sekitar berapa persen volume darah?",o:["45%","55%","91%","8%"],a:1,e:"血浆 ±55%, 血细胞 ±45%."},
  {q:"Pasangan penyangga (缓冲对) terpenting di plasma adalah…",o:["Na₂HPO₄/NaH₂PO₄","Protein-Na/protein","NaHCO₃/H₂CO₃","KHb/HHb"],a:2,e:"NaHCO₃/H₂CO₃ adalah 缓冲对 yang paling penting."},
  {q:"Pasien dehidrasi (脱水). Hematokrit (血细胞比容)-nya…",o:["Naik relatif","Turun","Tetap","Naik absolut karena sel bertambah"],a:0,e:"Plasma berkurang, sel tetap → 比容 naik secara relatif. Naik absolut terjadi pada polisitemia vera."}
 ]
},
{
 img:"img/p2.jpg", t:"2. Para Penjaga Air", zh:"血浆渗透压",
 story:[
  "Di kota kami ada dua tim penjaga air. Tugas mereka: menentukan air boleh pergi ke mana.",
  "<b>Tim Garam</b> — ion <b>Na⁺ dan Cl⁻</b> — membentuk <b>tekanan osmotik kristaloid</b> (晶体渗透压) sekitar <b>300 mOsm/L</b> (±99,5% dari total). Mereka menjaga keseimbangan air <b>di dalam dan di luar sel</b> (细胞内外). Kalau terganggu, sel bisa bengkak atau mengkerut.",
  "<b>Tim Albumin</b> — si bola biru besar — membentuk <b>tekanan osmotik koloid</b> (胶体渗透压) sekitar <b>25 mmHg</b>. Albumin menyumbang 75–80%-nya. Mereka memegang tangan air supaya <b>tidak bocor keluar pembuluh</b> (血管内外).",
  "Kalau albumin sedikit — misalnya pada sirosis hati (肝硬化) atau sindrom nefrotik (肾病综合征) — tekanan koloid turun, air bocor ke jaringan → <b>edema</b> (水肿).",
  "Satuan kristaloid adalah <b>mOsm/L</b>, bukan mmol/L. 1 mmol/L NaCl pecah jadi Na⁺ + Cl⁻ = 2 mOsm/L. Plasma >310 mOsm/L = hiperosmolar, <280 = hipoosmolar."
 ],
 terms:[["晶体渗透压","jīngtǐ shèntòuyā","tekanan osmotik kristaloid"],["胶体渗透压","jiāotǐ shèntòuyā","tekanan osmotik koloid"],["水肿","shuǐzhǒng","edema"]],
 hafal:"晶体看 <b>Na、Cl</b> → menjaga air <b>sel</b> (dalam–luar sel).<br>胶体看 <b>白蛋白</b> → menjaga air <b>pembuluh</b> (dalam–luar pembuluh).<br>Ingat: \"<b>Garam jaga Sel, Albumin jaga Selang</b>.\"",
 quiz:[
  {q:"Tekanan osmotik koloid plasma (胶体渗透压) terutama dibentuk oleh…",o:["Na⁺ dan Cl⁻","Globulin","Albumin (白蛋白)","Glukosa"],a:2,e:"白蛋白 menyumbang 75–80% tekanan koloid."},
  {q:"Fungsi utama tekanan osmotik kristaloid (晶体渗透压) adalah menjaga distribusi air…",o:["Di dalam dan luar sel","Di dalam dan luar pembuluh","Di ginjal saja","Di usus"],a:0,e:"晶体 → 细胞内外水平衡; 胶体 → 血管内外."},
  {q:"Pasien sirosis hati dengan albumin rendah mengalami edema karena…",o:["Tekanan kristaloid naik","Tekanan koloid turun → air keluar ke jaringan","Na⁺ naik","Hematokrit turun"],a:1,e:"低蛋白血症 → 胶体渗透压↓ → 组织液生成 > 回流 → 水肿."}
 ]
},
{
 img:"img/p3.jpg", t:"3. Kelahiran Eri", zh:"红细胞",
 story:[
  "Aku lahir di <b>sumsum tulang merah</b> (红骨髓). (Waktu janin, sel darah dibuat berturut-turut di kantung kuning telur → hati → limpa → sumsum tulang.)",
  "Untuk tumbuh aku butuh <b>bahan baku</b>: <b>protein + besi</b> (蛋白质 + 铁). Untuk jadi dewasa (matang) aku butuh <b>vitamin B₁₂ dan asam folat</b> (叶酸) — keduanya membantu sintesis DNA.",
  "Yang menyuruh sumsum tulang membuatku adalah surat dari <b>ginjal</b>: hormon <b>EPO</b> (促红细胞生成素), ±90% dibuat ginjal. Hormon <b>androgen</b> (雄激素) juga ikut membantu.",
  "Tugasku: mengangkut <b>O₂ dan CO₂</b> serta membantu menyangga pH — semuanya lewat <b>hemoglobin</b> (血红蛋白). Jumlahku: pria (4,0–5,5)×10¹²/L, wanita (3,5–5,0)×10¹²/L. Hb: pria 120–160 g/L, wanita 110–150 g/L.",
  "Umurku <b>120 hari</b>. Setelah itu aku pensiun dan dihancurkan terutama di <b>limpa</b> (脾脏), juga di hati.",
  "Kalau bahan kurang: kurang <b>besi</b> → anemia defisiensi besi (缺铁性贫血, sel kecil & pucat — 小细胞低色素). Kurang <b>B₁₂/folat</b> → anemia megaloblastik (巨幼红细胞性贫血). Penyakit ginjal kronis → EPO turun → <b>anemia renal</b> (肾性贫血), diobati dengan EPO rekombinan."
 ],
 terms:[["红骨髓","hóng gǔsuǐ","sumsum tulang merah"],["促红细胞生成素","cù hóngxìbāo shēngchéngsù","eritropoietin (EPO)"],["叶酸","yèsuān","asam folat"],["缺铁性贫血","quētiěxìng pínxuè","anemia defisiensi besi"],["巨幼红细胞性贫血","jùyòu hóngxìbāoxìng pínxuè","anemia megaloblastik"]],
 hafal:"\"<b>Steak + Besi</b> untuk badan, <b>B₁₂ + Daun (folat)</b> untuk dewasa, <b>Ginjal kirim surat EPO</b>.\"<br>Umur <b>120 hari</b>, pensiun di <b>limpa</b>.<br>Besi kurang → sel <b>kecil</b>; B₁₂/folat kurang → sel <b>besar</b>.",
 quiz:[
  {q:"Hormon EPO (促红细胞生成素) terutama dihasilkan oleh…",o:["Hati","Ginjal (肾)","Limpa","Sumsum tulang"],a:1,e:"±90% EPO dari ginjal → penyakit ginjal kronis menyebabkan 肾性贫血."},
  {q:"Kekurangan vitamin B₁₂ atau asam folat menyebabkan…",o:["Anemia defisiensi besi","Anemia megaloblastik (巨幼红细胞性贫血)","Anemia renal","Talasemia"],a:1,e:"B₁₂ & 叶酸 = faktor pematangan (sintesis DNA)."},
  {q:"Umur sel darah merah dan tempat utama penghancurannya adalah…",o:["7–14 hari, hati","120 hari, limpa (脾)","120 hari, ginjal","30 hari, sumsum tulang"],a:1,e:"红细胞寿命 120 天, 主要在脾脏破坏."}
 ]
},
{
 img:"img/p4.jpg", t:"4. Pasukan Penjaga Putih", zh:"白细胞",
 story:[
  "Suatu hari kuman menyerang! Untung ada <b>sel darah putih</b> (白细胞) — lima pasukan dengan keahlian berbeda.",
  "🛡️ <b>Neutrofil</b> (中性粒细胞) 50–70% — pasukan paling banyak. Menelan bakteri dan sel tua. Jumlahnya naik pada <b>infeksi bakteri akut</b>.",
  "🗡️ <b>Limfosit</b> (淋巴细胞) 20–40% — prajurit pintar: sel T (imunitas seluler 细胞免疫), sel B (imunitas humoral 体液免疫), sel NK (imunitas bawaan). Naik relatif pada <b>infeksi virus</b>.",
  "👹 <b>Monosit</b> (单核细胞) 3–8% — si raksasa lapar, <b>daya fagositosis terkuat</b>, berubah menjadi makrofag (巨噬细胞).",
  "🏹 <b>Eosinofil</b> (嗜酸性粒细胞) 0,5–5% — pemanah: melawan <b>parasit</b>, anti-alergi, memakan kompleks antigen-antibodi. Naik pada alergi & cacingan.",
  "🧙 <b>Basofil</b> (嗜碱性粒细胞) 0–1% — penyihir kecil: melepaskan <b>histamin</b> dan <b>heparin</b>, berperan dalam reaksi alergi."
 ],
 terms:[["中性粒细胞","zhōngxìng lìxìbāo","neutrofil"],["淋巴细胞","línbā xìbāo","limfosit"],["单核细胞","dānhé xìbāo","monosit"],["嗜酸性粒细胞","shìsuānxìng lìxìbāo","eosinofil"],["嗜碱性粒细胞","shìjiǎnxìng lìxìbāo","basofil"]],
 hafal:"Urutan jumlah: \"<b>N</b>ever <b>L</b>et <b>M</b>onkeys <b>E</b>at <b>B</b>ananas\" → <b>N</b>eutrofil > <b>L</b>imfosit > <b>M</b>onosit > <b>E</b>osinofil > <b>B</b>asofil.<br>Bakteri → <b>N</b>; Virus → <b>L</b>; Cacing/alergi → <b>E</b>; Makan paling kuat → <b>M</b>; Histamin+heparin → <b>B</b>.",
 quiz:[
  {q:"Sel darah putih yang paling banyak adalah…",o:["Limfosit","Neutrofil (中性粒细胞)","Monosit","Eosinofil"],a:1,e:"Neutrofil 50–70%."},
  {q:"Sel dengan daya fagositosis (吞噬) terkuat dan menjadi makrofag adalah…",o:["Neutrofil","Basofil","Monosit (单核细胞)","Limfosit B"],a:2,e:"单核细胞吞噬能力最强, 分化成巨噬细胞."},
  {q:"Pasien cacingan dan alergi biasanya menunjukkan peningkatan…",o:["Eosinofil (嗜酸性粒细胞)","Neutrofil","Limfosit","Monosit"],a:0,e:"过敏、寄生虫病 → 嗜酸性粒细胞↑."}
 ]
},
{
 img:"img/p5.jpg", t:"5. Tim Tukang Tambal", zh:"血小板与生理性止血",
 story:[
  "Gawat! Dinding pembuluh robek dan darah bocor! Datanglah <b>trombosit</b> (血小板) — tukang kecil berhelm kuning.",
  "Trombosit berasal dari potongan sitoplasma <b>megakariosit</b> (巨核细胞) di sumsum tulang. Jumlahnya <b>(100–300)×10⁹/L</b>, umurnya <b>7–14 hari</b>, dihancurkan di limpa.",
  "Tugasnya: ① ikut hemostasis ② mempercepat pembekuan ③ menjaga keutuhan endotel pembuluh ④ melepaskan zat aktif.",
  "Penghentian perdarahan alami disebut <b>hemostasis fisiologis</b> (生理性止血) — selesai dalam beberapa menit, dengan 3 langkah (lihat gambar dari atas ke bawah):",
  "<b>① Pembuluh mengerut</b> (血管收缩, 5–30 detik) → aliran melambat.<br><b>② Sumbat trombosit</b> (血小板血栓): trombosit <i>melekat – melepas zat – berkumpul</i> (黏附、释放、聚集) → sumbat masih lunak.<br><b>③ Pembekuan darah</b> (血液凝固): jaring fibrin menangkap sel darah → sumbat jadi kuat.",
  "Kalau trombosit <20×10⁹/L, ada risiko perdarahan spontan. Pada hipersplenisme (脾功能亢进) trombosit banyak dihancurkan → purpura trombositopenia."
 ],
 terms:[["血小板","xuèxiǎobǎn","trombosit"],["巨核细胞","jùhé xìbāo","megakariosit"],["生理性止血","shēnglǐxìng zhǐxuè","hemostasis fisiologis"],["血管收缩","xuèguǎn shōusuō","vasokonstriksi"]],
 hafal:"Hemostasis = \"<b>Peras – Tambal – Jaring</b>\" (收缩 → 血小板血栓 → 凝固).<br>Trombosit: <b>100–300</b>, umur <b>7–14</b> hari.<br>Sumbat trombosit: \"<b>Lekat, Lepas, Kumpul</b>\".",
 quiz:[
  {q:"Urutan hemostasis fisiologis (生理性止血) yang benar adalah…",o:["Pembekuan → sumbat trombosit → vasokonstriksi","Vasokonstriksi → sumbat trombosit → pembekuan","Sumbat trombosit → vasokonstriksi → fibrinolisis","Vasokonstriksi → fibrinolisis → pembekuan"],a:1,e:"血管收缩 → 血小板血栓 → 血液凝固."},
  {q:"Jumlah normal trombosit adalah…",o:["(4,0–5,5)×10¹²/L","(100–300)×10⁹/L","(4–10)×10⁹/L","(1–3)×10⁹/L"],a:1,e:"血小板 (100~300)×10⁹/L."},
  {q:"Umur trombosit (血小板寿命) adalah…",o:["120 hari","7–14 hari","1–2 hari","30 hari"],a:1,e:"血小板寿命 7~14 天."}
 ]
},
{
 img:"img/p6.jpg", t:"6. Permainan Domino Pembekuan", zh:"血液凝固",
 story:[
  "Pembekuan darah (血液凝固) = darah cair berubah jadi gel. Intinya: <b>fibrinogen → fibrin</b> (纤维蛋白原 → 纤维蛋白). Prosesnya seperti domino — faktor pembekuan (凝血因子) saling mengaktifkan.",
  "Faktor penting: <b>Ⅰ</b> fibrinogen, <b>Ⅱ</b> protrombin (凝血酶原), <b>Ⅲ</b> faktor jaringan (组织因子), <b>Ⅳ</b> Ca²⁺ (ada di sepanjang proses). Semua faktor ada di plasma <b>kecuali Ⅲ</b>; sebagian besar dibuat di <b>hati</b>.",
  "Lihat paman <b>Hati</b> memberi minum <b>vitamin K</b> ke empat domino: <b>Ⅱ, Ⅶ, Ⅸ, Ⅹ</b>. Tanpa vitamin K, mereka tidak aktif → mudah berdarah.",
  "Ada dua jalur domino:<br>🐢 <b>Jalur intrinsik</b> (内源性): dimulai <b>Ⅻ</b> (faktor kontak) di dalam pembuluh, Ⅻ→Ⅺ→Ⅸ→Ⅷ. <b>Lambat</b> (5–10 menit). Diperiksa dengan <b>APTT</b>/CT.<br>🐇 <b>Jalur ekstrinsik</b> (外源性): dimulai <b>Ⅲ</b> dari jaringan yang rusak, Ⅲ+Ⅶ. <b>Cepat</b> (10–15 detik). Diperiksa dengan <b>PT</b>.",
  "Kedua jalur bertemu di <b>jalur bersama</b> (共同途径): <b>Ⅹ → Ⅴ → Ⅱ → Ⅰ</b> → jaring fibrin. XIII mengikat silang fibrin supaya stabil.",
  "Klinis: hemofilia <b>A</b> = kurang <b>Ⅷ</b> (paling sering), <b>B</b> = kurang <b>Ⅸ</b>, C = kurang Ⅺ. Penyakit hati berat atau kurang vitamin K (ikterus obstruktif, antibiotik jangka panjang) → Ⅱ Ⅶ Ⅸ Ⅹ turun → <b>PT memanjang</b>."
 ],
 terms:[["凝血因子","níngxuè yīnzǐ","faktor pembekuan"],["内源性凝血","nèiyuánxìng níngxuè","jalur intrinsik"],["外源性凝血","wàiyuánxìng níngxuè","jalur ekstrinsik"],["凝血酶原","níngxuèméiyuán","protrombin"],["组织因子","zǔzhī yīnzǐ","faktor jaringan"]],
 hafal:"Vitamin K: \"<b>一九七二</b>\" (tahun 1972) → <b>Ⅹ(10), Ⅸ, Ⅶ, Ⅱ</b>.<br>Intrinsik = <b>12</b> mulai, lambat, <b>APTT</b> (\"Panjang hurufnya, panjang jalurnya\").<br>Ekstrinsik = <b>3</b> mulai, cepat, <b>PT</b> (\"Pendek\").<br>Bersama: <b>10 → 5 → 2 → 1</b>.<br>Hemofilia \"<b>A-8, B-9, C-11</b>\".",
 quiz:[
  {q:"维生素K依赖的凝血因子 (faktor yang butuh vitamin K) adalah…",o:["Ⅰ, Ⅲ, Ⅴ, Ⅷ","Ⅱ, Ⅶ, Ⅸ, Ⅹ","Ⅻ, Ⅺ, Ⅸ, Ⅷ","Ⅲ, Ⅳ, Ⅶ, XIII"],a:1,e:"\"一九七二\" → Ⅱ, Ⅶ, Ⅸ, Ⅹ."},
  {q:"Jalur ekstrinsik (外源性凝血) dimulai oleh faktor…",o:["Ⅻ","Ⅲ (组织因子)","Ⅹ","Ⅷ"],a:1,e:"外源性 dimulai Ⅲ; 内源性 dimulai Ⅻ."},
  {q:"Hemofilia A disebabkan kekurangan faktor…",o:["Ⅸ","Ⅺ","Ⅷ","Ⅶ"],a:2,e:"血友病A: Ⅷ; B: Ⅸ; C: Ⅺ."}
 ]
},
{
 img:"img/p7.jpg", t:"7. Si Rem dan Si Gunting", zh:"抗凝与纤维蛋白溶解",
 story:[
  "Kalau pembekuan terus berjalan, seluruh kota bisa membeku! Maka ada <b>si Rem</b> (抗凝) dan <b>si Gunting</b> (纤溶).",
  "🛑 <b>Si Rem</b> — zat antikoagulan: <b>antitrombin Ⅲ</b> (抗凝血酶Ⅲ) — <b>yang paling penting</b>; <b>heparin</b> (肝素) — si penyihir bertongkat, dibuat oleh <b>sel mast</b> (肥大细胞) dan <b>basofil</b>, tugasnya <b>memperkuat antitrombin Ⅲ</b>; sistem <b>protein C</b>; dan <b>TFPI</b> (penghambat jalur faktor jaringan).",
  "✂️ <b>Si Gunting</b> — <b>fibrinolisis</b> (纤维蛋白溶解): plasminogen (纤溶酶原) diaktifkan jadi <b>plasmin</b> (纤溶酶), lalu memotong fibrin sehingga gumpalan lama larut dan darah mengalir lagi.",
  "Pengaktif plasminogen: tipe jaringan <b>t-PA</b> dan tipe urokinase <b>u-PA</b>. Obat <b>streptokinase</b> (链激酶), <b>urokinase</b> (尿激酶), dan <b>t-PA</b> dipakai untuk terapi trombolisis (溶栓)."
 ],
 terms:[["抗凝血酶Ⅲ","kàngníngxuèméi sān","antitrombin Ⅲ"],["肝素","gānsù","heparin"],["纤溶酶","xiānróngméi","plasmin"],["溶栓","róngshuān","trombolisis"]],
 hafal:"Rem utama = <b>Antitrombin Ⅲ</b>; heparin = \"<b>asisten</b>\" yang menguatkannya.<br>Gunting: <b>plasminogen → plasmin → potong fibrin</b>.<br>Obat penghancur bekuan: \"<b>Strepto, Uro, t-PA</b>\".",
 quiz:[
  {q:"Zat antikoagulan (抗凝物质) yang paling penting adalah…",o:["Heparin","Antitrombin Ⅲ (抗凝血酶Ⅲ)","Protein C","Vitamin K"],a:1,e:"抗凝血酶Ⅲ 最重要; heparin bekerja dengan memperkuatnya."},
  {q:"Heparin (肝素) dihasilkan oleh…",o:["Hati dan ginjal","Sel mast dan basofil","Neutrofil dan monosit","Trombosit"],a:1,e:"肝素由肥大细胞和嗜碱性粒细胞产生."},
  {q:"Enzim yang memotong fibrin dalam fibrinolisis adalah…",o:["Trombin","Plasmin (纤溶酶)","Plasminogen","Faktor XIII"],a:1,e:"纤溶酶原 → 纤溶酶 → memecah fibrin."}
 ]
},
{
 img:"img/p8.svg", t:"8. Empat Keluarga Golongan Darah", zh:"ABO血型系统",
 story:[
  "Di Kota Darah ada empat keluarga. Yang membedakan adalah <b>topi</b> di permukaan sel darah merah = <b>antigen</b> (凝集原), dan <b>penjaga Y</b> di plasma = <b>antibodi</b> (凝集素).",
  "🔺 <b>Gol. A</b>: topi A, penjaga <b>anti-B</b>. Boleh menerima A, O; boleh memberi ke A, AB.<br>🟩 <b>Gol. B</b>: topi B, penjaga <b>anti-A</b>. Menerima B, O; memberi ke B, AB.",
  "🔺🟩 <b>Gol. AB</b>: topi A + B, <b>tidak punya antibodi</b> → disebut <b>resipien universal</b> (万能受血者).<br>⭕ <b>Gol. O</b>: <b>tanpa topi</b>, tapi punya <b>anti-A + anti-B</b> → <b>donor universal</b> (万能供血者).",
  "Antibodi ABO adalah <b>antibodi alami</b> (天然抗体) jenis <b>IgM</b> — molekulnya besar, <b>tidak bisa menembus plasenta</b>.",
  "Tapi ingat: di klinik tetap diutamakan <b>golongan sama</b> (同型输血), apalagi transfusi banyak. Salah golongan ABO = penyebab utama <b>reaksi hemolitik transfusi akut</b>.",
  "Penyakit hemolitik bayi baru lahir karena ABO paling sering terjadi pada <b>ibu O</b> yang mengandung janin A atau B (lewat antibodi IgG sebagian kecil)."
 ],
 terms:[["凝集原","níngjíyuán","aglutinogen (antigen)"],["凝集素","níngjísù","aglutinin (antibodi)"],["万能供血者","wànnéng gōngxuèzhě","donor universal"],["万能受血者","wànnéng shòuxuèzhě","resipien universal"]],
 hafal:"\"<b>Punya topi apa, musuhnya yang lain</b>.\"<br><b>O</b> = <b>O</b>bral (tanpa topi, memberi ke semua).<br><b>AB</b> = <b>A</b>mbil <b>B</b>anyak (menerima semua).<br>ABO = <b>IgM</b>, alami, <b>tidak</b> lewat plasenta (\"M = Mega, terlalu besar\").",
 quiz:[
  {q:"Seseorang bergolongan B mempunyai…",o:["Antigen A dan anti-B","Antigen B dan anti-A","Antigen A+B, tanpa antibodi","Tanpa antigen, anti-A dan anti-B"],a:1,e:"B型: 凝集原B, 凝集素抗A."},
  {q:"Golongan darah yang disebut donor universal (万能供血者) adalah…",o:["A","B","AB","O"],a:3,e:"O型 tanpa antigen A/B di sel darah merah."},
  {q:"Antibodi sistem ABO termasuk…",o:["IgG, menembus plasenta","IgM alami, tidak menembus plasenta","IgA","IgE"],a:1,e:"ABO 天然抗体 IgM, 不能通过胎盘."}
 ]
},
{
 img:"img/p9.svg", t:"9. Rahasia Rh dan Sang Ibu", zh:"Rh血型系统",
 story:[
  "Selain ABO, ada sistem <b>Rh</b>. Kebanyakan orang <b>Rh positif</b> (Rh⁺), hanya sedikit <b>Rh negatif</b> (Rh⁻).",
  "Bedanya dengan ABO: antibodi Rh <b>bukan</b> bawaan lahir. Ia baru dibuat setelah tubuh Rh⁻ terpapar darah Rh⁺ (<b>antibodi imun</b>), jenisnya <b>IgG</b> — kecil, <b>bisa menembus plasenta</b>.",
  "Kisahnya: seorang <b>ibu Rh⁻</b> mengandung <b>bayi Rh⁺</b>. Sel darah bayi bisa masuk ke tubuh ibu, terutama di <b>akhir kehamilan dan saat melahirkan</b> → ibu mulai membuat anti-Rh (<b>sensitisasi</b>, 致敏). Kehamilan pertama biasanya aman.",
  "Pada <b>kehamilan kedua</b> dengan bayi Rh⁺ lagi, IgG ibu menembus plasenta dan menghancurkan sel darah bayi → <b>penyakit hemolitik bayi baru lahir</b> (新生儿溶血) — biasanya <b>lebih berat</b> daripada karena ABO (hidrops, anemia, kuning).",
  "Pencegahan: suster menyuntikkan <b>imunoglobulin anti-D</b> (RhoGAM) kepada ibu Rh⁻ dalam <b>72 jam setelah melahirkan</b>."
 ],
 terms:[["Rh阳性","Rh yángxìng","Rh positif"],["Rh阴性","Rh yīnxìng","Rh negatif"],["新生儿溶血","xīnshēng'ér róngxuè","hemolitik bayi baru lahir"],["致敏","zhìmǐn","sensitisasi"]],
 hafal:"Rh = <b>IgG</b> = \"<b>G</b>o through\" plasenta.<br>\"<b>Anak pertama mengajari, anak kedua kena</b>.\"<br>Cegah: <b>anti-D ≤ 72 jam</b> (\"<b>3 hari</b>\").",
 quiz:[
  {q:"Antibodi Rh (Rh抗体) terutama bersifat…",o:["IgM alami","IgG, bisa menembus plasenta","IgA","IgE"],a:1,e:"Rh 抗体主要是 IgG, 能通过胎盘."},
  {q:"Penyakit hemolitik bayi baru lahir karena Rh paling mungkin terjadi pada…",o:["Ibu Rh⁺, bayi Rh⁻, kehamilan pertama","Ibu Rh⁻, bayi Rh⁺, kehamilan kedua","Ibu Rh⁻, bayi Rh⁻","Ibu Rh⁺, bayi Rh⁺"],a:1,e:"Kehamilan pertama → sensitisasi; kedua → IgG menyerang bayi."},
  {q:"Imunoglobulin anti-D diberikan kepada ibu Rh⁻ paling lambat…",o:["24 jam sebelum melahirkan","72 jam setelah melahirkan","1 minggu setelah melahirkan","Saat kehamilan kedua saja"],a:1,e:"产后 72 小时内注射抗 D 免疫球蛋白."}
 ]
},
{
 img:"img/p10.svg", t:"10. Laboratorium Transfusi", zh:"输血原则",
 story:[
  "Seorang pasien butuh darah. Dokter di laboratorium mengikuti <b>prinsip transfusi</b> (输血原则):",
  "<b>① Golongan sama dulu</b> (同型输血) — pilihan utama.",
  "<b>② Uji silang</b> (交叉配血) di dua sisi:<br>• <b>Sisi mayor</b> (主侧) = sel darah merah <b>donor</b> + serum <b>resipien</b>.<br>• <b>Sisi minor</b> (次侧) = sel darah merah <b>resipien</b> + serum <b>donor</b>.<br>Darah boleh diberikan hanya bila <b>kedua sisi tidak menggumpal</b> (两侧均不凝集).",
  "<b>③ Darurat</b>: golongan O boleh diberikan <b>sedikit</b> ke golongan lain; AB boleh menerima sedikit dari golongan lain.",
  "<b>④ Transfusi komponen</b> (成分输血): <b>kurang apa, beri itu</b> — sel darah merah, plasma, trombosit, atau albumin."
 ],
 terms:[["交叉配血","jiāochā pèixuè","uji silang (crossmatch)"],["主侧","zhǔcè","sisi mayor"],["次侧","cìcè","sisi minor"],["成分输血","chéngfèn shūxuè","transfusi komponen"]],
 hafal:"<b>主侧</b> = \"<b>Sel tamu masuk rumah</b>\" (sel donor + serum resipien) — paling penting.<br><b>次侧</b> = kebalikannya.<br>Dua-duanya <b>tidak menggumpal</b> = ✔.<br>\"<b>Sama dulu, silang dulu, sedikit kalau darurat, komponen sesuai kebutuhan</b>.\"",
 quiz:[
  {q:"Sisi mayor (主侧) uji silang adalah…",o:["Sel donor + serum resipien","Sel resipien + serum donor","Sel donor + serum donor","Sel resipien + serum resipien"],a:0,e:"主侧: 供血者红细胞 + 受血者血清."},
  {q:"Darah boleh ditransfusikan bila…",o:["Hanya sisi mayor tidak menggumpal","Hanya sisi minor tidak menggumpal","Kedua sisi tidak menggumpal","Kedua sisi menggumpal"],a:2,e:"两侧均不凝集方可输血."},
  {q:"\"Kurang apa, beri itu\" adalah prinsip…",o:["Transfusi golongan sama","Transfusi komponen (成分输血)","Uji silang","Transfusi autolog"],a:1,e:"成分输血: 缺什么补什么."}
 ]
}
];

// Soal tambahan khusus Kuis Besar (gabung dengan semua soal kuis kecil)
var BIG = [
 {q:"Protein plasma (血浆蛋白) normal adalah…",o:["35–55 g/L","60–80 g/L","20–30 g/L","2–4 g/L"],a:1,e:"血浆蛋白 60~80 g/L; albumin 35–55; globulin 20–30; fibrinogen 2–4."},
 {q:"Hematokrit normal pria (第10版) adalah…",o:["37–48%","40–50%","45–55%","30–40%"],a:1,e:"男 40~50%, 女 37~48%."},
 {q:"pH plasma normal adalah…",o:["7,25–7,35","7,35–7,45","7,45–7,55","6,8–7,0"],a:1,e:"血浆 pH 7.35~7.45."},
 {q:"Tekanan osmotik kristaloid plasma sekitar…",o:["25 mmHg","300 mOsm/L","1,3 mOsm/L","280 mmHg"],a:1,e:"晶体 ~300 mOsm/L; 胶体 ~25 mmHg (≈1,3 mOsm/L)."},
 {q:"Plasma dengan osmolaritas >310 mOsm/L disebut…",o:["Hipoosmolar","Isoosmolar","Hiperosmolar (高渗)","Normal"],a:2,e:">310 高渗, <280 低渗."},
 {q:"Bahan baku (原料) pembentukan sel darah merah adalah…",o:["B₁₂ dan folat","Protein dan besi","EPO dan androgen","Vitamin K dan Ca²⁺"],a:1,e:"原料 = 蛋白质 + 铁; 成熟因子 = B₁₂ + 叶酸; 调节 = EPO, 雄激素."},
 {q:"Anemia defisiensi besi (缺铁性贫血) bersifat…",o:["Makrositik","Mikrositik hipokromik (小细胞低色素)","Normositik","Hemolitik"],a:1,e:"Besi untuk heme → kurang besi → sel kecil, pucat."},
 {q:"Pada orang dewasa, sel darah merah dibuat di…",o:["Hati","Limpa","Sumsum tulang merah","Kantung kuning telur"],a:2,e:"成年人在红骨髓."},
 {q:"Kadar Hb normal wanita adalah…",o:["120–160 g/L","110–150 g/L","100–120 g/L","140–180 g/L"],a:1,e:"男 120–160, 女 110–150 g/L."},
 {q:"Infeksi virus biasanya menyebabkan peningkatan relatif…",o:["Neutrofil","Limfosit (淋巴细胞)","Basofil","Eosinofil"],a:1,e:"病毒感染时淋巴细胞相对↑; bakteri → neutrofil↑."},
 {q:"Sel yang melepaskan histamin dan heparin adalah…",o:["Eosinofil","Basofil (嗜碱性粒细胞)","Neutrofil","Limfosit T"],a:1,e:"嗜碱性粒细胞: 组胺、肝素."},
 {q:"Imunitas humoral (体液免疫) dijalankan oleh…",o:["Sel T","Sel B","Sel NK","Monosit"],a:1,e:"T 细胞免疫, B 体液免疫, NK 天然免疫."},
 {q:"Trombosit berasal dari…",o:["Monosit","Megakariosit (巨核细胞)","Limfosit","Retikulosit"],a:1,e:"骨髓巨核细胞胞质脱落形成."},
 {q:"Hakikat (本质) pembekuan darah adalah…",o:["Protrombin → trombin saja","Fibrinogen → fibrin","Plasminogen → plasmin","Trombosit berkumpul"],a:1,e:"本质是纤维蛋白原 → 纤维蛋白."},
 {q:"Faktor pembekuan yang TIDAK berada di plasma adalah…",o:["Ⅰ","Ⅱ","Ⅲ (组织因子)","Ⅷ"],a:2,e:"Selain Ca²⁺ (Ⅳ), Ⅲ tidak di plasma (dari jaringan)."},
 {q:"Faktor Ⅳ adalah…",o:["Fibrinogen","Ca²⁺","Faktor jaringan","Faktor labil"],a:1,e:"Ⅳ = Ca²⁺, kofaktor penting sepanjang proses."},
 {q:"Pemeriksaan PT (凝血酶原时间) terutama menilai…",o:["Jalur intrinsik","Jalur ekstrinsik","Fibrinolisis","Fungsi trombosit"],a:1,e:"PT → 外源性; APTT/CT → 内源性."},
 {q:"Jalur bersama (共同途径) pembekuan dimulai dari faktor…",o:["Ⅻ","Ⅲ","Ⅹ","Ⅰ"],a:2,e:"共同途径 Ⅹ → Ⅴ → Ⅱ → Ⅰ."},
 {q:"Jalur pembekuan yang lebih cepat (10–15 detik) adalah…",o:["Intrinsik","Ekstrinsik","Fibrinolisis","Sama cepat"],a:1,e:"外源性 cepat; 内源性 5–10 menit."},
 {q:"Pasien sirosis berat mengalami perdarahan karena…",o:["Trombosit naik","Sintesis faktor pembekuan di hati turun → PT memanjang","Heparin turun","EPO turun"],a:1,e:"肝病 → 凝血因子 (terutama Ⅱ Ⅶ Ⅸ Ⅹ) ↓ → PT 延长."},
 {q:"Hemofilia B kekurangan faktor…",o:["Ⅷ","Ⅸ","Ⅺ","Ⅻ"],a:1,e:"A-8, B-9, C-11."},
 {q:"Heparin bekerja antikoagulan dengan cara…",o:["Mengikat Ca²⁺","Memperkuat aktivitas antitrombin Ⅲ","Menghambat vitamin K","Mengaktifkan plasmin"],a:1,e:"肝素增强抗凝血酶Ⅲ活性."},
 {q:"Obat berikut dipakai untuk trombolisis (溶栓), KECUALI…",o:["Streptokinase","Urokinase","t-PA","Vitamin K"],a:3,e:"Vitamin K malah membantu pembekuan."},
 {q:"Golongan darah A boleh menerima darah dari golongan…",o:["A dan O","A dan AB","Semua golongan","Hanya A"],a:0,e:"A型 可接受 A、O."},
 {q:"Golongan AB disebut resipien universal karena…",o:["Tidak punya antigen","Serumnya tidak punya anti-A dan anti-B","Punya semua antibodi","Antibodinya IgG"],a:1,e:"AB 血清无抗体."},
 {q:"Penyebab utama reaksi hemolitik transfusi akut adalah…",o:["Rh tidak cocok","ABO tidak cocok","Trombosit rendah","Alergi plasma"],a:1,e:"ABO 血型不合是急性溶血性输血反应的主要原因."},
 {q:"Penyakit hemolitik bayi karena ABO paling sering terjadi pada…",o:["Ibu A, janin O","Ibu O, janin A atau B","Ibu AB, janin O","Ibu B, janin B"],a:1,e:"多见于 O 型母亲怀 A/B 型胎儿."},
 {q:"Pada ibu Rh⁻ dengan janin Rh⁺, sensitisasi paling sering terjadi saat…",o:["Awal kehamilan","Akhir kehamilan dan persalinan","Sebelum hamil","Saat menyusui"],a:1,e:"致敏主要发生在妊娠晚期或分娩时."},
 {q:"Sisi minor (次侧) uji silang adalah…",o:["Sel donor + serum resipien","Sel resipien + serum donor","Serum donor + serum resipien","Sel donor + sel resipien"],a:1,e:"次侧: 受血者红细胞 + 供血者血清."},
 {q:"Dalam keadaan darurat, golongan O boleh diberikan ke golongan lain…",o:["Dalam jumlah besar","Dalam jumlah sedikit","Tidak boleh sama sekali","Hanya ke golongan AB"],a:1,e:"O 型在紧急情况下可少量输给其他血型."}
];

var SUMMARY = [
 "血液 = 血浆 55% + 血细胞 45%; protein plasma 60–80 g/L",
 "晶体渗透压 ±300 mOsm/L (Na⁺, Cl⁻) → air dalam/luar sel; 胶体 ±25 mmHg (白蛋白) → air dalam/luar pembuluh",
 "红细胞: bahan protein + besi; matang B₁₂ + folat; pengatur EPO (ginjal); umur 120 hari, hancur di limpa",
 "白细胞: neutrofil paling banyak; monosit fagositosis terkuat (NLMEB)",
 "血小板 (100–300)×10⁹/L, umur 7–14 hari",
 "止血: vasokonstriksi → sumbat trombosit → pembekuan",
 "凝血因子: semua di plasma kecuali Ⅲ (dan Ca²⁺); dibuat di hati; Ⅱ Ⅶ Ⅸ Ⅹ butuh vitamin K (一九七二)",
 "内源 Ⅻ lambat (APTT) vs 外源 Ⅲ cepat (PT) → 共同 Ⅹ→Ⅴ→Ⅱ→Ⅰ",
 "抗凝: antitrombin Ⅲ paling penting; heparin memperkuatnya. 纤溶: plasmin memotong fibrin",
 "ABO: IgM alami, tidak lewat plasenta. Rh: IgG imun, lewat plasenta",
 "Ibu Rh⁻ + bayi Rh⁺: anak kedua berisiko; anti-D ≤72 jam",
 "交叉配血: 主侧 + 次侧 tidak menggumpal; golongan sama; transfusi komponen",
 "O → donor universal; AB → resipien universal (klinis tetap golongan sama)"
];
