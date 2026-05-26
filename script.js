const albums = [
  {
    artist: "The Beatles",
    title: "Abbey Road",
    file: "album_covers/01_the_beatles_abbey_road_2019_mix.jpg",
  },
  {
    artist: "Pink Floyd",
    title: "The Dark Side of the Moon",
    file: "album_covers/02_pink_floyd_the_dark_side_of_the_moon.jpg",
  },
  {
    artist: "Nirvana",
    title: "Nevermind",
    file: "album_covers/03_nirvana_nevermind.jpg",
  },
  {
    artist: "Michael Jackson",
    title: "Thriller",
    file: "album_covers/04_michael_jackson_thriller.jpg",
  },
  {
    artist: "Fleetwood Mac",
    title: "Rumours",
    file: "album_covers/05_fleetwood_mac_rumours.jpg",
  },
  {
    artist: "David Bowie",
    title: "Ziggy Stardust",
    file: "album_covers/06_david_bowie_the_rise_and_fall_of_ziggy_stardust_and_the_spiders_from_mars_2012_remaster.jpg",
  },
  {
    artist: "The Velvet Underground",
    title: "The Velvet Underground & Nico",
    file: "album_covers/07_the_velvet_underground_and_nico_the_velvet_underground_and_nico_45th_anniversary_edition.jpg",
  },
  {
    artist: "Radiohead",
    title: "OK Computer",
    file: "album_covers/08_radiohead_ok_computer.jpg",
  },
  {
    artist: "Prince & The Revolution",
    title: "Purple Rain",
    file: "album_covers/09_prince_and_the_revolution_purple_rain.jpg",
  },
  {
    artist: "Kanye West",
    title: "My Beautiful Dark Twisted Fantasy",
    file: "album_covers/10_kanye_west_my_beautiful_dark_twisted_fantasy.jpg",
  },
  {
    artist: "Kendrick Lamar",
    title: "good kid, m.A.A.d city",
    file: "album_covers/11_kendrick_lamar_good_kid_m_a_a_d_city.jpg",
  },
  {
    artist: "Lauryn Hill",
    title: "The Miseducation of Lauryn Hill",
    file: "album_covers/12_lauryn_hill_the_miseducation_of_lauryn_hill.jpg",
  },
  {
    artist: "Miles Davis",
    title: "Kind of Blue",
    file: "album_covers/13_miles_davis_kind_of_blue.jpg",
  },
  {
    artist: "John Coltrane",
    title: "A Love Supreme",
    file: "album_covers/14_john_coltrane_a_love_supreme.jpg",
  },
  {
    artist: "Daft Punk",
    title: "Discovery",
    file: "album_covers/15_daft_punk_discovery.jpg",
  },
  {
    artist: "Beyonce",
    title: "Lemonade",
    file: "album_covers/16_beyonc_lemonade.jpg",
  },
  {
    artist: "Taylor Swift",
    title: "1989",
    file: "album_covers/17_taylor_swift_1989.jpg",
  },
  {
    artist: "Billie Eilish",
    title: "When We All Fall Asleep, Where Do We Go?",
    file: "album_covers/18_billie_eilish_when_we_all_fall_asleep_where_do_we_go.jpg",
  },
  {
    artist: "Amy Winehouse",
    title: "Back to Black",
    file: "album_covers/19_amy_winehouse_back_to_black.jpg",
  },
  {
    artist: "Adele",
    title: "21",
    file: "album_covers/20_adele_21.jpg",
  },
  {
    artist: "Arctic Monkeys",
    title: "AM",
    file: "album_covers/21_arctic_monkeys_am.jpg",
  },
  {
    artist: "The Strokes",
    title: "Is This It",
    file: "album_covers/22_the_strokes_is_this_it.jpg",
  },
  {
    artist: "The Clash",
    title: "London Calling",
    file: "album_covers/23_the_clash_london_calling_expanded_edition.jpg",
  },
  {
    artist: "Joy Division",
    title: "Unknown Pleasures",
    file: "album_covers/24_joy_division_unknown_pleasures_2019_digital_master.jpg",
  },
  {
    artist: "Metallica",
    title: "Master of Puppets",
    file: "album_covers/25_metallica_master_of_puppets_expanded_edition.jpg",
  },
  {
    artist: "AC/DC",
    title: "Back In Black",
    file: "album_covers/26_ac_dc_back_in_black.jpg",
  },
  {
    artist: "Bob Dylan",
    title: "Highway 61 Revisited",
    file: "album_covers/27_bob_dylan_highway_61_revisited.jpg",
  },
  {
    artist: "Joni Mitchell",
    title: "Blue",
    file: "album_covers/28_joni_mitchell_blue.jpg",
  },
  {
    artist: "Marvin Gaye",
    title: "What's Going On",
    file: "album_covers/29_marvin_gaye_what_s_going_on.jpg",
  },
  {
    artist: "Stevie Wonder",
    title: "Songs in the Key of Life",
    file: "album_covers/30_stevie_wonder_songs_in_the_key_of_life.jpg",
  },
];

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const topLayer = document.querySelector(".arc-layer-top");
const bottomLayer = document.querySelector(".arc-layer-bottom");
const focus = document.querySelector(".focus");
const focusCover = document.querySelector(".focus-cover");
const focusImage = document.querySelector(".focus-cover-image");
const focusTitle = document.querySelector(".focus-title");
const focusArtist = document.querySelector(".focus-artist");
const focusReflection = document.querySelector(".focus-reflection");
const playButton = document.querySelector(".play-button");
const playLabel = document.querySelector(".play-label");

const lanes = [
  {
    name: "top",
    el: topLayer,
    albums: albums.slice(0, 18),
    direction: 1,
    offset: 0.03,
    speed: 0.000018,
    targetSpeed: 0.000018,
    normalSpeed: 0.000018,
    hoverSpeed: 0.0000038,
    slowUntil: 0,
    cards: [],
  },
  {
    name: "bottom",
    el: bottomLayer,
    albums: albums.slice(12, 30),
    direction: -1,
    offset: 0.72,
    speed: 0.000015,
    targetSpeed: 0.000015,
    normalSpeed: 0.000015,
    hoverSpeed: 0.000003,
    slowUntil: 0,
    cards: [],
  },
];

const pointer = {
  targetX: 0,
  targetY: 0,
  x: 0,
  y: 0,
  shineX: 50,
  shineY: 42,
  clientX: -9999,
  clientY: -9999,
  inFocusRange: false,
  targetTiltX: 0,
  targetTiltY: 0,
  targetTiltRx: 0,
  targetTiltRy: 0,
  tiltX: 0,
  tiltY: 0,
  tiltRx: 0,
  tiltRy: 0,
};

let activeFlyer = null;
let selectedAlbum = albums[0];
let lastTime = performance.now();
let previewPlaying = false;

function retryImageOnce(image, src) {
  if (image.dataset.retry === "1") {
    return;
  }

  image.dataset.retry = "1";
  image.src = `${src}?retry=${Date.now()}`;
}

function createCard(album, index, lane) {
  const button = document.createElement("button");
  button.className = "album-card";
  button.type = "button";
  button.setAttribute("aria-label", `${album.title} by ${album.artist}`);
  button.style.setProperty("--scale-size", String(0.98 + ((index * 7) % 5) / 100));

  const inner = document.createElement("span");
  inner.className = "album-card-inner";

  const image = document.createElement("img");
  image.src = album.file;
  image.alt = `${album.title} album cover`;
  image.loading = "eager";
  image.decoding = "async";
  image.addEventListener("error", () => retryImageOnce(image, album.file));

  inner.appendChild(image);
  button.appendChild(inner);

  const card = {
    el: button,
    image,
    album,
    base: index / lane.albums.length,
    lift: (((index * 37) % 21) - 10) * 0.18,
    tilt: ((index * 43) % 18) - 9,
    hover: 0,
  };

  button.addEventListener("pointerenter", () => {
    card.pointerHover = true;
  });

  button.addEventListener("pointerleave", () => {
    card.pointerHover = false;
  });

  button.addEventListener("click", () => {
    lane.slowUntil = performance.now() + 1200;
    selectAlbum(album, image, card);
  });

  lane.el.appendChild(button);
  return card;
}

function mountLanes() {
  lanes.forEach((lane) => {
    lane.cards = lane.albums.map((album, index) => createCard(album, index, lane));
  });
}

function setFocusAlbum(album) {
  selectedAlbum = album;
  focusImage.dataset.retry = "0";
  focusImage.src = album.file;
  focusImage.alt = `${album.title} album cover`;
  focusTitle.textContent = album.title;
  focusArtist.textContent = album.artist;
}

focusImage.addEventListener("error", () => {
  if (selectedAlbum) {
    retryImageOnce(focusImage, selectedAlbum.file);
  }
});

function setPreviewPlaying(nextPlaying) {
  previewPlaying = nextPlaying;
  playButton.classList.toggle("is-playing", previewPlaying);
  playButton.setAttribute("aria-pressed", String(previewPlaying));
  playLabel.textContent = previewPlaying ? "Pause preview" : "Play preview";
}

playButton.addEventListener("click", () => {
  setPreviewPlaying(!previewPlaying);
});

function selectAlbum(album, sourceImage, card) {
  if (activeFlyer) {
    activeFlyer.remove();
    activeFlyer = null;
  }

  const from = sourceImage.getBoundingClientRect();
  const to = focusImage.getBoundingClientRect();

  if (prefersReducedMotion || from.width === 0 || to.width === 0) {
    setFocusAlbum(album);
    return;
  }

  focus.classList.add("is-swapping");

  const flyer = document.createElement("div");
  flyer.className = "flyer";
  flyer.style.width = `${from.width}px`;
  flyer.style.height = `${from.height}px`;

  const image = document.createElement("img");
  image.src = album.file;
  image.alt = "";
  flyer.appendChild(image);
  document.body.appendChild(flyer);
  activeFlyer = flyer;

  const scale = to.width / from.width;
  const rotation = Number.isFinite(card?.currentRotation) ? card.currentRotation : 0;

  const animation = flyer.animate(
    [
      {
        transform: `translate3d(${from.left}px, ${from.top}px, 0) rotate(${rotation}deg) scale(1)`,
        opacity: 0.92,
        offset: 0,
      },
      {
        transform: `translate3d(${(from.left + to.left) / 2}px, ${(from.top + to.top) / 2 - 34}px, 0) rotate(${rotation * 0.28}deg) scale(${Math.max(scale, 1.14)})`,
        opacity: 1,
        offset: 0.58,
      },
      {
        transform: `translate3d(${to.left}px, ${to.top}px, 0) rotate(0deg) scale(${scale})`,
        opacity: 1,
        offset: 1,
      },
    ],
    {
      duration: 780,
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      fill: "forwards",
    },
  );

  window.setTimeout(() => setFocusAlbum(album), 510);

  animation.onfinish = () => {
    flyer.remove();
    activeFlyer = null;
    focus.classList.remove("is-swapping");
  };
}

function positionCard(card, lane, width, height) {
  const travelPad = Math.max(160, width * 0.12);
  const baseCoverSize =
    width < 700
      ? Math.min(172, Math.max(104, width * 0.3))
      : Math.min(240, Math.max(128, width * 0.16));
  const slotWidth = baseCoverSize * 0.86;
  const visibleTrack = width + travelPad * 2;
  const virtualTrack = Math.max(visibleTrack, lane.cards.length * slotWidth);
  let t = card.base + lane.offset * lane.direction;
  t = ((t % 1) + 1) % 1;

  const x = -travelPad + t * virtualTrack;
  const screenT = Math.min(1, Math.max(0, (x + travelPad) / visibleTrack));
  const arc = Math.sin(Math.PI * screenT);
  const curveDirection = lane.name === "top" ? 1 : -1;
  const baseY = lane.name === "top" ? height * -0.12 : height * 1.12;
  const amplitude = height * 0.285;
  const y = baseY + curveDirection * arc * amplitude + card.lift;

  const dy = curveDirection * amplitude * Math.PI * Math.cos(Math.PI * screenT);
  const dx = visibleTrack;
  const tangent = (Math.atan2(dy, dx) * 180) / Math.PI;
  const rotation = tangent + card.tilt;
  card.hover += ((card.isPointed ? 1 : 0) - card.hover) * 0.16;
  const scale = 1 + card.hover * 0.12;
  const lift = card.hover * -18;

  card.currentRotation = rotation;
  card.el.classList.toggle("is-hovered", card.hover > 0.35);
  card.el.style.zIndex = String(20 + Math.round(screenT * 120) + (card.hover > 0.02 ? 180 : 0));
  card.el.style.transform = `translate3d(${x}px, ${y + lift}px, 0) translate(-50%, -50%) rotate(${rotation}deg) scale(${scale})`;
}

function updateFocus() {
  pointer.x += (pointer.targetX - pointer.x) * 0.06;
  pointer.y += (pointer.targetY - pointer.y) * 0.06;
  pointer.tiltX += (pointer.targetTiltX - pointer.tiltX) * 0.12;
  pointer.tiltY += (pointer.targetTiltY - pointer.tiltY) * 0.12;
  pointer.tiltRx += (pointer.targetTiltRx - pointer.tiltRx) * 0.12;
  pointer.tiltRy += (pointer.targetTiltRy - pointer.tiltRy) * 0.12;

  focus.style.setProperty("--focus-x", `${pointer.x}px`);
  focus.style.setProperty("--focus-y", `${pointer.y}px`);
  focusCover.style.setProperty("--tilt-x", `${pointer.tiltX}px`);
  focusCover.style.setProperty("--tilt-y", `${pointer.tiltY}px`);
  focusCover.style.setProperty("--tilt-rx", `${pointer.tiltRx}deg`);
  focusCover.style.setProperty("--tilt-ry", `${pointer.tiltRy}deg`);
  focusReflection.style.setProperty("--shine-x", `${pointer.shineX}%`);
  focusReflection.style.setProperty("--shine-y", `${pointer.shineY}%`);
}

function updatePassiveFocusTargets(time) {
  if (pointer.inFocusRange) {
    return;
  }

  pointer.targetX = Math.sin(time * 0.0008) * 2.1;
  pointer.targetY = Math.cos(time * 0.001) * 1.7;
  pointer.targetTiltX = Math.sin(time * 0.0009) * 1.2;
  pointer.targetTiltY = Math.cos(time * 0.00075) * 0.9;
  pointer.targetTiltRx = Math.sin(time * 0.00095) * 0.75;
  pointer.targetTiltRy = Math.cos(time * 0.00082) * 0.9;
  pointer.shineX = 50 + Math.sin(time * 0.0007) * 7;
  pointer.shineY = 42 + Math.cos(time * 0.00063) * 5;
}

function tick(time) {
  const delta = Math.min(42, time - lastTime);
  lastTime = time;
  const width = window.innerWidth;
  const height = window.innerHeight;
  const pointedCard = document.elementFromPoint(pointer.clientX, pointer.clientY)?.closest?.(".album-card");

  lanes.forEach((lane) => {
    const laneIsPointed = lane.cards.some((card) => {
      card.isPointed = card.pointerHover || card.el === pointedCard;
      return card.isPointed;
    });

    lane.targetSpeed = laneIsPointed || time < lane.slowUntil ? lane.hoverSpeed : lane.normalSpeed;

    if (!prefersReducedMotion) {
      lane.speed += (lane.targetSpeed - lane.speed) * 0.055;
      lane.offset = (lane.offset + lane.speed * delta) % 1;
    }

    lane.cards.forEach((card) => positionCard(card, lane, width, height));
  });

  updatePassiveFocusTargets(time);
  updateFocus();
  requestAnimationFrame(tick);
}

window.addEventListener("pointermove", (event) => {
  const focusRect = focus.getBoundingClientRect();
  const centerX = focusRect.left + focusRect.width / 2;
  const centerY = focusRect.top + focusRect.height / 2;
  const localX = (event.clientX - centerX) / (focusRect.width / 2);
  const localY = (event.clientY - centerY) / (focusRect.height / 2);
  const distance = Math.hypot(localX, localY);

  pointer.clientX = event.clientX;
  pointer.clientY = event.clientY;
  pointer.inFocusRange = distance <= 1.35;

  if (!pointer.inFocusRange) {
    return;
  }

  pointer.targetX = localX * 6;
  pointer.targetY = localY * 5;
  pointer.targetTiltX = localX * 10;
  pointer.targetTiltY = localY * 8;
  pointer.targetTiltRx = localY * -12;
  pointer.targetTiltRy = localX * 14;
  pointer.shineX = 50 + localX * 30;
  pointer.shineY = 42 + localY * 24;
});

window.addEventListener("pointerleave", () => {
  pointer.clientX = -9999;
  pointer.clientY = -9999;
  pointer.inFocusRange = false;
});

window.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
    return;
  }

  const currentIndex = albums.indexOf(selectedAlbum);
  const nextIndex =
    event.key === "ArrowRight"
      ? (currentIndex + 1) % albums.length
      : (currentIndex - 1 + albums.length) % albums.length;
  setFocusAlbum(albums[nextIndex]);
});

mountLanes();
setFocusAlbum(selectedAlbum);
requestAnimationFrame(tick);
