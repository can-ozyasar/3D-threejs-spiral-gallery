"""
knowledge.py — Curated knowledge chunks for the RAG system.
Source of truth: owner's CV (2026 edition, December 2026) and project notes.
Each chunk has: id, section (display label), text (for embedding + retrieval).
"""

CHUNKS: list[dict] = [
    {
        "id": "identity",
        "section": "Kimlik / Identity",
        "text": (
            "Ad: Muhammed Can Özyaşar. "
            "Sakarya Üniversitesi Bilgisayar Mühendisliği 4. sınıf öğrencisi; AI/ML ve derin öğrenme alanında aday mühendislik ve junior pozisyonları hedefliyor. "
            "TUSAŞ LIFT UP veri mühendisliği ekip üyesi, TÜBİTAK 2209-A proje yürütücüsü; Morexim ve ProSicht stajlarını tamamladı. "
            "E-posta: can.ozyasarr@gmail.com. "
            "Web sitesi: canozyasar.dev. GitHub: github.com/can-ozyasar. "
            "LinkedIn: linkedin.com/in/muhammed-can-ozyasar. "
            "Konum: Sakarya / İzmir / İstanbul, Türkiye. "
        ),
    },
    {
        "id": "summary",
        "section": "Profesyonel Özet / Summary",
        "text": (
            "Sakarya Üniversitesi Bilgisayar Mühendisliği 4. sınıf öğrencisi (GNO: 3,25/4,00). "
            "LLM fine-tuning/distillation (DoRA, QLoRA, vLLM), 3D bilgisayarlı görü, büyük ölçekli veri pipeline'ları ve tablosal/zaman serisi ML sistemleri geliştirdi. "
            "TUSAŞ LIFT UP (Ekim 2026–devam), Morexim (Ekim–Aralık 2026), ProSicht Ar-Ge (Temmuz–Ağustos 2026) ve TÜBİTAK 2247-C STAR (Şubat–Ağustos 2026) deneyimleri var. "
            "TEKNOFEST Sağlıkta YZ finalisti (92 puan, 33 finalist takım arasında), Endüstriyel LLaMA projesiyle hackathon 2.'si, DataLeague Hackathonu 2.'si, Marmara Üniversitesi 24 Saatlik YZ Hackathonu 3.'sü (Burun3D) ve GFAST son 10 finalisti. "
            "TÜBİTAK 2209-A kapsamında federe öğrenme tabanlı tıbbi görüntü sınıflandırma projesini yürütüyor. "
            "Obsidian tabanlı araştırma sistemiyle güncel YZ/ML makalelerini takip ediyor, bulgularını GitHub'da paylaşıyor. "
        ),
    },
    {
        "id": "exp_star",
        "section": "Deneyim: TÜBİTAK 2247-C STAR",
        "text": (
            "TÜBİTAK 2247-C STAR Programı — Öğrenci Araştırmacı (Şubat–Ağustos 2026; tamamlandı). "
            "SoH/SoC Tahmin Modelleri: Lityum-iyon batarya sağlık durumu (SoH) ve şarj durumu (SoC) tahmini için "
            "Random Forest ve LSTM regresyon modelleri geliştirildi. Büyük ölçekli zaman serisi verisi üzerinde "
            "kayan pencere (sliding window) özellik çıkarımı ve Bayesian hiperparametre optimizasyonu uygulandı. "
            "Teknik ilerleme raporları ve literatür taraması da yürüttü."
        ),
    },
    {
        "id": "exp_2209a",
        "section": "Deneyim: TÜBİTAK 2209-A",
        "text": (
            "TÜBİTAK 2209-A Üniversite Öğrencileri Araştırma Projeleri — Proje Yürütücüsü (2025 – devam ediyor). "
            "Federe Öğrenme Sistemi: Hasta verilerini merkezi sunucuya göndermeden HAM10000 veri kümesiyle "
            "ResNet-18 tabanlı cilt lezyon sınıflandırıcı eğitmek için FedAvg algoritması uygulandı. "
            "Gizlilik Tasarımı: Hasta verilerini merkezileştirmeden model güncellemelerini toplama yaklaşımı. "
            "Mevcut Metrikler: İki sınıflı güncel deneylerde %84 doğruluk. "
            "Teknolojiler: Python, PyTorch, ResNet-18, FedAvg, HAM10000."
        ),
    },
    {
        "id": "exp_turkcell",
        "section": "Deneyim: Turkcell Global Bilgi",
        "text": (
            "Turkcell Global Bilgi — BT Stajyeri (Haziran–Temmuz 2025). "
            "200+ bilgisayarın imaj/IP/VLAN yapılandırmasını, Active Directory ve VMware Horizon üzerinde 500+ erişim işlemini yürüttü ve yönetici Power BI panosu hazırladı. "
        ),
    },
    {
        "id": "proj_fedlearn",
        "section": "Proje: TÜBİTAK 2209-A Federe Öğrenme",
        "text": (
            "Proje: TÜBİTAK 2209-A Federe Öğrenme — Cilt Lezyon Sınıflandırma. Durum: aktif, TÜBİTAK destekli araştırma. Rol: Proje Yürütücüsü. "
            "Federated Learning sistemi, HAM10000 üzerinde hasta verilerini merkezi sunucuya göndermeden ResNet-18 eğitiyor (FedAvg). "
            "İki sınıflı güncel deneylerde %84 doğruluk ve 0,85 F1; klinik bir iddia değildir. "
            "Teknolojiler: Python, PyTorch, ResNet-18, FedAvg, HAM10000. "
            "GitHub: github.com/can-ozyasar/federe_proje "
        ),
    },
    {
        "id": "proj_industrial",
        "section": "Proje: Endüstriyel İstihbarat Sistemi",
        "text": (
            "Proje: Endüstriyel İstihbarat Sistemi — RSS + LLaMA3 + Graf. "
            "Durum: Tamamlandı, sektörel YZ ürünü. "
            "Problem: Fabrika taşıma hizmetleri veren şirketin iş fırsatlarını manuel takip etmesi verimsizdi. "
            "Çözüm: Kamuya açık kaynaklardan hangi fabrikanın taşınacağını, kapandığını veya genişlediğini "
            "otomatik tespit eden RSS + LLM pipeline. "
            "Pipeline: RSS → anahtar kelime filtresi (fabrika, taşınma, kapasite) → LLaMA3 yapılandırılmış çıktı → Obsidian graf. "
            "Her tespite taşınma olasılığı skoru atanıyor. "
            "Teknolojiler: Python, LLaMA3 (Ollama), RSS Parser, Obsidian Graf."
        ),
    },
    {
        "id": "proj_rag",
        "section": "Proje: RAG Portföy Asistanı",
        "text": (
            "Proje: RAG Portföy Asistanı (AXIOM) — bu sitedeki canlı sohbet asistanı. "
            "Durum: canlı üretimde, canozyasar.dev adresinde erişilebilir. "
            "Mimari: portföy ve proje içeriği üzerinde anlamsal arama için Qdrant vektör veritabanı ve Gemini embedding'leri; FastAPI backend; hız sınırlama, prompt injection savunması ve stateless izolasyon. "
            "Teknolojiler: Python, FastAPI, Qdrant, Google Gemini API, JavaScript. "
        ),
    },
    {
        "id": "proj_teklifakis",
        "section": "Proje: TeklifAkış",
        "text": (
            "Proje: TeklifAkış — KOBİ Teklif Yönetim Sistemi. "
            "Durum: TÜBİTAK 1812 başvurusu son değerlendirme aşamasına ulaştı, destek kazanmadı; MVP çalışması sürüyor. "
            "Problem: KOBİ'lerin ihale ve teklif süreçleri; manuel takip eksikliği nedeniyle hata ve gecikmeye açık. "
            "OCR + LLM Entegrasyonu: Teklif PDF'leri ve taranan belgeler OCR katmanından geçirilmekte; "
            "ham metin LLM'e aktarılarak kritik alanlar yapılandırılmış formatta çıkarılmaktadır. "
            "Manuel veri girişi süreci ortadan kaldırılmaktadır. "
            "Müşteri keşfi ve MVP iterasyonları yürütüldü. "
            "Teknolojiler: Python, OCR (Tesseract/Azure OCR), LLM (Yapılandırılmış Çıktı), REST API."
        ),
    },
    {
        "id": "proj_bsm",
        "section": "Proje: BSM Batarya Yönetim Sistemi",
        "text": (
            "Proje: BSM Batarya Yönetim Sistemi — Lityum-iyon SoH/SoC Tahmin. "
            "Durum: TÜBİTAK 2247-C STAR kapsamında Şubat–Ağustos 2026 arasında yürütüldü. "
            "Açıklama: Lityum-iyon batarya sağlık durumu (SoH) ve şarj durumu (SoC) tahmini için "
            "Random Forest ve LSTM regresyon modelleri. "
            "Kayan pencere özellik çıkarımı, Bayesian hiperparametre optimizasyonu uygulandı. "
            "Teknolojiler: Python, scikit-learn, PyTorch, LSTM, Random Forest."
        ),
    },
    {
        "id": "proj_eristem",
        "section": "Proje: ErişSTEM",
        "text": (
            "Proje: ErişSTEM — Erişilebilir Yapay Zekâ Tarih Koçu ve Öğrenme Platformu (LLM post-training, distillation ve RAG). Durum: 2026'dan beri devam ediyor. "
            "Görme engelli ve YKS/AYT öğrencileri için MEB kaynaklarına bağlı Sokratik tarih koçu. "
            "120 sorudan sıfır sızıntılı 720 çok turlu diyalog üretildi (564/108/108 izole closed_test, zero train-serve skew); Qwen3-14B, A100 40GB üzerinde tam BF16 DoRA+rsLoRA ile eğitildi (130,5M parametre, eval_loss 0,94 → 0,73). "
            "vLLM FP8 + Prefix Caching (L4) ile çok turlu TTFT p50 812,7 → 676,2 ms (1,20×). "
            "4-bit QLoRA 14B öğretmenden (570 hedef) Qwen3-4B'ye sequence-level distillation (~45 MB LoRA): Sokratik uyum %1,39 → %97,92, VRAM %71 azaldı (10,58 → 3,03 GB), TTFT 2,09× düştü. SocraGate + Self-Repair ile 108 kilitli testte uyum %84,26 → %90,74 (0/108 çökme). "
            "2.990 chunk'ta Qwen3-Embedding-4B ile Recall@3 0,5309 → 0,7284 (BGE-M3: 0,6173). "
            "Yerel Piper TTS (486 WAV, cache p95=11,7 ms), Türkçe Braille (Liblouis), çevrimdışı Vosk sesli komut; 314 API + 15 Web/E2E testli 7 servisli platform. "
            "Teknolojiler: Python, PyTorch, PEFT, vLLM, FastAPI, React/TS, Electron, Docker Compose. "
            "Dürüst sınırlar: On-Policy SimPO aşaması henüz kilitli testte karşılaştırılmadı; görme engelli kullanıcılarla saha çalışması tamamlanmadı. "
        ),
    },
    {
        "id": "proj_burun3d",
        "section": "Proje: Burun3D",
        "text": (
            "Proje: Burun3D — 3D Kafa Rekonstrüksiyonu ve Rinoplasti Simülasyonu. Derece: Marmara Üniversitesi 24 Saatlik YZ Hackathonu 3.'lüğü (Aralık 2026). Rol: ekip lideri ve mimari. "
            "Tesla T4 (15 GB) üzerinde VGGT-1B, Pixel3DMM, RetinaFace/FaRL ve pycolmap TopBA (0,2968 px) bileşenlerini sıcak tutan kalıcı GPU worker ile üretim süresi 129,1 sn → 40,1–58,0 sn (<14,5 GB VRAM). "
            "Difüzyon/GAN kullanmadan fotoğraflardan 2048×2048 multi-view texture baking; FLAME (5.023 vertex) üzerinde 3D harmonik difüzyonla UV seam hatası 27,5 → 0,89 (%96,8), GLB export 9,3 → 0,72 sn. "
            "İris/IPD metrik kalibrasyonlu, tarayıcıda 60 FPS WebGL/Three.js deformasyon motoru (12 araç, 6 klinik ölçüm), KVKK tek tıkla veri imha, 62/62 otomatik test (11 pytest + 51 Vitest). "
            "Teknolojiler: Python, PyTorch, CUDA, VGGT-1B, Pixel3DMM, FLAME 2023, pycolmap, FastAPI, React, Three.js. "
            "GitHub: github.com/can-ozyasar/Marmara_Hackathon_3dfacemodel "
        ),
    },
    {
        "id": "proj_morexim_b2b",
        "section": "Proje: Morexim B2B Pipeline",
        "text": (
            "Proje: Morexim — Avrupa B2B Alıcı Verisi Toplama, Zenginleştirme ve Doğrulama Pipeline'ı (Ekim–Aralık 2026). "
            "14,7M ham sicil kaydından süzülen 1,64M şirket (105 ülke/kaynak) hiçbir satır silinmeden kurallara dayalı motorla sınıflandırıldı; 8 hedef sektörde 262.715 firma önceliklendirildi. "
            "Hedef sektörde iletişimli firma sayısı 7.052 (%2,7) → 84.972 (%32,3), yaklaşık 12×; güçlü/kanıtlı firma 67.244; toplam 427.150 tekil kanal. "
            "Kalite: %98,1 canlı sayfa tutarlılığı, 47.664 alan adında %99,2 MX, 142.165 telefonda %100 E.164 uyumu; DNS zaman aşımı ve vergi/ajans numarası gibi sessiz hatalar ölçümle yakalanıp düzeltildi. "
            "15.683 muhatap kişi KVKK/GDPR izolasyonuyla ayrıldı; 513+ otomatik testli, SHA-256 manifestli teslim paketleri üretildi. "
            "Teknolojiler: Python, DuckDB, SQLite (WAL), Pandas, Parquet, pytest. "
        ),
    },
    {
        "id": "proj_teknofest",
        "section": "Proje: TEKNOFEST Genetik Varyant Sınıflandırma",
        "text": (
            "Proje: Genetik Varyant Sınıflandırma Pipeline'ı — TEKNOFEST Sağlıkta YZ finalisti, 92 puan (2026). Rol: SAÜ Synapse takım kaptanı. "
            "4 gen panelinde (MASTER, KANSER, CFTR, PAH) 394 feature'lı Patojenik/Benign ML pipeline; CatBoost, XGBoost, LightGBM ve RF Optuna ile optimize edildi, ensemble/stacking ile panel bazında en iyi model seçildi. "
            "~%20 sınıf dengesizliği class weighting ile yönetildi; Nested CV panel ortalaması F1 0,56 → 0,68. 33 finalist takım arasında Diyarbakır finaline ulaşıldı; derece alınmadı. "
        ),
    },
    {
        "id": "skills",
        "section": "Teknik Beceriler",
        "text": (
            "ML & Deep Learning: PyTorch, TensorFlow, scikit-learn, CatBoost/XGBoost/LightGBM, Random Forest, ResNet-18, LSTM, Federated Learning, Optuna, Nested CV. "
            "LLM & GenAI Systems: PEFT (DoRA/rsLoRA/QLoRA), Knowledge Distillation, vLLM (FP8/Prefix Cache), RAG, Embeddings, Qdrant, LLM-as-a-Judge, Piper TTS. "
            "Computer Vision & 3D: 3D Reconstruction, Gaussian Splatting, VGGT-1B, Pixel3DMM, FLAME, pycolmap, OpenCV, MediaPipe, RetinaFace/FaRL, Three.js/WebGL. "
            "Data Eng. & Backend: Python, SQL, DuckDB, SQLite (WAL), Pandas, NumPy, Parquet, FastAPI, Docker Compose, CUDA, Git, Linux, Pytest, Vitest, Power BI, VBA. "
            "Diğer: TypeScript, React, Electron, C++, C#, Java, Firebase. "
            "Yabancı Dil: İngilizce B1+ (Hayırlı Sabancı destekli Berlitz bursiyeri). "
        ),
    },
    {
        "id": "education",
        "section": "Eğitim ve Sertifikalar",
        "text": (
            "Sakarya Üniversitesi — Bilgisayar Mühendisliği Lisans (Eylül 2023 – devam ediyor). "
            "GNO: 3,25/4,00. 1 Yüksek Onur Belgesi, 4 Onur Belgesi. "
            "Devam Eden Programlar: YÖK Yapay Zeka Akademisi (İTÜ, ODTÜ, Boğaziçi, YÖK); "
            "Milli Teknoloji Akademisi — YZ Uzmanlık Programı; "
            "HepsiBurada × SistersLab — Girişimcilik ve Mühendislik Programı. "
            "Sertifikalar: Python ile Makine Öğrenmesi (Prof. Dr. Şadi Evren Şeker); "
            "Veri Bilimi ve ML Python A-Z (Vahit Keskin/Miuul); "
            "Java ve Spring Boot Backend (Enes Bayram); "
            "Prompt Mühendisliği ve YZ Araçları."
        ),
    },
    {
        "id": "activities",
        "section": "Ekstra Faaliyetler ve Liderlik",
        "text": (
            "SAÜ Synapse — TEKNOFEST Sağlıkta Yapay Zekâ, takım kaptanı (2026). "
            "92 puanla 33 finalist takım arasında Diyarbakır finaline ulaşıldı; derece alınmadı. "
            "SAÜ İleri Sistemler Topluluğu Sponsorluk Başkanı (Eylül 2026 – devam): ekibi ve firma görüşmelerini yönetiyor; 2 etkinlik ve 2 sponsorluk anlaşması gerçekleşti. "
            "DERSDEM Vakfı başvuru destek gönüllüsü (Eylül 2026 – devam): 70+ başvuruda belge doğrulama, aday yönlendirme ve onay sürecini yürütüyor. "
            "SATSO Teknokent Füzyon Kuluçka — GFAST Programı, Girişimci/StarTex Finalisti (2025-2026). "
            "3 aylık girişimcilik programını tamamladı; EnerjİZeka projesiyle son 10 takım arasına girdi. "
            "TÜBİTAK 1812 başvurusu son değerlendirme aşamasına ulaştı; destek kazanmadı. "
            "TeklifAkış: KOBİ süreç yönetimi odaklı yazılım ürünü geliştirme. "
            "TOG Vakfı (Sakarya) — Proje Koordinatörü (2025–). "
            "'Benimle, Cumhuriyetle' projesi: paydaş iletişimi ve proje yönetimi. "
            "Sürekli Öğrenme: Obsidian graf yapısıyla güncel YZ/ML makaleleri (arXiv, Papers With Code) "
            "düzenli olarak incelenmekte; öğrenimlerin pratik uygulama senaryoları GitHub'da yayımlanmaktadır. "
            "Obsidian Vault: github.com/can-ozyasar/MY_Paper_Library. "
            "Kamp için farklı illere gidiyor; bazen çadır kuruyor, bazen Tiny House'da kalıyor. "
            "Arkadaşlarıyla da tek başına da doğada vakit geçirmekten keyif alıyor."
        ),
    },
    {
        "id": "exp_morexim",
        "section": "Deneyim: Morexim",
        "text": (
            "Morexim — Veri ve Yapay Zekâ Stajyeri (Ekim–Aralık 2026, 3 ay). "
            "14,7M Avrupa sicil kaydından süzülen 1,64M şirket için DuckDB/Python sınıflandırma ve çok kaynaklı (11 sicil, TED, ~21M Overture, Wikidata, Serper) enrichment pipeline'ı kurdu; 262.715 hedef firmada iletişim kapsamını %2,7'den %32,3'e (~12×; toplam 427.150 kanal) çıkardı. "
            "Sayfa içi kimlik kanıtı, DNS/MX ve E.164 doğrulamasıyla %98,1 canlı sayfa tutarlılığı, %99,2 MX ve %100 telefon uyumu sağladı; 200 sitede LLM-as-a-Judge (Claude Haiku) benchmark'ında %96,2 doğruluk ve 0 yanlış pozitif ölçtü, üretimde deterministik kuralları korudu. "
            "45.754 doğrulanmış siteden KVKK/GDPR izolasyonuyla 15.683 muhatap kişi çıkardı (%99,3 sadakat); 513+ testli, SHA-256 doğrulamalı üretim paketleri (66.368 firma / 118.530 kanal) teslim etti. "
            "Proje lideri: Mahdi Shahrouei. "
        ),
    },
    {
        "id": "exp_tusas",
        "section": "Deneyim: TUSAŞ LIFT UP",
        "text": (
            "TUSAŞ LIFT UP Projesi — Veri Mühendisliği Ekip Üyesi (Ekim 2026 – devam ediyor). "
            "Savunma sanayi otoklav kürleme verilerini (CSV/Excel) işleyip sıcaklık, hız ve süre şartname limitlerini otomatik denetleyen Excel VBA aracı geliştiriyor. "
            "Büyük veri akışlarında bellek optimizasyonu ve yüksek güvenlikli ortamlarda çalışacak yerel yapay zekâ modülleri üzerine çalışıyor."
        ),
    },
    {
        "id": "exp_prosicht",
        "section": "Deneyim: ProSicht",
        "text": (
            "ProSicht Ar-Ge stajyeri (Temmuz–Ağustos 2026). Mobil videodan Gaussian Splatting ile "
            "3B sahne yeniden oluşturma; yangın tespiti ve simülasyon kullanım senaryosu."
        ),
    },
    {
        "id": "references",
        "section": "Referanslar",
        "text": (
            "Referanslar (talep üzerine): "
            "Volkan Salgar — BT Bölge Müdürü, Turkcell Global Bilgi. "
            "Sancar Suten — BT Servis Masası Takım Lideri, Turkcell Global Bilgi. "
            "Mert Karakoç — CEO/Kurucu, MTK Uzay ve Savunma A.Ş. "
            "Mahdi Shahrouei — Proje Lideri, Morexim."
        ),
    },
]
