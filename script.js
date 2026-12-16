
let MODEL = "Xenova/gelan-c_all";
let gorevAktifmi = false;

const { AutoModel, AutoProcessor, RawImage, pipeline } =
    await import("https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2");


const TURKCE = {
    person: "İnsan",
    bicycle: "Bisiklet",
    car: "Otomobil",
    motorcycle: "Motosiklet",
    airplane: "Uçak",
    bus: "Otobüs",
    train: "Tren",
    truck: "Kamyon",
    boat: "Tekne",
    "traffic light": "Trafik ışığı",
    "fire hydrant": "Yangın musluğu",
    "stop sign": "Dur levhası",
    "parking meter": "Parkmetre",
    bench: "Bank",
    bird: "Kuş",
    cat: "Kedi",
    dog: "Köpek",
    horse: "At",
    sheep: "Koyun",
    cow: "İnek",
    elephant: "Fil",
    bear: "Ayı",
    zebra: "Zebra",
    giraffe: "Zürafa",
    backpack: "Sırt çantası",
    umbrella: "Şemsiye",
    handbag: "El çantası",
    tie: "Kravat",
    suitcase: "Bavul",
    frisbee: "Frizbi",
    skis: "Kayak takımı",
    snowboard: "Snowboard",
    "sports ball": "Spor topu",
    kite: "Uçurtma",
    "baseball bat": "Beyzbol sopası",
    "baseball glove": "Beyzbol eldiveni",
    skateboard: "Kaykay",
    surfboard: "Sörf tahtası",
    "tennis racket": "Tenis raketi",
    bottle: "Şişe",
    "wine glass": "Şarap kadehi",
    cup: "Fincan",
    fork: "Çatal",
    knife: "Bıçak",
    spoon: "Kaşık",
    bowl: "Kase",
    banana: "Muz",
    apple: "Elma",
    sandwich: "Sandviç",
    orange: "Portakal",
    broccoli: "Brokoli",
    carrot: "Havuç",
    "hot dog": "Sosisli sandviç",
    pizza: "Pizza",
    donut: "Donut",
    cake: "Pasta",
    chair: "Sandalye",
    couch: "Kanepe",
    "potted plant": "Saksı bitkisi",
    bed: "Yatak",
    "dining table": "Yemek masası",
    toilet: "Tuvalet",
    tv: "Televizyon",
    laptop: "Dizüstü bilgisayar",
    mouse: "Bilgisayar faresi",
    remote: "Uzaktan kumanda",
    keyboard: "Klavye",
    "cell phone": "Cep telefonu",
    microwave: "Mikrodalga fırın",
    oven: "Fırın",
    toaster: "Ekmek kızartma makinesi",
    sink: "Lavabo",
    refrigerator: "Buzdolabı",
    book: "Kitap",
    clock: "Saat",
    vase: "Vazo",
    scissors: "Makas",
    "teddy bear": "Oyuncak ayı",
    "hair drier": "Saç kurutma makinesi",
    toothbrush: "Diş fırçası"
};
const RENKLER = [
    "#EF4444", "#4299E1", "#059669", "#FBBF24", "#7B3AC2",
    "#ED507A", "#06B6D4", "#F97316", "#84CC16", "#A855F7",
    "#EC4899", "#14B8A6", "#6366F1", "#D946EF", "#0EA5E9",
    "#65A30D", "#DC2626", "#2563EB", "#9333EA", "#C2410C",
    "#0891B2", "#4D7C0F", "#BE185D", "#4338CA", "#CA8A04",
    "#15803D", "#7E22CE", "#0369A1", "#B91C1C", "#0F766E",
    "#A21CAF", "#1D4ED8", "#D97706", "#047857", "#6D28D9",
    "#DB2777", "#0284C7", "#65A30D", "#EA580C", "#4F46E5",
    "#059669", "#C026D3", "#0369A1", "#B45309", "#15803D",
    "#7C3AED", "#BE123C", "#0E7490", "#A16207", "#166534",
    "#6B21A8", "#9D174D", "#1E40AF", "#92400E", "#115E59",
    "#86198F", "#1E3A8A", "#9A3412", "#14532D", "#581C87",
    "#831843", "#1E3A8A", "#78350F", "#134E4A", "#701A75",
    "#312E81", "#7F1D1D", "#164E63", "#365314", "#4C1D95",
    "#9F1239", "#1D4ED8", "#854D0E", "#166534", "#6B21A8",
    "#9D174D", "#075985", "#713F12", "#064E3B", "#581C87"
];

let katman = document.getElementById('katman')
let dosya = document.getElementById("dosya");
let video = document.getElementById("video");
let canvas = document.getElementById("tuval");
let baglam = canvas.getContext("2d", { willReadyFrequently: true })
let kapsayici = document.getElementById("kapsayici")
let btn = document.getElementById('oynat')
let esik = document.getElementById('esik')
let boyut = document.getElementById('boyut')
let boyutDeger = document.getElementById('boyut-deger')


dosya.addEventListener("change", function () {
    const yuklenen = dosya.files[0];
    if (!yuklenen) return;
    btn.disabled = false
    // Video dosyası kontrolü
    if (!yuklenen.type.startsWith("video/")) {
        alert("Lütfen bir video dosyası seçin.");
        return;
    }

    // Eski blob adresini temizle
    if (video.src.startsWith("blob:")) {
        URL.revokeObjectURL(video.src);
    }
    // Yeni video adresi
    video.src = URL.createObjectURL(yuklenen);
    kapsayici.style.overflow = "visible";
    // Videoyu görünür yap
    // video.style.width = "100%";
    // video.style.height = "100%";
    // video.style.opacity = "1";

});

video.onloadedmetadata = () => {
    video.style.position = "absolute";
    const olcek = Math.min(1, 640 / video.videoWidth)
    canvas.width = Math.round(video.videoWidth * olcek)
    canvas.height = Math.round(video.videoHeight * olcek)
    kapsayici.style.width = canvas.width + 'px'
    kapsayici.style.height = canvas.height + 'px'
    //video.load();
    gorevAktifmi = true
    video.play();
    kareIsle()

}

function kopyala() {
    if (video.readyState >= 2)
        baglam.drawImage(video, 0, 0, canvas.width, canvas.height)
    requestAnimationFrame(kopyala)
}

kopyala()

async function kutuCiz(kutular, w, h) {
    katman.innerHTML = "";
    for (const [xmin, ymin, xmax, ymax, skor, sinif] of kutular) {
        //console.log(Object.values(TURKCE)[sinif])
        let etiket = Object.values(TURKCE)[sinif]
        let span = document.createElement("span")
        span.textContent = etiket
        span.style.background = RENKLER[sinif];

        const kutu = document.createElement('div');
        kutu.className = 'kutu';
        kutu.style.borderColor = RENKLER[sinif];
        kutu.style.left = (100 * xmin) / w + "%";
        kutu.style.top = (100 * ymin) / h + "%";
        kutu.style.width = (100 * (xmax - xmin)) / w + "%";
        kutu.style.height = (100 * (ymax - ymin)) / h + "%";
        kutu.appendChild(span)
        katman.appendChild(kutu);

    }
}


async function kareIsle() {
    let width = canvas.width
    let height = canvas.height
    let piksel = baglam.getImageData(0, 0, width, height).data;
    let goruntu = new RawImage(piksel, width, height, 4);
    let girdi = await processor(goruntu)
    let cikti = await model(girdi)
    let [w, h] = girdi.reshaped_input_sizes[0].reverse();
    //console.log(w,h)
    let nesneler = cikti.outputs.tolist()
        .filter(([xmin, ymin, xmax, ymax, skor, id]) =>
            (skor > esik.value));


    //console.log(nesneler)
    await kutuCiz(nesneler, w, h)
    //return [nesneler, w, h];
    if (gorevAktifmi == true) {
        requestAnimationFrame(kareIsle)
    }

}

btn.addEventListener('click', async () => {
    let text = btn.textContent
    if (text == "Duraklat") {
        video.pause()
        btn.textContent = 'Oynat'
        gorevAktifmi = false
        //let [kutular,w,h] = await kareIsle()
        //kutuCiz(kutular,w,h)
    }
    else {
        gorevAktifmi = true
        kareIsle()
        video.play()
        btn.textContent = 'Duraklat'
    }
})

boyut.addEventListener('input', () => {
    boyutDeger.textContent = boyut.value;
    if (ozellikCikarici) ozellikCikarici.size = { shortest_edge: Number(boyut.value) };
})

let model = null
let processor = null
let ozellikCikarici = null

async function loadModel() {
    processor = await AutoProcessor.from_pretrained(MODEL)
    // 4.x'te AutoProcessor bu sınıfı image_processor altına koyuyor; feature_extractor undefined.
    ozellikCikarici = processor.image_processor ?? processor.feature_extractor;
    ozellikCikarici.size = { shortest_edge: 64 };
    boyut.disabled = false;
    let durum = document.getElementById("durum");
    let adaptor = "gpu" in navigator ? await navigator.gpu.requestAdapter() : null;
    if (adaptor) {
        let tip = adaptor.features.has("shader-f16") ? "fp16" : "fp32";
        try {
            model = await AutoModel.from_pretrained(MODEL, { device: "webgpu", dtype: tip });
            durum.textContent = "Model hazır: WebGPU (" + tip + ")";
            return;
        } catch (hata) {
            console.warn("WebGPU (" + tip + ") başarısız, WASM'a dönülüyor:", hata);
        }
    }
    model = await AutoModel.from_pretrained(MODEL);
    durum.textContent = "Model hazır: WASM (CPU)";
}

loadModel().then(kareIsle)

