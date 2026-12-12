// 第四章 血液循环 (生理学速记汇总手册 hlm. 21–30)
// story: [中文, Indonesia]
var CH = {no:4, zh:"第四章 血液循环", id:"Sirkulasi Darah", hero:"img/h1.jpg"};
var PAGES = [
{
 img:"img/h1.jpg", t:"1. Rumah Pompa Ajaib", zh:"心动周期",
 story:[
  ["心动周期是心脏一次收缩和舒张构成的机械活动周期。","Eri tiba di Rumah Pompa — jantung (心脏). Satu kali jantung mengerut (收缩) lalu mengendur (舒张) disebut satu <b>siklus jantung</b>."],
  ["心率 75 次/分时,一个心动周期约 0.8 秒。","Kalau denyut jantung (心率) 75 kali per menit, satu siklus lamanya ±<b>0,8 detik</b>."],
  ["心房收缩期约 0.1 秒,心室收缩期约 0.3 秒,心室舒张期约 0.5 秒。","Pembagiannya: atrium mengerut <b>0,1 s</b> → ventrikel mengerut <b>0,3 s</b> → ventrikel mengendur <b>0,5 s</b>. Jadi waktu istirahat lebih panjang dari waktu kerja."],
  ["心率加快时,心动周期缩短,主要缩短的是舒张期。","Kalau jantung berdenyut lebih cepat, yang paling banyak dipotong adalah <b>waktu istirahat (舒张期)</b>, bukan waktu kerja."],
  ["舒张期缩短 → 心室充盈不足、冠脉灌流减少 → 易致心肌缺血。","Akibatnya ruang jantung kurang terisi dan pembuluh koroner (冠脉, yang mengalir saat 舒张期) kurang darah → mudah terjadi iskemia otot jantung. Pada takikardia (心动过速 >100 x/menit) curah jantung malah turun."]
 ],
 terms:[["心动周期","xīndòng zhōuqī","siklus jantung"],["收缩期","shōusuō qī","fase kontraksi (sistol)"],["舒张期","shūzhāng qī","fase relaksasi (diastol)"],["心率","xīnlǜ","denyut jantung"]],
 hafal:"<b>0,1 + 0,3 + 0,5 ≈ 0,8 detik</b> → \"<b>1-3-5</b>, kerja sedikit, istirahat banyak\".<br>【速记】<b>心率加快,舒张期缩短为主</b>.",
 quiz:[
  {q:"心率为 75 次/分时,一个心动周期约为:",o:["0.3 秒","0.5 秒","0.8 秒","1.0 秒"],a:2,e:"心率 75 次/分 → 60/75 = 0.8 秒。"},
  {q:"心率加快时,心动周期中缩短最明显的是:",o:["心房收缩期","心室收缩期","心室舒张期","等容收缩期"],a:2,e:"心率加快,主要缩短舒张期 (Yang dipotong terutama fase istirahat)。"},
  {q:"心室舒张期约为:",o:["0.1 秒","0.3 秒","0.5 秒","0.7 秒"],a:2,e:"心房收缩 0.1 s,心室收缩 0.3 s,心室舒张 0.5 s。"}
 ]
},
{
 img:"img/h2.jpg", t:"2. Pintu-Pintu Rumah Pompa", zh:"心脏泵血过程",
 story:[
  ["心室有两种门:房室瓣(心房→心室)和半月瓣(心室→动脉)。","Ventrikel punya dua pintu: <b>katup atrioventrikular</b> (房室瓣, dari atrium ke ventrikel) dan <b>katup semilunar</b> (半月瓣, dari ventrikel ke arteri)."],
  ["等容收缩期:两门都关,室内压快速↑,容积不变。","① <b>等容收缩期</b>: ventrikel mulai mengerut, <b>kedua pintu tertutup</b>. Tekanan naik cepat tapi volume tetap (等容 = volume sama)."],
  ["快速射血期:半月瓣开,射出射血量的 2/3;减慢射血期射出 1/3。","② <b>快速射血期</b>: tekanan ventrikel > arteri → 半月瓣 terbuka, darah menyembur keluar (<b>2/3</b> volume). ③ <b>减慢射血期</b>: sisa <b>1/3</b> keluar lebih pelan."],
  ["等容舒张期:两门都关,室内压快速↓,容积不变。","④ <b>等容舒张期</b>: ventrikel mengendur, <b>kedua pintu tertutup lagi</b>, tekanan turun cepat, volume tetap."],
  ["快速充盈期充盈 2/3;心房收缩期主动补充 1/3。","⑤ <b>快速充盈期</b>: tekanan ventrikel paling rendah → 房室瓣 terbuka, darah dari atrium masuk (<b>2/3</b>). ⑥ <b>减慢充盈期</b>. ⑦ <b>心房收缩期</b>: atrium mendorong tambahan <b>1/3</b> (pengisian aktif, sifatnya pelengkap)."],
  ["射血的直接动力是心室收缩造成的压力差;瓣膜保证血液单向流动。","Kuncinya: darah selalu mengalir dari tekanan tinggi ke rendah, dan katup membuat aliran hanya <b>satu arah</b>."]
 ],
 terms:[["房室瓣","fángshì bàn","katup atrioventrikular"],["半月瓣","bànyuè bàn","katup semilunar"],["等容收缩期","děngróng shōusuō qī","kontraksi isovolumetrik"],["射血","shèxuè","ejeksi darah"],["充盈","chōngyíng","pengisian"]],
 hafal:"\"<b>Tutup–Semprot–Tutup–Isi</b>\": 等容收缩 → 射血 → 等容舒张 → 充盈.<br>Semprot cepat <b>2/3</b>, isi cepat <b>2/3</b>; atrium hanya menambah <b>1/3</b>.<br>等容 = \"<b>dua pintu tutup</b>\".",
 quiz:[
  {q:"等容收缩期时瓣膜的状态是:",o:["房室瓣开,半月瓣关","房室瓣关,半月瓣开","房室瓣和半月瓣均关闭","房室瓣和半月瓣均开放"],a:2,e:"等容期两瓣都关,心室容积不变。"},
  {q:"心室射血量的 2/3 在哪一期射出?",o:["快速射血期","减慢射血期","等容收缩期","心房收缩期"],a:0,e:"快速射血期 2/3,减慢射血期 1/3。"},
  {q:"心房收缩对心室充盈的贡献约为:",o:["全部","2/3","1/3","1/10"],a:2,e:"心房收缩是主动充盈,占 1/3,起补充作用。"}
 ]
},
{
 img:"img/h3.jpg", t:"3. Bunyi \"Lub–Dub\" dan Rapor Jantung", zh:"心音与泵血功能评价",
 story:[
  ["第一心音(S₁):房室瓣关闭振动,标志心室收缩开始,心尖部听诊最清楚。","\"<b>Lub!</b>\" = <b>S₁</b>: pintu 房室瓣 (mitral & trikuspid) menutup → tanda ventrikel <b>mulai kontraksi</b>. Paling jelas di apeks (心尖部, sela iga 5 garis midklavikula kiri)."],
  ["第二心音(S₂):半月瓣关闭振动,标志心室舒张开始,心底部听诊。","\"<b>Dub!</b>\" = <b>S₂</b>: pintu 半月瓣 (aorta & pulmonal) menutup → tanda ventrikel <b>mulai relaksasi</b>. Didengar di basis jantung (sela iga 2 di samping sternum)."],
  ["S₃ 由快速充盈血流冲击室壁引起,成人出现提示心衰;S₄ 由心房收缩引起,提示心室顺应性下降。","S₃ (pengisian cepat) normal pada anak/remaja; pada dewasa curiga <b>gagal jantung</b> (心衰) atau regurgitasi katup. S₄ (kontraksi atrium) → ventrikel kaku (顺应性↓)."],
  ["每搏输出量(SV)60~80 mL;心输出量(CO)= SV × HR = 4.5~6.0 L/min。","Rapor jantung: <b>isi sekuncup</b> (每搏输出量) 60–80 mL; <b>curah jantung</b> (心输出量) = SV × denyut = <b>4,5–6,0 L/menit</b>."],
  ["心指数 3.0~3.5 L/(min·m²);射血分数(EF)= SV/舒张末期容积 = 55~65%。","<b>Indeks jantung</b> (心指数) 3,0–3,5 L/(min·m²) — untuk membandingkan orang berbeda ukuran tubuh. <b>Fraksi ejeksi</b> (射血分数) = SV ÷ volume akhir diastolik = <b>55–65%</b>; pada gagal jantung sering <50%."]
 ],
 terms:[["心音","xīnyīn","bunyi jantung"],["每搏输出量","měibó shūchūliàng","isi sekuncup (SV)"],["心输出量","xīn shūchūliàng","curah jantung (CO)"],["心指数","xīn zhǐshù","indeks jantung"],["射血分数","shèxuè fēnshù","fraksi ejeksi (EF)"]],
 hafal:"<b>S₁ = Satu = mulai kerja</b> (房室瓣 tutup); <b>S₂ = Dua = mulai istirahat</b> (半月瓣 tutup).<br>CO = <b>70 mL × 75 ≈ 5 L/menit</b>.<br>EF \"<b>55–65</b>\", di bawah 50 → lemah.",
 quiz:[
  {q:"第一心音的产生主要是由于:",o:["半月瓣关闭","房室瓣关闭","心房收缩","心室快速充盈"],a:1,e:"S₁:房室瓣关闭,标志心室收缩开始。"},
  {q:"射血分数(EF)的正常值约为:",o:["25~35%","40~50%","55~65%","75~85%"],a:2,e:"EF = SV/VEDV,正常 55~65%。"},
  {q:"成年人出现第三心音,常提示:",o:["正常现象","心室容量负荷过重(如心衰)","心房颤动","主动脉瓣关闭"],a:1,e:"成人 S₃ 常提示心衰、瓣膜反流。"}
 ]
},
{
 img:"img/h4.jpg", t:"4. Empat Tombol Curah Jantung", zh:"影响心输出量的因素",
 story:[
  ["前负荷:心室舒张末期容积。一定范围内前负荷↑,心输出量↑(Frank-Starling 机制)。","Tombol ① <b>前负荷</b> (beban awal) = seberapa penuh ventrikel sebelum memompa. Seperti karet ketapel: makin ditarik, makin kuat tembakannya → <b>mekanisme Frank-Starling</b>."],
  ["后负荷:动脉血压。后负荷↑,心输出量↓。","Tombol ② <b>后负荷</b> (beban akhir) = tekanan arteri yang harus dilawan. Makin tinggi, makin susah memompa → curah jantung turun."],
  ["心肌收缩力:交感神经、儿茶酚胺、Ca²⁺ 增强;乙酰胆碱、酸中毒、缺氧抑制。","Tombol ③ <b>心肌收缩力</b> (kekuatan otot jantung): dinaikkan oleh saraf simpatis, katekolamin, Ca²⁺; diturunkan oleh asetilkolin, asidosis, hipoksia."],
  ["心率在 40~180 次/分范围内,心率↑ → 心输出量↑;超出范围则下降。","Tombol ④ <b>心率</b>: antara <b>40–180</b> x/menit, makin cepat makin banyak darah. >180 → waktu isi terlalu pendek; <40 → terlalu jarang memompa. Dua-duanya membuat curah jantung turun."],
  ["心衰时收缩力↓、EF↓,用正性肌力药(地高辛、多巴胺)增强收缩力。","Pada gagal jantung (心衰) kekuatan otot turun, EF turun → diberi obat inotropik positif (正性肌力药) seperti digoksin, dopamin."]
 ],
 terms:[["前负荷","qián fùhè","preload (beban awal)"],["后负荷","hòu fùhè","afterload (beban akhir)"],["心肌收缩力","xīnjī shōusuòlì","kontraktilitas"],["正性肌力药","zhèngxìng jīlì yào","obat inotropik positif"]],
 hafal:"\"<b>Isi, Lawan, Kuat, Cepat</b>\" = 前负荷、后负荷、收缩力、心率.<br>前负荷↑ → CO↑ (ketapel); 后负荷↑ → CO↓.<br>【速记】<b>40~180 内,心率↑ → 心输出量↑</b>.",
 quiz:[
  {q:"Frank-Starling 机制说明的是:",o:["后负荷与心输出量的关系","前负荷(心室舒张末期容积)与心输出量的关系","心率与血压的关系","神经调节心肌收缩力"],a:1,e:"一定范围内前负荷↑ → 心输出量↑。"},
  {q:"心率超过 180 次/分时心输出量下降,主要原因是:",o:["心肌收缩力下降","舒张期过短,心室充盈不足","后负荷增加","每搏量增加"],a:1,e:"心率过快 → 舒张期过短 → 充盈不足。"},
  {q:"下列哪项能增强心肌收缩力?",o:["乙酰胆碱","酸中毒","缺氧","交感神经兴奋"],a:3,e:"交感、儿茶酚胺、Ca²⁺ 增强;ACh、酸中毒、缺氧抑制。"}
 ]
},
{
 img:"img/h5.jpg", t:"5. Pesta Ion di Sel Otot Jantung", zh:"心室肌细胞动作电位",
 story:[
  ["心肌细胞分工作细胞(心房肌、心室肌,无自律性)和自律细胞(窦房结、房室结、浦肯野纤维)。","Sel otot jantung ada dua tim: <b>sel kerja</b> (工作细胞: otot atrium & ventrikel, tidak bisa berdenyut sendiri) dan <b>sel pacu</b> (自律细胞: nodus SA, nodus AV, serabut Purkinje)."],
  ["0 期:Na⁺ 快速内流,−90 mV → +30 mV(被河豚毒 TTX 阻断)。","<b>Fase 0</b> (去极化): pintu Na⁺ terbuka, Na⁺ <b>berlari masuk</b> cepat → −90 mV jadi +30 mV. Diblok oleh racun ikan buntal (TTX)."],
  ["1 期:K⁺ 一过性外流(Ito),+30 → 0 mV。","<b>Fase 1</b>: sedikit K⁺ keluar sebentar (Ito) → turun ke 0 mV."],
  ["2 期(平台期):Ca²⁺ 内流与 K⁺ 外流平衡,心肌特有,被维拉帕米阻断。","<b>Fase 2 = fase plateau</b> (平台期): Ca²⁺ masuk dan K⁺ keluar <b>seimbang</b> → tegangan bertahan di sekitar 0 mV. <b>Khas otot jantung!</b> Diblok verapamil (penghambat kanal Ca²⁺)."],
  ["3 期:K⁺ 大量外流,0 → −90 mV;4 期:钠钾泵维持离子梯度。","<b>Fase 3</b>: K⁺ keluar besar-besaran → kembali −90 mV. <b>Fase 4</b>: istirahat; pompa Na⁺-K⁺ mengembalikan ion ke tempatnya."],
  ["抗心律失常药:Ⅰ类阻 Na⁺(利多卡因);Ⅱ类 β 阻滞(普萘洛尔);Ⅲ类阻 K⁺ 延长 3 期(胺碘酮);Ⅳ类阻 Ca²⁺(维拉帕米)。","Obat antiaritmia mengikuti fase ini: kelas Ⅰ blok Na⁺ (lidokain), Ⅱ penyekat β (propranolol), Ⅲ blok K⁺ (amiodaron), Ⅳ blok Ca²⁺ (verapamil)."]
 ],
 terms:[["动作电位","dòngzuò diànwèi","potensial aksi"],["去极化","qù jíhuà","depolarisasi"],["复极","fùjí","repolarisasi"],["平台期","píngtái qī","fase plateau"],["钠钾泵","nà jiǎ bèng","pompa Na⁺-K⁺"]],
 hafal:"\"<b>Na masuk, K keluar sebentar, Ca & K seimbang, K keluar, pompa beres-beres</b>\" (0-1-2-3-4).<br>Plateau = <b>Ca</b> = khas jantung.<br>Obat: \"<b>Na-β-K-Ca</b>\" = kelas Ⅰ-Ⅱ-Ⅲ-Ⅳ.",
 quiz:[
  {q:"心室肌细胞动作电位 0 期去极化主要由于:",o:["K⁺ 外流","Ca²⁺ 内流","Na⁺ 快速内流","Cl⁻ 内流"],a:2,e:"0 期:Na⁺ 快速内流,可被 TTX 阻断。"},
  {q:"心室肌动作电位平台期(2 期)形成的离子基础是:",o:["Na⁺ 内流与 K⁺ 外流","Ca²⁺ 内流与 K⁺ 外流处于平衡","Cl⁻ 内流","钠钾泵活动"],a:1,e:"2 期:Ca²⁺ 内流 + K⁺ 外流平衡,为心肌特有。"},
  {q:"胺碘酮属于哪类抗心律失常药?",o:["Ⅰ类,阻滞 Na⁺ 通道","Ⅱ类,β 受体阻滞","Ⅲ类,阻滞 K⁺ 通道延长 3 期","Ⅳ类,阻滞 Ca²⁺ 通道"],a:2,e:"Ⅲ类(胺碘酮):延长动作电位时程。"}
 ]
},
{
 img:"img/h6.jpg", t:"6. Sang Dirigen Irama", zh:"自律细胞与心肌电生理特性",
 story:[
  ["窦房结 P 细胞自律性最高(约 100 次/分,实际 70~80 次/分,受迷走神经抑制),是正常起搏点。","Di depan orkestra berdiri <b>nodus SA</b> (窦房结) — sang dirigen. Ia bisa berdenyut ±100 x/menit, tapi saraf vagus menahannya jadi <b>70–80</b>. Irama normal = <b>irama sinus</b> (窦性心律)."],
  ["房室结约 50~60 次/分;浦肯野纤维约 25 次/分,自律性最低。","Cadangannya: <b>nodus AV</b> (房室结) ±50–60 x/menit, <b>serabut Purkinje</b> (浦肯野纤维) ±25 x/menit. Mereka <b>pacu jantung laten</b> (潜在起搏点) — mengambil alih kalau dirigen sakit."],
  ["窦房结 4 期自动去极化由 If 电流(Na⁺ 为主)和 T 型 Ca²⁺ 通道引起;房室结由 Ca²⁺ 内流引起。","Rahasia sel pacu: pada <b>fase 4</b> tegangan naik sendiri (自动去极化). Di nodus SA lewat arus If (terutama Na⁺) + kanal Ca²⁺ tipe T. Sel pacu tidak punya fase 1 dan 2."],
  ["传导途径:窦房结→结间束→房室结→房室束→左右束支→浦肯野纤维→心室肌。","Jalur pesan: <b>SA → jalur internodal → AV → berkas His → cabang kiri-kanan → Purkinje → otot ventrikel</b>."],
  ["有效不应期长(200~300 ms),心肌不发生强直收缩;收缩依赖细胞外 Ca²⁺,呈全或无式。","Sifat istimewa: <b>periode refrakter efektif panjang</b> (有效不应期 200–300 ms, selama sistol + awal diastol) → jantung <b>tidak bisa tetani</b> (强直收缩), jadi selalu sempat terisi. Kontraksinya sangat bergantung Ca²⁺ luar sel dan bersifat 'semua atau tidak sama sekali'."],
  ["房颤 350~600 次/分,心室律绝对不齐,易致脑卒中;室颤无法射血,需立即除颤。","Klinis: <b>fibrilasi atrium</b> (房颤) → irama ventrikel tidak teratur, risiko bekuan → stroke. <b>Fibrilasi ventrikel</b> (室颤) → tidak ada pompa, mematikan dalam menit, harus <b>defibrilasi</b>."]
 ],
 terms:[["窦房结","dòufáng jié","nodus sinoatrial (SA)"],["房室结","fángshì jié","nodus atrioventrikular (AV)"],["浦肯野纤维","pǔkěnyě xiānwéi","serabut Purkinje"],["自律性","zìlǜ xìng","otomatisitas"],["有效不应期","yǒuxiào bùyìng qī","periode refrakter efektif"]],
 hafal:"Kecepatan pacu: <b>SA 100 > AV 50 > Purkinje 25</b> (\"<b>tiap turun, setengah</b>\").<br>【速记】<b>窦房结 > 房室结 > 浦肯野纤维</b>.<br>Refrakter panjang → \"<b>jantung tidak bisa kram</b>\".",
 quiz:[
  {q:"正常心脏的起搏点是:",o:["房室结","窦房结","浦肯野纤维","房室束"],a:1,e:"窦房结自律性最高,形成窦性心律。"},
  {q:"心肌不会发生强直收缩的主要原因是:",o:["心肌有自律性","心肌收缩呈全或无式","有效不应期特别长","心肌依赖细胞外 Ca²⁺"],a:2,e:"有效不应期长 (200~300 ms),占收缩期 + 舒张早期。"},
  {q:"自律细胞与工作细胞动作电位最主要的区别是:",o:["0 期由 Na⁺ 引起","4 期能自动去极化","有平台期","3 期 K⁺ 外流"],a:1,e:"自律细胞 4 期自动去极化,无 1、2 期。"}
 ]
},
{
 img:"img/h7.jpg", t:"7. Jaringan Jalan Kota Darah", zh:"血管生理与血流动力学",
 story:[
  ["弹性贮器血管(主动脉):富含弹性纤维,把间断射血变为连续血流。","Eri keluar dari jantung lewat <b>jalan tol elastis</b> — aorta (弹性贮器血管). Dindingnya mengembang saat jantung memompa lalu menyusut lagi, sehingga aliran yang putus-putus jadi <b>terus mengalir</b>."],
  ["分配血管(中动脉)把血液分配到各器官;阻力血管(小动脉、微动脉)形成外周阻力。","Lalu <b>jalan pembagi</b> (分配血管, arteri sedang) ke tiap organ. Kemudian <b>gerbang sempit</b> (阻力血管: arteriol) — banyak otot polos, tempat utama <b>resistensi perifer</b> (外周阻力)."],
  ["交换血管(真毛细血管)管壁薄,是物质交换的场所;容量血管(静脉)容纳 60~70% 循环血量。","Di <b>pasar kapiler</b> (交换血管) dinding sangat tipis → tukar O₂, nutrisi, sampah. Pulangnya lewat <b>gudang besar</b> = vena (容量血管), menyimpan <b>60–70%</b> darah."],
  ["血流量 Q = ΔP/R;血流阻力 R = 8ηL/(πr⁴),阻力与半径 4 次方成反比。","Rumus jalan: <b>Q = ΔP/R</b> (aliran = beda tekanan ÷ hambatan). <b>R = 8ηL/(πr⁴)</b>: hambatan berbanding terbalik dengan <b>jari-jari pangkat 4</b>."],
  ["小动脉口径缩小一半,阻力增加 16 倍。","Kalau arteriol menyempit <b>setengah</b>, hambatan naik <b>16 kali</b> (2⁴). Itulah kenapa arteriol jadi pengatur tekanan darah. Hipertensi primer: arteriol kaku → resistensi↑ → terutama <b>diastolik↑</b>."]
 ],
 terms:[["弹性贮器血管","tánxìng zhùqì xuèguǎn","pembuluh penampung elastis"],["阻力血管","zǔlì xuèguǎn","pembuluh resistensi"],["交换血管","jiāohuàn xuèguǎn","pembuluh pertukaran"],["容量血管","róngliàng xuèguǎn","pembuluh kapasitans"],["外周阻力","wàizhōu zǔlì","resistensi perifer"]],
 hafal:"\"<b>Tol – Pembagi – Gerbang – Pasar – Gudang</b>\" = 弹性贮器 → 分配 → 阻力 → 交换 → 容量.<br>【速记】<b>外周阻力:与血管半径的 4 次方成反比</b> → setengah jari-jari = <b>16×</b> hambatan.",
 quiz:[
  {q:"外周阻力主要来自:",o:["主动脉","中动脉","小动脉和微动脉","毛细血管"],a:2,e:"阻力血管 = 小动脉、微动脉。"},
  {q:"血管半径缩小为原来的一半,血流阻力变为原来的:",o:["2 倍","4 倍","8 倍","16 倍"],a:3,e:"R ∝ 1/r⁴ → 2⁴ = 16。"},
  {q:"容纳循环血量 60~70% 的血管是:",o:["弹性贮器血管","阻力血管","交换血管","容量血管(静脉)"],a:3,e:"静脉数量多、易扩张,为容量血管。"}
 ]
},
{
 img:"img/h8.jpg", t:"8. Menara Tekanan Darah", zh:"动脉血压与静脉回流",
 story:[
  ["收缩压 100~120 mmHg,舒张压 60~80 mmHg,脉压 30~40 mmHg。","Di menara pengukur: <b>sistolik</b> (收缩压, puncak saat ventrikel mengerut) 100–120 mmHg; <b>diastolik</b> (舒张压, terendah) 60–80 mmHg; <b>tekanan nadi</b> (脉压) = selisihnya 30–40 mmHg."],
  ["平均动脉压约 100 mmHg ≈ 舒张压 + 1/3 脉压。","<b>Tekanan arteri rata-rata</b> (平均动脉压) ±100 mmHg ≈ <b>diastolik + 1/3 tekanan nadi</b>."],
  ["每搏输出量↑ → 收缩压明显↑;心率↑或外周阻力↑ → 舒张压明显↑。","Aturan menara: <b>isi sekuncup↑</b> → sistolik naik jelas (olahraga, emosi). <b>Denyut↑</b> atau <b>resistensi perifer↑</b> → diastolik naik jelas, tekanan nadi mengecil."],
  ["大动脉弹性↓ → 收缩压↑、舒张压↓、脉压明显↑(老年单纯收缩期高血压);循环血量↓ → 血压均↓↓。","<b>Aorta kaku</b> (lansia) → sistolik↑, diastolik↓, tekanan nadi <b>sangat lebar</b> (hipertensi sistolik terisolasi). <b>Kehilangan darah</b> (失血、休克) → semua tekanan turun drastis."],
  ["中心静脉压(CVP)正常 4~12 cmH₂O,反映回心血量与心脏泵血功能。","Di sisi pulang: <b>tekanan vena sentral</b> (CVP) 4–12 cmH₂O. CVP rendah → kurang cairan; CVP tinggi → gagal jantung atau infus terlalu banyak."],
  ["影响静脉回流:循环血量、静脉顺应性、心脏收缩力、呼吸运动、体位、骨骼肌挤压(肌肉泵)。","Yang membantu darah pulang: volume darah, kelenturan vena, kekuatan jantung, gerak napas, posisi tubuh, dan <b>pompa otot</b> (otot kaki memeras vena)."]
 ],
 terms:[["收缩压","shōusuō yā","tekanan sistolik"],["舒张压","shūzhāng yā","tekanan diastolik"],["脉压","màiyā","tekanan nadi"],["平均动脉压","píngjūn dòngmài yā","tekanan arteri rata-rata"],["中心静脉压","zhōngxīn jìngmài yā","tekanan vena sentral (CVP)"]],
 hafal:"\"<b>Sekuncup → Sistolik; Cepat & Sempit → Diastolik</b>\" (每搏量↑收缩压↑;心率/外周阻力↑舒张压↑).<br>Lansia kaku → <b>脉压 lebar</b>.<br>MAP = <b>舒张压 + 1/3 脉压</b>.",
 quiz:[
  {q:"每搏输出量增加时,血压变化的主要特点是:",o:["收缩压明显升高,脉压增大","舒张压明显升高,脉压减小","收缩压降低","舒张压降低"],a:0,e:"每搏量↑ → 收缩压明显↑,脉压↑。"},
  {q:"外周阻力增大时,主要表现为:",o:["收缩压明显升高","舒张压明显升高","脉压增大","收缩压和舒张压均降低"],a:1,e:"外周阻力↑ → 舒张压明显↑,脉压↓(原发性高血压)。"},
  {q:"老年人大动脉弹性下降时,最明显的变化是:",o:["脉压减小","脉压增大","舒张压升高","收缩压降低"],a:1,e:"大动脉弹性↓ → 收缩压↑、舒张压↓、脉压明显↑。"}
 ]
},
{
 img:"img/h9.jpg", t:"9. Tarik Tambang di Kapiler", zh:"微循环与组织液生成",
 story:[
  ["微循环三条通路:迂回通路(营养通路,物质交换)、直捷通路(保持血流连续)、动-静脉短路(体温调节)。","Di desa kapiler ada tiga jalan: <b>jalan berliku</b> (迂回通路, jalur nutrisi untuk pertukaran), <b>jalan pintas</b> (直捷通路, menjaga aliran tetap jalan), dan <b>jalan tikus A-V</b> (动-静脉短路, untuk mengatur suhu tubuh)."],
  ["毛细血管前括约肌轮流开闭,实现'少部分开放,大部分关闭'。","Sfingter prakapiler bergantian buka-tutup: <b>sebagian kecil terbuka, sebagian besar tertutup</b>."],
  ["促使滤出:毛细血管血压(动脉端 30、静脉端 12)+ 组织液胶体渗透压(15)。","Lalu ada lomba <b>tarik tambang</b>. Tim DORONG KELUAR: <b>tekanan darah kapiler</b> (毛细血管血压: ujung arteri 30, ujung vena 12) + <b>tekanan koloid cairan jaringan</b> (15)."],
  ["促使回流:血浆胶体渗透压(25)+ 组织液静水压(1)。","Tim TARIK MASUK: <b>tekanan koloid plasma</b> (血浆胶体渗透压 25 — ingat albumin di Bab 3!) + <b>tekanan hidrostatik jaringan</b> (1)."],
  ["有效滤过压 =(毛细血管血压 + 组织液胶渗压)−(血浆胶渗压 + 组织液静水压);动脉端 +19,静脉端 +1 mmHg。","<b>Tekanan filtrasi efektif</b> = (keluar) − (masuk). Ujung arteri: (30+15) − (25+1) = <b>+19</b> → cairan keluar. Ujung vena: (12+15) − (25+1) = <b>+1</b> → hampir seimbang."],
  ["多出的组织液(约 10%)由淋巴回流,每日约 2~4 L;生成 > 回流则水肿。","Kelebihan ±10% dibawa pulang oleh <b>limfe</b> (淋巴, 2–4 L/hari). Edema (水肿) muncul bila: ① tekanan kapiler↑ (gagal jantung) ② koloid plasma↓ (nefrotik, sirosis, malnutrisi) ③ permeabilitas↑ (radang, alergi, luka bakar) ④ limfe tersumbat (filariasis, pasca operasi kanker payudara)."]
 ],
 terms:[["微循环","wēi xúnhuán","mikrosirkulasi"],["有效滤过压","yǒuxiào lǜguò yā","tekanan filtrasi efektif"],["组织液","zǔzhī yè","cairan interstisial"],["淋巴","línbā","limfe"],["毛细血管血压","máoxì xuèguǎn xuèyā","tekanan darah kapiler"]],
 hafal:"<b>(30 + 15) − (25 + 1) = 19</b>; <b>(12 + 15) − (25 + 1) = 1</b>.<br>\"<b>Darah kapiler & koloid jaringan DORONG; koloid plasma & tekanan jaringan TARIK</b>\".<br>Edema 4 penyebab: \"<b>Tekan↑, Albumin↓, Bocor↑, Limfe macet</b>\".",
 quiz:[
  {q:"按第 10 版公式,毛细血管动脉端有效滤过压约为:",o:["+1 mmHg","+10 mmHg","+19 mmHg","−7 mmHg"],a:2,e:"(30 + 15) − (25 + 1) = +19 mmHg。"},
  {q:"下列哪项力量促使液体回流入血管?",o:["毛细血管血压","组织液胶体渗透压","血浆胶体渗透压","动脉血压"],a:2,e:"回流:血浆胶体渗透压 + 组织液静水压。"},
  {q:"微循环中主要进行物质交换的通路是:",o:["迂回通路(营养通路)","直捷通路","动-静脉短路","淋巴通路"],a:0,e:"迂回通路血流慢,物质交换充分。"}
 ]
},
{
 img:"img/h10.jpg", t:"10. Penjaga Tekanan di Leher", zh:"神经调节与减压反射",
 story:[
  ["心交感神经释放去甲肾上腺素,作用于 β₁ 受体:心率↑、传导↑、收缩力↑。","Jantung punya dua 'pengemudi'. <b>Saraf simpatis jantung</b> (心交感神经) melepas <b>noradrenalin</b> ke reseptor <b>β₁</b> → denyut↑, hantaran↑, kekuatan↑ (gas!)."],
  ["心迷走神经释放乙酰胆碱,作用于 M 受体:心率↓、传导↓、收缩力↓。","<b>Saraf vagus jantung</b> (心迷走神经) melepas <b>asetilkolin</b> ke reseptor <b>M</b> → semuanya turun (rem!)."],
  ["交感缩血管神经释放 NA,作用于 α 受体,收缩皮肤、内脏血管。","Pembuluh darah: <b>saraf simpatis vasokonstriktor</b> → NA → reseptor <b>α</b> → pembuluh kulit & organ dalam menyempit."],
  ["颈动脉窦和主动脉弓压力感受性反射(减压反射)是最重要的血压调节反射。","Di leher dan lengkung aorta tinggal penjaga: <b>baroreseptor sinus karotis dan arkus aorta</b>. Mereka menjalankan <b>refleks depresor</b> (减压反射) — refleks pengatur tekanan darah <b>paling penting</b>."],
  ["传入:窦神经→舌咽神经,主动脉神经→迷走神经;中枢:延髓心血管中枢。","Jalur kabar: sinus karotis → saraf sinus → <b>saraf glosofaringeus</b> (舌咽神经); arkus aorta → <b>saraf vagus</b>. Pusatnya di <b>medula oblongata</b> (延髓)."],
  ["血压↑ → 感受器兴奋 → 心交感↓、心迷走↑、缩血管↓ → 心率↓、心输出量↓、外周阻力↓ → 血压回降。","Kalau tekanan naik → penjaga berteriak → simpatis direm, vagus digas → denyut↓, curah↓, resistensi↓ → tekanan <b>turun kembali</b>. Ini <b>umpan balik negatif, dua arah</b> (双向), peka terhadap perubahan cepat."],
  ["颈动脉体和主动脉体化学感受器:感受 O₂↓、CO₂↑、H⁺↑,引起呼吸加深加快、血压↑。","Ada juga <b>kemoreseptor</b> (badan karotis & aorta): merasakan O₂↓, CO₂↑, H⁺↑ → napas lebih dalam & cepat, tekanan naik."]
 ],
 terms:[["交感神经","jiāogǎn shénjīng","saraf simpatis"],["迷走神经","mízǒu shénjīng","saraf vagus"],["减压反射","jiǎnyā fǎnshè","refleks depresor (baroreseptor)"],["颈动脉窦","jǐng dòngmài dòu","sinus karotis"],["主动脉弓","zhǔ dòngmài gōng","arkus aorta"],["延髓","yánsuǐ","medula oblongata"]],
 hafal:"Simpatis = <b>gas</b> (NA → β₁ jantung, α pembuluh); Vagus = <b>rem</b> (ACh → M).<br>减压反射: \"<b>Naik → Rem; Turun → Gas</b>\" = 负反馈、双向调节.<br>Kabel: \"<b>Sinus–Sembilan (IX 舌咽), Aorta–Sepuluh (X 迷走)</b>\".",
 quiz:[
  {q:"心迷走神经末梢释放的递质及其作用的受体是:",o:["去甲肾上腺素,β₁ 受体","乙酰胆碱,M 受体","去甲肾上腺素,α 受体","乙酰胆碱,N 受体"],a:1,e:"心迷走:ACh → M 受体,负性变时变力变传导。"},
  {q:"颈动脉窦压力感受器的传入神经是:",o:["迷走神经","舌咽神经(窦神经)","交感神经","膈神经"],a:1,e:"窦神经 → 舌咽神经;主动脉神经 → 迷走神经。"},
  {q:"动脉血压突然升高时,减压反射引起:",o:["心交感↑、心迷走↓","心率↓、外周阻力↓,血压回降","缩血管神经兴奋","心输出量增加"],a:1,e:"负反馈:血压↑ → 心交感↓、心迷走↑、缩血管↓ → 血压回降。"}
 ]
},
{
 img:"img/h11.jpg", t:"11. Kurir Hormon Kota", zh:"体液调节与自身调节",
 story:[
  ["肾素-血管紧张素系统:肾素由肾脏球旁细胞分泌;血管紧张素Ⅱ强烈缩血管,刺激醛固酮分泌。","Kurir pertama dari ginjal: <b>renin</b> (肾素, dari sel jukstaglomerular). Ia memulai rantai: angiotensinogen → <b>Ang Ⅰ</b> → <b>Ang Ⅱ</b>. Ang Ⅱ = penyempit pembuluh <b>sangat kuat</b>, merangsang aldosteron, dan membuat saraf simpatis melepas NA."],
  ["肾上腺素(E):β₁ 强心;α 缩皮肤内脏血管,β₂ 舒骨骼肌和冠脉血管;收缩压↑、心输出量↑。","Kurir dari medula adrenal: <b>adrenalin (E)</b>. Ke jantung (β₁) → kuat & cepat; ke kulit/organ dalam (α) menyempit, tapi ke otot rangka & koroner (β₂) <b>melebar</b>. Hasil: sistolik↑, curah jantung↑."],
  ["去甲肾上腺素(NA):主要 α 缩血管,收缩压和舒张压均↑,反射性心率↓。","<b>Noradrenalin (NA)</b>: terutama α → hampir semua pembuluh menyempit → sistolik <b>dan</b> diastolik naik. Karena tekanan naik, refleks depresor membuat denyut malah <b>turun</b>."],
  ["血管升压素(ADH)由下丘脑视上核、室旁核产生:缩血管 + 抗利尿。","<b>Vasopresin</b> (血管升压素 / ADH, dari hipotalamus): menyempitkan pembuluh dan membuat ginjal menahan air."],
  ["血管内皮:NO 舒张血管,内皮素(ET)收缩血管。","Dinding pembuluh sendiri juga mengirim pesan: <b>NO</b> melebarkan, <b>endotelin</b> menyempitkan."],
  ["自身调节:代谢性(O₂↓、CO₂↑、H⁺↑、K⁺↑、腺苷↑ → 舒血管);肌源性(肾 80~180、脑 60~140 mmHg 内血流稳定)。","Organ juga bisa mengatur sendiri (自身调节): banyak sampah metabolisme (O₂↓, CO₂↑, H⁺↑, K⁺↑, adenosin↑) → pembuluh melebar. Secara <b>miogenik</b>, pembuluh yang diregang akan mengerut → aliran ginjal stabil pada 80–180 mmHg, otak pada 60–140 mmHg."]
 ],
 terms:[["肾素","shènsù","renin"],["血管紧张素Ⅱ","xuèguǎn jǐnzhāngsù èr","angiotensin Ⅱ"],["肾上腺素","shènshàngxiànsù","adrenalin (E)"],["去甲肾上腺素","qùjiǎ shènshàngxiànsù","noradrenalin (NA)"],["血管升压素","xuèguǎn shēngyāsù","vasopresin (ADH)"],["自身调节","zìshēn tiáojié","autoregulasi"]],
 hafal:"【速记】<b>E 强心,NA 升压</b>.<br>E = \"<b>E</b>nergi jantung\" (β₁); NA = \"<b>N</b>aikkan tekanan, <b>A</b>lfa\".<br>RAS: \"<b>Renin → Ang Ⅰ → Ang Ⅱ → sempit + aldosteron</b>\".",
 quiz:[
  {q:"临床上常用作强心药的是:",o:["去甲肾上腺素","肾上腺素","血管升压素","血管紧张素Ⅱ"],a:1,e:"E 强心(β₁),NA 升压(α)。"},
  {q:"静脉注射去甲肾上腺素后,心率的变化是:",o:["明显加快","减慢(减压反射)","不变","先快后停"],a:1,e:"NA 使血压明显↑ → 减压反射 → 心率↓。"},
  {q:"肾素由哪里分泌?",o:["肾上腺髓质","肾脏球旁细胞","下丘脑视上核","血管内皮细胞"],a:1,e:"肾素来自肾脏球旁细胞,启动 RAS。"}
 ]
},
{
 img:"img/h12.jpg", t:"12. Jalan ke Jantung dan Otak", zh:"冠脉循环与脑循环",
 story:[
  ["冠脉血流量安静时约 225 mL/min,占心输出量 4~5%。","Petualangan terakhir Eri: jalan khusus yang memberi makan jantung sendiri — <b>sirkulasi koroner</b> (冠脉循环). Saat istirahat ±<b>225 mL/menit</b>, 4–5% curah jantung."],
  ["冠脉灌流主要在舒张期,因为收缩期心肌挤压冠脉。","Uniknya, koroner terisi terutama saat <b>diastol</b> — saat sistol, otot jantung memeras pembuluhnya sendiri. Jadi <b>panjang diastol dan tekanan diastolik</b> menentukan suplai jantung."],
  ["调节:心肌代谢水平是主要因素,腺苷作用最明显。","Pengatur utama koroner: <b>metabolisme otot jantung</b> sendiri, terutama <b>adenosin</b> (腺苷)."],
  ["冠脉狭窄 → 心绞痛(3~5 分钟);完全阻塞 → 心肌梗死(胸痛 >30 分钟,ST 段抬高)。","Penyempitan koroner → <b>angina</b> (心绞痛, nyeri dada tertekan 3–5 menit). Sumbatan total → <b>infark miokard</b> (心肌梗死, nyeri >30 menit, ST elevasi)."],
  ["脑血流量约 750 mL/min,占心输出量 15%,脑耗氧占全身 20%。","Ke <b>otak</b>: ±<b>750 mL/menit</b> (15% curah jantung), padahal otak memakai <b>20% oksigen</b> tubuh. Aliran berhenti 5–10 detik → pingsan; 5–6 menit → kerusakan permanen."],
  ["血-脑屏障:内皮紧密连接 + 星形胶质细胞 + 基膜;平均动脉压 60~140 mmHg 内脑血流稳定;CO₂↑ 使脑血管舒张。","Otak dijaga <b>sawar darah-otak</b> (血-脑屏障: sambungan rapat endotel + astrosit + membran basal). Alirannya stabil pada MAP 60–140 mmHg; <b>CO₂↑</b>, H⁺↑, O₂↓ melebarkan pembuluh otak."]
 ],
 terms:[["冠脉循环","guānmài xúnhuán","sirkulasi koroner"],["心绞痛","xīnjiǎotòng","angina pektoris"],["心肌梗死","xīnjī gěngsǐ","infark miokard"],["脑循环","nǎo xúnhuán","sirkulasi otak"],["血-脑屏障","xuè-nǎo píngzhàng","sawar darah-otak"]],
 hafal:"【速记】<b>冠脉灌流,舒张为主</b> → \"<b>Jantung makan saat istirahat</b>\".<br>Koroner <b>225</b> (4–5%); otak <b>750</b> (15%), O₂ <b>20%</b>.<br>Angina <b>3–5 menit</b>, infark <b>>30 menit</b>.",
 quiz:[
  {q:"冠脉血流量主要在心动周期的哪一期灌注?",o:["等容收缩期","快速射血期","心室舒张期","心房收缩期"],a:2,e:"收缩期心肌挤压冠脉,冠脉灌流以舒张期为主。"},
  {q:"调节冠脉血流量最主要的因素是:",o:["交感神经","迷走神经","心肌代谢水平(腺苷)","血管升压素"],a:2,e:"心肌代谢水平是主要因素,腺苷最明显。"},
  {q:"安静时脑血流量约占心输出量的:",o:["4~5%","15%","20%","25%"],a:1,e:"脑血流量约 750 mL/min,占 15%;脑耗氧占 20%。"}
 ]
}
];

var BIG = [
 {q:"心房收缩期约为:",o:["0.1 秒","0.3 秒","0.5 秒","0.8 秒"],a:0,e:"心房收缩 0.1 s。"},
 {q:"心动过速(>100 次/分)时,心输出量可能下降的原因是:",o:["收缩期明显缩短","舒张期显著缩短,心室充盈不足","后负荷降低","心肌收缩力增强"],a:1,e:"舒张期↓ → 充盈不足,冠脉供血也减少。"},
 {q:"等容舒张期心室内压与容积的变化是:",o:["压力快速↓,容积不变","压力快速↑,容积不变","压力↓,容积快速↑","压力↑,容积快速↓"],a:0,e:"等容舒张期:两瓣关闭,压力快速下降,容积不变。"},
 {q:"心室充盈量的 2/3 发生在:",o:["心房收缩期","快速充盈期","减慢充盈期","等容舒张期"],a:1,e:"快速充盈期 2/3,心房收缩期 1/3。"},
 {q:"第二心音标志着:",o:["心室收缩开始","心室舒张开始","心房收缩开始","快速充盈开始"],a:1,e:"S₂:半月瓣关闭,标志心室舒张开始。"},
 {q:"第一心音在何处听诊最清楚?",o:["心底部(第 2 肋间胸骨旁)","心尖部(左锁骨中线第 5 肋间)","剑突下","右锁骨下"],a:1,e:"S₁ 心尖部最清楚。"},
 {q:"心输出量等于:",o:["每搏输出量 × 心率","每搏输出量 ÷ 心率","射血分数 × 心率","心指数 × 体重"],a:0,e:"CO = SV × HR = 4.5~6.0 L/min。"},
 {q:"心指数的正常值为:",o:["1.5~2.0 L/(min·m²)","3.0~3.5 L/(min·m²)","4.5~6.0 L/(min·m²)","6.0~8.0 L/(min·m²)"],a:1,e:"心指数 3.0~3.5 L/(min·m²),便于个体比较。"},
 {q:"每搏输出量的正常值约为:",o:["30~40 mL","60~80 mL","100~120 mL","150 mL"],a:1,e:"SV 60~80 mL。"},
 {q:"后负荷增大时,心输出量:",o:["增加","减少","不变","先增加后不变"],a:1,e:"后负荷(动脉血压)↑ → 心输出量↓。"},
 {q:"心室肌动作电位 3 期复极主要由于:",o:["Na⁺ 内流","Ca²⁺ 内流","K⁺ 大量外流","Cl⁻ 内流"],a:2,e:"3 期:K⁺ 大量外流,0 → −90 mV。"},
 {q:"维拉帕米主要影响心室肌动作电位的:",o:["0 期","1 期","2 期(平台期)","4 期"],a:2,e:"Ⅳ类:阻滞 L 型 Ca²⁺ 通道,缩短平台期。"},
 {q:"利多卡因的抗心律失常机制是:",o:["阻滞 Na⁺ 通道","阻滞 β 受体","阻滞 K⁺ 通道","阻滞 Ca²⁺ 通道"],a:0,e:"Ⅰ类:阻滞 Na⁺ 通道,抑制 0 期。"},
 {q:"浦肯野纤维的自律性约为:",o:["100 次/分","70~80 次/分","50~60 次/分","25 次/分"],a:3,e:"窦房结 ~100 > 房室结 50~60 > 浦肯野 ~25。"},
 {q:"心脏特殊传导系统中,紧接在房室结之后的是:",o:["结间束","房室束(希氏束)","浦肯野纤维","窦房结"],a:1,e:"窦房结→结间束→房室结→房室束→左右束支→浦肯野纤维。"},
 {q:"心室颤动(室颤)最需要的紧急处理是:",o:["口服抗凝药","立即除颤","吸氧观察","补液"],a:1,e:"室颤无法射血,数分钟内可致死,需立即除颤。"},
 {q:"把心室间断射血转变为连续血流的血管是:",o:["弹性贮器血管(主动脉)","阻力血管","交换血管","容量血管"],a:0,e:"主动脉富含弹性纤维,起缓冲作用。"},
 {q:"血流量的公式是:",o:["Q = ΔP × R","Q = ΔP / R","Q = R / ΔP","Q = 8ηL/(πr⁴)"],a:1,e:"Q = ΔP/R;R = 8ηL/(πr⁴)。"},
 {q:"正常成人舒张压为:",o:["30~40 mmHg","60~80 mmHg","100~120 mmHg","4~12 cmH₂O"],a:1,e:"收缩压 100~120,舒张压 60~80,脉压 30~40。"},
 {q:"平均动脉压约等于:",o:["(收缩压 + 舒张压)/2","舒张压 + 1/3 脉压","收缩压 − 1/3 脉压","收缩压 + 舒张压"],a:1,e:"平均动脉压 ≈ 舒张压 + 1/3 脉压 ≈ 100 mmHg。"},
 {q:"心率加快(在一定范围内)时,血压的主要变化是:",o:["收缩压明显↑,脉压↑","舒张压明显↑,脉压↓","收缩压↓","舒张压↓"],a:1,e:"心率↑ → 舒张压明显↑,脉压↓。"},
 {q:"失血性休克时动脉血压的变化是:",o:["收缩压↑、舒张压↓","收缩压和舒张压均明显↓","仅舒张压↓","脉压增大"],a:1,e:"循环血量↓↓ → 收缩压和舒张压均↓↓。"},
 {q:"中心静脉压的正常值为:",o:["4~12 cmH₂O","4~12 mmHg","60~80 mmHg","25 mmHg"],a:0,e:"CVP 4~12 cmH₂O。"},
 {q:"中心静脉压升高常提示:",o:["血容量不足","心衰或输液过多","脱水","失血"],a:1,e:"CVP↓ 血容量不足;CVP↑ 心衰或输液过多。"},
 {q:"动-静脉短路的主要功能是:",o:["物质交换","保持血流连续","参与体温调节","储存血液"],a:2,e:"不经真毛细血管,不交换物质,参与体温调节。"},
 {q:"毛细血管静脉端有效滤过压约为:",o:["+19 mmHg","+1 mmHg","−7 mmHg","0 mmHg 以下很多"],a:1,e:"(12 + 15) − (25 + 1) = +1 mmHg。"},
 {q:"肾病综合征引起水肿的主要机制是:",o:["毛细血管血压↑","血浆胶体渗透压↓","毛细血管通透性↑","淋巴回流受阻"],a:1,e:"蛋白尿 → 血浆胶渗压↓ → 水肿。"},
 {q:"丝虫病引起象皮肿的原因是:",o:["血浆胶体渗透压↓","淋巴回流受阻","毛细血管血压↑","通透性↑"],a:1,e:"淋巴回流受阻 → 水肿(象皮肿)。"},
 {q:"心交感神经兴奋时,心脏的变化是:",o:["心率↓、收缩力↓","心率↑、传导↑、收缩力↑","仅心率↑","传导↓"],a:1,e:"NA → β₁:正性变时、变力、变传导。"},
 {q:"主动脉弓压力感受器的传入神经最终加入:",o:["舌咽神经","迷走神经","膈神经","交感干"],a:1,e:"主动脉神经 → 迷走神经。"},
 {q:"减压反射的特点不包括:",o:["负反馈","双向调节","对快速血压波动敏感","正反馈,使血压持续升高"],a:3,e:"减压反射是负反馈、双向调节。"},
 {q:"颈动脉体化学感受器主要感受:",o:["血压变化","血 O₂↓、CO₂↑、H⁺↑","血容量变化","体温变化"],a:1,e:"化学感受性反射:O₂↓、CO₂↑、H⁺↑ → 呼吸↑、血压↑。"},
 {q:"血管紧张素Ⅱ的作用不包括:",o:["强烈缩血管","刺激醛固酮分泌","促交感神经末梢释放 NA","舒张血管"],a:3,e:"AT Ⅱ:缩血管、醛固酮↑、促 NA 释放。"},
 {q:"血管内皮产生的舒血管物质是:",o:["内皮素","一氧化氮(NO)","血管紧张素Ⅱ","肾素"],a:1,e:"NO 舒张血管,内皮素收缩血管。"},
 {q:"肌源性自身调节使脑血流量保持稳定的平均动脉压范围约为:",o:["20~60 mmHg","60~140 mmHg","140~200 mmHg","80~180 mmHg 仅限于脑"],a:1,e:"脑 60~140 mmHg;肾 80~180 mmHg。"},
 {q:"安静时冠脉血流量约为:",o:["75 mL/min","225 mL/min","750 mL/min","1200 mL/min"],a:1,e:"冠脉 ~225 mL/min,占 CO 4~5%。"},
 {q:"心肌梗死典型表现是:",o:["胸痛 3~5 分钟,休息缓解","持续性胸痛 >30 分钟,ST 段抬高","无痛性心悸","下肢水肿"],a:1,e:"心肌梗死:冠脉完全阻塞,胸痛 >30 分钟,ST 段抬高。"},
 {q:"引起脑血管舒张的最主要因素是:",o:["CO₂ 升高","O₂ 升高","交感神经兴奋","血管升压素"],a:0,e:"CO₂↑、H⁺↑、O₂↓ 引起脑血管舒张。"}
];

var SUMMARY = [
 "心动周期 0.8 s (75 次/分);心率加快,主要缩短舒张期",
 "泵血:等容收缩 → 快速射血(2/3)→ 减慢射血 → 等容舒张 → 快速充盈(2/3)→ 减慢充盈 → 心房收缩(1/3)",
 "S₁ 房室瓣关闭 = 收缩开始;S₂ 半月瓣关闭 = 舒张开始;成人 S₃ 提示心衰",
 "CO = SV(60~80 mL)× HR = 4.5~6 L/min;心指数 3.0~3.5;EF 55~65%",
 "影响 CO:前负荷(Frank-Starling)、后负荷、收缩力、心率(40~180)",
 "心室肌 AP:0 期 Na⁺ 内流;1 期 K⁺ 外流;2 期 Ca²⁺ 内流 + K⁺ 外流(平台);3 期 K⁺ 外流;4 期钠钾泵",
 "自律性:窦房结 > 房室结 > 浦肯野;有效不应期长 → 不发生强直收缩",
 "外周阻力来自小动脉、微动脉,与半径 4 次方成反比",
 "血压:收缩压 100~120、舒张压 60~80、脉压 30~40;平均动脉压 ≈ 舒张压 + 1/3 脉压",
 "每搏量↑ → 收缩压↑;心率↑/外周阻力↑ → 舒张压↑;大动脉弹性↓ → 脉压↑",
 "有效滤过压 =(毛细血管血压 + 组织液胶渗压)−(血浆胶渗压 + 组织液静水压):动脉端 +19,静脉端 +1",
 "减压反射:最重要,颈动脉窦(舌咽)+ 主动脉弓(迷走),负反馈、双向调节",
 "E 强心(β₁),NA 升压(α);RAS:肾素 → AT Ⅰ → AT Ⅱ(强缩血管)",
 "冠脉灌流以舒张期为主,腺苷最重要;脑血流 750 mL/min(15%)"
];
