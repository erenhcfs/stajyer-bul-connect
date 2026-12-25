const AUTHOR = "StajyerBul Editörleri";
const DATE = "2026-09-15T09:00:00.000Z";
function post(input) {
    return {
        ...input,
        content: `${input.content}${EDITORIAL_ADDENDA[input.slug] ? `\n\n${EDITORIAL_ADDENDA[input.slug]}` : ""}`,
        id: `editorial-${input.slug}`,
        author_name: AUTHOR,
        author_initials: "SB",
        published: true,
        view_count: null,
        created_at: PUBLICATION_DATES[input.slug] || DATE,
        updated_at: "2026-09-17T09:00:00.000Z",
        image_url: null,
    };
}
const MEB_RATES = {
    label: "MEB mesleki eğitim ücret oranları",
    url: "https://meb.gov.tr/bakan-ozer-turkiyede-mesleki-egitimin-donusumunu-degerlendirdi/haber/26960/tr",
};
const WAGE_2026 = {
    label: "Çalışma Bakanlığı 2026 asgari ücret hesabı",
    url: "https://www.csgb.gov.tr/poco-pages/asgari-ucret/",
};
const WAGE_2027 = {
    label: "Çalışma ve Sosyal Güvenlik Bakanlığı 2027 asgari ücret duyurusu",
    url: "https://www.csgb.gov.tr/tr/haberler/2027-yilinda-gecerli-olacak-yeni-asgari-ucret-36-bin-521-lira-olarak-belirlendi/",
};
const PUBLICATION_DATES = {
    "stajin-ilk-gunu-ne-yapilir": "2026-08-18T09:00:00.000Z",
    "staj-mulakati-sorulari-ve-cevaplari": "2026-08-22T09:00:00.000Z",
    "staj-icin-cv-nasil-hazirlanir-ornek": "2026-08-27T09:00:00.000Z",
    "zorunlu-staj-yeri-nasil-bulunur": "2026-09-02T09:00:00.000Z",
    "2026-meslek-lisesi-staj-maasi-hesaplama": "2026-09-05T09:00:00.000Z",
    "mesem-sigortasi-emeklilige-sayilir-mi": "2026-09-08T09:00:00.000Z",
    "mesem-maasi-yatmadi-ne-yapmaliyim": "2026-09-10T09:00:00.000Z",
    "mesem-nedir-kayit-sartlari-ve-egitim-sistemi": "2026-09-12T09:00:00.000Z",
    "2027-stajyer-maasi-ne-kadar-olacak": "2026-09-14T09:00:00.000Z",
    "2027-asgari-ucret-mesem-maasi-belli-oldu": "2026-12-26T09:00:00.000Z",
};
const EDITORIAL_ADDENDA = {
    "mesem-maasi-yatmadi-ne-yapmaliyim": `## Başvuru yaparken hangi bilgileri yazmalısın?

Talebinde adını, okulunu, işletmeyi, sözleşmedeki ödeme gününü ve hangi aya ait ödemenin eksik olduğunu belirt. IBAN veya kimlik numarası gibi hassas bilgileri herkese açık kanallarda paylaşma. Banka hareketinin yalnızca ilgili satırını ve sözleşmenin gerekli bölümünü yetkili birime göster.

## Süreci hangi sırayla yükseltmelisin?

Önce işletmedeki sorumlu kişi ve muhasebe, ardından koordinatör öğretmen veya okul yönetimiyle görüş. Çözülmezse okuldan bağlı bulunduğu ilçe millî eğitim birimini ve kullanman gereken resmî başvuru kanalını yazılı olarak iste. Her görüşmenin tarihini ve verilen yanıtı not etmek, aynı bilgileri tekrar tekrar anlatmanı önler.`,
    "zorunlu-staj-yeri-nasil-bulunur": `## Bir haftalık uygulanabilir başvuru planı

İlk gün okul koşullarını ve staj tarihini netleştir. İkinci gün CV ve kısa tanıtım metnini hazırla. Üçüncü gün on hedef işletme seç, dördüncü ve beşinci gün başvuruları gönder. Sonraki hafta yanıt gelmeyen uygun işletmelere tek bir nazik takip mesajı ilet. Bu düzen, rastgele başvuru yapmaktan daha kolay ölçülür.

## Kabul gelince hemen kontrol et

İşletmenin okul tarafından uygun sayıldığını yazılı doğrula. Başlangıç tarihi, iş günü, görev alanı, sigorta sorumluluğu ve istenen belgeler kesinleşmeden mevcut arayışını tamamen durdurma. Para veya zorunlu ürün satın alma isteyen, görev tanımını saklayan ya da kişisel belgelerini güvensiz kanaldan talep eden ilanlara karşı dikkatli ol.`,
    "staj-icin-cv-nasil-hazirlanir-ornek": `## Kısa profil özeti örneği

“Bilgisayar programcılığı ikinci sınıf öğrencisiyim. React ile iki ders projesi geliştirdim ve Git kullanıyorum. Yaz döneminde ön yüz geliştirme ekibinde gerçek ürün sürecini öğrenebileceğim zorunlu staj arıyorum.” Bu yapı; kim olduğunu, ne bildiğini ve ne aradığını üç cümlede anlatır. Bilmediğin teknolojileri yalnızca ilanda geçtiği için ekleme.

## Göndermeden önce son kontrol

Tarihlerin birbiriyle uyumlu olduğundan, bağlantıların açıldığından ve telefon numaranın doğru olduğundan emin ol. Fotoğraf veya doğum tarihi okul ya da işveren tarafından gerekli kılınmadıysa eklemek zorunda değilsin. CV'yi başka bir kişiye telefondan açtırarak okunabilirliğini kontrol et; küçük yazı ve yoğun grafikler mobil ekranda bilgi kaybettirebilir.`,
    "staj-mulakati-sorulari-ve-cevaplari": `## 60 saniyelik tanıtım nasıl kurulur?

Önce bölümünü ve sınıfını söyle, ardından pozisyonla ilişkili bir proje veya becerini anlat ve bu stajda öğrenmek istediğin konuyla bitir. Aile geçmişi gibi ilgisiz ayrıntılara girmeden bir dakikada tamamla. Şirketin ürününü veya hizmetini önceden incelemek, “neden bizi seçtin?” sorusuna somut cevap vermeni sağlar.

## Görüşmeden sonra ne yapmalısın?

Görüşme sonunda sonraki adımın ve tahmini dönüş süresinin ne olduğunu sor. Aynı gün kısa bir teşekkür mesajı gönderip ilgini yineleyebilirsin. Kabul sözlü verildiyse staj tarihi, görev alanı, çalışma düzeni ve okul evraklarını yazılı olarak netleştir. Reddedilirsen mümkünse geliştirebileceğin bir nokta için geri bildirim iste.`,
    "stajin-ilk-gunu-ne-yapilir": `## İlk haftada güven kazanmanın yolu

Verilen görevi kendi cümlelerinle tekrar ederek doğru anladığını teyit et. Teslim zamanı belli değilse sor; gecikeceğini fark edersen son dakikayı bekleme. Tamamladığın işte ne yaptığını ve hangi noktada desteğe ihtiyaç duyduğunu kısa biçimde anlat. Düzenli not tutmak aynı soruyu tekrar sorma ihtiyacını azaltır.

## Sorun yaşarsan kime başvurmalısın?

Önce işletmedeki sorumlu usta öğretici veya yöneticinle konuş. Güvenlik, taciz, ayrımcılık ya da sözleşmeye aykırı çalışma gibi ciddi bir durum varsa okul koordinatörüne gecikmeden bilgi ver. Tarih, yer ve olayı nesnel biçimde not et; acil riskte görevden uzaklaşıp yetkili kişiden yardım iste.`,
    "mesem-nedir-kayit-sartlari-ve-egitim-sistemi": `## Alan seçerken yalnızca ücrete bakma

Mesleğin günlük çalışma koşullarını, kullanılan ekipmanı, fiziksel gereklilikleri ve mezuniyet sonrası seçenekleri araştır. Mümkünse alanda çalışan biriyle konuş veya iş yerini önceden gör. İlgi duymadığın bir alanda yalnızca kısa vadeli ücret için başlamak, devam ve başarı sorununa dönüşebilir.

## Kayıt günü için kontrol listesi

Okuldan istenen belgelerin güncel listesini al; internet üzerindeki eski listeler değişmiş olabilir. İşletmenin uygunluğunu, usta öğretici şartını, sözleşme tarihini ve sigorta başlangıcını sor. İmzalanan her belgenin bir örneğini sakla ve anlamadığın maddeyi imzalamadan önce okul görevlisine danış.`,
};
const SEO_EXPANSION_POSTS = [
    {
        slug: "staj-basvurusu-nasil-yapilir",
        title: "Staj Başvurusu Nasıl Yapılır? Öğrenciler İçin Adım Adım Plan",
        excerpt: "Staj başvurusu hazırlığı, CV gönderimi, takip mesajı ve kabul sonrası belgeler için uygulanabilir bir plan.",
        seoTitle: "Staj Başvurusu Nasıl Yapılır?",
        keywords: ["staj başvurusu nasıl yapılır", "staj başvuru süreci", "öğrenci stajı"],
        intro: "Staj başvurusu yalnızca CV göndermekten ibaret değildir. Doğru tarihleri belirlemek, uygun işletmeleri seçmek ve başvuruyu takip etmek dönüş alma ihtimalini artırır.",
        body: "Önce okulunun staj tarihini ve zorunlu belgelerini öğren. Ardından bölümünle ilgili en az on işletmelik bir liste hazırla. Her firmaya aynı metni göndermek yerine, o işletmede neden staj yapmak istediğini kısa bir paragrafla anlat. CV gönderirken dosya adını ad-soyad ve bölüm bilgisiyle düzenle. Beş ila yedi gün içinde yanıt gelmezse tek bir nazik takip mesajı gönder. Kabul aldıktan sonra ücret, sigorta, çalışma saatleri ve okul evraklarını yazılı olarak netleştir.",
    },
    {
        slug: "yaz-staji-yeri-nasil-bulunur",
        title: "Yaz Stajı Yeri Nasıl Bulunur? 30 Günlük Başvuru Planı",
        excerpt: "Yaz stajı arayan öğrenciler için şirket araştırması, başvuru takibi ve okul onayı adımlarını anlatan pratik rehber.",
        seoTitle: "Yaz Stajı Yeri Nasıl Bulunur?",
        keywords: ["yaz stajı yeri bulma", "yaz stajı", "staj arayan öğrenci"],
        intro: "Yaz stajı için en iyi sonuç, son haftada tek bir ilana başvurmak yerine düzenli ve ölçülebilir bir arama planı uygulandığında alınır.",
        body: "İlk hafta CV’ni ve kısa tanıtım mesajını hazırla. İkinci hafta yaşadığın şehirdeki işletmeleri, organize sanayi bölgelerini ve resmî kariyer sayfalarını araştır. Üçüncü hafta her gün birkaç nitelikli başvuru gönder ve tarihlerini tabloya yaz. Dördüncü hafta yanıt vermeyen uygun işletmeleri takip et. Kabul öncesinde iş yerinin okulun tarafından uygun kabul edilip edilmediğini mutlaka doğrula. Başvuru sayısından çok, bölümünle ilgili ve güvenilir işletmelere ulaşmaya odaklan.",
    },
    {
        slug: "lise-staj-maasi-2027",
        title: "Lise Staj Maaşı 2027’de Ne Kadar Olabilir? Örnek Hesaplama",
        excerpt: "Lise öğrencilerinin 2027 staj ücreti için asgari ücret oranlarıyla yapılan tahmini hesaplama ve dikkat edilmesi gerekenler.",
        seoTitle: "Lise Staj Maaşı 2027’de Ne Kadar?",
        keywords: ["lise staj maaşı 2027", "staj ücreti", "meslek lisesi staj maaşı"],
        intro: "2027 lise staj maaşı, yeni asgari ücret ve öğrencinin programına uygulanan kurallar belli olduğunda kesinleşir. Bugünden verilen rakamlar yalnızca senaryodur.",
        body: "Örnek olarak net asgari ücretin 35.000 TL olduğu bir senaryoda yüzde 30 hesabı 10.500 TL olur. Bu rakam tüm öğrenciler için kesin maaş anlamına gelmez; okul türü, stajın zorunlu veya gönüllü olması, sözleşme ve işveren uygulaması sonucu değiştirebilir. Staja başlamadan önce ücretin, ödeme tarihinin, yemek veya yol desteğinin ve sigorta sorumluluğunun sözleşmede yazılı olduğundan emin ol. Kesin bilgi için okulun ve resmî kurumların duyurularını takip et.",
    },
    {
        slug: "mesem-is-yeri-degistirme-sartlari",
        title: "MESEM İş Yeri Değiştirme Şartları Nelerdir? Öğrenci Rehberi",
        excerpt: "MESEM öğrencileri iş yeri değişikliği düşünüyorsa okul, işletme ve sözleşme sürecinde hangi adımları izlemeli?",
        seoTitle: "MESEM İş Yeri Değiştirme Şartları",
        keywords: ["MESEM iş yeri değiştirme", "çırak iş yeri değişikliği", "MESEM nakil"],
        intro: "MESEM iş yeri değişikliği, öğrencinin kendi kararıyla işletmeyi bırakmasından daha kapsamlı bir süreçtir. Okul koordinatörüyle görüşmeden ayrılmak hak kaybına yol açabilir.",
        body: "Önce sorunları tarihleriyle not et ve okulundaki koordinatör öğretmene bildir. Yeni işletmenin ilgili meslek alanında uygunluğu, usta öğretici şartı ve sözleşme işlemleri kontrol edilmelidir. Eski iş yerindeki ayrılış ve yeni iş yerindeki başlangıç tarihleri okul tarafından yazılı biçimde netleştirilmelidir. Ücret, devam, iş güvenliği veya baskı konusunda sorun yaşıyorsan tek başına çözmeye çalışma; okul ve ilçe millî eğitim biriminden resmî yönlendirme iste.",
    },
    {
        slug: "mesem-devamsizlik-hakki",
        title: "MESEM Devamsızlık Hakkı Kaç Gün? Okul ve İşletme Süreci",
        excerpt: "MESEM devamsızlık kayıtları nasıl tutulur, rapor hangi durumda geçerlidir ve öğrenciler nelere dikkat etmelidir?",
        seoTitle: "MESEM Devamsızlık Hakkı Kaç Gün?",
        keywords: ["MESEM devamsızlık", "çırak devamsızlık hakkı", "MESEM rapor"],
        intro: "MESEM’de devam durumu hem okul hem de işletmedeki günler için önemlidir. Kesin sınırlar programa ve güncel okul uygulamasına göre doğrulanmalıdır.",
        body: "Devamsızlık yaptığın gün işletmedeki sorumluya ve okul koordinatörüne zamanında haber ver. Sağlık raporu veya mazeret belgesini son güne bırakmadan teslim et ve bir kopyasını sakla. Puantaj ile okul devam kaydının farklı olduğunu düşünüyorsan yazılı olarak kontrol iste. İşletmeye haber vermeden devamsızlık yapmak, ücret ve değerlendirme sürecinde sorun oluşturabilir. Güncel devamsızlık sınırını internet yorumlarından değil, kayıtlı olduğun okuldan öğren.",
    },
    {
        slug: "staj-sigortasi-ne-zaman-baslar",
        title: "Staj Sigortası Ne Zaman Başlar? Öğrenciler İçin Kontrol Listesi",
        excerpt: "Staj sigortası kim tarafından yapılır, başlangıç tarihi nasıl kontrol edilir ve eksik kayıt varsa ne yapılır?",
        seoTitle: "Staj Sigortası Ne Zaman Başlar?",
        keywords: ["staj sigortası", "öğrenci staj sigortası", "SGK staj girişi"],
        intro: "Staj sigortası, öğrencinin okul ve staj türüne göre farklı şekilde yürütülebilir. Başlangıç tarihini staja başlamadan önce yazılı olarak kontrol etmek önemlidir.",
        body: "Okulunun staj biriminden sigorta bildiriminin hangi kurum tarafından yapılacağını öğren. Başlangıç ve bitiş tarihlerini staj sözleşmesiyle karşılaştır. Gerekli belgeleri teslim ettiğine dair kayıt veya e-posta sakla. e-Devlet’te görünen kayıtların güncellenmesi zaman alabilir; görünmüyorsa önce okulunla, ardından ilgili resmî birimle görüş. Sigorta konusu netleşmeden çalışmaya başlamak yerine yazılı bilgi istemek daha güvenlidir.",
    },
    {
        slug: "staj-defteri-nasil-doldurulur",
        title: "Staj Defteri Nasıl Doldurulur? Günlük Yazım Örnekleri",
        excerpt: "Staj defterinde günlük çalışma, öğrenilen beceriler ve iş güvenliği notları nasıl yazılır?",
        seoTitle: "Staj Defteri Nasıl Doldurulur?",
        keywords: ["staj defteri nasıl doldurulur", "staj defteri örneği", "staj günlüğü"],
        intro: "Staj defteri son gün topluca doldurulacak bir belge değildir. Her gün kısa ve gerçek bilgiler yazmak hem öğrenciyi hem de sorumlu öğretmeni rahatlatır.",
        body: "Her gün yapılan işi, kullanılan aracı ve öğrenilen bir noktayı not et. ‘Çalışıldı’ gibi genel cümleler yerine yapılan işlemi anlaşılır biçimde yaz. Teknik bilgileri kopyalamak yerine kendi cümlelerinle açıkla; bilmediğin bir işlemi yapılmış gibi gösterme. İş güvenliği eğitimi, verilen talimatlar ve karşılaşılan sorunları da kaydet. Haftanın sonunda sorumlu kişiden imza veya onay alarak eksikleri erkenden fark et.",
    },
    {
        slug: "staj-raporu-nasil-yazilir",
        title: "Staj Raporu Nasıl Yazılır? Bölüm Bölüm Hazırlama Rehberi",
        excerpt: "Staj raporu giriş, işletme tanıtımı, yapılan işler ve sonuç bölümleriyle nasıl hazırlanır?",
        seoTitle: "Staj Raporu Nasıl Yazılır?",
        keywords: ["staj raporu nasıl yazılır", "staj dosyası", "staj raporu örneği"],
        intro: "Staj raporu, yalnızca yapılan işleri sıralayan bir dosya değil, öğrencinin mesleki süreci değerlendirdiği bir çalışmadır.",
        body: "Raporu okulunun verdiği şablona göre hazırla. İşletmenin faaliyet alanını kısa tanıt, görevlerini ve kullandığın araçları açıkla. Görsel veya tablo ekleyeceksen işletmenin gizli bilgilerini ve kişisel verileri paylaşma. Her bölümde ne yaptığını, ne öğrendiğini ve hangi noktada destek aldığını belirt. Sonuç bölümünde stajın bölümünle ilişkisini, geliştirmek istediğin becerileri ve karşılaştığın güçlükleri dürüstçe değerlendir.",
    },
    {
        slug: "stajyer-calisma-saatleri-ve-mola",
        title: "Stajyer Çalışma Saatleri ve Mola Süreleri Nasıl Olur?",
        excerpt: "Stajda günlük çalışma düzeni, mola, iş güvenliği ve sözleşmede yazması gereken temel bilgiler.",
        seoTitle: "Stajyer Çalışma Saatleri ve Mola",
        keywords: ["stajyer çalışma saatleri", "staj mola süresi", "öğrenci çalışma düzeni"],
        intro: "Stajyerin çalışma düzeni; okul programı, sözleşme, yaş ve ilgili iş yeri kurallarına göre belirlenir. Her kurum için tek bir saat söylemek doğru değildir.",
        body: "Başlangıç ve bitiş saatlerini staj başlamadan önce sorumlu kişiyle yazılı olarak netleştir. Okul günleri ile işletme günlerinin çakışmadığından emin ol. Mola, fazla çalışma, gece çalışması ve iş güvenliği konularında tereddüt varsa okul koordinatöründen bilgi al. Sözleşmede olmayan bir düzenli uygulama sonradan sorun çıkarabilir; günlük devam ve puantaj kayıtlarını saklamak bu yüzden önemlidir.",
    },
    {
        slug: "stajyer-izin-hakki-var-mi",
        title: "Stajyerin İzin Hakkı Var mı? Rapor ve Mazeret Süreci",
        excerpt: "Stajyer öğrenciler izin, sağlık raporu ve mazeret durumlarında hangi adımları izlemeli?",
        seoTitle: "Stajyerin İzin Hakkı Var mı?",
        keywords: ["stajyer izin hakkı", "stajda rapor", "staj mazeret izni"],
        intro: "Staj sürecinde izin ve rapor uygulaması okulun staj yönergesiyle iş yerinin düzenine birlikte bağlıdır. Haber vermeden işe gelmemek doğru bir yöntem değildir.",
        body: "İzin ihtiyacını mümkün olduğunca önceden işletmedeki sorumluya ve okul koordinatörüne bildir. Sağlık raporunu, mazeret belgesini ve izin tarihini okulun istediği kanaldan teslim et. Telafi gerekip gerekmediğini yazılı olarak sor. Sözlü onayla yetinmek yerine e-posta veya mesaj kaydı saklamak, devam ve ücret bilgilerinin karışmasını önler. Acil durumda önce güvenliğini sağla, sonra ilgili kişilere haber ver.",
    },
    {
        slug: "staj-basvuru-maili-nasil-yazilir",
        title: "Staj Başvuru Maili Nasıl Yazılır? Hazır E-posta Örneği",
        excerpt: "İşletmelere staj başvurusu gönderirken konu satırı, kısa tanıtım ve ek dosya düzeni nasıl olmalı?",
        seoTitle: "Staj Başvuru Maili Nasıl Yazılır?",
        keywords: ["staj başvuru maili", "staj mail örneği", "şirkete staj başvurusu"],
        intro: "İyi bir staj başvuru maili kısa, kişiye özel ve ne istediğini açıkça anlatan bir mesajdır.",
        body: "Konu satırına bölümünü, sınıfını ve staj tarihini yaz. Mesajda hangi okulda okuduğunu, hangi tarihlerde uygun olduğunu ve neden o işletmeye başvurduğunu iki kısa paragrafta anlat. CV’yi PDF olarak ekle ve dosya adını düzenle. Örnek konu: ‘Bilgisayar Programcılığı 2. Sınıf – Yaz Stajı Başvurusu’. Maili göndermeden önce alıcı adresini, ek dosyayı ve yazım hatalarını kontrol et. Toplu alıcı kullanarak kişisel bilgileri görünür bırakma.",
    },
    {
        slug: "staj-mulakati-ne-giyilir",
        title: "Staj Mülakatında Ne Giyilir? Öğrenciler İçin Pratik Öneriler",
        excerpt: "Staj görüşmesinde kıyafet seçimi, kişisel bakım ve sektörün çalışma ortamına uygun görünüm önerileri.",
        seoTitle: "Staj Mülakatında Ne Giyilir?",
        keywords: ["staj mülakatında ne giyilir", "staj görüşmesi kıyafet", "öğrenci mülakatı"],
        intro: "Staj mülakatında kıyafet seçimi pahalı olmak zorunda değildir. Temiz, düzenli ve başvurduğun sektörün ortamına uygun görünmek yeterlidir.",
        body: "Ofis pozisyonlarında sade bir gömlek, temiz pantolon ve kapalı ayakkabı güvenli bir tercihtir. Atölye, üretim veya saha pozisyonlarında iş güvenliği kurallarına uygun kıyafet gerekebilir. Aşırı gösterişli baskılar, kirli ayakkabılar ve görüşmeyi zorlaştıran aksesuarlar yerine rahat ve düzenli bir görünüm seç. Telefonunu sessize al, ulaşım süresini önceden hesapla ve yanında CV’nin bir kopyasını bulundur.",
    },
    {
        slug: "cvde-beceri-nasil-yazilir",
        title: "CV’de Beceri Bölümü Nasıl Yazılır? Öğrenci Örnekleri",
        excerpt: "Deneyimi olmayan öğrenciler CV’de teknik ve kişisel becerilerini nasıl doğru ve güvenilir biçimde anlatabilir?",
        seoTitle: "CV’de Beceri Bölümü Nasıl Yazılır?",
        keywords: ["CV beceri bölümü", "öğrenci CV becerileri", "staj CV yetenekleri"],
        intro: "CV’de beceri bölümü, her programın adını yazmak yerine gerçekten kullanabildiğin araçları ve seviyeni açıklamalıdır.",
        body: "Becerilerini teknik ve kişisel olarak ayır. ‘Excel’ yazıyorsan hangi işlemleri yapabildiğini; ‘HTML’ yazıyorsan hangi tür projede kullandığını belirt. Bilmediğin bir teknolojiyi sırf ilanda geçtiği için ekleme. Okul projesi, kurs veya kişisel çalışma ile destekleyemediğin becerileri listelemek güven kaybettirebilir. En güçlü üç veya beş becerini başvurduğun stajla ilgili olacak şekilde öne çıkar.",
    },
    {
        slug: "linkedin-staj-profili-nasil-duzenlenir",
        title: "LinkedIn’de Staj Profili Nasıl Düzenlenir? Öğrenci Rehberi",
        excerpt: "LinkedIn profil başlığı, hakkında bölümü, okul projeleri ve staj arama tercihlerini doğru düzenleme önerileri.",
        seoTitle: "LinkedIn’de Staj Profili Nasıl Düzenlenir?",
        keywords: ["LinkedIn staj profili", "öğrenci LinkedIn", "staj arama profili"],
        intro: "LinkedIn profili, deneyimi olmayan öğrencinin ne öğrenmek istediğini ve hangi alanda geliştiğini göstermesi için kullanılabilir.",
        body: "Profil başlığında yalnızca ‘öğrenci’ yazmak yerine bölümünü ve hedeflediğin alanı belirt. Hakkında bölümünde okulunu, ilgilendiğin teknolojileri ve staj tarihini kısa anlat. Ders projelerini sonuçlarıyla birlikte ekle; gizli şirket veya müşteri bilgilerini paylaşma. Profil fotoğrafının sade ve güncel olmasına dikkat et. Başvuru yaparken yalnızca mesaj göndermek yerine şirketin resmî kariyer sayfasını da kontrol et.",
    },
    {
        slug: "muhendislik-staji-nasil-bulunur",
        title: "Mühendislik Stajı Nasıl Bulunur? Bölümlere Göre Başvuru Rehberi",
        excerpt: "Mühendislik öğrencileri için zorunlu staj araştırması, teknik CV ve şirket seçimi önerileri.",
        seoTitle: "Mühendislik Stajı Nasıl Bulunur?",
        keywords: ["mühendislik stajı", "mühendislik zorunlu staj", "teknik staj başvurusu"],
        intro: "Mühendislik stajında şirketin adı kadar, öğrencinin hangi süreçleri gözlemleyebileceği ve bölüm şartlarını karşılayıp karşılamadığı da önemlidir.",
        body: "Önce bölümünün zorunlu staj türlerini ve gün sayısını öğren. Sonra üretim, tasarım, yazılım, kalite veya saha süreçlerinden hangisini görmek istediğine karar ver. Teknik ders projelerini CV’de öne çıkar ve başvuracağın firmanın faaliyet alanını araştır. Kabulden önce staj sorumlusunun imza yetkisini, görev tanımını ve okulun kabul şartlarını kontrol et. Yalnızca masa başı iş değil, bölümün hedefleriyle uyumlu gerçek bir öğrenme süreci aramaya çalış.",
    },
    {
        slug: "yazilim-staji-basvurusu",
        title: "Yazılım Stajı Başvurusu Nasıl Yapılır? Portföy ve CV Önerileri",
        excerpt: "Yazılım stajı arayan öğrenciler GitHub, okul projeleri, CV ve teknik görüşme için neleri hazırlamalı?",
        seoTitle: "Yazılım Stajı Başvurusu Nasıl Yapılır?",
        keywords: ["yazılım stajı", "yazılım staj başvurusu", "GitHub öğrenci"],
        intro: "Yazılım stajı başvurusunda öğrencinin üretme biçimini gösteren küçük ve anlaşılır projeler, uzun teknoloji listelerinden daha değerlidir.",
        body: "Bir veya iki okul ya da kişisel projen için kısa açıklama, kullanılan teknoloji ve öğrendiğin noktaları yaz. GitHub bağlantın varsa README dosyasını düzenle ve çalışmayan demoları paylaşma. CV’de bildiğin teknolojileri seviyenle birlikte belirt. Teknik görüşmede bilmediğin soruya dürüstçe yaklaş; problemi nasıl araştıracağını anlat. Şirketin kullandığı her aracı biliyor gibi görünmek yerine öğrenme hızını ve temel kavramları göster.",
    },
    {
        slug: "muhasebe-staji-yaparken-neler-ogrenilir",
        title: "Muhasebe Stajında Neler Öğrenilir? Öğrenciler İçin Görevler",
        excerpt: "Muhasebe stajında cari hesap, fatura, arşiv, Excel ve ofis düzeni gibi hangi görevlerle karşılaşılabilir?",
        seoTitle: "Muhasebe Stajında Neler Öğrenilir?",
        keywords: ["muhasebe stajı", "muhasebe staj görevleri", "muhasebe öğrencisi stajı"],
        intro: "Muhasebe stajı, belgelerin düzenlenmesinden raporlama süreçlerine kadar iş akışını görme fırsatı verir. Görevler işletmeye göre değişir.",
        body: "Stajyer; fatura ve evrak sınıflandırma, dosyalama, Excel tabloları, cari hesap takibi veya muhasebe programının temel ekranlarıyla tanışabilir. Her işlemde yetki sınırlarını ve kişisel verilerin gizliliğini koru. Müşteri veya çalışan bilgilerini izinsiz kopyalama. Öğrendiğin her görevi staj defterine işletmenin gizli rakamlarını paylaşmadan yaz. Program kullanırken anlamadığın bir kaydı tek başına değiştirmek yerine sorumlu kişiden onay al.",
    },
    {
        slug: "cnc-staji-baslamadan-once",
        title: "CNC Stajına Başlamadan Önce Bilmen Gerekenler",
        excerpt: "CNC ve makine stajında iş güvenliği, ölçüm, teknik resim ve atölye hazırlığı için temel öneriler.",
        seoTitle: "CNC Stajına Başlamadan Önce Bilmen Gerekenler",
        keywords: ["CNC stajı", "makine stajı", "CNC öğrenci stajı"],
        intro: "CNC stajında teknik merak kadar iş güvenliği de önemlidir. Eğitim almadan makineyi çalıştırmak veya kesici takıma müdahale etmek doğru değildir.",
        body: "İlk gün atölye kurallarını, acil durdurma düğmesini ve kişisel koruyucu ekipmanı öğren. Teknik resim, ölçüm aletleri, takım seçimi ve program akışını sorumlu kişinin gözetiminde incele. Toleransları veya ölçüleri tahmin ederek yazma; ölçüm sonucunu kaynağıyla birlikte not et. Atölyede fotoğraf çekmeden önce izin al ve üretim dosyalarını dışarı paylaşma. Güvenli olmayan bir işlem istenirse öğretmenine veya sorumlu kişiye bildir.",
    },
    {
        slug: "staj-ilani-guvenilir-mi-nasil-anlasilir",
        title: "Staj İlanı Güvenilir mi? Öğrenciler İçin Kontrol Listesi",
        excerpt: "Staj ilanında ücret, görev, iletişim ve belge taleplerini kontrol ederek sahte veya riskli ilanları nasıl ayırt edebilirsin?",
        seoTitle: "Staj İlanı Güvenilir mi? Nasıl Anlaşılır?",
        keywords: ["güvenilir staj ilanı", "sahte staj ilanı", "staj dolandırıcılığı"],
        intro: "Her staj ilanı güvenilir olmayabilir. Kurumun kimliğini, görev tanımını ve başvuru kanalını kontrol etmeden kişisel belge veya ödeme paylaşma.",
        body: "İlanı yayınlayan şirketin resmî web sitesini ve iletişim adresini kontrol et. Para, ürün satın alma veya işe giriş ücreti isteyen ilanlara dikkat et. Kimlik, banka bilgisi ve öğrenci belgelerini yalnızca doğrulanmış ve gerekli kanallardan gönder. Görev tanımı belirsizse, aşırı kazanç vaat ediliyorsa veya görüşme yalnızca kişisel mesaj uygulamasında yapılıyorsa daha fazla bilgi iste. Şüpheli bir durumu okuluna ve platform yöneticilerine bildir.",
    },
    {
        slug: "staj-kabul-belgesi-nasil-alinir",
        title: "Staj Kabul Belgesi Nasıl Alınır? Okul Evrakları Rehberi",
        excerpt: "Staj kabul belgesi, sözleşme, öğrenci belgesi ve iş yeri onayı için izlenecek temel adımlar.",
        seoTitle: "Staj Kabul Belgesi Nasıl Alınır?",
        keywords: ["staj kabul belgesi", "staj evrakları", "staj sözleşmesi"],
        intro: "Staj kabul belgesi, öğrencinin bir işletmede belirli tarihler arasında staj yapacağını gösteren okul ve iş yeri onaylı bir evraktır.",
        body: "Önce okulunun güncel staj formunu indir ve işletmenin insan kaynakları veya yetkili sorumlusuna ilet. Firma bilgileri, staj tarihleri, görev alanı ve imza bölümlerini eksiksiz kontrol et. Evrakı okulun istediği tarihten önce teslim et; bazı bölümler geç başvuruyu kabul etmeyebilir. Sigorta, ücret ve devam bilgilerini sözleşmeyle karşılaştır. Belgelerin taranmış bir kopyasını kendin için sakla.",
    },
    {
        slug: "2027-kalfalik-ustalik-belgesi-maasi-ne-kadar",
        title: "2027 Kalfalık ve Ustalık Belgesi Maaşı Kaç TL Olacak? Tahmini Hesap",
        excerpt: "2027 yılında kalfalık veya ustalık belgesi alanların ücretini etkileyen asgari ücret, deneyim ve iş yeri şartlarını hesaplayın.",
        seoTitle: "2027 Kalfalık ve Ustalık Maaşı Kaç TL?",
        keywords: [
            "2027 kalfalık maaşı",
            "ustalık belgesi maaşı",
            "kalfa ücreti 2027",
            "MESEM kalfa maaşı",
        ],
        intro: "2027 kalfalık ve ustalık maaşı, tek bir sabit rakamdan çok çalışanın belgesi, görev kapsamı, iş yeri ve açıklanacak asgari ücret birlikte değerlendirilerek belirlenir.",
        body: "Tahmini hesap yapmak için önce 2027 net asgari ücret senaryosunu belirle, ardından sözleşmede uygulanan yüzdeyi kontrol et. Kalfalık yeterliliği bulunan MESEM öğrencilerinde yüzde 50 üzerinden örnek hesap yapılabilir; işletme bu tabanın üzerinde ücret verebilir. Ustalık belgesi ise sorumluluk ve görev kapsamını artırabileceği için iş görüşmesinde ücret pazarlığına katkı sağlar. Kesin tutarı açıklanan mevzuat ve okul sözleşmesiyle doğrula.",
    },
    {
        slug: "mesem-maas-zammi-hangi-ay-yatar",
        title: "MESEM Maaş Zammı Hangi Ay Hesaplara Yatar? Ocak mı Şubat mı?",
        excerpt: "MESEM maaş zammının hangi ay bordroya yansıyacağını, eksik ödeme olursa hangi belgelerle takip edileceğini açıklıyoruz.",
        seoTitle: "MESEM Maaş Zammı Hangi Ay Yatar? 2027",
        keywords: [
            "MESEM maaş zammı ne zaman",
            "MESEM Ocak maaşı",
            "MESEM Şubat ödemesi",
            "çırak maaşı zam tarihi",
        ],
        intro: "MESEM maaşında yeni asgari ücretin hangi tarihte yürürlüğe girdiği ve işletmenin bordro dönemi ödeme ayını belirler. Bu nedenle zamlı tutar bazı öğrencilerde Ocak, bazılarında Şubat ödemesinde görülebilir.",
        body: "Ödeme gününü, sözleşmedeki ücret oranını ve bordro dönemini okul koordinatöründen veya işletme muhasebesinden yazılı olarak sor. Ocak ayında eski tutar yatırıldıysa bunun hangi çalışma günlerine ait olduğunu kontrol et; fark ödemesi sonraki bordroda yapılabilir. Banka dekontunu sakla ve eksik ödeme varsa önce işletmeye, ardından koordinatör öğretmen ve ilgili resmî birime başvur.",
    },
    {
        slug: "2027-mesem-devlet-katkisi-ne-kadar",
        title: "2027 MESEM Devlet Katkısı Ne Kadar Oldu? İşletme Desteği Hesabı",
        excerpt: "İşletmelere verilen MESEM devlet katkısının öğrencinin ücretine, sözleşmeye ve güncel resmî kararlara nasıl yansıdığını anlatıyoruz.",
        seoTitle: "2027 MESEM Devlet Katkısı Ne Kadar?",
        keywords: [
            "2027 MESEM devlet katkısı",
            "işletme MESEM desteği",
            "çırak devlet desteği",
            "MESEM teşvik",
        ],
        intro: "MESEM devlet katkısı, işletmenin öğrenciye yaptığı ödemeyle ilişkili bir destek mekanizmasıdır; öğrencinin eline geçecek ücret ile işletmeye yapılan katkı aynı kavram değildir.",
        body: "2027 tutarı kesinleştiğinde MEB ve ilgili resmî duyurulardaki şartları kontrol et. İşletmenin çalışan sayısı, program türü, sözleşme süresi ve ödemenin banka üzerinden yapılması gibi koşullar önem taşıyabilir. Öğrenci olarak maaşının zamanında ve sözleşmedeki oranda yatırıldığını takip et; devlet katkısının işletmeye ödenmesi, öğrencinin ücretinden kesinti yapılabileceği anlamına gelmez.",
    },
    {
        slug: "2027-yariyil-tatilinde-mesem-ogrencileri-ise-gider-mi",
        title: "2027 Yarıyıl Tatilinde MESEM Öğrencileri İşe Gidecek mi?",
        excerpt: "Sömestr tatilinde MESEM öğrencisinin okul ve işletme günlerini, izin durumunu ve koordinatör öğretmenle yapılacak kontrolü anlatıyoruz.",
        seoTitle: "2027 Sömestr Tatilinde MESEM Öğrencileri İşe Gider mi?",
        keywords: [
            "2027 MESEM sömestr tatili",
            "yarıyıl tatilinde çırak",
            "MESEM tatilde çalışma",
            "mesleki eğitim izin",
        ],
        intro: "MESEM öğrencisinin sömestr tatilindeki durumu yalnızca okul takvimine bakılarak belirlenmez; haftalık eğitim planı, işletme programı ve okulun güncel duyurusu birlikte değerlendirilir.",
        body: "Tatil başlamadan önce koordinatör öğretmeninden hangi günlerin okul, hangi günlerin işletme günü olduğunu teyit et. İşletme tatilde çalışmıyorsa bunu devam çizelgesine nasıl işleyeceğini sor. Sözlü bir talimat yerine tarihleri ve izin durumunu yazılı almak, devamsızlık veya ücret anlaşmazlığını önler. Güncel karar değişebileceği için eski sosyal medya paylaşımlarını kesin kural kabul etme.",
    },
    {
        slug: "mesem-ara-tatil-resmi-tatil-izin",
        title: "2027 Ara Tatilde ve Resmî Tatillerde MESEM Öğrencileri İzinli mi?",
        excerpt: "Ara tatil ve resmî bayramlarda MESEM öğrencilerinin devam, izin ve ücret durumunu okul ile işletme açısından açıklıyoruz.",
        seoTitle: "MESEM Ara Tatilde ve Resmî Tatilde İzinli mi?",
        keywords: ["MESEM ara tatil", "MESEM resmi tatil", "çırak bayram izni", "MESEM devamsızlık"],
        intro: "Ara tatil ile resmî tatil aynı uygulama değildir. MESEM öğrencisinin hangi gün işletmeye gideceği okulun eğitim planı ve resmî tatil mevzuatıyla netleşir.",
        body: "Ara tatil tarihlerini okuldan, resmî tatil günlerini ise güncel takvimden kontrol et. İşletme açık olsa bile koordinatör öğretmenin devam çizelgesi talimatı önemlidir. Çalışmadığın resmî tatili izinsiz devamsızlık gibi göstermemesi için işletmeyle ve okulunla önceden yazış. Çalışman istenirse görev, süre ve ücretlendirme koşullarını yazılı olarak sor.",
    },
    {
        slug: "mesem-yillik-izin-hakki-kac-gun",
        title: "MESEM Öğrencilerinin Yıllık İzin Hakkı Kaç Gün? Ücretli İzin Şartları",
        excerpt: "MESEM öğrencilerinde yıllık izin, mazeret izni, okul tatili ve ücretli izin ayrımını anlaşılır biçimde açıklıyoruz.",
        seoTitle: "MESEM Yıllık İzin Hakkı Kaç Gün?",
        keywords: [
            "MESEM yıllık izin",
            "çırak ücretli izin",
            "MESEM izin hakkı",
            "stajyer izin günleri",
        ],
        intro: "MESEM öğrencisinin izin hesabı yaşına, çalışma statüsüne, sözleşmesine ve güncel iş mevzuatına göre değişebilir. Bu nedenle tek bir internet listesini herkese uygulamak doğru değildir.",
        body: "İzin talebini işe gelmeden önce işletme sorumlusuna ve gerekiyorsa koordinatör öğretmene bildir. İzin formu, tarih aralığı ve ücret durumunu yazılı sakla. Sağlık raporu veya mazeret belgesi varsa süresinde teslim et. Yıllık izin ile okulun eğitim tatilini karıştırma; devam çizelgesinde hangi günün nasıl gösterileceğini okuldan teyit et.",
    },
    {
        slug: "mesem-devamsizlik-hakki-kac-gun",
        title: "MESEM Devamsızlık Hakkı Kaç Gün? Okul ve İşletme Ayrı mı?",
        excerpt: "MESEM devamsızlığında okul ve işletme günlerinin nasıl takip edildiğini, rapor ve izin belgelerinin neden önemli olduğunu anlatıyoruz.",
        seoTitle: "MESEM Devamsızlık Hakkı Kaç Gün? Güncel Rehber",
        keywords: [
            "MESEM devamsızlık hakkı",
            "MESEM okul devamsızlığı",
            "işletme devamsızlığı",
            "çırak rapor",
        ],
        intro: "MESEM devamsızlığı yalnızca okula gitmediğin günlerden oluşmaz; işletmedeki devam ve okulun tuttuğu çizelge de sürecin parçasıdır.",
        body: "Her ay işletme devam çizelgesini ve okul yoklama bilgisini karşılaştır. Rapor, izin veya zorunlu bir mazeret varsa belgeni zamanında teslim et. Devamsızlık sınırı ve telafi yöntemi okulun güncel yönetmeliğine göre değişebileceği için koordinatör öğretmenden yazılı bilgi al. Habersiz işe gitmemek, ücret ve sözleşme açısından ayrıca sorun oluşturabilir.",
    },
    {
        slug: "mesem-kalfalik-ustalik-sinav-tarihleri-2027",
        title: "MESEM Kalfalık ve Ustalık Sınav Tarihleri 2027: Başvuru ve Süreç",
        excerpt: "2027 kalfalık ve ustalık sınavı için başvuru, belge, alan şartı ve sonuç takibini adım adım anlatıyoruz.",
        seoTitle: "MESEM Kalfalık ve Ustalık Sınav Tarihleri 2027",
        keywords: [
            "2027 kalfalık sınavı",
            "2027 ustalık sınavı",
            "MESEM sınav başvurusu",
            "kalfalık belgesi",
        ],
        intro: "2027 MESEM kalfalık ve ustalık sınav tarihleri ilgili MEB ve okul duyurularında ilan edilir. Başvuru dönemi, alan ve belge şartları okuldan okula takvim olarak duyurulabilir.",
        body: "Sınav duyurusunu okulunun ve il/ilçe millî eğitim biriminin resmî kanallarından takip et. Kimlik, öğrenci veya mezuniyet belgesi, başvuru formu ve istenen ücret/evrak listesini son güne bırakma. Uygulamalı sınav için alanın araç-gereç ve iş güvenliği kurallarını çalış. Başvurun kabul edildikten sonra sınav giriş bilgisini sakla.",
    },
    {
        slug: "mesem-mezunlari-lise-diplomasi-nasil-alir",
        title: "MESEM Mezunları Lise Diploması Nasıl Alır? Fark Dersleri ve Açık Lise",
        excerpt: "MESEM mezuniyetinden sonra lise diploması, fark dersleri ve açık lise seçeneklerini güncel okul süreciyle birlikte açıklıyoruz.",
        seoTitle: "MESEM Mezunları Lise Diploması Nasıl Alır?",
        keywords: [
            "MESEM lise diploması",
            "MESEM fark dersleri",
            "meslek lisesi diploması",
            "MESEM açık lise",
        ],
        intro: "MESEM mezunlarının diploma süreci, tamamlanan alan dersleri ve okulun yönlendirdiği fark derslerine bağlı olabilir. Öğrenci kaydının bulunduğu kurumdan yazılı yol haritası istemek en güvenli adımdır.",
        body: "Mezuniyet şartlarını, başarılması gereken fark derslerini ve sınav tarihlerini okul idaresinden öğren. Açık lise seçeneği varsa kayıt ve ders muafiyeti koşullarını resmî kanaldan kontrol et. Diploma yerine geçmeyen belge ve sosyal medya listelerine güvenme. Teslim edilen evrakların tarihli kopyalarını sakla; üniversite veya iş başvurusunda hangi belgenin kabul edildiğini önceden sor.",
    },
    {
        slug: "mesem-okuyanlar-universiteye-gidebilir-mi-yks",
        title: "MESEM Okuyanlar Üniversiteye Gidebilir mi? YKS ve Ek Puan",
        excerpt: "MESEM öğrencilerinin YKS başvurusu, alan devamlılığı ve ek puan ihtimalini resmî kılavuzla kontrol etmesi gereken noktaları anlatıyoruz.",
        seoTitle: "MESEM Okuyanlar Üniversiteye Gidebilir mi? YKS",
        keywords: ["MESEM üniversite", "MESEM YKS", "meslek lisesi ek puan", "MESEM mezunu üniversite"],
        intro: "MESEM öğrencileri gerekli mezuniyet ve sınav şartlarını sağladığında üniversite hedefleyebilir. Puan, ek puan ve tercih kuralları her yıl ÖSYM kılavuzunda açıklanır.",
        body: "Önce mezuniyet durumunu ve diploma türünü okulundan teyit et. YKS başvuru tarihlerini ÖSYM duyurusundan takip et; alanına uygun ön lisans veya lisans programlarını puan türüyle birlikte karşılaştır. Ek puan hakkı varsa bunun yalnızca kılavuzda belirtilen program ve koşullarda uygulanabileceğini unutma. Tercih döneminde okul rehber öğretmeni veya resmî tercih kılavuzundan destek al.",
    },
    {
        slug: "mesem-isletme-degisikligi-nasil-yapilir",
        title: "MESEM Öğrencileri İşletme Değişikliği Nasıl Yapar? Sözleşme ve Nakil",
        excerpt: "MESEM işletme değişikliğinde sözleşme feshi, okul onayı, yeni işletme ve sigorta adımlarını güvenli sırayla açıklıyoruz.",
        seoTitle: "MESEM İşletme Değişikliği Nasıl Yapılır?",
        keywords: [
            "MESEM işletme değişikliği",
            "çırak iş yeri değiştirme",
            "MESEM sözleşme feshi",
            "MESEM nakil",
        ],
        intro: "İşletme değişikliği, öğrencinin tek taraflı olarak ertesi gün başka iş yerine başlamasıyla tamamlanmaz. Okul, mevcut işletme ve yeni işletme arasında resmî kayıt süreci gerekir.",
        body: "Önce koordinatör öğretmenle neden değişiklik istediğini ve yeni işletmenin uygunluğunu görüş. Sözleşme fesih tarihini, son devam gününü, ücret ve sigorta durumunu yazılı netleştir. Yeni işletmede usta öğretici ve alan uygunluğu onaylandıktan sonra yeni sözleşmeyi imzala. Eski iş yerinden ayrılmadan yeni yerde çalışmaya başlama; aksi halde kayıt ve sigorta uyuşmazlığı yaşayabilirsin.",
    },
].map((spec, index) => ({
    id: `editorial-${spec.slug}`,
    slug: spec.slug,
    title: spec.title,
    excerpt: spec.excerpt,
    category: "Staj Süreçleri",
    seo_title: spec.seoTitle,
    seo_description: spec.excerpt,
    keywords: spec.keywords,
    content: `${spec.intro}\n\n## Başlamadan önce kontrol et\n\n${spec.body}\n\n## Kısa sonuç\n\nStaj sürecinde okulunun güncel yönergesini, işletmenin yazılı bilgilerini ve resmî kaynakları birlikte kontrol et. Tarihler ve uygulamalar kuruma göre değişebileceği için eski paylaşımları kesin bilgi kabul etme.`,
    author_name: AUTHOR,
    author_initials: "SB",
    published: true,
    view_count: null,
    created_at: `2026-11-${String(10 + index).padStart(2, "0")}T09:00:00.000Z`,
    updated_at: "2026-12-06T09:00:00.000Z",
    image_url: null,
}));
export const STATIC_BLOG_POSTS = [
    ...SEO_EXPANSION_POSTS,
    post({
        slug: "2027-asgari-ucret-mesem-maasi-belli-oldu",
        title: "2027 Asgari Ücret Açıklandı: MESEM Maaşı Kaç TL Oldu?",
        excerpt: "2027 net asgari ücret 36.521,10 TL oldu. Yüzde 30 ve yüzde 50 hesabıyla MESEM öğrencilerinin alabileceği taban ücretleri adım adım hesapladık.",
        category: "Sektör Haberleri",
        seo_title: "2027 Asgari Ücret ve MESEM Maaşı Kaç TL?",
        seo_description: "2027 asgari ücret 36.521,10 TL olarak açıklandı. MESEM öğrencisi yüzde 30 ve kalfa öğrenci yüzde 50 hesabıyla kaç TL alır? Güncel hesap.",
        keywords: [
            "2027 asgari ücret",
            "2027 MESEM maaşı",
            "MESEM maaşı kaç TL",
            "çırak maaşı 2027",
            "kalfa maaşı 2027",
        ],
        content: `Beklenen açıklama geldi. 1 Ocak 2027’den itibaren geçerli olacak net asgari ücret 36.521,10 TL olarak duyuruldu. Eski tahmin yazılarındaki 35 bin TL hesabı artık geride kaldı; MESEM için konuşulacak rakamı bu tutar üzerinden hesaplamak gerekiyor.

> Kısa cevap: Net asgari ücretin yüzde 30’u 10.956,33 TL, yüzde 50’si 18.260,55 TL ediyor. Bunlar, mevcut MESEM oranları değişmediği varsayımıyla hesaplanan aylık taban tutarlardır.

## 9, 10 ve 11. sınıf MESEM öğrencisi kaç TL alır?

Yüzde 30 oranı uygulanmaya devam ederse hesap şöyle:

**36.521,10 TL × 0,30 = 10.956,33 TL**

Yani 9, 10 ve 11. sınıfta olup yüzde 30 tabanından ücret alan bir MESEM öğrencisi için aylık tutar 10.956,33 TL olur. İşletme bu tabanın üzerinde ödeme yapabilir. Yemek, yol veya ek destekler varsa toplam eline geçen para farklılaşır.

## 12. sınıf kalfa öğrencinin maaşı ne kadar?

Kalfalık yeterliliğini kazanmış ve yüzde 50 hesabına tabi öğrenci için:

**36.521,10 TL × 0,50 = 18.260,55 TL**

Bu da mevcut yüzde 50 kuralı aynı şekilde uygulanırsa 12. sınıf kalfa öğrencinin aylık tabanının 18.260,55 TL olacağı anlamına geliyor.

## Bu rakam herkes için kesin mi?

Asgari ücretin net tutarı resmî olarak açıklandı; fakat öğrencinin hangi orana tabi olduğu okul programına, sınıfına, kalfalık durumuna ve sözleşmesine göre kontrol edilmeli. MESEM’de ücretin hangi gün yatırılacağı ve ek ödemeler de sözleşmede yazmalı. “Maaşın tamamı devlet desteği” veya “her öğrenci aynı parayı alır” gibi paylaşımlar doğru bir genelleme değil.

## 2026’ya göre ne kadar arttı?

2026 net asgari ücret 28.075,50 TL idi. Yüzde 30 hesabı 8.422,65 TL, yüzde 50 hesabı 14.037,75 TL ediyordu. 2027 hesabında yüzde 30 tabanı 2.533,68 TL, yüzde 50 tabanı 4.222,80 TL yükselmiş oldu.

Son söz: İşletmenden ödeme gününü ve oranını yazılı iste, okul koordinatörünün bildirdiği güncel kuralla karşılaştır. Bir eksik ödeme varsa dekontu ve sözleşmeni saklayıp önce okulundaki yetkiliyle görüş.`,
        sources: [WAGE_2027, WAGE_2026, MEB_RATES],
        faqs: [
            {
                question: "2027 MESEM maaşı kaç TL oldu?",
                answer: "Mevcut yüzde 30 oranı üzerinden 10.956,33 TL; yüzde 50 oranı üzerinden 18.260,55 TL hesaplanıyor. Öğrencinin kendi oranı sözleşme ve okul programından doğrulanmalı.",
            },
            {
                question: "2027 asgari ücret ne kadar?",
                answer: "1 Ocak 2027’den itibaren net asgari ücret 36.521,10 TL olarak açıklandı.",
            },
        ],
    }),
    post({
        slug: "2027-mesem-maaslari-ne-kadar-olacak",
        title: "2027 MESEM Maaşı Kaç TL? Güncel Resmî Rakamla Sınıf Sınıf Hesaplama",
        excerpt: "2027 net asgari ücret 36.521,10 TL oldu. 9, 10 ve 11. sınıf MESEM öğrencileri için yüzde 30, 12. sınıf kalfalar için yüzde 50 hesabı.",
        category: "Sektör Haberleri",
        seo_title: "2027 MESEM Maaşı Kaç TL? Güncel Hesap",
        seo_description: "2027 net asgari ücret 36.521,10 TL oldu. MESEM maaşını yüzde 30 ve yüzde 50 oranlarıyla sınıf sınıf hesapladık.",
        keywords: ["2027 MESEM maaşı", "MESEM ücretleri", "çırak maaşı 2027", "kalfa maaşı 2027"],
        content: `Bu yazı ilk yayımlandığında 35.000 TL üzerinden bir tahmin yapmıştık. Asgari ücret açıklandı ve hesap artık güncellendi: 1 Ocak 2027’den itibaren net tutar 36.521,10 TL. Mevcut yüzde 30 ve yüzde 50 kuralları uygulanırsa 9, 10 ve 11. sınıf öğrencileri 10.956,33 TL, 12. sınıftaki kalfalar 18.260,55 TL taban hesabına ulaşır.

> Hızlı cevap: 2027 net asgari ücret 36.521,10 TL. Yüzde 30 hesabı 10.956,33 TL, yüzde 50 hesabı 18.260,55 TL.

Asgari ücretin net tutarı resmî olarak açıklandı. MESEM’de öğrencinin hangi orana tabi olduğu ise sınıf, kalfalık durumu, program ve sözleşme üzerinden kontrol edilmeli.

## 2027 MESEM maaşı sınıfa göre kaç TL olabilir?

- 9. sınıf MESEM öğrencisi: Yaklaşık 10.500 TL
- 10. sınıf MESEM öğrencisi: Yaklaşık 10.500 TL
- 11. sınıf MESEM öğrencisi: Yaklaşık 10.500 TL
- 12. sınıf kalfalık yeterliliği bulunan öğrenci: Yaklaşık 17.500 TL

Bu güncel hesapta 36.521,10 TL'nin yüzde 30'u 10.956,33 TL, yüzde 50'si 18.260,55 TL'dir. İşletme yasal tabandan daha fazla ödeme yapabilir.

## Neden maaşlar sınıfa göre değişiyor?

Millî Eğitim Bakanlığının açıkladığı mevcut uygulamada 9, 10 ve 11. sınıftaki MESEM öğrencilerine net asgari ücretin en az yüzde 30'u ödenir. Kalfalık yeterliliğini kazanan 12. sınıf öğrencilerinde oran en az yüzde 50'ye çıkar. 2027'de bu oranlar değişirse rakamlar da değişir.

## 2026'dan 2027'ye ne kadar artış olabilir?

Çalışma ve Sosyal Güvenlik Bakanlığına göre 2026 net asgari ücret 28.075,50 TL'dir. Buna göre 2026'da yüzde 30 hesabı 8.422,65 TL, yüzde 50 hesabı 14.037,75 TL'dir. 2027'deki yeni tutarla:

- 9-11. sınıf için aylık artış yaklaşık 2.077 TL olabilir.
- 12. sınıf kalfalar için aylık artış yaklaşık 3.462 TL olabilir.

## Asgari ücret farklı açıklanırsa maaş ne olur?

- Net asgari ücret yüzde 20 artarsa 33.690,60 TL olur; yüzde 30 karşılığı 10.107,18 TL, yüzde 50 karşılığı 16.845,30 TL olur.
- Yüzde 25 artarsa yaklaşık 35.094,38 TL olur; yüzde 30 karşılığı yaklaşık 10.528,31 TL, yüzde 50 karşılığı yaklaşık 17.547,19 TL olur.
- Yüzde 30 artarsa 36.498,15 TL olur; yüzde 30 karşılığı 10.949,45 TL, yüzde 50 karşılığı 18.249,08 TL olur.

> Bu rakamlar mevcut oranlarla yapılmış hesaplamadır. Öğrencinin kendi sözleşmesindeki oran ve ödeme günü okuldan doğrulanmalıdır.

## Kesin 2027 MESEM ücreti ne zaman belli olur?

Kesin tutar, 2027 asgari ücreti ve ilgili uygulama esasları açıklandığında belli olur. Yeni net asgari ücreti 0,30 ile çarparak 9, 10 ve 11. sınıf tabanını; 0,50 ile çarparak kalfalık yeterliliği bulunan 12. sınıf tabanını hesaplayabilirsin. Okulundan ve resmî kurumlardan güncel bilgiyi ayrıca doğrula.

Son güncelleme: 15 Eylül 2026. Resmî tutar açıklandığında bu yazı güncellenecektir.`,
        sources: [WAGE_2026, MEB_RATES],
        faqs: [
            {
                question: "2027 MESEM maaşı belli oldu mu?",
                answer: "2027 net asgari ücret 36.521,10 TL olarak açıklandı. Mevcut oranlarla yüzde 30 hesabı 10.956,33 TL, yüzde 50 hesabı 18.260,55 TL'dir.",
            },
            {
                question: "MESEM maaşı nasıl hesaplanır?",
                answer: "Mevcut uygulamada 9, 10 ve 11. sınıflar için net asgari ücretin en az yüzde 30'u; kalfalık yeterliliği bulunan 12. sınıflar için en az yüzde 50'si esas alınır.",
            },
        ],
    }),
    post({
        slug: "2027-stajyer-maasi-ne-kadar-olacak",
        title: "2027 Stajyer Maaşı Kaç TL? Güncel Ücret Hesabı",
        excerpt: "2027 net asgari ücret 36.521,10 TL oldu. Yüzde 30 üzerinden hesaplanan öğrenci staj ücretinin güncel karşılığı 10.956,33 TL.",
        category: "Sektör Haberleri",
        seo_title: "2027 Stajyer Maaşı Kaç TL? Güncel Hesap",
        seo_description: "2027 net asgari ücret 36.521,10 TL oldu. Stajyer maaşında yüzde 30 hesabı, öğrenci türleri ve sözleşme ayrıntıları.",
        keywords: ["2027 stajyer maaşı", "staj ücreti 2027", "zorunlu staj maaşı", "staj parası"],
        content: `2027 net asgari ücret 36.521,10 TL olarak açıklandı. Ücreti net asgari ücretin yüzde 30'u üzerinden hesaplanan öğrenci için karşılığı 10.956,33 TL. Yüzde 50 oranına tabi kalfa öğrenciler için bu tutar 18.260,55 TL'ye çıkıyor.

> Kısa hesap: 36.521,10 × yüzde 30 = 10.956,33 TL. 36.521,10 × yüzde 50 = 18.260,55 TL.

Bu hesap net asgari ücretin resmî tutarı üzerinden yapılmıştır. Ancak her stajyerin aynı orana tabi olduğu düşünülmemeli; zorunlu stajın türü, okul programı ve sözleşme kontrol edilmelidir.

## 2027'de kim yaklaşık 10.500 TL alabilir?

Ücret hesabı yüzde 30 tabanına bağlı olan mesleki eğitim öğrencileri, yeni net asgari ücret üzerinden 10.956,33 TL alabilir. Ancak MESEM, mesleki ve teknik ortaöğretim, üniversite zorunlu stajı ve isteğe bağlı staj aynı kurallara tabi değildir.

## 12. sınıf kalfa öğrenciler ne kadar alabilir?

Mevcut yüzde 50 kuralı uygulanırsa kalfalık yeterliliğini kazanmış 12. sınıf MESEM öğrencisinin taban ücreti 18.260,55 TL olur.

## Her stajyer aynı maaşı mı alacak?

Hayır. Öğrencinin programı, sınıfı, sözleşmesi ve iş yerinin uygulaması tutarı değiştirebilir. İşveren tabanın üzerinde ücret, yemek veya yol desteği sağlayabilir. Çalışma günleri, ödeme tarihi ve sigortayı yapacak kurum sözleşmede açıkça yazmalıdır.

## Kesin rakam ne zaman ortaya çıkacak?

Programına uygulanan oranı net asgari ücretle çarparak taban hesabı yapabilirsin. Resmî açıklamaları, MEB duyurularını ve okulunun bildirimlerini takip et.`,
        sources: [WAGE_2027, WAGE_2026, MEB_RATES],
    }),
    post({
        slug: "mesem-nedir-kayit-sartlari-ve-egitim-sistemi",
        title: "MESEM Nedir? Kayıt Şartları, Eğitim ve İş Yeri Süreci",
        excerpt: "Mesleki Eğitim Merkezi sisteminin nasıl işlediğini, kayıt öncesi hazırlanacakları ve tarafların sorumluluklarını öğrenin.",
        category: "Staj Süreçleri",
        seo_title: "MESEM Nedir? Kayıt Şartları ve Eğitim Sistemi",
        seo_description: "MESEM nedir, kayıt nasıl yapılır, okul ve iş yeri eğitimi nasıl ilerler? Öğrenciler için anlaşılır başlangıç rehberi.",
        keywords: ["MESEM nedir", "MESEM kayıt şartları", "mesleki eğitim merkezi", "MESEM başvuru"],
        content: `MESEM, Mesleki Eğitim Merkezi programının kısa adıdır. Teorik eğitim ile bir işletmedeki uygulamalı meslek eğitimini birlikte yürütmeyi amaçlar. Program sonunda öğrencinin alanına göre kalfalık, ustalık ve diploma süreçleri gündeme gelebilir.

## Kayıttan önce ne yapmalısın?

Yaşadığın yerdeki mesleki eğitim merkezinden güncel alan listesini ve kayıt koşullarını öğren. Mesleğin çalışma ortamına, sağlık ve güvenlik koşullarına ve uzun vadeli gelişim imkânına bak.

## İş yeri bulma aşaması

Uygulamalı eğitim için ilgili meslek alanında uygun bir işletme gerekir. İş yerinin öğrenci eğitmeye uygun olması, sorumlu kişiyi görevlendirmesi ve sözleşmeyi tamamlaması beklenir. Adresi, çalışma saatlerini ve görev tanımını kayıt öncesinde incele.

## Eğitim düzeni nasıl ilerler?

Öğrenci belirli günlerde okulda teorik derslere, diğer günlerde işletmede uygulamalı eğitime katılır. Gün dağılımı ve devam koşulları okul tarafından bildirilir. Devamsızlık, iş güvenliği ve değerlendirme kuralları bağlayıcıdır.

## Sözleşmeyi okumadan imzalama

Ücret, izin, çalışma saatleri, sigorta ve tarafların sorumluluklarını kontrol et. Görev alanın dışında veya tehlikeli bir iş verildiğinde sorumlu öğretmene bildir. Kayıt takvimi ve belgeler değişebileceği için son bilgiyi bağlı olduğun MEB biriminden al.`,
        sources: [
            {
                label: "MEB MESEM kayıt ve program bilgisi",
                url: "https://midyat.meb.gov.tr/www/mesleki-egitim-merkezi-programi-kayit-olma-sureci-basladi/icerik/1296",
            },
        ],
    }),
    post({
        slug: "mesem-maasi-yatmadi-ne-yapmaliyim",
        title: "MESEM Maaşı Yatmadıysa Ne Yapmalısın? Adım Adım Kontrol",
        excerpt: "Ödeme gecikmesinde sözleşme, puantaj, banka ve okul kayıtlarını hangi sırayla kontrol etmeniz gerektiğini öğrenin.",
        category: "Staj Süreçleri",
        seo_title: "MESEM Maaşı Yatmadı: Ne Yapmalıyım?",
        seo_description: "MESEM maaşı yatmadıysa önce hangi kayıtları kontrol etmelisiniz? Okul, işletme ve resmî başvuru adımlarını inceleyin.",
        keywords: ["MESEM maaşı yatmadı", "MESEM ödeme gecikmesi", "çırak maaşı yatmadı", "staj maaşı"],
        content: `MESEM ödemesinin gecikmesi banka bilgisi, eksik puantaj, sözleşme işlemi, devamsızlık kaydı veya işletmenin ödeme sürecinden kaynaklanabilir. Sorunu yazılı kayıtlarla takip etmek çözümü hızlandırır.

## 1. Ödeme gününü ve hesabı kontrol et

Sözleşmedeki ödeme tarihine bak. IBAN'ın kendi adına olup olmadığını ve doğru kaydedilip kaydedilmediğini kontrol et. Kişisel banka bilgilerini başkalarıyla paylaşma.

## 2. İşletmeden yazılı bilgi iste

Muhasebe veya sorumlu usta öğreticiden ödemenin hangi tarihte gönderildiğini ve eksik belge bulunup bulunmadığını sor. Mümkünse yazılı yanıt al; yalnızca sözlü vaatle uzun süre bekleme.

## 3. Okul koordinatörüne bildir

Ödeme yapılmadıysa sözleşme, devam çizelgesi ve işletmeyle yaptığın görüşmenin bilgileriyle okul koordinatörüne başvur. Okul kayıtları karşılaştırıp süreci izleyebilir.

## 4. Belgelerini sakla

Sözleşme örneğini, banka hareketlerini, devam çizelgelerini ve yazışmaları sakla. Gerekirse okul müdürlüğünden veya ilçe millî eğitim müdürlüğünden güncel başvuru yolunu öğren. Bu yazı kişisel hukuki danışmanlık değildir.`,
    }),
    post({
        slug: "mesem-sigortasi-emeklilige-sayilir-mi",
        title: "MESEM Sigortası Emekliliğe Sayılır mı? Kapsamı Nasıl Kontrol Edilir?",
        excerpt: "MESEM öğrencilerinin sigorta kapsamı ile uzun vadeli emeklilik primleri arasındaki farkı ve kontrol adımlarını öğrenin.",
        category: "Staj Süreçleri",
        seo_title: "MESEM Sigortası Emekliliğe Sayılır mı?",
        seo_description: "MESEM sigortasının kapsamı nedir, emeklilik başlangıcı sayılır mı? İş kazası sigortası ile uzun vadeli prim farkı.",
        keywords: ["MESEM sigortası", "MESEM emeklilik", "staj sigortası", "iş kazası sigortası"],
        content: `MESEM ve staj sigortasında sık karıştırılan konu, sigorta kaydı görünmesi ile emekliliğe esas uzun vadeli prim ödenmesinin aynı sanılmasıdır. Öğrenciler için çoğunlukla iş kazası ve meslek hastalığı gibi kısa vadeli sigorta kolları gündeme gelir.

## Sigorta kaydı neden oluşturulur?

Uygulamalı eğitim sırasında yaşanabilecek iş kazası ve meslek hastalığı risklerine karşı öğrencinin korunması amaçlanır. Bu kayıt, normal bir çalışanın tüm sigorta kollarından bildirildiği anlamına gelmeyebilir.

## Emeklilik açısından hangi bilgiye bakılır?

Emeklilik değerlendirmesinde uzun vadeli sigorta kolları, prim günleri ve ilk uzun vadeli sigortalılık tarihi önem taşır. E-Devlet hizmet dökümündeki belge ve sigorta kolu bilgisini incelemek gerekir. Sadece işe giriş tarihi kesin sonuç vermez.

## Kayıt hatalıysa ne yapmalısın?

Okulundan sigorta giriş bildirgesini iste ve hizmet dökümüyle karşılaştır. Hata görürsen okulun ilgili birimi ve SGK ile görüş. Kişisel geçmiş sonucu değiştirebildiği için kesin değerlendirmeyi SGK'dan al.`,
        sources: [
            {
                label: "MEB: MESEM öğrencilerinin sigorta hakkı",
                url: "https://meb.gov.tr/mesleki-egitim-programlariyla-64-bin-mezun-kariyerini-yeniden-planliyor/haber/25855/tr",
            },
        ],
    }),
    post({
        slug: "2026-meslek-lisesi-staj-maasi-hesaplama",
        title: "2026 Meslek Lisesi Staj Maaşı Hesaplama ve Ödeme Rehberi",
        excerpt: "2026 net asgari ücretini temel alarak staj ve mesleki eğitim ücretini nasıl kontrol edeceğinizi öğrenin.",
        category: "Sektör Haberleri",
        seo_title: "2026 Meslek Lisesi Staj Maaşı Hesaplama",
        seo_description: "2026 meslek lisesi staj maaşı nasıl hesaplanır? Net asgari ücret, yüzde 30 oranı, sözleşme ve ödeme kontrolü.",
        keywords: [
            "2026 staj maaşı",
            "meslek lisesi staj maaşı",
            "staj maaşı hesaplama",
            "MESEM maaşı 2026",
        ],
        content: `2026 net asgari ücret 28.075,50 TL'dir. Öğrencinin programında net asgari ücretin yüzde 30'u esas alınıyorsa matematiksel karşılık 8.422,65 TL'dir. Kalfalık yeterliliğini kazanmış MESEM 12. sınıf öğrencileri için yüzde 50 hesabı 14.037,75 TL eder.

## Her stajyer için aynı tutar geçerli mi?

Hayır. Öğrencinin MESEM, mesleki ortaöğretim veya üniversite stajyeri olması sonucu etkileyebilir. İşletmenin çalışan sayısı, okul sözleşmesi ve güncel mevzuat ödeme sürecinde rol oynayabilir.

## Hesaplamayı nasıl kontrol edersin?

Sözleşmendeki oranı ve ücret tanımını bul. Oran net asgari ücrete bağlıysa 28.075,50 TL ile çarp. Eksik gün, devamsızlık veya ay içinde başlayan staj varsa ödeme farklı olabilir; hesap pusulasını iste.

## Ödeme kontrol listesi

- IBAN ve kimlik bilgilerinin doğru olduğunu kontrol et.
- Başlangıç ve bitiş tarihlerini sözleşmeyle karşılaştır.
- Devam çizelgesini zamanında teslim et.
- Ödeme gününü ve sorumlu birimi yazılı öğren.
- Eksik ödeme varsa okul koordinatörüne belgelerle başvur.

Kendi programına uygulanacak kesin tutarı okulundan ve sözleşmenden doğrula.`,
        sources: [WAGE_2026, MEB_RATES],
    }),
    post({
        slug: "zorunlu-staj-yeri-nasil-bulunur",
        title: "Zorunlu Staj Yeri Nasıl Bulunur? Baştan Sona Başvuru Planı",
        excerpt: "Bölümünüze uygun işletmeleri bulmak, başvuruları takip etmek ve okul onayını zamanında almak için uygulanabilir plan.",
        category: "Staj Süreçleri",
        seo_title: "Zorunlu Staj Yeri Nasıl Bulunur?",
        seo_description: "Zorunlu staj yeri bulma süreci: şirket listesi, CV, başvuru takibi, okul onayı ve staj sözleşmesi adımları.",
        keywords: ["zorunlu staj yeri", "staj nasıl bulunur", "staj başvurusu", "üniversite stajı"],
        content: `Zorunlu staj aramaya son haftalarda başlamak seçenekleri azaltır. Okulun staj tarihinden en az iki veya üç ay önce hazırlığa başlamak, görüşmelere ve evrak onayına zaman kazandırır.

## Okul koşullarını yazılı çıkar

Kaç iş günü staj yapacağını, kabul edilen tarihleri, işletmede bulunması gereken birim veya yetkili şartını ve belgeleri öğren. Okulun onaylamayacağı yerde staja başlamak zaman kaybına yol açabilir.

## Hedef işletme listesi oluştur

Büyük şirketlerin yanında KOBİ'leri, organize sanayi bölgelerini, teknopark şirketlerini ve bölümünle ilişkili kurumları araştır. En az 20 işletmelik liste oluştur; iletişim kişisini ve başvuru kanalını kaydet.

## Başvurunu pozisyona göre düzenle

CV'nin üstünde bölümünü, zorunlu staj tarihini ve ilgili becerilerini açıkça belirt. Kısa e-postanda neden o işletmenin alanıyla ilgilendiğini söyle. Aynı genel metni herkese göndermek yerine iki cümleyi işletmeye göre değiştir.

## Takip tablosu kullan

Başvuru tarihi, iletişim adresi, yanıt ve sonraki adımı tek tabloda tut. Beş ila yedi iş günü sonra nazik takip mesajı gönder. Kabul alınca görev tanımını okul koordinatörüne iletip onayı kesinleştir.`,
    }),
    post({
        slug: "staj-icin-cv-nasil-hazirlanir-ornek",
        title: "Staj İçin CV Nasıl Hazırlanır? Deneyimsiz Öğrenci Örneği",
        excerpt: "İş deneyimi olmayan öğrenciler için CV bölümleri, proje anlatımı, beceri seçimi ve sık yapılan hatalar.",
        category: "CV Hazırlama",
        seo_title: "Staj İçin CV Nasıl Hazırlanır? Örnek Rehber",
        seo_description: "Deneyiminiz yoksa staj CV'si nasıl hazırlanır? Eğitim, proje, beceri ve iletişim bölümlerini örneklerle sıralayın.",
        keywords: ["staj CV örneği", "öğrenci CV", "deneyimsiz CV", "staj başvurusu CV"],
        content: `Staj CV'sinin amacı uzun iş geçmişi göstermek değil, öğrenme kapasiteni ve alana ilgini kanıtlamaktır. Bir sayfalık, düzenli ve pozisyona göre uyarlanmış CV çoğu öğrenci için yeterlidir.

## Üst bölümde bulunması gerekenler

Ad soyad, telefon, profesyonel e-posta, şehir ve varsa portfolyo veya proje bağlantısı ekle. Tam açık adres, kimlik numarası, aile bilgileri ve gerekli olmayan hassas verileri yazma.

## Deneyim yerine projelerini anlat

Okul projesi, atölye çalışması, gönüllülük veya kişisel çalışma da deneyim gösterebilir. “Web sitesi yaptım” yerine kullandığın araçları, sorumluluğunu ve sonucu bir veya iki cümlede açıkla.

## Beceri listesini kanıtla

İlanda geçen ve gerçekten kullanabildiğin becerileri seç. Her programa “ileri seviye” yazmak güveni azaltır. Görüşmede uygulama sorusu gelebileceğini unutma.

## Basit CV sıralaması

- İletişim ve kısa profil özeti
- Eğitim bilgileri
- İlgili projeler ve uygulamalar
- Teknik ve kişisel beceriler
- Yabancı dil, sertifika ve gönüllülük

Dosyayı PDF olarak ad-soyad-staj-cv biçiminde kaydet. Yazım hatalarını kontrol et ve her ilandan önce beceri sıralamasını güncelle.`,
    }),
    post({
        slug: "staj-mulakati-sorulari-ve-cevaplari",
        title: "Staj Mülakatında Sorulan 12 Soru ve Cevap Hazırlama Yöntemi",
        excerpt: "Staj görüşmelerinde sık sorulan soruların amacını ve ezber yapmadan güçlü cevap hazırlama yöntemini öğrenin.",
        category: "Mülakat İpuçları",
        seo_title: "Staj Mülakatı Soruları ve Cevapları",
        seo_description: "Staj mülakatında en çok sorulan 12 soru ve deneyimsiz öğrenciler için cevap hazırlama ipuçları.",
        keywords: ["staj mülakatı soruları", "staj görüşmesi", "mülakat cevapları", "stajyer mülakatı"],
        content: `Staj mülakatında senden yıllarca deneyim beklenmez. İşveren temel bilgini, iletişimini, sorumluluk alma biçimini ve öğrenme isteğini anlamaya çalışır. Ezber yerine her soru için kısa örnek hazırla.

## Sık sorulan 12 soru

- Kendinden kısaca bahseder misin?
- Neden bu alanda staj yapmak istiyorsun?
- Neden işletmemizi seçtin?
- En yararlı okul projen hangisiydi?
- Güçlü yönün nedir?
- Geliştirmek istediğin yönün nedir?
- Takımda anlaşmazlık yaşarsan ne yaparsın?
- Çözdüğün zor bir problemi anlatır mısın?
- Bilmediğin görev verilirse nasıl ilerlersin?
- Hangi günler çalışabilirsin?
- Stajdan ne öğrenmek istiyorsun?
- Bize sormak istediğin bir şey var mı?

## Cevapları nasıl hazırlamalısın?

Durum, görev, yaptığın hareket ve sonuç sırasını kullan. Okul projesi, takım ödevi, spor veya gönüllülük deneyimi uygun örnekler sunar. Sonucu mümkün olduğunca somut anlat.

## Sen de soru sor

Görev tanımı, ekip, geri bildirim düzeni ve ilk hafta beklentilerini sor. Ücret, çalışma saatleri, yemek, yol ve evrak sürecini netleştir. Bilmediğin soruda dürüst olup öğrenme yolunu açıklamak tahmin yürütmekten daha güvenlidir.`,
    }),
    post({
        slug: "stajin-ilk-gunu-ne-yapilir",
        title: "Stajın İlk Günü Ne Yapılır? Öğrenciler İçin Hazırlık Listesi",
        excerpt: "Stajın ilk gününde yanınızda bulunması gerekenler, sorulacak sorular ve profesyonel başlangıç için kontrol listesi.",
        category: "Staj Süreçleri",
        seo_title: "Stajın İlk Günü Ne Yapılır? Hazırlık Listesi",
        seo_description: "Stajın ilk gününde ne giyilir, ne götürülür ve hangi sorular sorulur? Öğrenciler için pratik başlangıç rehberi.",
        keywords: ["stajın ilk günü", "stajda ne yapılır", "staj hazırlığı", "ilk gün kıyafet"],
        content: `Stajın ilk günü senden her şeyi bilmen beklenmez. Zamanında gelmen, talimatları dinlemen ve anlamadığın noktaları sorman güçlü başlangıç için yeterlidir. Bir gün önce ulaşım planını ve kıyafet kuralını kontrol et.

## Yanında neler bulunmalı?

Kimlik, okulun istediği belgeler, küçük not defteri, kalem ve gerekiyorsa kişisel koruyucu ekipman bulundur. İşletme özel cihaz istemediyse değerli ekipmanlarını izinsiz götürme.

## İlk gün hangi soruları sorabilirsin?

- Doğrudan sorumlu olduğum kişi kim?
- Çalışma ve mola saatleri nedir?
- Acil durumda hangi prosedürü izlemeliyim?
- Hangi alanlara giriş yetkim var?
- İlk hafta benden ne bekleniyor?
- Devam çizelgesi nasıl onaylanacak?

## İş güvenliğini önceliklendir

Makine, elektrik, kimyasal veya kişisel veri içeren sistemle çalışacaksan eğitim almadan işlem yapma. Koruyucu ekipmanı kullan ve risk gördüğünde sorumluya bildir.

## Gün sonunda değerlendirme yap

Öğrendiğin isimleri, kullanılan araçları ve ertesi günün görevlerini not et. Sorumluna eksik yaptığın bir şey olup olmadığını sor. Bu notlar staj defterini hazırlarken büyük kolaylık sağlar.`,
    }),
];
export function mergeBlogPosts(databasePosts = []) {
    const bySlug = new Map();
    for (const item of STATIC_BLOG_POSTS)
        bySlug.set(item.slug, item);
    for (const item of databasePosts) {
        const editorial = bySlug.get(item.slug);
        bySlug.set(item.slug, mergeEditorialPost(editorial, item));
    }
    return [...bySlug.values()].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}
export function mergeEditorialPost(editorial, databasePost) {
    if (!editorial)
        return databasePost;
    const editorialUpdated = new Date(editorial.updated_at || editorial.created_at).getTime();
    const databaseUpdated = new Date(databasePost.updated_at || databasePost.created_at).getTime();
    if (databaseUpdated >= editorialUpdated)
        return { ...editorial, ...databasePost };
    return {
        ...databasePost,
        ...editorial,
        id: databasePost.id,
        view_count: databasePost.view_count,
    };
}
