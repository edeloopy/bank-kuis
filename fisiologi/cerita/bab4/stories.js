// Cerita berdialog untuk Bab 4. Item: "narasi" atau ["tokoh","中文台词","terjemahan"].
// Kalimat buku lama dipindah ke yuanju (课本原句).
var STORIES = [
// 1 心动周期
[
 "Eri terengah-engah sampai di depan sebuah rumah merah besar yang berdetak: <i>dug… dug… dug…</i> Di dinding ruang tamunya tergantung jam tua bermuka ramah.",
 ["钟爷爷","欢迎来到心脏!我是<b>心动周期</b>爷爷。","Selamat datang di jantung! Aku Kakek Siklus Jantung."],
 ["Eri","爷爷,这个房子为什么一直在动?","Kek, kenapa rumah ini terus bergerak?"],
 ["钟爷爷","房子每次先<b>收缩</b>,再<b>舒张</b>。一收一舒,就是一个心动周期。","Rumah ini selalu mengerut dulu, lalu mengendur. Satu kali mengerut + mengendur = satu siklus jantung."],
 ["钟爷爷","心率每分钟 75 次的时候,一个周期是 <b>0.8 秒</b>。","Kalau denyutnya 75 kali per menit, satu siklus lamanya 0,8 detik."],
 "Tiba-tiba lantai di bawah Eri bergoyang. Ruang atas (atrium) meremas sebentar — <b>0,1 detik</b>. Lalu ruang bawah (ventrikel) meremas kuat — <b>0,3 detik</b> — dan Eri terlempar ke pipa besar sambil berteriak \"Waaa!\". Setelah itu semuanya tenang selama <b>0,5 detik</b>.",
 ["钟爷爷","记住:心房收缩 0.1,心室收缩 0.3,心室舒张 0.5。<b>工作少,休息多</b>。","Ingat: atrium 0,1, ventrikel kontraksi 0,3, ventrikel relaksasi 0,5. Kerja sedikit, istirahat banyak."],
 "Belum selesai Kakek bicara, datang makhluk kecil berlari-lari: <b>快快</b>, Si Takikardia. Ia memutar jarum jam lebih cepat — 120, 140, 160 kali per menit!",
 ["快快","哈哈!跳快一点,更有力!","Haha! Berdetak lebih cepat, lebih hebat!"],
 "Tapi yang dipotong 快快 bukan waktu kerja, melainkan waktu istirahat. Ruang jantung tidak sempat terisi penuh. Pipa kecil yang memberi makan rumah ini, <b>冠脉</b> (koroner), ikut kelaparan karena ia hanya bisa makan saat rumah beristirahat.",
 ["钟爷爷","看到了吗?<b>心率加快,主要缩短的是舒张期</b>。休息不够,心肌就会缺血。","Lihat? Kalau denyut makin cepat, yang terutama dipotong adalah diastol. Kurang istirahat, otot jantung kekurangan darah."],
 ["Eri","原来跳得快不一定好!","Ternyata berdetak cepat belum tentu bagus!"]
],
// 2 泵血过程
[
 "Eri masuk ke ruang bawah besar, <b>心室</b>. Ruang itu punya dua pintu, dan tiap pintu dijaga satu penjaga.",
 ["房门哥","我是<b>房室瓣</b>,我管心房到心室的门。","Aku Katup Atrioventrikular. Aku menjaga pintu dari atrium ke ventrikel."],
 ["月门妹","我是<b>半月瓣</b>,我管心室到动脉的门。","Aku Katup Semilunar. Aku menjaga pintu dari ventrikel ke arteri."],
 ["Eri","你们什么时候开门?","Kapan kalian membuka pintu?"],
 ["月门妹","很简单:<b>哪边压力高,血就往哪边推</b>。我们只让血往一个方向走。","Gampang: darah selalu terdorong dari tekanan tinggi. Kami hanya membiarkan darah lewat satu arah."],
 "<b>Babak ①</b> — Dinding ventrikel mulai meremas. Kedua pintu masih tertutup rapat. Eri terhimpit, tekanan naik cepat, tapi jumlah darah di ruangan tidak berubah.",
 ["房门哥","这叫<b>等容收缩期</b>!两门都关,容积不变。","Ini fase kontraksi isovolumetrik! Dua pintu tertutup, volume tetap."],
 "<b>Babak ②</b> — Tekanan di dalam akhirnya lebih tinggi dari arteri. Brak! 月门妹 membuka pintunya, dan Eri meluncur keluar seperti di perosotan air bersama teman-temannya.",
 ["月门妹","<b>快速射血期</b>,一下子射出 <b>2/3</b>!后面<b>减慢射血期</b>再射 1/3。","Fase ejeksi cepat: 2/3 darah langsung keluar! Lalu fase ejeksi lambat mengeluarkan 1/3 sisanya."],
 "<b>Babak ③</b> — Ventrikel mengendur. 月门妹 menutup pintunya, dan 房门哥 juga masih menutup pintunya. Tekanan turun cepat, volume tetap.",
 ["房门哥","<b>等容舒张期</b>,又是两门都关。","Fase relaksasi isovolumetrik, dua pintu tertutup lagi."],
 "<b>Babak ④</b> — Tekanan ventrikel jadi paling rendah. 房门哥 membuka pintunya, dan darah dari atrium mengalir masuk dengan deras.",
 ["房门哥","<b>快速充盈期</b>进来 2/3。最后<b>心房收缩</b>,再主动推进来 1/3。","Fase pengisian cepat: 2/3 masuk. Terakhir atrium berkontraksi dan mendorong 1/3 lagi secara aktif."],
 ["Eri","我记住了:<b>关—射—关—充</b>!","Aku ingat: tutup – semprot – tutup – isi!"]
],
// 3 心音 & 评价
[
 "Di luar rumah pompa berdiri <b>林医生</b>, dokter muda berkacamata yang menempelkan stetoskop ke dinding jantung.",
 ["林医生","嘘……听!<i>Lub</i>——这是<b>第一心音</b>。","Ssst… dengar! Lub — ini bunyi jantung pertama."],
 ["Eri","是谁发出的声音?","Siapa yang membuat bunyi itu?"],
 ["林医生","是房门哥关门的声音!<b>房室瓣关闭</b>,标志<b>心室收缩开始</b>。在<b>心尖部</b>听得最清楚。","Itu bunyi 房门哥 menutup pintu! Katup AV menutup, tanda ventrikel mulai kontraksi. Paling jelas di apeks jantung."],
 ["林医生","<i>Dub</i>——<b>第二心音</b>,是月门妹关门:<b>半月瓣关闭</b>,标志<b>心室舒张开始</b>。在<b>心底部</b>听。","Dub — bunyi kedua, 月门妹 menutup pintu: katup semilunar menutup, tanda ventrikel mulai relaksasi. Didengar di basis jantung."],
 "Kadang dokter mendengar bunyi ketiga, S₃, waktu darah masuk dengan deras. Pada anak-anak itu normal. Kalau terdengar pada orang dewasa, dokter curiga <b>心衰</b> (gagal jantung). Bunyi keempat, S₄, berarti dinding ventrikel kaku.",
 "Lalu 林医生 mengeluarkan <b>rapor jantung</b> dan sebuah gelas ukur.",
 ["林医生","每跳一次,一侧心室射出 60~80 mL,叫<b>每搏输出量</b>。","Setiap satu denyut, satu ventrikel mengeluarkan 60–80 mL. Itu isi sekuncup."],
 ["林医生","乘以心率,就是<b>心输出量</b>:4.5~6.0 升每分钟。","Dikali denyut jantung jadi curah jantung: 4,5–6,0 liter per menit."],
 ["Eri","那我胖胖的朋友和瘦瘦的朋友怎么比?","Lalu bagaimana membandingkan temanku yang gemuk dan yang kurus?"],
 ["林医生","用<b>心指数</b>:按体表面积算,3.0~3.5。还有<b>射血分数</b>,正常 55~65%;心衰的时候常常低于 50%。","Pakai indeks jantung, dihitung per luas permukaan tubuh: 3,0–3,5. Ada juga fraksi ejeksi, normal 55–65%; pada gagal jantung sering di bawah 50%."]
],
// 4 影响心输出量
[
 "Di loteng rumah pompa ada <b>ruang kendali</b> dengan empat tombol besar. Operatornya gadis kecil bernama <b>小蕾</b>.",
 ["小蕾","这四个旋钮决定心脏能射出多少血!","Empat tombol ini menentukan berapa banyak darah yang dipompa jantung!"],
 "Tombol pertama bergambar <b>ketapel</b>. 小蕾 memutarnya, darah yang masuk ke ventrikel bertambah, dan dinding ventrikel teregang seperti karet ketapel.",
 ["小蕾","<b>前负荷</b>越大,拉得越长,射得越远!这就是 <b>Frank-Starling 机制</b>。","Makin besar preload, makin panjang tarikannya, makin jauh tembakannya! Inilah mekanisme Frank-Starling."],
 "Tombol kedua bergambar <b>tembok berat</b> di depan pintu keluar.",
 ["小蕾","<b>后负荷</b>就是动脉血压。墙越重,门越难推,心输出量就<b>下降</b>。","Afterload adalah tekanan arteri. Makin berat temboknya, makin susah pintu didorong, curah jantung turun."],
 "Tombol ketiga bergambar <b>lengan berotot</b>.",
 ["小蕾","<b>心肌收缩力</b>:交感神经、儿茶酚胺、Ca²⁺ 让它变强;乙酰胆碱、酸中毒、缺氧让它变弱。","Kekuatan otot jantung: saraf simpatis, katekolamin, Ca²⁺ membuatnya kuat; asetilkolin, asidosis, hipoksia membuatnya lemah."],
 "Tombol keempat bergambar <b>metronom</b>. Eri iseng memutarnya sampai mentok, dan 快快 dari bagian 1 bersorak.",
 ["小蕾","别!心率在 <b>40~180</b> 之间,越快射得越多。超过 180,来不及充盈;低于 40,跳得太少。两边都会让心输出量下降。","Jangan! Antara 40–180, makin cepat makin banyak darah. Di atas 180 tidak sempat terisi; di bawah 40 terlalu jarang. Dua-duanya membuat curah jantung turun."],
 "Lampu merah berkedip: tombol lengan berotot melemah. Jantung sedang <b>心衰</b>. 小蕾 mengambil botol obat bertuliskan <b>地高辛</b> dan <b>多巴胺</b>.",
 ["小蕾","<b>正性肌力药</b>,帮心肌重新变有力!","Obat inotropik positif, membuat otot jantung kuat lagi!"]
],
// 5 动作电位
[
 "Eri diundang ke sebuah pesta di gerbang dinding sel otot ventrikel. Di dalam sel suasananya tenang: tegangannya <b>−90 mV</b>. Di pintu berdiri tamu-tamu ion.",
 ["钠钠","我是 Na⁺!门一开我就冲进去!","Aku Na⁺! Begitu pintu terbuka aku langsung menyerbu masuk!"],
 "Pintu Na⁺ terbuka, dan 钠钠 bersama teman-temannya berlari masuk. Tegangan melonjak dari −90 menjadi <b>+30 mV</b>.",
 ["泵泵大叔","这是 <b>0 期,去极化</b>,速度最快。河豚毒 TTX 能把这扇门锁住。","Ini fase 0, depolarisasi, paling cepat. Racun ikan buntal TTX bisa mengunci pintu ini."],
 ["钾钾","我先出去一下下!","Aku keluar sebentar dulu ya!"],
 ["泵泵大叔","<b>1 期</b>:K⁺ 短暂外流,降到 0 mV 左右。","Fase 1: K⁺ keluar sebentar, turun ke sekitar 0 mV."],
 "Lalu datang tamu istimewa: <b>钙钙</b>, si Ca²⁺. Ia masuk sambil bergandengan dengan 钾钾 yang keluar. Masuk dan keluar sama banyak, sehingga mereka berjalan di jembatan datar yang panjang.",
 ["钙钙","<b>2 期,平台期</b>——这是心肌才有的舞蹈!","Fase 2, plateau — tarian khas otot jantung!"],
 ["泵泵大叔","维拉帕米会挡住钙钙的门,平台期就变短。","Verapamil menghalangi pintu 钙钙, jadi fase plateau memendek."],
 "Pesta hampir usai. 钾钾 dan rombongannya keluar beramai-ramai, dan tegangan turun kembali ke −90 mV — itulah <b>fase 3</b>. Di <b>fase 4</b>, 泵泵大叔, si pompa Na⁺-K⁺, mengangkut semua tamu kembali ke tempat masing-masing.",
 ["Eri","我还发现,抗心律失常药也跟着这些门走!","Aku juga sadar, obat antiaritmia juga mengikuti pintu-pintu ini!"],
 ["泵泵大叔","对!Ⅰ类挡钠门(利多卡因),Ⅱ类挡 β 受体(普萘洛尔),Ⅲ类挡钾门、延长 3 期(胺碘酮),Ⅳ类挡钙门(维拉帕米)。","Betul! Kelas Ⅰ blok pintu Na (lidokain), Ⅱ blok reseptor β (propranolol), Ⅲ blok pintu K dan memperpanjang fase 3 (amiodaron), Ⅳ blok pintu Ca (verapamil)."]
],
// 6 自律细胞
[
 "Di pojok atas kanan jantung ada panggung kecil. Di situ berdiri seorang dirigen bertongkat: <b>窦窦</b>, si nodus SA.",
 ["窦窦","我是<b>窦房结</b>,整个心脏的节奏由我指挥!","Aku nodus sinoatrial. Seluruh irama jantung aku yang memimpin!"],
 ["Eri","你们为什么能自己跳?","Kenapa kalian bisa berdenyut sendiri?"],
 ["窦窦","我们是<b>自律细胞</b>。<b>4 期</b>我们不会安静,会<b>自动去极化</b>。我靠 If 电流和 T 型钙通道。","Kami sel pacu. Di fase 4 kami tidak diam, tegangan naik sendiri. Aku memakai arus If dan kanal Ca tipe T."],
 ["窦窦","我本来能跳 100 次,可是迷走神经拉住我,所以平时 70~80 次。这叫<b>窦性心律</b>。","Sebenarnya aku bisa 100 kali, tapi saraf vagus menahanku, jadi biasanya 70–80 kali. Itu irama sinus."],
 "Musik 窦窦 mengalir lewat kabel-kabel emas: <b>jalur internodal → nodus AV → berkas His → cabang kiri-kanan → serabut Purkinje → otot ventrikel</b>. Semua otot menari serempak.",
 "Suatu hari 窦窦 jatuh sakit. Panggung sepi… lalu dirigen cadangan maju.",
 ["房房","我是<b>房室结</b>,我只能跳 50~60 次,但我能接班!","Aku nodus AV. Aku cuma bisa 50–60 kali, tapi aku bisa menggantikan!"],
 ["浦浦","我是<b>浦肯野纤维</b>,我最慢,大约 25 次。","Aku serabut Purkinje, paling lambat, sekitar 25 kali."],
 ["窦窦","记住顺序:<b>窦房结 > 房室结 > 浦肯野纤维</b>。他们是<b>潜在起搏点</b>。","Ingat urutannya: SA > AV > Purkinje. Mereka pacu jantung cadangan."],
 "Para penonton berteriak \"Lagi! Lagi!\", tapi otot jantung menggeleng.",
 ["心肌","我有很长的<b>有效不应期</b>(200~300 ms),不能连续加演,所以<b>不会强直收缩</b>,才有时间装满血。","Aku punya periode refrakter efektif panjang (200–300 ms), jadi tidak bisa tampil terus-menerus. Karena itu aku tidak pernah tetani dan selalu sempat terisi darah."],
 "Di kejauhan Eri melihat dua panggung kacau. Di atrium, para penari bergerak liar 350–600 kali per menit: <b>房颤</b>, berbahaya karena bisa membentuk bekuan yang lari ke otak. Di ventrikel ada <b>室颤</b>: tidak ada darah yang terpompa sama sekali, dan petugas langsung datang membawa alat kejut, <b>除颤</b>!"
],
// 7 血管
[
 "Keluar dari jantung, Eri naik mobil kecil di <b>jalan tol yang bisa melar</b>. Polisi lalu lintasnya bernama <b>阿弹</b>.",
 ["阿弹","我是<b>主动脉</b>,<b>弹性贮器血管</b>。心脏一下一下地射血,我先撑开,再慢慢回缩,让血<b>一直流</b>。","Aku aorta, pembuluh penampung elastis. Jantung memompa putus-putus; aku mengembang lalu menyusut pelan, jadi darah terus mengalir."],
 "Jalan tol bercabang menjadi jalan sedang ke tiap organ — <b>分配血管</b>. Lalu Eri sampai di gerbang sempit yang dijaga <b>阿阻</b>, berotot dan galak.",
 ["阿阻","我是<b>小动脉、微动脉</b>,<b>阻力血管</b>。外周阻力主要在我这儿!","Aku arteriol, pembuluh resistensi. Hambatan perifer terutama ada di sini!"],
 ["Eri","你把门关小一点点会怎样?","Kalau kamu menyempitkan gerbang sedikit saja, apa yang terjadi?"],
 "阿阻 menyempitkan gerbang jadi setengah lebarnya. Seketika antrean mobil memanjang luar biasa.",
 ["阿阻","阻力跟半径的 <b>4 次方</b>成反比:半径一半,阻力变成 <b>16 倍</b>!R = 8ηL/(πr⁴)。","Hambatan berbanding terbalik dengan jari-jari pangkat 4: setengah jari-jari, hambatan 16 kali! R = 8ηL/(πr⁴)."],
 ["阿弹","所以血流量 Q = ΔP/R。阿阻一紧张,血压就高,尤其是<b>舒张压</b>。","Jadi aliran Q = ΔP/R. Kalau 阿阻 tegang, tekanan darah naik, terutama diastolik."],
 "Lewat gerbang, Eri tiba di <b>pasar desa</b>. Jalannya sempit dan dindingnya tipis sekali. Di sini Eri menyerahkan balon oksigen dan menerima kantong CO₂ — inilah <b>交换血管</b> (kapiler).",
 "Pulangnya, semua jalan bermuara ke <b>danau besar yang tenang</b>, yaitu vena atau <b>容量血管</b>. Di danau itu tinggal <b>60–70%</b> dari seluruh penduduk Kota Darah."
],
// 8 血压
[
 "Di tengah kota berdiri <b>Menara Tekanan</b> dengan jarum ukur raksasa. Penjaga menaranya bernama <b>压压</b>.",
 ["压压","心室收缩时,针指到最高:<b>收缩压</b> 100~120 mmHg;心室舒张时,降到最低:<b>舒张压</b> 60~80。","Saat ventrikel berkontraksi, jarum menunjuk paling tinggi: sistolik 100–120 mmHg. Saat relaksasi, turun paling rendah: diastolik 60–80."],
 ["压压","两个相减是<b>脉压</b> 30~40。<b>平均动脉压</b>约 100,= 舒张压 + 1/3 脉压。","Selisihnya tekanan nadi 30–40. Tekanan arteri rata-rata ±100 = diastolik + 1/3 tekanan nadi."],
 "Eri ingin bereksperimen. Pertama ia mendorong <b>lebih banyak darah</b> sekali pompa, seperti saat olahraga.",
 ["压压","<b>每搏输出量↑</b> → 收缩压明显升高,脉压变大。","Isi sekuncup naik → sistolik naik jelas, tekanan nadi melebar."],
 "Lalu ia minta 阿阻 menyempitkan gerbang, dan minta jantung berdetak lebih cepat.",
 ["压压","<b>外周阻力↑</b> 或 <b>心率↑</b> → <b>舒张压</b>明显升高,脉压变小。原发性高血压就是这样!","Resistensi perifer naik atau denyut naik → diastolik naik jelas, tekanan nadi mengecil. Begitulah hipertensi primer!"],
 "Di sebelah menara duduk <b>老动脉爷爷</b>, pipa tua yang kaku dan bertongkat.",
 ["老动脉爷爷","我老了,不弹了。收缩压↑,舒张压↓,脉压特别大——老年人的<b>单纯收缩期高血压</b>。","Aku sudah tua, tidak lentur lagi. Sistolik naik, diastolik turun, tekanan nadi sangat lebar — hipertensi sistolik terisolasi pada lansia."],
 "Tiba-tiba ada kecelakaan: banyak darah hilang. Jarum menara jatuh drastis — <b>收缩压和舒张压都↓↓</b>.",
 "Di jalan pulang, darah harus naik dari kaki. Otot betis, <b>腿腿</b>, memeras vena seperti tube pasta gigi — itulah <b>pompa otot</b>. Napas, posisi tubuh, volume darah, dan kekuatan jantung juga ikut membantu darah pulang.",
 ["护士","我在右心房门口量<b>中心静脉压</b>:4~12 cmH₂O。太低是血不够,太高是心衰或者输液太多。","Aku mengukur tekanan vena sentral di depan atrium kanan: 4–12 cmH₂O. Terlalu rendah = kurang darah; terlalu tinggi = gagal jantung atau infus terlalu banyak."]
],
// 9 微循环 & 组织液
[
 "Eri tiba di desa kapiler. Ada tiga jalan: <b>jalan berliku</b> yang lambat tempat semua barang ditukar (迂回通路), <b>jalan pintas</b> supaya arus tetap jalan (直捷通路), dan <b>jalan tikus</b> langsung dari arteri ke vena untuk mengatur suhu (动-静脉短路).",
 ["村长","我们的小门<b>轮流开放</b>:少部分开,大部分关。","Gerbang kecil kami buka bergiliran: sedikit yang terbuka, kebanyakan tertutup."],
 "Hari ini desa mengadakan <b>lomba tarik tambang</b> memperebutkan tetesan air.",
 ["推队队长","我们<b>推水出去</b>!毛细血管血压:动脉端 <b>30</b>,静脉端 <b>12</b>;再加组织液胶体渗透压 <b>15</b>!","Kami mendorong air keluar! Tekanan darah kapiler: ujung arteri 30, ujung vena 12; ditambah tekanan koloid jaringan 15!"],
 ["白蛋白队长","我们<b>拉水回来</b>!血浆胶体渗透压 <b>25</b>,还有组织液静水压 <b>1</b>!","Kami menarik air kembali! Tekanan koloid plasma 25, ditambah tekanan hidrostatik jaringan 1!"],
 "Wasit menghitung di ujung arteri: (30 + 15) − (25 + 1) = <b>+19</b>. Tim dorong menang, dan air keluar ke jaringan. Di ujung vena: (12 + 15) − (25 + 1) = <b>+1</b>, hampir seri.",
 ["裁判","<b>有效滤过压</b> =(毛细血管血压 + 组织液胶渗压)−(血浆胶渗压 + 组织液静水压)。","Tekanan filtrasi efektif = (tekanan kapiler + koloid jaringan) − (koloid plasma + hidrostatik jaringan)."],
 "Selalu ada sisa air kira-kira 10% yang tidak kembali. Untung ada <b>小绿</b>, pipa limfe kecil yang membawa ember.",
 ["小绿","剩下的我用<b>淋巴</b>带回去,每天 2~4 升。","Sisanya kubawa pulang lewat limfe, 2–4 liter per hari."],
 "Tapi suatu hari desa kebanjiran — <b>水肿</b>! Wasit memeriksa penyebabnya: ① tim dorong terlalu kuat karena tekanan kapiler naik (gagal jantung); ② tim albumin terlalu lemah (sindrom nefrotik, sirosis, malnutrisi); ③ dinding bocor (radang, alergi, luka bakar); ④ ember 小绿 tersumbat (filariasis, pasca operasi kanker payudara).",
 ["Eri","四个原因:<b>推太强、拉太弱、墙漏了、淋巴堵了</b>!","Empat penyebab: dorongan terlalu kuat, tarikan terlalu lemah, dinding bocor, limfe tersumbat!"]
],
// 10 神经调节
[
 "Eri penasaran: siapa yang menyetir jantung? Ia masuk ke kokpit dan menemukan dua pedal.",
 ["司令","踩<b>油门</b>的是<b>心交感神经</b>:放去甲肾上腺素,作用 <b>β₁</b> 受体,心率、传导、收缩力都↑。","Yang menginjak gas adalah saraf simpatis jantung: melepas noradrenalin ke reseptor β₁, denyut, hantaran, dan kekuatan naik."],
 ["司令","踩<b>刹车</b>的是<b>心迷走神经</b>:放乙酰胆碱,作用 <b>M</b> 受体,全部↓。","Yang menginjak rem adalah saraf vagus jantung: melepas asetilkolin ke reseptor M, semuanya turun."],
 ["司令","血管那边,<b>交感缩血管神经</b>放 NA,作用 <b>α</b> 受体,让皮肤、内脏的血管变窄。","Untuk pembuluh, saraf simpatis vasokonstriktor melepas NA ke reseptor α, menyempitkan pembuluh kulit dan organ dalam."],
 "Di leher, tepat di percabangan arteri, duduk seorang penjaga dengan teropong: <b>窦哨兵</b> (sinus karotis). Temannya, <b>弓哨兵</b>, berjaga di lengkung aorta.",
 "Tiba-tiba tekanan darah melonjak! Dinding arteri teregang, dan kedua penjaga berteriak lewat kabel telepon.",
 ["窦哨兵","报告!血压太高!(我走<b>窦神经 → 舌咽神经</b>)","Lapor! Tekanan terlalu tinggi! (Lewat saraf sinus → saraf glosofaringeus)"],
 ["弓哨兵","我也报告!(我走<b>主动脉神经 → 迷走神经</b>)","Aku juga lapor! (Lewat saraf aorta → saraf vagus)"],
 "Pesan sampai di menara kontrol di batang otak bawah, <b>延髓心血管中枢</b>. 司令 langsung mengendurkan gas dan menginjak rem.",
 ["司令","心交感↓、心迷走↑、缩血管↓ → 心率↓、心输出量↓、外周阻力↓ → 血压回降!","Simpatis turun, vagus naik, vasokonstriktor turun → denyut, curah, dan resistensi turun → tekanan kembali normal!"],
 ["司令","这就是<b>减压反射</b>,最重要的血压调节反射:<b>负反馈、双向调节</b>,对快速变化最敏感。","Inilah refleks depresor, refleks pengatur tekanan terpenting: umpan balik negatif, dua arah, paling peka terhadap perubahan cepat."],
 "Di dekat para penjaga tinggal pula dua detektif kimia, <b>颈动脉体</b> dan <b>主动脉体</b>. Kalau O₂ turun, atau CO₂ dan H⁺ naik, mereka membuat napas lebih dalam dan cepat, dan tekanan darah naik."
],
// 11 体液调节
[
 "Selain kabel saraf, Kota Darah punya <b>kantor pos hormon</b>. Para kurir mengantar surat lewat aliran darah.",
 "Kurir pertama datang dari ginjal: <b>肾素</b> (renin), dikirim oleh sel jukstaglomerular. Ia memulai rantai estafet.",
 ["肾素","血管紧张素原 → <b>AT Ⅰ</b> → <b>AT Ⅱ</b>!AT Ⅱ 最厉害:强烈缩血管,叫醛固酮来,还让交感神经多放 NA。","Angiotensinogen → Ang Ⅰ → Ang Ⅱ! Ang Ⅱ paling hebat: menyempitkan pembuluh dengan kuat, memanggil aldosteron, dan membuat saraf simpatis melepas lebih banyak NA."],
 "Dari topi kecil di atas ginjal — medula adrenal — keluar dua kurir kembar.",
 ["E 哥哥","我是<b>肾上腺素</b>!我给心脏闪电:β₁ → 跳得快又有力。皮肤内脏的血管我用 α 收紧,骨骼肌和冠脉我用 β₂ 放松。","Aku adrenalin! Aku memberi jantung petir: β₁ → cepat dan kuat. Pembuluh kulit dan organ dalam kusempitkan lewat α; otot rangka dan koroner kulebarkan lewat β₂."],
 ["NA 弟弟","我是<b>去甲肾上腺素</b>,我主要用 α,几乎所有血管都收紧,收缩压、舒张压都升高!","Aku noradrenalin. Aku terutama memakai α, hampir semua pembuluh menyempit, sistolik dan diastolik naik!"],
 ["Eri","可是 NA 来了以后,心跳怎么反而慢了?","Tapi setelah NA datang, kenapa denyut jantung malah melambat?"],
 ["司令","因为血压太高,哨兵触发了<b>减压反射</b>!","Karena tekanan terlalu tinggi, para penjaga memicu refleks depresor!"],
 ["E 哥哥","所以医生说:<b>E 强心,NA 升压</b>。","Makanya dokter bilang: E untuk menguatkan jantung, NA untuk menaikkan tekanan."],
 "Dari otak datang kurir tetes air: <b>血管升压素</b> (ADH). Ia menyempitkan pembuluh dan menyuruh ginjal menyimpan air. Dinding pembuluh pun punya surat sendiri: <b>NO</b> untuk melebarkan, <b>内皮素</b> untuk menyempitkan.",
 "Terakhir, Eri melihat organ-organ mengatur dirinya sendiri (<b>自身调节</b>). Kalau sampah metabolisme menumpuk — O₂↓, CO₂↑, H⁺↑, K⁺↑, adenosin↑ — pembuluh melebar. Kalau pembuluh teregang, ia mengerut sendiri (miogenik), sehingga aliran ginjal stabil pada 80–180 mmHg dan aliran otak stabil pada 60–140 mmHg."
],
// 12 冠脉 & 脑
[
 "Petualangan terakhir Eri: dua jalan istimewa. Jalan pertama melingkari jantung seperti mahkota — <b>冠脉</b>, pembuluh koroner.",
 "Eri heran. Saat jantung meremas, jalan koroner ikut terjepit dan hampir tak ada darah yang lewat. Baru saat jantung beristirahat, jalan itu terbuka dan darah mengalir deras.",
 ["心脏","我是在<b>休息的时候吃饭</b>的:<b>冠脉灌流,舒张为主</b>!所以舒张期长短和舒张压高低很重要。","Aku makan saat beristirahat: perfusi koroner terutama saat diastol! Jadi panjang diastol dan tinggi tekanan diastolik sangat penting."],
 ["心脏","我每分钟吃 225 mL,只占心输出量 4~5%。决定我吃多少的,主要是我自己的<b>代谢</b>,特别是<b>腺苷</b>。","Aku makan 225 mL per menit, hanya 4–5% curah jantung. Yang menentukan porsiku terutama metabolismeku sendiri, khususnya adenosin."],
 "Ingat 快快 dari bagian 1? Kalau 快快 memotong waktu istirahat, jantung kelaparan. Kalau jalan koroner menyempit, dada terasa diperas 3–5 menit — <b>心绞痛</b>. Kalau jalan tertutup total, otot jantung mati — <b>心肌梗死</b>: nyeri lebih dari 30 menit dan ST elevasi.",
 "Jalan kedua menanjak ke istana di puncak bukit: <b>脑</b>, otak. Istana itu dikelilingi tembok berkilau, dan di gerbangnya ada penjaga yang memeriksa setiap tamu.",
 ["屏障守卫","这里是<b>血-脑屏障</b>:内皮紧密连接、星形胶质细胞、基膜,不让乱七八糟的东西进去。","Ini sawar darah-otak: sambungan rapat endotel, astrosit, dan membran basal. Barang sembarangan tidak boleh masuk."],
 ["脑大王","我每分钟要 750 mL 血,占 15%,可是我用掉全身 <b>20%</b> 的氧!断血 5~10 秒我就晕,5~6 分钟就坏了。","Aku butuh 750 mL darah per menit, 15% curah jantung, tapi aku memakai 20% oksigen tubuh! Darah berhenti 5–10 detik aku pingsan; 5–6 menit aku rusak."],
 ["脑大王","平均动脉压 60~140 之间,我的血流不变。<b>CO₂ 一多</b>,我的血管就扩张。","Selama MAP 60–140, aliran darahku tetap. Kalau CO₂ banyak, pembuluhku melebar."],
 "Eri menatap Kota Darah dari puncak bukit: rumah pompa yang berdetak, tol yang melar, gerbang 阿阻, desa kapiler, menara tekanan, para penjaga leher, dan kurir hormon. Semuanya bekerja sama supaya setiap sel mendapat darah.",
 ["Eri","第四章,我全部走完了!下一站——<b>呼吸</b>!","Bab 4 sudah kujelajahi semua! Perhentian berikutnya — pernapasan!"]
]
];
PAGES.forEach(function(p,i){ p.yuanju=p.story.map(function(s){return s[0]}); p.story=STORIES[i]; });
