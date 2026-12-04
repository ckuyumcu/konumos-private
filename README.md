# Konumos Private

[English comparison workspace](https://ckuyumcu.github.io/konumos-private/commercial/workspace.html) · [Sample scorecard and commercial pilots](https://ckuyumcu.github.io/konumos-private/commercial/)

Use seven existing AI workflows to compare answers. The English web workspace keeps your prompt and replies in tab memory. The original Turkish edition below also supports an optional browser extension.

A free local workspace for comparing answers from AI accounts you already use. No API keys, backend, analytics, or signup. Open **index.html** in a current browser. The interface is in Turkish. Optional Chrome/Edge extension for sending a question into an empty editor and bringing selected text back. The user reviews and submits each question in the provider's interface.

[Canlı uygulamayı aç / Open the app](https://ckuyumcu.github.io/konumos-private/) · [Download Beta 1](https://github.com/ckuyumcu/konumos-private/archive/refs/tags/v0.1.0-beta.1.zip) · [2030 değerlendirmesi ve model görüşleri](ROADMAP-2030.md)

## Hemen dene

1. İndirilen ZIP’i klasöre çıkar ve içindeki **index.html** dosyasını aç. Sorunu bir kere yaz ve bir araç seç.
2. Açık hesabında yeni bir sohbet aç. Ekranda belirtilen resmi geçici modu kendin doğrula. Kimi için normal oturum seçeneği ayrıca işaretlenir.
3. **Soruyu kopyala** ile soruyu al. Kullandığın web veya masaüstü uygulamasına yapıştır, incele ve gönder.
4. Yanıtı seçip kopyala. Masada ilgili sağlayıcıyı seç, yanıt alanına yapıştır ve **Yanıtı karşılaştırmaya ekle**. Diğer sağlayıcıları aynı soruyla deneyebilirsin. İlk aktarım soruyu kilitler.
5. **Oturumu bitir** veya sayfayı kapat. Masada tutulan metinler bırakılır. Sistem panosunun, açık sağlayıcı sohbetinin ve terminalin kendi yaşam döngüsü vardır. Kişisel metni panoya taşımadan çalışmak için desteklenen tarayıcılarda sağ tık yolunu kullan.

## Sağ tıkla aktarım

Chrome veya Edge’de uzantı yönetiminde **Geliştirici modu → Paketlenmemiş öğe yükle** ile bu klasörü seç. Konumos simgesine tıklayıp tek bir masa aç. İlgili sağlayıcıda oturum türünü gözle kontrol ettikten sonra masada **Sekmede aktarımı hazırla** düğmesine bas. Resmi sekmede boş mesaj kutusuna tıkla ve sağ tıklayarak **Konumos · soruyu yerleştir** seç. Soru görünür, gönderme tuşuna sen basarsın. Aynı sekmedeki yanıtı seç, **Konumos · seçili yanıtı masaya al** seçeneğini kullan. Başka bir sohbet için yeniden hazırla. Yeşil OK son aktarımın durumudur. Soru işaretinde açık masayı, seçili sağlayıcıyı ve boş düzenleme alanını kontrol et. Elle aktarım her zaman kullanılabilir. Chrome Web Store veya Edge Add-ons yayını henüz yok.

## Araçlar ve kayıt kapsamı

| Araç | Kullanım | Gönderimden önce kontrol |
|---|---|---|
| Codex | Aşağıdaki CLI başlatıcısı, yanıtı elle masaya alma | Yeni geçici görev, boş klasör, salt okunur. Normal masaüstü sohbeti ayrı. [Codex](https://developers.openai.com/codex/noninteractive) |
| Claude | claude.ai veya uygulama | Proje dışında Incognito. Sağlayıcı/kurum saklama kuralları geçerlidir. [Claude](https://support.claude.com/en/articles/12260368-use-incognito-chats) |
| Gemini | Gemini Apps | Desteklenen kişisel hesapta Geçici sohbet. Google geçici içeriği 72 saat tutabildiğini bildirir. [Google](https://support.google.com/gemini/answer/13594961) |
| Grok | grok.com | Private Chat. Olağan 30 günlük silme süresinin güvenlik/hukuk istisnaları vardır. [Grok](https://x.ai/legal/privacy-policy) |
| Perplexity | perplexity.ai | Yeni bir Incognito oturumu açıp ekrandaki göstergeyi kontrol edin. [Perplexity](https://www.perplexity.ai/) |
| ChatGPT | chatgpt.com veya uygulama | Geçici Sohbet. Sağlayıcı güvenlik için 30 güne kadar kopya tutabilir. [OpenAI](https://help.openai.com/en/articles/8914046-temporary-chat-in-chatgpt) |
| Kimi | Kimi uygulaması veya web | Normal hesapla aktarım çalışır. Geçmişsiz yerleşik mod doğrulanmadığı için Kimi bu kategoride sayılmaz. [Kimi Code oturumları](https://moonshotai.github.io/kimi-code/en/guides/sessions.html) |

### Codex başlatıcısı

Windows üzerinde bu klasörde terminal aç ve **py -3 codex_private.py** çalıştır. macOS/Linux için **python3 codex_private.py** kullan. Python 3 ve güncel, giriş yapılmış Codex CLI gerekir. Soruyu terminalde başlayan programa yapıştır. Sonraki satıra **/gonder** yaz. Her çalıştırma ayrı bir görevdir. Çıktıyı kopyalayıp masada Codex kartına al. Başlatıcı soruyu standart girdiden iletir. Kullanıcı ayarı yüklenmez, kuruluş politikaları geçerlidir. Terminal kaydı ve hizmet sağlayıcı politikaları kapsam dışında kalır.

## Gizlilik ve kapsam

Kullanıcı soru ve cevapları tek tek taşır. Konumos sağlayıcının hesabını, çerezini veya parolasını okumaz. Konumos kaynaklarında sohbet veritabanı, ağ istemcisi ve izleme kodu yoktur. Uzantı yalnız kullanıcı sağ tıkladığında desteklenen resmi alan adında üst sayfayla etkileşir. Form göndermez, arka planda cevap taramaz. Masaya gelen metin düz yazı olarak gösterilir. Normal sekmeye veya daha önce başlamış bir sohbete gizlilik eklenmez. Geçici modu siz doğrularsınız. İşletim sistemi panosu, pano eşitlemesi, ekran görüntüleri, tarayıcı eklentileri, bellek dökümü, sağlayıcı ve kurum kayıtları üzerinde garanti verilmez. Açık ücretsiz hesapların kendi kota ve kullanım koşulları geçerlidir.

İlk masaüstü beta. Tarayıcı sayfası dar ekranlara da uyar. Mobilde elle aktarım hedeflenir. Fiziksel telefon ve tablet kabulü ayrıca gereklidir. Bu sürüm otomatik hassas veri maskelemesi veya kurum DLP politikası uygulamaz.

## Testler

Node.js ile **node --test tests.cjs**, Python ile **python -B -m unittest test_codex.py**. Tarayıcı kabul testi için **node browser-test.cjs** (Playwright ve Chromium gerekir). Kaynak paketi ve yerel Git deposu mağaza yayını anlamına gelmez.

## Research and global availability

English quick start: extract the ZIP, open **index.html**, enter one question and select a provider. Open that provider's temporary chat yourself where available. Confirm the on-screen mode, copy the question, review and send it in your existing account. Copy back the part of the answer you want to compare. **Oturumu bitir** clears the board. Kimi uses an ordinary account session whose history may persist. Mobile device testing is pending.

- [Ürün, rakipler ve dünya çapında satış](research/urun-ve-dunya-satisi.md)
- [Tehditler, antivirüslerden çıkarılan dersler, Türkiye ve lansman](research/konumos-yatirim-ve-lansman-karari.md)
- [Yeniden kullanılabilir araştırma talimatı](research/arastirma-talimati.md)

Bu araştırma belgeleri gelecekteki koruma ürününü inceler. Kurulabilen 0.1.0 betasının özellikleri yukarıdaki kullanım rehberinde açıklanmıştır.
