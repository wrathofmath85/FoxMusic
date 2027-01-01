(() => {
  const $ = id => document.getElementById(id);
  const audio = $("audio");
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5l14 8.5-14 8.5z"/></svg>';
  const PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h5v16H5zM14 4h5v16h-5z"/></svg>';
  // The colors of the music staff, left to right. Each song gets the next one.
  const COLORS = ["#f0a04b", "#d9c14a", "#6cc777", "#4fb3d9", "#7d8cf0", "#b27ae0", "#e8776a"];
  const SORTS = {
    date: (a, b) => (b.date || "").localeCompare(a.date || "") || SORTS.title(a, b),
    title: (a, b) => a.title.localeCompare(b.title, "en", { numeric: true })
  };
  const shown = SONGS.filter(s => s.audio || s.suno).sort(SORTS.date);
  const GENRES = { Pop: /pop\b(?!-punk)/i, Comedy: /comedy/i, Rock: /rock|punk/i, Dance: /dance/i, Anthems: /anthem/i, Country: /country/i, Holiday: /holiday/i };
  let playable = shown.filter(s => s.audio);
  let queue = playable, current = null;

  function el(tag, props = {}, ...kids) {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...kids);
    return n;
  }
  function niceDate(text) {
    const [y, m, d] = (text || "").slice(0, 10).split("-").map(Number);
    return y && m && d ? new Date(y, m - 1, d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "";
  }
  const clock = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");

  function start() {
    audio.play().catch(e => { if (e.name !== "AbortError") $("time").textContent = "This song didn’t load"; });
  }
  function play(song) {
    current = song;
    audio.src = song.audio;
    $("player").hidden = false;
    $("now").textContent = song.title;
    $("time").textContent = "0:00";
    document.documentElement.style.setProperty("--c", song.color);
    if ("mediaSession" in navigator) navigator.mediaSession.metadata = new MediaMetadata({
      title: song.title, artist: "Fox Music", artwork: [{ src: song.cover || "images/fox-icon.jpg" }]
    });
    start();
  }
  const toggle = () => audio.paused ? start() : audio.pause();
  function skip(by) {
    const n = queue.length;
    play(queue[(queue.indexOf(current) + by + n) % n]);
  }
  function previous() {
    if (audio.currentTime > 3) audio.currentTime = 0; else skip(-1);
  }
  function shuffled(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  shown.forEach((song, i) => {
    song.color = COLORS[i % COLORS.length];
    const disc = el("span", { className: "disc", innerHTML: PLAY });
    if (song.cover) {
      disc.classList.add("art");
      disc.style.backgroundImage = `url("${song.cover}")`;
    }
    const note = song.audio ? song.genre : "Listen on Suno";
    const label = el("span", {}, el("b", { textContent: song.title }), el("small", {}, el("span", { textContent: note }), el("span", { textContent: niceDate(song.date) })));
    let main;
    if (song.audio) {
      main = el("button", { className: "song", type: "button" }, disc, label);
      main.onclick = () => {
        if (current === song) return toggle();
        queue = playable;
        play(song);
      };
    } else main = el("a", { className: "song", href: song.suno }, disc, label);

    const item = el("li", {}, main);
    item.style.setProperty("--song", song.color);
    const tabs = el("div", { className: "tabs" });
    const panel = (name, text, fill) => {
      if (!text.trim()) return;
      const box = el("div", { className: "words " + name.toLowerCase(), hidden: true, id: name + i });
      fill(box, text.trim());
      const tab = el("button", { type: "button", textContent: name });
      tab.setAttribute("aria-label", name + " for " + song.title);
      tab.setAttribute("aria-controls", box.id);
      tab.setAttribute("aria-expanded", "false");
      tab.onclick = () => {
        const open = box.hidden;
        item.querySelectorAll(".words").forEach(w => w.hidden = true);
        tabs.querySelectorAll("button").forEach(t => t.setAttribute("aria-expanded", "false"));
        box.hidden = !open;
        tab.setAttribute("aria-expanded", String(open));
      };
      tabs.append(tab);
      boxes.push(box);
    };
    const boxes = [];
    const paragraphs = (box, text) => text.split(/\n\s*\n/).forEach(block => {
      // "[Bridge – Dramatic Build]" shows as "Bridge"
      const label = block.match(/^\[([^\]–]+?)\s*(?:–[^\]]*)?\]$/);
      box.append(label ? el("h3", { textContent: label[1] }) : el("p", {}, ...block.split("\n").map(line => el("span", { textContent: line }))));
    });
    panel("Lyrics", song.lyrics, paragraphs);
    panel("Inspiration", song.inspiration, (box, text) => {
      if (song.cover) box.append(el("img", { src: song.cover, alt: "Cover art for " + song.title, loading: "lazy" }));
      paragraphs(box, text);
    });
    if (boxes.length) item.append(tabs, ...boxes);
    song.paint = () => {
      const on = current === song;
      item.classList.toggle("on", on);
      disc.innerHTML = on && !audio.paused ? PAUSE : PLAY;
    };
    song.item = item;
    $("songs").append(item);
  });

  // Genre buttons. Play all and Shuffle use whatever is showing.
  let genre = "All";
  function filter(name) {
    genre = name;
    const match = s => name === "All" || GENRES[name].test(s.genre);
    shown.forEach(s => { s.item.hidden = !match(s); });
    playable = shown.filter(s => s.audio && match(s));
    $("genres").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.textContent === name)));
  }
  ["All", ...Object.keys(GENRES).filter(g => shown.some(s => GENRES[g].test(s.genre)))].forEach(name => {
    const b = el("button", { type: "button", textContent: name });
    b.onclick = () => filter(name);
    $("genres").append(b);
  });
  function sortBy(how) {
    shown.sort(SORTS[how]);
    $("songs").append(...shown.map(s => s.item));
    $("sort").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.sort === how)));
    filter(genre);
  }
  $("sort").querySelectorAll("button").forEach(b => { b.onclick = () => sortBy(b.dataset.sort); });
  sortBy("date");

  $("actions").hidden = !playable.length;
  $("all").onclick = () => { queue = playable; play(queue[0]); };
  $("shuffle").onclick = () => { queue = shuffled(playable); play(queue[0]); };
  $("toggle").onclick = toggle;
  $("next").onclick = () => skip(1);
  $("prev").onclick = previous;
  $("seek").oninput = e => { if (audio.duration) audio.currentTime = e.target.value / 100 * audio.duration; };
  if ("mediaSession" in navigator) {
    navigator.mediaSession.setActionHandler("nexttrack", () => skip(1));
    navigator.mediaSession.setActionHandler("previoustrack", previous);
  }

  function paint() {
    shown.forEach(s => s.paint());
    $("toggle").innerHTML = audio.paused ? PLAY : PAUSE;
    $("toggle").setAttribute("aria-label", audio.paused ? "Play" : "Pause");
  }
  audio.onplay = audio.onpause = paint;
  audio.ontimeupdate = () => {
    if (!audio.duration) return;
    const pct = audio.currentTime / audio.duration * 100;
    $("seek").value = pct;
    $("ring").classList.toggle("on", pct > 0);
    $("ring").style.strokeDasharray = pct + " 100";
    $("time").textContent = clock(audio.currentTime) + " / " + clock(audio.duration);
  };
  // Keep going until the end of the list, then stop.
  audio.onended = () => { if (queue.indexOf(current) < queue.length - 1) skip(1); else paint(); };
  paint();
})();
