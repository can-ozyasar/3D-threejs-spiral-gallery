"""
knowledge.py — Curated knowledge chunks for the RAG system.
Source of truth: owner's CV (2026-10-01) and portfolio updates (2026-10-08).
Each chunk has: id, section (display label), text (for embedding + retrieval).
"""

CHUNKS: list[dict] = [
    {
        "id": "identity",
        "section": "Kimlik / Identity",
        "text": (
            "Ad: Muhammed Can Özyaşar. "
            "Sakarya Üniversitesi Bilgisayar Mühendisliği 4. sınıf öğrencisi; yapay zekâ alanında gelişiyor. "
            "TÜBİTAK 2209-A proje yürütücüsü ve Morexim'de gönüllü yapay zekâ stajyeri. "
            "E-posta: can.ozyasarr@gmail.com. "
            "Web sitesi: canozyasar.dev. GitHub: github.com/can-ozyasar. "
            "LinkedIn: linkedin.com/in/muhammed-can-ozyasar. "
            "Konum: Sakarya / İzmir / İstanbul, Türkiye."
        ),
    },
    {
        "id": "summary",
        "section": "Profesyonel Özet / Summary",
        "text": (
            "Sakarya Üniversitesi Bilgisayar Mühendisliği 4. sınıf öğrencisi (GNO: 3,25/4,00). "
            "TÜBİTAK 2209-A kapsamında federe öğrenme tabanlı tıbbi görüntü sınıflandırma projesini yürütüyor. "
            "TÜBİTAK 2247-C STAR araştırmasını Şubat–Ağustos 2026 arasında tamamladı; lityum-iyon batarya SoH/SoC tahmini üzerine çalıştı. "
            "ProSicht Ar-Ge stajında Gaussian Splatting ile mobil videodan 3B yeniden oluşturma üzerine çalıştı. "
            "Şu anda Morexim'de dış ticaret platformunun yapay zekâ tarafında ekipçe proje geliştiriyor. "
            "RAG mimarisi ve federe öğrenme pipeline'larında uygulamalı deneyim. "
            "Obsidian tabanlı araştırma sistemiyle güncel YZ/ML makalelerini takip ediyor, bulgularını GitHub'da paylaşıyor. "
            "Bilgisayarlı görü, federe öğrenme, zaman serileri ve üretken yapay zekâ alanlarında gelişiyor."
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
            "Turkcell Global Bilgi — Bilgi Teknolojileri Stajyeri (Yaz 2025). "
            "Active Directory ve VMware Horizon üzerinden 500'den fazla kullanıcıya yönelik servis masası süreçlerine destek verdi. "
            "Power BI raporlaması ve RPA süreçlerinde görev aldı."
        ),
    },
    {
        "id": "proj_fedlearn",
        "section": "Proje: TÜBİTAK 2209-A Federe Öğrenme",
        "text": (
            "Proje: TÜBİTAK 2209-A Federe Öğrenme — Cilt Lezyon Sınıflandırma. "
            "Durum: Aktif, TÜBİTAK destekli araştırma. Rol: Proje Yürütücüsü. "
            "Açıklama: Federated Learning sistemi, HAM10000 cilt lezyon veri seti üzerinde "
            "hasta verilerini merkezi sunucuya göndermeden ResNet-18 eğitiyor. "
            "FedAvg toplama algoritması. "
            "İki sınıflı güncel deneylerde doğruluk: %84. "
            "Teknolojiler: Python, PyTorch, ResNet-18, FedAvg, HAM10000. "
            "GitHub: github.com/can-ozyasar/federe_proje"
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
            "Proje: YZ Destekli Portföy — RAG Tabanlı Akıllı Asistan. "
            "Durum: Canlı üretimde, canozyasar.dev adresinde erişilebilir. "
            "RAG Pipeline: portföy ve belge içeriği üzerinde anlamsal arama için Qdrant vektör veritabanı kullanan "
            "üretim kalitesinde Retrieval-Augmented Generation sistemi. "
            "LLM Entegrasyonu: Google Gemini API ile sistem-komut mühendisliği ve çok turlu bağlam yönetimi. "
            "Halüsinasyon oranı saf LLM yaklaşımına kıyasla anlamlı düzeyde azaltıldı. "
            "Mimari: .NET 8 Web API + Next.js. "
            "Teknolojiler: Python, .NET Core 8, Next.js, Google Gemini API, Qdrant, RAG, Tailwind CSS."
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
        "id": "proj_vocab",
        "section": "Proje: Vocabulary Cards",
        "text": (
            "Proje: Vocabulary Cards — Aralıklı Tekrar Platformu. "
            "Durum: Tamamlandı. Backend + ML-Ready Altyapı. "
            "Algoritma Tasarımı: SM-2 Aralıklı Tekrar algoritması ve Ebbinghaus Unutma Eğrisi parametreleri "
            "kullanılarak kullanıcı başına dinamik zorluk tahmini yapan .NET 8 Web API. "
            "ML Veri Altyapısı: Kullanıcı etkileşim dizilerini (yanıt süresi, doğruluk skoru, tekrar aralığı) "
            "yapılandırılmış formatta kaydeden olay günlüğü alt sistemi. "
            "Teknolojiler: .NET 8 Web API, Entity Framework Core, React (Vite), TypeScript, Tailwind CSS. "
            "GitHub: github.com/can-ozyasar/ingilizce-Kelime-kartlari-Web-Uygulamasi"
        ),
    },
    {
        "id": "proj_hayalperest",
        "section": "Proje: Hayalperest Hikayeler",
        "text": (
            "Proje: Hayalperest Hikayeler — Üretken YZ Platformu. "
            "Durum: Tamamlandı. BTK Hackathon projesi. "
            "Açıklama: Hackathon kısıtlamaları içinde çocuk dostu içerik filtreleme ve prompt optimizasyonuyla "
            "Google Gemini API entegrasyonunu içeren üretken YZ web uygulaması. "
            "Teknolojiler: Node.js, Google Gemini API, REST API. "
            "GitHub: github.com/can-ozyasar/BTK_Hackathon"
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
        "id": "proj_sporsalonu",
        "section": "Proje: Spor Salonu Yönetim Sistemi",
        "text": (
            "Proje: Spor Salonu Yönetim ve Randevu Sistemi. "
            "Durum: Tamamlandı. Web Programlama Projesi. "
            "Açıklama: Spor merkezlerinin üye takibi, abonelik ve randevu süreçlerini dijitalleştiren "
            "kapsamlı backend projesi. "
            "Backend: ASP.NET Core MVC, N-Tier Architecture (Katmanlı Mimari). "
            "Veritabanı: PostgreSQL ve Entity Framework Core (Code-First). "
            "Özellikler: Rol yönetimi (Identity), dinamik randevu, raporlama arayüzleri. "
            "Teknolojiler: ASP.NET Core, PostgreSQL, N-Tier Architecture, Entity Framework. "
            "GitHub: github.com/can-ozyasar/SporSalonu"
        ),
    },
    {
        "id": "skills",
        "section": "Teknik Beceriler",
        "text": (
            "YZ/ML Çerçeveleri: PyTorch, scikit-learn, TensorFlow (temel), Hugging Face Transformers. "
            "ML Teknikleri: Derin Öğrenme (CNN/ResNet-18, LSTM), Federe Öğrenme (FedAvg), Random Forest, "
            "Zaman Serisi Analizi, Hiperparametre Optimizasyonu, Transfer Learning. "
            "LLM/GenAI: RAG (Retrieval-Augmented Generation), Prompt Mühendisliği, Embedding Tabanlı Arama, "
            "Google Gemini API, OpenAI API. "
            "Vektör Veritabanı: Qdrant. "
            "Veri ve Analiz: NumPy, Pandas, Matplotlib, Kayan Pencere Özellik Çıkarımı. "
            "Programlama Dilleri: Python (birincil), C#, Java, TypeScript, SQL. "
            "ML Altyapısı: Git, GitHub, Docker (temel), Jupyter Notebook, Postman. "
            "Backend: ASP.NET Core (.NET 8), Spring Boot, REST API, Node.js, FastAPI. "
            "Yabancı Dil: İngilizce B1."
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
            "SAÜ Synapse — TEKNOFEST Sağlıkta Yapay Zekâ, takım kaptanı ve ML mimarı (2026). "
            "Diyarbakır finaline ulaşıldı; derece alınmadı. "
            "Sakarya Üniversitesi İleri Sistemler ve Proje Geliştirme Kulübünde gönüllü proje organizasyon "
            "başkan yardımcısı; etkinlikleri planlayıp düzenleyen ana ekipte görev alıyor. "
            "DERSDEM gönüllüsü; öğrenci eşleştirmeleri ve kayıt doğrulamasına destek veriyor. "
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
            "Morexim — gönüllü yapay zekâ stajyeri (2026, halen devam ediyor). "
            "Dış ticaret platformu niteliğindeki bir projede yapay zekâ tarafında ekip üyesi. "
            "Ekipçe ürün geliştirme, ortak karar, geri bildirim ve iş devri deneyimi kazanıyor."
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
            "Mert Karakoç — CEO/Kurucu, MTK Uzay ve Savunma A.Ş."
        ),
    },
]
