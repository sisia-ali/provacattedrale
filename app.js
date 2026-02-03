(() => {
  const YT_SHORT_ID = "x2aYs3tqbek";
  const MAP_LAT = 41.4634722;
  const MAP_LNG = 15.5439167;

  const images = ["cattedrale2.JPG", "cattedr.JPG", "cattdrl.JPG", "catt.JPG"];

  const mediaStage = document.getElementById("mediaStage");
  const heroButton = document.getElementById("heroButton");
  const textArea = document.getElementById("textArea");
  const tools = Array.from(document.querySelectorAll(".tool"));

  let galleryTimer = null;
  let galleryIndex = 0;

  const clearTimers = () => {
    if (galleryTimer) { clearInterval(galleryTimer); galleryTimer = null; }
  };

  const setActive = (mode) => {
    tools.forEach(b => b.classList.toggle("active", b.dataset.mode === mode));
  };

  const setStageHTML = (html) => {
    clearTimers();
    mediaStage.innerHTML = html;
  };

  const showHero = () => {
    setActive(null);
    setStageHTML(`
      <button id="heroButton" class="hero-button" aria-label="Apri video">
        <img id="heroImage" src="ct+.jpg" alt="Cattedrale - immagine principale" />
        <span class="hint">Clicca sull’immagine per aprire il video</span>
      </button>
    `);
    const hb = document.getElementById("heroButton");
    hb.addEventListener("click", () => showVideo());
  };

  const showVideo = () => {
    setActive("video");
    setStageHTML(`
      <iframe class="embed"
        src="https://www.youtube.com/embed/${YT_SHORT_ID}?rel=0&modestbranding=1"
        title="Video Cattedrale"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen>
      </iframe>
    `);
  };

  const showMap = () => {
    setActive("mappa");
    const q = encodeURIComponent(`${MAP_LAT},${MAP_LNG}`);
    setStageHTML(`
      <iframe class="embed"
        src="https://www.google.com/maps?q=${q}&z=18&output=embed"
        title="Google Maps - Cattedrale di Foggia"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade">
      </iframe>
    `);
  };

  const show3D = () => {
    setActive("3d");
    setStageHTML(`
      <iframe class="embed"
        title="Cappellone Delle Croci (FIX)"
        frameborder="0"
        allow="autoplay; fullscreen; xr-spatial-tracking"
        xr-spatial-tracking
        execution-while-out-of-viewport
        execution-while-not-rendered
        web-share
        allowfullscreen
        mozallowfullscreen="true"
        webkitallowfullscreen="true"
        src="https://sketchfab.com/models/c2e4aae984aa462f81993e089648866d/embed">
      </iframe>
    `);
  };

  const renderGallery = () => {
    const img = images[galleryIndex % images.length];
    const badge = `${(galleryIndex % images.length) + 1} / ${images.length}`;
    setStageHTML(`
      <div class="gallery" aria-label="Galleria immagini">
        <span class="badge">${badge}</span>
        <img src="${img}" alt="Immagine ${badge}" />
        <div class="controls">
          <button class="btn" id="prevBtn" aria-label="Immagine precedente">◀</button>
          <button class="btn" id="nextBtn" aria-label="Immagine successiva">▶</button>
        </div>
      </div>
    `);

    document.getElementById("prevBtn").addEventListener("click", () => {
      galleryIndex = (galleryIndex - 1 + images.length) % images.length;
      renderGallery();
    });
    document.getElementById("nextBtn").addEventListener("click", () => {
      galleryIndex = (galleryIndex + 1) % images.length;
      renderGallery();
    });
  };

  const showImages = () => {
    setActive("immagini");
    galleryIndex = 0;
    renderGallery();
    // auto-rotazione ogni 4s
    galleryTimer = setInterval(() => {
      galleryIndex = (galleryIndex + 1) % images.length;
      renderGallery();
    }, 4000);
  };

  const showApprofondimento = async () => {
    setActive("approfondimento");
    try{
      const res = await fetch("approfondimento.txt", { cache: "no-store" });
      const txt = await res.text();
      // semplice formattazione: righe vuote -> paragrafi
      const safe = txt
        .split(/\n\s*\n/g)
        .map(p => p.trim())
        .filter(Boolean)
        .map(p => `<p>${escapeHtml(p).replace(/\n/g, "<br>")}</p>`)
        .join("");
      textArea.innerHTML = safe || "<p>(Il file approfondimento.txt è vuoto.)</p>";
    }catch(e){
      textArea.innerHTML = "<p>Non riesco a caricare <strong>approfondimento.txt</strong>. Verifica che sia nella stessa cartella di index.html.</p>";
    }
  };

  function escapeHtml(str){
    return str
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  // Hook: click sull'immagine iniziale -> video
  // (se l'HTML viene rigenerato, l'evento viene riassegnato in showHero)
  tools.forEach(btn => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.mode;
      if (mode === "immagini") showImages();
      else if (mode === "mappa") showMap();
      else if (mode === "video") showVideo();
      else if (mode === "3d") show3D();
      else if (mode === "approfondimento") showApprofondimento();
    });
  });

  // avvio
  showHero();
})();
