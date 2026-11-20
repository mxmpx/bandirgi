/**
 * AQILLI BÁNDIRGI — JUMABAEV ARTUR JOYBARI (2026)
 * Production Core: WCAG 2.1 AA A11y, Multi-language (KAA/UZB/ENG), Themes, Live Simulation
 */

// User gesture detection
let userInteracted = false;
window.addEventListener('click', () => { userInteracted = true; }, { once: true });
window.addEventListener('keydown', () => { userInteracted = true; }, { once: true });
window.addEventListener('touchstart', () => { userInteracted = true; }, { once: true });

// Sound System (Web Audio API)
let soundEnabled = true;
let audioCtx = null;

function getAudioContext() {
  if (!userInteracted) return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) audioCtx = new AudioContextClass();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playSound(type = 'click') {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;

    if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.exponentialRampToValueAtTime(800, now + 0.04);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.start(now);
      osc.stop(now + 0.04);
    } else if (type === 'chime') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.12);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.start(now);
      osc.stop(now + 0.45);
    } else if (type === 'alert') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.setValueAtTime(440, now + 0.15);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    }
  } catch (err) {
    console.warn('Audio not available:', err);
  }
}

// Sound toggle button listener
const soundToggle = document.getElementById('soundToggle');
if (soundToggle) {
  soundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    const iconOn = document.getElementById('soundIconOn');
    const iconOff = document.getElementById('soundIconOff');
    if (soundEnabled) {
      if (iconOn) iconOn.style.display = 'block';
      if (iconOff) iconOff.style.display = 'none';
      soundToggle.setAttribute('aria-label', currentLang === 'eng' ? 'Mute sound effects' : (currentLang === 'uzb' ? 'Ovoz effektlarini o‘chirish' : 'Dawıs effektlerin óshiriw'));
      playSound('click');
    } else {
      if (iconOn) iconOn.style.display = 'none';
      if (iconOff) iconOff.style.display = 'block';
      soundToggle.setAttribute('aria-label', currentLang === 'eng' ? 'Enable sound effects' : (currentLang === 'uzb' ? 'Ovoz effektlarini yoqish' : 'Dawıs effektlerin qosıw'));
    }
  });
}

/* ========================================================
   THEME SWITCHER (DARK / LIGHT TOKENS)
   ======================================================== */
let currentTheme = localStorage.getItem('app_theme') || 'dark';

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  document.body.className = theme === 'light' ? 'theme-light' : 'theme-dark';
  localStorage.setItem('app_theme', theme);

  const sunIcon = document.getElementById('themeIconSun');
  const moonIcon = document.getElementById('themeIconMoon');
  if (theme === 'light') {
    if (sunIcon) sunIcon.style.display = 'none';
    if (moonIcon) moonIcon.style.display = 'block';
  } else {
    if (sunIcon) sunIcon.style.display = 'block';
    if (moonIcon) moonIcon.style.display = 'none';
  }
}

function toggleTheme() {
  playSound('click');
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
}

/* ========================================================
   MULTI-LANGUAGE SYSTEM (QAA / UZB / ENG)
   Full 227-key localization matrix
   ======================================================== */
const i18n = {
  "kaa": {
    "badge_year": "2026 Joybar usınısı",
    "nav_home": "Bas bet",
    "nav_proto": "Prototip",
    "nav_hud": "Shıyshe ekranı",
    "nav_voice": "Dawıslı járdemshi",
    "nav_adv": "Qolaylıqları",
    "nav_arch": "Sistema",
    "nav_fin": "Shıǵın & Finans",
    "nav_road": "Reje",
    "btn_try": "Sınap kóriw",
    "hero_pill": "Jumabaev Artur Joybarı • Nókis, 2026",
    "hero_sub": "Zamanagóy texnologiyalar járdeminde jolawshılarǵa joqarı qolaylıq: proektorlı shıyshe, jasalma intellektke tiykarlanǵan dawıslı járdemshi hám avtonom quyash energiyası.",
    "feat_1_title": "Proektorlı shıyshe",
    "feat_1_desc": "Sınıwǵa shıdamlı, monitordan arzan",
    "feat_2_title": "Dawıslı járdemshi (JI)",
    "feat_2_desc": "Jası úlkenler hám balalar ushın ańsat",
    "feat_3_title": "Quyash paneli + batareya",
    "feat_3_desc": "Qala elektr tarmaǵına baylanıssız",
    "hero_btn_sim": "Prototip Simulyatorın ashıw",
    "hero_btn_hud": "Shıyshe HUD ekranın kóriw",
    "stat_pilot_cost": "1 dana pilot bándirgi shıǵını",
    "stat_solar": "Avtonom quyash quwatı",
    "stat_dur": "Monitordan shıdamlıraq",
    "badge_sec_1": "1-Bólim: Janlı Prototip",
    "sec_1_title": "Aqıllı Bándirginiń Interaktiv Modeli",
    "sec_1_desc": "Bándirginiń tolıq konstrukciyasın, proektorlı shıyshesin hám quwat sistemasın sınaqtan ótkeriń. Hár bir bólekti basıp, onıń qalay isleytuǵının úyreniń.",
    "lbl_env": "Ortalıq rejimi:",
    "mode_day": "Kúndizgi",
    "mode_sunset": "Inir (Keshki)",
    "mode_night": "Túngi jaqtılıq",
    "lbl_func": "Funksiyalar:",
    "btn_proj_on": "Proektor: Qosıq",
    "btn_led_on": "LED jaqtılıq: Qosıq",
    "btn_bus_sim": "Avtobus keliwin sınaw",
    "lbl_cost": "Baha shıǵını:",
    "lbl_adv": "Abzallıǵı:",
    "legend_hint": "Komponentlerdi tańlap tolıq maǵlıwmat alıń:",
    "tag_1": "① Proektor & Shıyshe",
    "tag_2": "② Quyash paneli & Batareya",
    "tag_3": "③ Dawıslı JI Járdemshi",
    "tag_4": "④ Baqlaw kamerası & LED",
    "tag_5": "⑤ Karkas & Konstrukciya",
    "badge_sec_2": "2-Bólim: Proektorlı Shıyshe",
    "sec_2_title": "Jolawshı Kóretuǵın Shıyshe Interfeysi (HUD)",
    "sec_2_desc": "Smartfonı joq, quwatı tawsılǵan yamasa qısta telefon shıǵarıw qıyın bolǵan jolawshılar avtobustıń keliw waqtın bándirginiń shıyshesinen birden kóre aladı.",
    "stop_name": "TOQTAW: «ORAYLÍQ UNIVERSITET»",
    "stop_sub": "Nókis qalası • Qaraqalpaqstan kóshesi",
    "hud_weather": "24°C • Ashıq hawa",
    "rt_city": "Qala ishlik",
    "lbl_eta": "Keliwine:",
    "stat_arriving": "🟢 Keliwde",
    "rt_express": "Ekspress",
    "stat_en_route": "🟡 Jolda (GPS)",
    "stat_sched": "🟡 Kestede",
    "badge_alert": "RÁSMIY XABAR",
    "hud_sim_title": "HUD Simulyatorı",
    "hud_sim_desc": "GPS hám server maǵlıwmatları ózgergende shıyshedegi maǵlıwmat qalay jańalanatuǵının tekseriń:",
    "btn_gps_refresh": "GPS maǵlıwmatların jańalaw",
    "btn_delay_sim": "Avtobus keshigiwin kórsetiw",
    "btn_alert_sim": "Qala xabarlandırıwın jiberiw",
    "spec_title": "Optikalıq proekciya texnologiyası:",
    "spec_1_k": "Optikalıq plyonka:",
    "spec_1_v": "Shıyshege jabıstırılǵan nanoplonka",
    "spec_2_k": "Kóriw múyeshi:",
    "spec_2_v": "178° (hár tárepten anıq kórinedi)",
    "spec_3_k": "Kún jaqtısında:",
    "spec_3_v": "3500 ANSI lümen kontrast",
    "spec_4_k": "Shıdamlılıq:",
    "spec_4_v": "Shıyshe sınsa da, proektor qáwipsiz",
    "badge_sec_3": "3-Bólim: Jasalma Intellekt",
    "sec_3_title": "Dawıslı Járdemshi (JI) — Hámme ushın Qolaylıq",
    "sec_3_desc": "Jolawshı dawıs arqalı soraw berip, qaysı avtobus qay jerge baratuǵının hám neshe minutta keletuǵının esite aladı. Jası úlkenler, balalar hám kóriw qábileti tómen puqaralar ushın teńi joq sheshim.",
    "asst_name": "Aqıllı Bándirgi Dawıslı Járdemshisi",
    "asst_status": "🟢 Dawıstı esitiwge tayar (Qaraqalpaq tilinde)",
    "wave_idle": "Soraw beriw ushın túymeni basıń",
    "btn_talk": "Soraw beriw (Mikrofon)",
    "preset_lbl": "Tayar soraw úlgileri (basıp kóriń):",
    "voice_who_title": "Dawıslı járdemshi kimlerge paydalı?",
    "v_adv1_t": "Jası úlken puqaralar ushın",
    "v_adv1_p": "Smartfonda qosımsha ashıw yamasa kishi jazıwlardı kózáynek penen oqıw zárúrligi joq. Ápiwayı dawıs penen sorap, anıq juwap aladı.",
    "v_adv2_t": "Kóriw qábileti tómen jolawshılar",
    "v_adv2_p": "Ekranǵa qaramastan, avtobustıń nomerin hám neshe minuttan keyin keliwin tolıq dawıslı esite aladı. Inklyuziv qalalıq ortalıq.",
    "v_adv3_t": "Mektep oqıwshıları hám balalar",
    "v_adv3_p": "Telefonı joq yamasa zaryadı óship qalǵan jaǵdayda da úyine baratuǵın avtobustı ańsat tabadı.",
    "v_adv4_t": "Qıs mezgili hám qolaysız hawa rayı",
    "v_adv4_p": "Qolǵaptı sheshiw, telefon shıǵarıp suwıqta uslap turıw kerek emes. Bándirgi mikrofonı hámme nárseni ózi aytıp beredi.",
    "badge_sec_4": "4-Bólim: Parqı hám Abzallıqları",
    "sec_4_title": "Basqa Bándirgilerden Ne Menen Parıqlanadı?",
    "sec_4_desc": "Búgingi kúnleri avtobus ornın telefondaǵı qosımshadan kóriw bar. Biziń modelimiz arzanlıǵı, vandalizmge shıdamlılıǵı hám dawıslı járdemshisi menen parıqlanadı.",
    "th_metric": "Kórsetkishler",
    "th_trad": "Ápiwayı monitorlı bándirgiler",
    "th_smart": "Biz usınıp atırǵan Aqıllı Bándirgi",
    "row_1_k": "Ekran & Kórsetiw texnologiyası",
    "row_1_v1": "Sırtqı LCD / LED monitor (qımbat hám shala)",
    "row_1_v2": "Proektorlı shıyshe (tóbede jabıq korpus)",
    "row_2_k": "Vandalizmge shıdamlılıq",
    "row_2_v1": "Tómen (tas tiyse yamasa urılsa monitor sınadı)",
    "row_2_v2": "Joqarı (shıyshe sınsa da proektorǵa zıyan jetpeydi)",
    "row_3_k": "Almastırıw & Ońlaw bahası",
    "row_3_v1": "Júdá qımbat (pútin ekran 8–15 mln som)",
    "row_3_v2": "Arzan (ápiwayı qorǵawshı shıyshe hám plyonka)",
    "row_4_k": "Dawıslı járdemshi (JI)",
    "row_4_v1": "Joq (tek jazıw kórinedi)",
    "row_4_v2": "Bar (dawıs penen soraw-juwap, jası úlkenlerge ańsat)",
    "row_5_k": "Elektr quwat támiynatı",
    "row_5_v1": "Tek qalalıq tarmaq (tok óshse óship qaladı)",
    "row_5_v2": "Avtonom quyash paneli + akkumulyator batareyası",
    "row_6_k": "Telefonsız paydalanıw",
    "row_6_v1": "Tek qolaysız ekran kestesi",
    "row_6_v2": "Tolıq interaktiv keste + dawıslı baǵdar kórsetiw",
    "row_7_k": "Pilot ornatıw bahası",
    "row_7_v1": "60 000 000 – 120 000 000 som",
    "row_7_v2": "Tek 20 000 000 som (3–5 ese arzan)",
    "r1_t": "Aldın ala maǵlıwmat",
    "r1_p": "Jolawshı avtobustıń keliw waqtın shıysheden hám dawıslı járdemshiden aldın ala anıq biledi.",
    "r2_t": "Hámme ushın qolaylıq",
    "r2_p": "Dawıslı járdemshi jası úlkenler, balalar hám qala miymanları ushın baǵdar tabıwdı ańsatlastıradı.",
    "r3_t": "Energiya únemlew",
    "r3_p": "Quyash energiyası qalalıq elektr tarmaǵına baylanıslılıqtı azaytıp, tolıq avtonom isleydi.",
    "r4_t": "Qáwipsiz kútiw ortalıǵı",
    "r4_p": "Keshki LED jaqtılıq hám baqlaw kamerası bándirgide qáwipsiz, jaqtı ortalıq qáliplestiredi.",
    "r5_t": "Ashıq transport sisteması",
    "r5_p": "Qalalıq jámiyetlik transport haqqında maǵlıwmat ashıqlıǵın arttıradı hám xızmet sapasın kóteredi.",
    "r6_t": "Pilot sınaw múmkinshiligi",
    "r6_p": "Birden barlıq qalada emes, aldın adam kóp jıynalatuǵın 1–3 toqtawda sınaqtan ótkeriwge boladı.",
    "badge_sec_5": "5-Bólim: Texnikalıq Dúzilis",
    "sec_5_title": "Sistema Qalay Isleydi?",
    "sec_5_desc": "Jolawshıǵa kórinetuǵın hám esitiletuǵın nátiyje 5 texnikalıq basqıshtıń óz-ara úzliksiz birgelikte islewine baylanıslı.",
    "step_1": "1-basqısh",
    "s1_t": "Avtobus GPS-i",
    "s1_p": "Avtobusqa ornatılǵan GPS treker anıq koordinatalardı hár 3 sekundta jiberip turadı.",
    "step_2": "2-basqısh",
    "s2_t": "Transport Serveri",
    "s2_p": "Kelgen maǵlıwmatlardı qayta islep, jol kepeligin esapqa alıp keliw waqtın belgileydi.",
    "step_3": "3-basqısh",
    "s3_t": "Basqarıw blogı + JI",
    "s3_p": "Bándirginiń oraylıq kontrolleri maǵlıwmattı qabıllap, súwret hám dawısqa tayarlaydı.",
    "step_4": "4-basqısh",
    "s4_t": "Proektorlı shıyshe",
    "s4_p": "Keliw waqtı hám baǵdarlardı shıyshedegi optikalıq plyonkaǵa kórkem túsiredi.",
    "step_5": "5-basqısh",
    "s5_t": "Quyash + Batareya",
    "s5_p": "Barlıq elektron qurılmalardı turaqlı taza elektr energiyası menen támiyinleydi.",
    "alert_important_title": "Eń áhmiyetli shárt:",
    "alert_important_desc": "GPS hám real waqıttaǵı transport maǵlıwmatı boyınsha operator kelisimi bolmasa, sistema tek kesteni kórsetedi. Tolıq real waqıt rejimi ushın qala transport sisteması menen integraciya kerek boladı.",
    "badge_sec_6": "6-Bólim: Byudjet hám Biznes Modeli",
    "sec_6_title": "Shıǵınlar hám Satıw Esabı",
    "sec_6_desc": "1 dana pilot aqıllı bándirginiń tolıq smetası hám 100 mln somlıq joybardı ámelge asırıw modelleri.",
    "cost_table_title": "Bir dana bándirgini jasaw shıǵını: 20 000 000 som",
    "tag_pilot": "Pilot Byudjeti",
    "th_item_name": "Shıǵın ataması",
    "th_item_qty": "Muǵdarı",
    "th_item_price": "Baha (som)",
    "lbl_total_pilot": "JÁMI PILOT BYUDJETI:",
    "share_const": "Konstrukciya: 47.5%",
    "share_elec": "Elektronika & Energiya: 36%",
    "share_mont": "Montaj & Logistika: 16.5%",
    "sc_a_badge": "A SCENARIYI",
    "sc_a_title": "Tek Joybar Huqıqı / Hújjetlerdi Satıw",
    "sc_rev_lbl": "Joybardı satıw bahasınan túsim",
    "sc_prep_cost": "Tayarlawǵa ketken shıǵın:",
    "sc_prep_inc1": "Izertlew, 3D dizayn, elektr esap:",
    "val_inc": "Qamralǵan",
    "sc_prep_inc2": "Proekciya hám dawıslı demo:",
    "sc_a_margin": "Aldın ala qalatuǵın ayırma (Marja: 88%):",
    "sc_b_badge": "B SCENARIYI",
    "sc_b_title": "Joybar + 1 Dana Pilot Bándirgi",
    "sc_b_sub": "Joybar hám tayar fizikalıq toqtaw",
    "sc_build_cost": "1 dana bándirgini jasaw shıǵını:",
    "sc_total_spent": "Jámi ketken shıǵın:",
    "sc_b_margin": "Aldın ala qalatuǵın ayırma (Marja: 68%):",
    "calc_title": "Masshtablaw kalkulyatorı",
    "calc_desc": "Qalada ornatılatuǵın bándirgiler sanın tańlap kórsetkishlerdi kóriń:",
    "lbl_count": "Bándirgiler sanı:",
    "res_total": "Jámi ornatıw bahası:",
    "res_saving": "Ádettegi monitordan únemlew:",
    "badge_sec_7": "7-Bólim: Analiz hám Reje",
    "sec_7_title": "SWOT Analiz hám Ámelge Asırıw Rejesi",
    "sec_7_desc": "Joybardıń kúshli tárepleri, qáwiplerdi basqarıw hám 6 aylıq iske qosıw basqıshları.",
    "swot_s_title": "KÚSHLI TÁREPLER",
    "swot_s1": "Proektorlı shıyshe (arzan hám sınıwǵa shıdamlı)",
    "swot_s2": "Dawıslı járdemshi (JI — inkluzivlik)",
    "swot_s3": "Quyash energiyası hám batareya arqalı avtonomlıq",
    "swot_s4": "Jaqtılıq hám modullik jıynalmalı dizayn",
    "swot_w_title": "ÁLSIZ TÁREPLER",
    "swot_w1": "GPS maǵlıwmatına baylanıslılıq",
    "swot_w2": "Batareya hám proektorǵa dáwirlik texnikalıq servis kerek",
    "swot_w3": "Kún túspeytuǵın júdá uzın jawınlı kúnler",
    "swot_o_title": "MÚMKINSHILIKLER",
    "swot_o1": "Mektep, universitet, bazar hám stanciyalarda pilot ornatıw",
    "swot_o2": "Qosımsha komplektaciya arqalı qala boyınsha masshtablaw",
    "swot_o3": "Qala transport xızmetleri menen birden-bir ekosistema",
    "swot_t_title": "QÁWIPLER & BASTARÍW",
    "swot_t1_k": "Vandalizm:",
    "swot_t1_v": "Proektordı tóbedegi jabıq korpusqa qoyıw arqalı tolıq azaytıldı",
    "swot_t2_k": "Hawa rayı:",
    "swot_t2_v": "Zapas batareya hám rezerv tarmaq",
    "swot_t3_k": "Servis:",
    "swot_t3_v": "1–3 ay pilot rejiminde tekseriw",
    "roadmap_title": "Ámelge Asırıw Rejesi: 6 Ay (Joybarlawdan pilotqa shekem)",
    "rm_1_t": "Talaptı úyreniw",
    "rm_1_p": "Toqtaw ornı, jolawshı aǵımı, transport operatorı menen kelisim dúziw.",
    "rm_2_t": "Texnikalıq joybar",
    "rm_2_p": "Ólshem, material, energiya, proektor hám dawıslı sistema apparatların tańlaw.",
    "rm_3_t": "Tayarlaw hám jıynaw",
    "rm_3_p": "Karkas, shıyshe, quyash paneli, batareya hám proektordı jıynaw, montaj.",
    "rm_4_t": "Ornatıw & Integraciya",
    "rm_4_p": "GPS maǵlıwmatı, proektor, dawıslı járdemshi hám LED jaqtılıqtı birgelikte sınaw.",
    "rm_5_t": "Pilot Bahalaw (KPI)",
    "rm_5_p": "Jolawshılardıń pikirin jıynaw, energiya hám úzliksiz islew isenimliligin tekseriw.",
    "author_badge": "JOYBAR BASSHÍSÍ",
    "author_pitch": "«Aqıllı bándirgi — tek ǵana kútiw ornı emes, al hár bir qala turǵını hám miymanı ushın qolaylı, qáwipsiz hám zamanagóy bir pútin transport xızmeti.»",
    "kp1_k": "Proektorlı shıyshe:",
    "kp1_v": "Monitordan arzan hám shıdamlı",
    "kp2_k": "Dawıslı járdemshi:",
    "kp2_v": "Jası úlkenler hám hámme ushın teń qolaylıq",
    "kp3_k": "Taza energiya:",
    "kp3_v": "100% quyash paneli hám avtonom batareya",
    "btn_print": "Hújjet / PDF sıpatında saqlaw",
    "btn_export": "Joybar maǵlıwmatların kóshirip alıw",
    "form_title": "Joybar boyınsha usınıs yamasa soraw qaldırıw",
    "lbl_name": "Atıńız hám Familiyańız:",
    "lbl_phone": "Telefon nomer yamasa Telegram:",
    "lbl_msg": "Pikir yamasa qızıǵıwshılıq:",
    "btn_send": "Usınıstı jiberiw",
    "footer_sub": "2026-jıl | Joybar basshısı: Jumabaev Artur • Nókis, Qaraqalpaqstan",
    "footer_slogan": "Qolaylıq • Qáwipsizlik • Taza Energiya"
  },
  "uzb": {
    "badge_year": "2026 Loyiha taklifi",
    "nav_home": "Bosh sahifa",
    "nav_proto": "Prototip",
    "nav_hud": "Oyna ekrani",
    "nav_voice": "Ovozli yordamchi",
    "nav_adv": "Qulayliklari",
    "nav_arch": "Tizim",
    "nav_fin": "Xarajat & Moliya",
    "nav_road": "Reja",
    "btn_try": "Sinab ko‘rish",
    "hero_pill": "Jumabayev Artur Loyihasi • Nukus, 2026",
    "hero_sub": "Zamonaviy texnologiyalar yordamida yo‘lovchilarga yuqori qulaylik: proyektorli oyna, sun’iy intellektga asoslangan ovozli yordamchi va avtonom quyosh energiyasi.",
    "feat_1_title": "Proyektorli oyna",
    "feat_1_desc": "Sinishga chidamli, monitordan arzon",
    "feat_2_title": "Ovozli yordamchi (AI)",
    "feat_2_desc": "Keksalar va bolalar uchun qulay",
    "feat_3_title": "Quyash paneli + batareya",
    "feat_3_desc": "Shahar elektr tarmog‘iga bog‘liq emas",
    "hero_btn_sim": "Prototip Simulyatorini ochish",
    "hero_btn_hud": "Oyna HUD ekranini ko‘rish",
    "stat_pilot_cost": "1 dona pilot bekat xarajati",
    "stat_solar": "Avtonom quyosh quvvati",
    "stat_dur": "Monitordan chidamliroq",
    "badge_sec_1": "1-Bo‘lim: Jonli Prototip",
    "sec_1_title": "Aqlli Bekatning Interaktiv Modeli",
    "sec_1_desc": "Bekatning to‘liq konstruksiyasini, proyektorli oynasini va energiya tizimini sinovdan o‘tkazing.",
    "lbl_env": "Muhit rejimi:",
    "mode_day": "Kunduzgi",
    "mode_sunset": "Oqshom",
    "mode_night": "Tungi yorug‘lik",
    "lbl_func": "Funksiyalar:",
    "btn_proj_on": "Proyektor: Yoniq",
    "btn_led_on": "LED chiroq: Yoniq",
    "btn_bus_sim": "Avtobus kelishini sinash",
    "lbl_cost": "Xarajat narxi:",
    "lbl_adv": "Afzalligi:",
    "legend_hint": "Komponentlarni tanlab to‘liq ma’lumot oling:",
    "tag_1": "① Proyektor & Oyna",
    "tag_2": "② Quyosh paneli & Batareya",
    "tag_3": "③ Ovozli AI Yordamchi",
    "tag_4": "④ Kuzatuv kamerasi & LED",
    "tag_5": "⑤ Karkas & Konstruksiya",
    "badge_sec_2": "2-Bo‘lim: Proyektorli Oyna",
    "sec_2_title": "Yo‘lovchi Ko‘radigan Oyna Interfeysi (HUD)",
    "sec_2_desc": "Smartfoni yo‘q, quvvati tugagan yoki qishda telefon chiqarish qiyin bo‘lgan yo‘lovchilar avtobus kelish vaqtini bekat oynasidan to‘g‘ridan-to‘g‘ri ko‘ra oladi.",
    "stop_name": "BEKAT: «MARKAZIY UNIVERSITET»",
    "stop_sub": "Nukus shahri • Qoraqalpog‘iston ko‘chasi",
    "hud_weather": "24°C • Ochiq havo",
    "rt_city": "Shahar ichi",
    "lbl_eta": "Yetib kelishi:",
    "stat_arriving": "🟢 Kelmoqda",
    "rt_express": "Ekspress",
    "stat_en_route": "🟡 Yo‘lda (GPS)",
    "stat_sched": "🟡 Jadvalda",
    "badge_alert": "RASMIY XABAR",
    "hud_sim_title": "HUD Simulyatori",
    "hud_sim_desc": "GPS va server ma’lumotlari o‘zgarganda oynadagi ma’lumot qanday yangilanishini tekshiring:",
    "btn_gps_refresh": "GPS ma’lumotlarini yangilash",
    "btn_delay_sim": "Avtobus kechikishini ko‘rsatish",
    "btn_alert_sim": "Shahar bildirishnomasini yuborish",
    "spec_title": "Optik proyeksiyalash texnologiyasi:",
    "spec_1_k": "Optik plyonka:",
    "spec_1_v": "Oynaga yopishtirilgan nanoplyonka",
    "spec_2_k": "Ko‘rish burchagi:",
    "spec_2_v": "178° (barcha tomondan aniq ko‘rinadi)",
    "spec_3_k": "Kunduzgi yorug‘likda:",
    "spec_3_v": "3500 ANSI lyumen kontrast",
    "spec_4_k": "Chidamlilik:",
    "spec_4_v": "Oyna sinsa ham, proyektor xavfsiz",
    "badge_sec_3": "3-Bo‘lim: Sun’iy Intellekt",
    "sec_3_title": "Ovozli Yordamchi (AI) — Barcha uchun Qulaylik",
    "sec_3_desc": "Yo‘lovchi ovoz orqali savol berib, qaysi avtobus qayerga borishini va necha daqiqada kelishini eshita oladi. Keksalar, bolalar va ko‘rish qobiliyati zaif insonlar uchun qulay yechim.",
    "asst_name": "Aqlli Bekat Ovozli Yordamchisi",
    "asst_status": "🟢 Ovozni tinglashga tayyor (O‘zbek tilida)",
    "wave_idle": "Savol berish uchun tugmani bosing",
    "btn_talk": "Savol berish (Mikrofon)",
    "preset_lbl": "Tayyor savol namunalari (bosib ko‘ring):",
    "voice_who_title": "Ovozli yordamchi kimlar uchun foydali?",
    "v_adv1_t": "Keksalar va nuroniylar uchun",
    "v_adv1_p": "Smartfonda ilova ochish yoki mayda yozuvlarni ko‘zoynak bilan o‘qish zarurati yo‘q. Oddiy ovoz bilan so‘rab, aniq javob oladi.",
    "v_adv2_t": "Ko‘rish qobiliyati cheklanganlar",
    "v_adv2_p": "Ekranga qaramasdan, avtobus raqami va uning yetib kelish vaqtini to‘liq eshita oladi. Haqiqiy inklyuziv muhit.",
    "v_adv3_t": "Maktab o‘quvchilari va bolalar",
    "v_adv3_p": "Telefoni bo‘lmagan yoki quvvati o‘chgan holatda ham uyiga eltuvchi avtobusni oson topadi.",
    "v_adv4_t": "Qish fasli va noqulay ob-havo",
    "v_adv4_p": "Qo‘lqopni yechish, telefon chiqarib sovuqda ushlab turish shart emas. Bekat mikrofoni kerakli ma’lumotni o‘zi aytadi.",
    "badge_sec_4": "4-Bo‘lim: Farqi va Afzalliklari",
    "sec_4_title": "Boshqa Bekatlardan Nimasi Bilan Farqlanadi?",
    "sec_4_desc": "Bugungi kunda avtobus o‘rnini telefondagi ilovadan ko‘rish mumkin. Bizning modelimiz arzonligi, vandalizmga chidamliligi va ovozli yordamchisi bilan ajralib turadi.",
    "th_metric": "Ko‘rsatkichlar",
    "th_trad": "Oddiy monitorli bekatlar",
    "th_smart": "Biz taklif etayotgan Aqlli Bekat",
    "row_1_k": "Ekran & Displey texnologiyasi",
    "row_1_v1": "Tashqi LCD / LED monitor (qimmat va zaif)",
    "row_1_v2": "Proyektorli oyna (tepada yopiq korpus)",
    "row_2_k": "Vandalizmga chidamlilik",
    "row_2_v1": "Past (tosh tegsa monitor darz ketadi)",
    "row_2_v2": "Yuqori (oyna sinsa ham proyektor xavfsiz)",
    "row_3_k": "Almashtirish & Ta’mirlash narxi",
    "row_3_v1": "Juda qimmat (butun ekran 8–15 mln so‘m)",
    "row_3_v2": "Arzon (oddiy himoya oynasi va plyonka)",
    "row_4_k": "Ovozli yordamchi (AI)",
    "row_4_v1": "Mavjud emas (faqat yozuv)",
    "row_4_v2": "Mavjud (ovozli savol-javob, keksalarga qulay)",
    "row_5_k": "Elektr ta’minoti",
    "row_5_v1": "Faqat shahar tarmog‘i (tok o‘chsa ishlamaydi)",
    "row_5_v2": "Avtonom quyosh paneli + akkumulyator",
    "row_6_k": "Telefonsiz foydalanish",
    "row_6_v1": "Faqat oddiy qotib turgan jadval",
    "row_6_v2": "To‘liq interaktiv jadval + ovozli yo‘nalish",
    "row_7_k": "Pilot o‘rnatish narxi",
    "row_7_v1": "60 000 000 – 120 000 000 so‘m",
    "row_7_v2": "Faqat 20 000 000 so‘m (3–5 barobar arzon)",
    "r1_t": "Oldindan ma’lumot",
    "r1_p": "Yo‘lovchi avtobus yetib kelish vaqtini oyna va ovozli yordamchidan oldindan aniq bilib oladi.",
    "r2_t": "Hamma uchun qulaylik",
    "r2_p": "Ovozli yordamchi keksalar, bolalar va shahar mehmonlari uchun marshrutni oson topishga yordam beradi.",
    "r3_t": "Energiyani tejash",
    "r3_p": "Quyosh energiyasi shahar elektr tarmog‘iga bog‘liqlikni kamaytirib, to‘liq mustaqil ishlaydi.",
    "r4_t": "Xavfsiz kutish muhiti",
    "r4_p": "Kechki LED yorug‘lik va kuzatuv kamerasi bekatda xavfsiz va yorug‘ muhit yaratadi.",
    "r5_t": "Ochiq transport tizimi",
    "r5_p": "Shahar jamoat transporti haqida ma’lumot ochiqligini oshiradi va xizmat sifatini ko‘taradi.",
    "r6_t": "Pilot sinov imkoniyati",
    "r6_p": "Birdan butun shaharda emas, avval gavjum 1–3 bekatda sinov tariqasida o‘rnatish mumkin.",
    "badge_sec_5": "5-Bo‘lim: Texnik Tuzilishi",
    "sec_5_title": "Tizim Qanday Ishlaydi?",
    "sec_5_desc": "Yo‘lovchiga ko‘rinadigan va eshitiladigan natija 5 texnik bosqichning uzluksiz hamkorligiga bog‘liq.",
    "step_1": "1-bosqich",
    "s1_t": "Avtobus GPS-i",
    "s1_p": "Avtobusga o‘rnatilgan GPS-treker aniq koordinatalarni har 3 soniyada uzatib turadi.",
    "step_2": "2-bosqich",
    "s2_t": "Transport Serveri",
    "s2_p": "Ma’lumotlarni qayta ishlab, tirbandlikni hisobga olgan holda yetib kelish vaqtini hisoblaydi.",
    "step_3": "3-bosqich",
    "s3_t": "Boshqaruv bloki + AI",
    "s3_p": "Bekatdagi mikrokompyuter ma’lumotni qabul qilib, tasvir va ovozga aylantiradi.",
    "step_4": "4-bosqich",
    "s4_t": "Proyektorli oyna",
    "s4_p": "Kelish vaqti va marshrutlarni oynadagi optik plyonkaga yorqin tushiradi.",
    "step_5": "5-bosqich",
    "s5_t": "Quyosh + Batareya",
    "s5_p": "Barcha elektron jihozlarni toza va uzluksiz elektr energiyasi bilan ta’minlaydi.",
    "alert_important_title": "Eng muhim shart:",
    "alert_important_desc": "GPS va real vaqtdagi transport ma’lumotlari bo‘yicha operator kelishuvi bo‘lmasa, tizim faqat jadvalni ko‘rsatadi. To‘liq real vaqt rejimi uchun shahar transport tizimi bilan integratsiya talab qilinadi.",
    "badge_sec_6": "6-Bo‘lim: Byudjet va Biznes Modeli",
    "sec_6_title": "Xarajatlar va Sotuv Hisobi",
    "sec_6_desc": "1 dona pilot aqlli bekatning to‘liq smetasi va 100 mln so‘mlik loyihani amalga oshirish modellari.",
    "cost_table_title": "Bir dona bekatni yasash xarajati: 20 000 000 so‘m",
    "tag_pilot": "Pilot Byudjeti",
    "th_item_name": "Xarajat nomi",
    "th_item_qty": "Miqdori",
    "th_item_price": "Narx (so‘m)",
    "lbl_total_pilot": "JAMI PILOT BYUDJETI:",
    "share_const": "Konstruksiya: 47.5%",
    "share_elec": "Elektronika & Energiya: 36%",
    "share_mont": "Montaj & Logistika: 16.5%",
    "sc_a_badge": "A SENARIYSI",
    "sc_a_title": "Faqat Loyiha Huquqi / Hujjatlarni Sotish",
    "sc_rev_lbl": "Loyihani sotish narxidan tushum",
    "sc_prep_cost": "Tayyorlashga ketgan xarajat:",
    "sc_prep_inc1": "Tadqiqot, 3D dizayn, elektr hisob:",
    "val_inc": "Kiritilgan",
    "sc_prep_inc2": "Proyeksiya va ovozli demo:",
    "sc_a_margin": "Dastlabki sof foyda farqi (Marja: 88%):",
    "sc_b_badge": "B SENARIYSI",
    "sc_b_title": "Loyiha + 1 Dona Pilot Bekat",
    "sc_b_sub": "Loyiha va tayyor fizik bekat",
    "sc_build_cost": "1 dona bekatni yasash xarajati:",
    "sc_total_spent": "Jami ketgan xarajat:",
    "sc_b_margin": "Dastlabki sof foyda farqi (Marja: 68%):",
    "calc_title": "Masshtablash kalkulyatori",
    "calc_desc": "Shaharda o‘rnatiladigan bekatlar sonini tanlab hisoblang:",
    "lbl_count": "Bekatlar soni:",
    "res_total": "Jami o‘rnatish narxi:",
    "res_saving": "Oddiy monitordan tejalgan mablag‘:",
    "badge_sec_7": "7-Bo‘lim: Tahlil va Reja",
    "sec_7_title": "SWOT Tahlil va Amalga Oshirish Rejasi",
    "sec_7_desc": "Loyihaning kuchli tomonlari, xavflarni boshqarish va 6 oylik ishga tushirish bosqichlari.",
    "swot_s_title": "KUCHLI TOMONLAR",
    "swot_s1": "Proyektorli oyna (arzon va zarbaga chidamli)",
    "swot_s2": "Ovozli yordamchi (AI — inklyuzivlik)",
    "swot_s3": "Quyosh energiyasi va akkumulyator bilan mustaqillik",
    "swot_s4": "Yorug‘lik va modulli yig‘iladigan dizayn",
    "swot_w_title": "KUCHSIZ TOMONLAR",
    "swot_w1": "GPS ma’lumotiga bog‘liqlik",
    "swot_w2": "Batareya va proyektorga davriy texnik xizmat kerak",
    "swot_w3": "Quyosh chiqmaydigan ketma-ket yomg‘irli kunlar",
    "swot_o_title": "IMKONIYATLAR",
    "swot_o1": "Maktab, universitet, bozor va stansiyalarda pilot o‘rnatish",
    "swot_o2": "Qo‘shimcha komplektatsiya orqali shahar bo‘ylab kengaytirish",
    "swot_o3": "Shahar transport xizmatlari bilan yagona ekotizim",
    "swot_t_title": "XAVFLAR VA OLDINI OLISH",
    "swot_t1_k": "Vandalizm:",
    "swot_t1_v": "Proyektorni tepada yopiq korpusga joylashtirib xavf bartaraf etilgan",
    "swot_t2_k": "Ob-havo:",
    "swot_t2_v": "Zaxira akkumulyator va qo‘shimcha quvvat",
    "swot_t3_k": "Servis:",
    "swot_t3_v": "1–3 oy pilot rejimida sinovdan o‘tkazish",
    "roadmap_title": "Amalga Oshirish Rejasi: 6 Oy (Loyihalashdan pilotgacha)",
    "rm_1_t": "Talabni o‘rganish",
    "rm_1_p": "Bekat joyi, yo‘lovchilar oqimi va transport korxonasi bilan kelishuv.",
    "rm_2_t": "Texnik loyiha",
    "rm_2_p": "O‘lcham, material, energiya, proyektor va audio uskunalarini tanlash.",
    "rm_3_t": "Tayyorlash va yig‘ish",
    "rm_3_p": "Karkas, oyna, quyosh paneli, akkumulyator va proyektorni yig‘ish.",
    "rm_4_t": "O‘rnatish & Integratsiya",
    "rm_4_p": "GPS ma’lumotlari, proyektor, ovozli yordamchi va chiroqlarni sinovdan o‘tkazish.",
    "rm_5_t": "Pilot Baholash (KPI)",
    "rm_5_p": "Yo‘lovchilar fikrini o‘rganish, energiya va tizim barqarorligini tekshirish.",
    "author_badge": "LOYIHA RAHBARI",
    "author_pitch": "«Aqlli bekat — shunchaki kutish joyi emas, balki har bir shahar fuqarosi va mehmoni uchun qulay, xavfsiz va zamonaviy transport xizmatidir.»",
    "kp1_k": "Proyektorli oyna:",
    "kp1_v": "Monitordan arzon va chidamli",
    "kp2_k": "Ovozli yordamchi:",
    "kp2_v": "Keksalar va barcha uchun teng qulaylik",
    "kp3_k": "Toza energiya:",
    "kp3_v": "100% quyosh paneli va avtonom batareya",
    "btn_print": "Hujjat / PDF sifatida saqlash",
    "btn_export": "Loyiha ma’lumotlarini nusxalash",
    "form_title": "Loyiha bo‘yicha taklif yoki savol qoldirish",
    "lbl_name": "Ismingiz va Familiyangiz:",
    "lbl_phone": "Telefon raqam yoki Telegram:",
    "lbl_msg": "Fikr yoki taklifingiz:",
    "btn_send": "Taklifni yuborish",
    "footer_sub": "2026-yil | Loyiha rahbari: Jumabayev Artur • Nukus, Qoraqalpog‘iston",
    "footer_slogan": "Qulaylik • Xavfsizlik • Toza Energiya"
  },
  "eng": {
    "badge_year": "2026 Project Proposal",
    "nav_home": "Home",
    "nav_proto": "Prototype",
    "nav_hud": "HUD Display",
    "nav_voice": "Voice AI",
    "nav_adv": "Advantages",
    "nav_arch": "Architecture",
    "nav_fin": "Budget & ROI",
    "nav_road": "Roadmap",
    "btn_try": "Try Prototype",
    "hero_pill": "Artur Jumabaev Project • Nukus, 2026",
    "hero_sub": "Elevating public transit through smart technology: projector-augmented glass, conversational voice AI, and autonomous solar power.",
    "feat_1_title": "Projector glass HUD",
    "feat_1_desc": "Vandal-proof & cost-effective",
    "feat_2_title": "Voice Assistant (AI)",
    "feat_2_desc": "Accessible for seniors & children",
    "feat_3_title": "Solar panel & battery",
    "feat_3_desc": "100% off-grid reliability",
    "hero_btn_sim": "Open Virtual Simulator",
    "hero_btn_hud": "View Glass HUD",
    "stat_pilot_cost": "Single pilot unit cost",
    "stat_solar": "Autonomous solar power",
    "stat_dur": "3–4x more durable than LCD",
    "badge_sec_1": "Section 1: Live Prototype",
    "sec_1_title": "Interactive Smart Bus Stop Model",
    "sec_1_desc": "Inspect the structural design, overhead projector module, and off-grid solar energy system.",
    "lbl_env": "Environment mode:",
    "mode_day": "Daytime",
    "mode_sunset": "Sunset",
    "mode_night": "Night glow",
    "lbl_func": "Controls:",
    "btn_proj_on": "Projector: Active",
    "btn_led_on": "LED Lighting: On",
    "btn_bus_sim": "Simulate Arrival",
    "lbl_cost": "Estimated cost:",
    "lbl_adv": "Core advantage:",
    "legend_hint": "Select components to inspect specifications:",
    "tag_1": "① Projector & Glass",
    "tag_2": "② Solar Panel & Battery",
    "tag_3": "③ Voice Assistant AI",
    "tag_4": "④ Security CCTV & LED",
    "tag_5": "⑤ Structural Steel Frame",
    "badge_sec_2": "Section 2: Projector Glass HUD",
    "sec_2_title": "Passenger-Facing Glass Interface (HUD)",
    "sec_2_desc": "Passengers without a smartphone, with depleted battery, or in freezing weather can instantly check arrival times projected directly onto the shelter glass.",
    "stop_name": "STOP: «CENTRAL UNIVERSITY»",
    "stop_sub": "Nukus city • Karakalpakstan street",
    "hud_weather": "24°C • Clear skies",
    "rt_city": "City Route",
    "lbl_eta": "ETA:",
    "stat_arriving": "🟢 Arriving",
    "rt_express": "Express",
    "stat_en_route": "🟡 In Transit (GPS)",
    "stat_sched": "🟡 Scheduled",
    "badge_alert": "OFFICIAL NOTICE",
    "hud_sim_title": "HUD Simulator",
    "hud_sim_desc": "Simulate how real-time GPS feeds dynamically refresh projected timetable information:",
    "btn_gps_refresh": "Refresh GPS Telemetry",
    "btn_delay_sim": "Simulate Route Delay",
    "btn_alert_sim": "Broadcast City Alert",
    "spec_title": "Optical Projection Specifications:",
    "spec_1_k": "Optical diffusion film:",
    "spec_1_v": "High-contrast glass nanofilm",
    "spec_2_k": "Viewing angle:",
    "spec_2_v": "178° ultra-wide visibility",
    "spec_3_k": "Daylight brightness:",
    "spec_3_v": "3500 ANSI lumens high contrast",
    "spec_4_k": "Durability:",
    "spec_4_v": "Protected overhead housing",
    "badge_sec_3": "Section 3: Artificial Intelligence",
    "sec_3_title": "Conversational Voice AI — Inclusive Mobility",
    "sec_3_desc": "Commuters can ask questions using spoken natural language to hear route directions and arrival countdowns. A lifeline for seniors, school children, and visually impaired citizens.",
    "asst_name": "Smart Transit Voice Assistant",
    "asst_status": "🟢 Ready to listen (English / Local languages)",
    "wave_idle": "Tap microphone button to speak",
    "btn_talk": "Ask Question (Mic)",
    "preset_lbl": "Sample voice queries (try tapping):",
    "voice_who_title": "Who benefits most from Voice AI?",
    "v_adv1_t": "Senior citizens",
    "v_adv1_p": "Eliminates squinting at tiny smartphone screens or complex apps. Natural speech gives direct audio guidance.",
    "v_adv2_t": "Visually impaired passengers",
    "v_adv2_p": "Enables independent urban navigation without needing to read printed boards or screen displays.",
    "v_adv3_t": "School pupils and children",
    "v_adv3_p": "Children without mobile phones or with dead batteries can effortlessly identify safe homeward transit routes.",
    "v_adv4_t": "Winter cold and harsh weather",
    "v_adv4_p": "No need to remove winter gloves or fumble with touchscreen devices in freezing temperatures.",
    "badge_sec_4": "Section 4: Value & Advantages",
    "sec_4_title": "How Does It Outperform Conventional Shelters?",
    "sec_4_desc": "While transit apps exist on phones, our smart station provides barrier-free public access: rugged projector optics, speech interaction, and off-grid solar autonomy.",
    "th_metric": "Criteria / Feature",
    "th_trad": "Standard LCD/LED Shelters",
    "th_smart": "Our Proposed Smart Shelter",
    "row_1_k": "Display technology",
    "row_1_v1": "Exposed outdoor LCD/LED screen ($800-$1500)",
    "row_1_v2": "Overhead enclosed projector on optical glass",
    "row_2_k": "Vandal resistance",
    "row_2_v1": "Low (expensive screen fractures on impact)",
    "row_2_v2": "High (projector is safely sealed overhead)",
    "row_3_k": "Replacement & repair cost",
    "row_3_v1": "Expensive ($700-$1300 per display panel)",
    "row_3_v2": "Low-cost standard tempered sheet & film",
    "row_4_k": "Voice Assistant (AI)",
    "row_4_v1": "None (silent visual text only)",
    "row_4_v2": "Built-in (multilingual speech synthesis/recog)",
    "row_5_k": "Power autonomy",
    "row_5_v1": "Grid-dependent (blackout halts operations)",
    "row_5_v2": "100% off-grid 450W solar + LiFePO4 battery",
    "row_6_k": "Phone-free usability",
    "row_6_v1": "Limited passive schedule board",
    "row_6_v2": "Full real-time HUD and interactive audio",
    "row_7_k": "Total pilot unit cost",
    "row_7_v1": "60 – 120 mln UZS ($5,000–$10,000)",
    "row_7_v2": "Only 20 mln UZS (~$1,600) (3-5x lower)",
    "r1_t": "Predictable transit",
    "r1_p": "Commuters know precise arrival intervals in advance via glass display and audio prompts.",
    "r2_t": "Universal accessibility",
    "r2_p": "Conversational voice eliminates literacy, physical, or visual barriers for tourists and elders.",
    "r3_t": "Clean energy savings",
    "r3_p": "Solar generation decouples municipal infrastructure from public transit operational bills.",
    "r4_t": "Safe waiting environment",
    "r4_p": "Ambient LED illumination paired with security cameras discourages antisocial acts at night.",
    "r5_t": "Transparent municipal data",
    "r5_p": "Elevates passenger trust by presenting verifiable telemetry on fleet movement.",
    "r6_t": "Low-risk pilot rollout",
    "r6_p": "Deployable on 1-3 high-density trial stations before capital citywide procurement.",
    "badge_sec_5": "Section 5: Technical Pipeline",
    "sec_5_title": "How Does the Pipeline Function?",
    "sec_5_desc": "Delivering live audio and holographic projections requires seamless integration across 5 hardware/software stages.",
    "step_1": "Step 1",
    "s1_t": "Fleet GPS Telemetry",
    "s1_p": "Onboard GPS/GLONASS trackers broadcast location packets every 3 seconds.",
    "step_2": "Step 2",
    "s2_t": "Transit Cloud Server",
    "s2_p": "Processes live telemetry with road congestion matrices to compute stop ETAs.",
    "step_3": "Step 3",
    "s3_t": "Embedded Controller & AI",
    "s3_p": "Edge computing SBC formats the graphics layer and speech synthesis queries.",
    "step_4": "Step 4",
    "s4_t": "Projector Glass HUD",
    "s4_p": "Projects dynamic route schedules onto the high-diffusion glass nanofilm.",
    "step_5": "Step 5",
    "s5_t": "Solar & Battery Bank",
    "s5_p": "Powers overhead projector, AI computer, LED strips, and CCTV 24/7.",
    "alert_important_title": "Prerequisite:",
    "alert_important_desc": "Without real-time GPS feed agreements with municipal operators, the HUD falls back to scheduled timetable mode. Live tracking requires telemetry API integration.",
    "badge_sec_6": "Section 6: Budget & Commercial Model",
    "sec_6_title": "Cost Breakdown & Business Scenarios",
    "sec_6_desc": "Itemized fabrication costs for 1 pilot unit (20M UZS) alongside 100M UZS project commercialization options.",
    "cost_table_title": "Single Pilot Production Cost: 20,000,000 UZS",
    "tag_pilot": "Pilot Budget",
    "th_item_name": "Item Description",
    "th_item_qty": "Qty",
    "th_item_price": "Price (UZS)",
    "lbl_total_pilot": "TOTAL PILOT BUDGET:",
    "share_const": "Structure & Frame: 47.5%",
    "share_elec": "Electronics & Solar: 36%",
    "share_mont": "Assembly & Logistics: 16.5%",
    "sc_a_badge": "SCENARIO A",
    "sc_a_title": "IP & Technical Documentation Transfer",
    "sc_rev_lbl": "Gross commercial contract value",
    "sc_prep_cost": "Project engineering costs:",
    "sc_prep_inc1": "R&D, CAD drawings, solar modeling:",
    "val_inc": "Included",
    "sc_prep_inc2": "Projection & voice AI demos:",
    "sc_a_margin": "Gross operating margin (88%):",
    "sc_b_badge": "SCENARIO B",
    "sc_b_title": "Turnkey: Project + 1 Physical Pilot Stop",
    "sc_b_sub": "Complete engineering package + fabricated shelter",
    "sc_build_cost": "Fabrication of 1 physical stop:",
    "sc_total_spent": "Total consolidated costs:",
    "sc_b_margin": "Gross operating margin (68%):",
    "calc_title": "Network Scalability Calculator",
    "calc_desc": "Select fleet volume to calculate municipal investment and savings:",
    "lbl_count": "Station units:",
    "res_total": "Total rollout investment:",
    "res_saving": "Capital saved vs traditional screens:",
    "badge_sec_7": "Section 7: Analysis & Roadmap",
    "sec_7_title": "SWOT Matrix & Implementation Roadmap",
    "sec_7_desc": "Comprehensive matrix of strengths, systemic risk mitigations, and 6-month launch trajectory.",
    "swot_s_title": "STRENGTHS",
    "swot_s1": "Projector optics: vandal-proof & low-cost glass",
    "swot_s2": "Conversational Voice AI: barrier-free accessibility",
    "swot_s3": "100% off-grid reliability with solar + battery",
    "swot_s4": "Modular pre-fabricated steel assembly",
    "swot_w_title": "WEAKNESSES",
    "swot_w1": "Dependency on continuous municipal GPS telemetry",
    "swot_w2": "Periodic filter dust cleaning & battery cycling",
    "swot_w3": "Severe extended multi-day cloudy winter stretches",
    "swot_o_title": "OPPORTUNITIES",
    "swot_o1": "Pilot launch at university, market, and transport hubs",
    "swot_o2": "Citywide modular scaling across provincial stops",
    "swot_o3": "Direct integration with unified municipal transport smart cards",
    "swot_t_title": "THREATS & MITIGATION",
    "swot_t1_k": "Vandalism:",
    "swot_t1_v": "Mitigated: optics sealed overhead, cheap sacrificial glass",
    "swot_t2_k": "Weather:",
    "swot_t2_v": "Oversized battery reserve with optional auxiliary grid line",
    "swot_t3_k": "Maintenance:",
    "swot_t3_v": "Proactive diagnostic telemetry during pilot phase",
    "roadmap_title": "Rollout Timeline: 6 Months (Engineering to Pilot Deployment)",
    "rm_1_t": "Feasibility Study",
    "rm_1_p": "Transit ridership analysis and carrier telemetry protocol alignment.",
    "rm_2_t": "Technical Blueprint",
    "rm_2_p": "Finalizing CAD frames, solar load calculations, and voice hardware selection.",
    "rm_3_t": "Fabrication & Assembly",
    "rm_3_p": "Structural steel assembly, glass nanofilm application, and solar rack rigging.",
    "rm_4_t": "Field Deployment",
    "rm_4_p": "Foundation anchorage, GPS telemetry calibration, and voice synthesis testing.",
    "rm_5_t": "Pilot Review & KPIs",
    "rm_5_p": "Evaluating citizen satisfaction surveys and 99.9% uptime validation.",
    "author_badge": "PROJECT LEAD",
    "author_pitch": "«A smart transit shelter is not merely a waiting bench — it is an accessible, sustainable, and intelligent public infrastructure gateway.»",
    "kp1_k": "Projector glass HUD:",
    "kp1_v": "Durable, shatter-proof, lower CAPEX",
    "kp2_k": "Conversational Voice AI:",
    "kp2_v": "Equitable and inclusive access for all",
    "kp3_k": "Clean green power:",
    "kp3_v": "100% off-grid solar and battery resilience",
    "btn_print": "Print / Save as PDF",
    "btn_export": "Copy Executive Brief",
    "form_title": "Submit Project Inquiry or Feedback",
    "lbl_name": "Full Name:",
    "lbl_phone": "Phone Number or Telegram:",
    "lbl_msg": "Comments or Inquiries:",
    "btn_send": "Send Submission",
    "footer_sub": "2026 | Project Lead: Artur Jumabaev • Nukus, Karakalpakstan",
    "footer_slogan": "Convenience • Safety • Clean Energy"
  }
};

let currentLang = localStorage.getItem('app_lang') || 'kaa';

function changeLanguage(lang) {
  if (!i18n[lang]) return;
  playSound('click');
  currentLang = lang;
  localStorage.setItem('app_lang', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (i18n[lang][key]) {
      el.textContent = i18n[lang][key];
    }
  });

  const select = document.getElementById('langSelect');
  if (select) select.value = lang;

  // Refresh dynamic state indicators in current language
  updateControlsLanguage();
}

function updateControlsLanguage() {
  const projLabel = document.getElementById('projStateLabel');
  if (projLabel) {
    if (projectorOn) {
      projLabel.textContent = currentLang === 'eng' ? 'Projector: Active' : (currentLang === 'uzb' ? 'Proyektor: Yoniq' : 'Proektor: Qosıq');
    } else {
      projLabel.textContent = currentLang === 'eng' ? 'Projector: Off' : (currentLang === 'uzb' ? 'Proyektor: O‘chiq' : 'Proektor: Óshik');
    }
  }

  const ledLabel = document.getElementById('ledStateLabel');
  if (ledLabel) {
    if (ledOn) {
      ledLabel.textContent = currentLang === 'eng' ? 'LED Lighting: On' : (currentLang === 'uzb' ? 'LED chiroq: Yoniq' : 'LED jaqtılıq: Qosıq');
    } else {
      ledLabel.textContent = currentLang === 'eng' ? 'LED Lighting: Off' : (currentLang === 'uzb' ? 'LED chiroq: O‘chiq' : 'LED jaqtılıq: Óshik');
    }
  }

  const talkBtnText = document.getElementById('talkBtnText');
  if (talkBtnText && !isAssistantSpeaking) {
    talkBtnText.textContent = currentLang === 'eng' ? 'Ask Question (Mic)' : (currentLang === 'uzb' ? 'Savol berish (Mikrofon)' : 'Soraw beriw (Mikrofon)');
  }
}

/* ========================================================
   HOTSPOT DATA & ACCESSIBLE DIALOG DRAWER (LOCALIZED)
   ======================================================== */
const localizedHotspots = {
  projector: {
    kaa: {
      badge: '1-BÓLEK: KÓRSETIW SISTEMASÍ',
      title: 'Proektorlı Shıyshe (Nege monitor emes?)',
      desc: 'Ádettegi sırtqı monitorlar qımbat ($800–$1500) hám vandalizmge júdá beyim. Biziń bándirgide proektor joqarǵı jabıq karkasta qáwipsiz turadı hám shıyshege optikalıq nanoplonka arqalı súwret túsiredi. Shıyshe tas tiyip sınsa da, ápiwayı qorǵawshı shıyshe salınadı, proektorǵa zıyan jetpeydi.',
      cost: '2 000 000 som (proektor + optikalıq plyonka)',
      adv: '3–4 ese arzan, sınıwǵa shıdamlı, 178° kóriw múyeshi'
    },
    uzb: {
      badge: '1-BO‘LAK: EKRAN TIZIMI',
      title: 'Proyektorli Oyna (Nega monitor emas?)',
      desc: 'Oddiy tashqi monitorlar qimmat ($800–$1500) va vandalizmga zaif. Bekatimizda proyektor yuqori yopiq karkasda xavfsiz turadi va oynaga optik plyonka orqali tasvir tushiradi. Oyna sinsa ham oddiy shisha almashtiriladi, proyektorga zarar yetmaydi.',
      cost: '2 000 000 so‘m (proyektor + optik plyonka)',
      adv: '3–4 barobar arzon, zarbaga chidamli, 178° ko‘rish burchagi'
    },
    eng: {
      badge: 'PART 1: OPTICAL DISPLAY',
      title: 'Projector Glass HUD (Why not standard LCD?)',
      desc: 'Conventional outdoor LCD monitors are costly ($800–$1,500) and highly vulnerable to vandalism. Our station securely seals the projector overhead within a steel housing, beaming onto a tempered glass nano-layer. Sacrificial glass is inexpensive to replace while the optics remain protected.',
      cost: '2,000,000 UZS (~$160 for projector + nano-film)',
      adv: '3-4x lower CAPEX, vandal-proof, 178° viewing angle'
    }
  },
  solar: {
    kaa: {
      badge: '2-BÓLEK: TAZA ENERGIYA',
      title: 'Quyash Paneli hám Zapas Batareya',
      desc: 'Bándirginiń tóbesinde 450W quwatqa iye monokristall quyash paneli ornatılǵan. MPPT kontroller hám 100Ah litiy-temir-fosfat batareyası arqalı elektr energiyası jıynaladı. Bul sistema bándirgini qalalıq elektr tarmaǵı joq orınlarda da pútkilley avtonom támiyinleydi.',
      cost: '3 500 000 som (panel + batareya + kontroller)',
      adv: '100% jasıl energiya, tok óshiwine ǵárezsizlik'
    },
    uzb: {
      badge: '2-BO‘LAK: TOZA ENERGIYA',
      title: 'Quyosh Paneli va Zaxira Akkumulyator',
      desc: 'Bekat tomida 450W monokristall quyosh paneli o‘rnatilgan. MPPT kontroller va 100Ah LiFePO4 batareyasi orqali energiya to‘planadi. Tizim bekatni shahar elektr tarmog‘i bo‘lmagan joylarda ham 100% avtonom ta’minlaydi.',
      cost: '3 500 000 so‘m (panel + batareya + kontroller)',
      adv: '100% yashil energiya, uzluksiz barqarorlik'
    },
    eng: {
      badge: 'PART 2: CLEAN POWER',
      title: 'Solar Array & Battery Storage Bank',
      desc: 'A 450W monocrystalline overhead solar panel charges a 100Ah LiFePO4 lithium battery via an efficient MPPT controller, ensuring round-the-clock off-grid operations independent of city blackouts.',
      cost: '3,500,000 UZS (panel + battery bank + MPPT charge unit)',
      adv: '100% autonomous zero-emission green power'
    }
  },
  voice: {
    kaa: {
      badge: '3-BÓLEK: JASALMA INTELLEKT',
      title: 'Dawıslı Járdemshi (JI Mikrofon + Dinamik)',
      desc: 'Jolawshılar avtobustıń keliw waqtın hám baǵdarların smartfonsız-aq dawıs arqalı sorap biledi. Qaraqalpaq hám Ózbek tillerindegi sorawlardı túsinetuǵın mikrokompyuter moduli ornatılǵan. Jası úlkenler, balalar hám kóriw qábileti tómen puqaralar ushın teńsiz qolaylıq.',
      cost: '500 000 som (mikrofon, dinamik, JI oray)',
      adv: 'Telefonsız paydalanıw, tolıq inkluzivlik'
    },
    uzb: {
      badge: '3-BO‘LAK: SUN’IY INTELLEKT',
      title: 'Ovozli AI Yordamchi (Mikrofon + Dinamik)',
      desc: 'Yo‘lovchilar avtobus kelish vaqtini va marshrutlarni smartfonsiz, to‘g‘ridan-to‘g‘ri ovoz orqali so‘rab bilishadi. Qoraqalpoq, O‘zbek va Ingliz tillarini tushunuvchi mikrokompyuter moduli o‘rnatilgan. Keksalar va bolalar uchun qulay.',
      cost: '500 000 so‘m (mikrofon, dinamik, AI modul)',
      adv: 'Smartfonsiz foydalanish, to‘liq inklyuzivlik'
    },
    eng: {
      badge: 'PART 3: CONVERSATIONAL AI',
      title: 'Interactive Voice AI (Mic & Speaker Array)',
      desc: 'Commuters speak naturally to query bus ETAs and route destinations without a phone. The embedded computer processes Karakalpak, Uzbek, and English voice commands, making transit fully accessible.',
      cost: '500,000 UZS (mic array, weatherproof speaker, SBC module)',
      adv: 'Universal phone-free inclusive transit access'
    }
  },
  security: {
    kaa: {
      badge: '4-BÓLEK: QÁWIPSIZLIK & JAQTÍLÍQ',
      title: '360° Baqlaw Kamerası hám LED Lenta',
      desc: 'Keshki waqıtta bándirgi avtomat túrde aqıllı LED jaqtılıq penen támiyinlenedi. HD baqlaw kamerası qáwipsiz ortalıq jaratadı, vandalizmniń aldın aladı hám jolawshılar aǵımın turaqlı monitoring qılıwǵa járdem beredi.',
      cost: '1 200 000 som (kamera + LED jaqtılıq)',
      adv: 'Túngi qáwipsizlik, avtomat foto/video baqlaw'
    },
    uzb: {
      badge: '4-BO‘LAK: XAVFSIZLIK VA YORUG‘LIK',
      title: '360° Kuzatuv Kamerasi va LED Tasma',
      desc: 'Kechki payt bekat avtomatik ravishda aqlli LED yoritish bilan ta’minlanadi. HD kamera xavfsiz muhit yaratadi, vandalizmning oldini oladi va yo‘lovchilar oqimini monitoring qiladi.',
      cost: '1 200 000 so‘m (kamera + LED yorug‘lik)',
      adv: 'Tungi xavfsizlik, avtomatik monitoring'
    },
    eng: {
      badge: 'PART 4: SAFETY & LIGHTING',
      title: 'CCTV Security Camera & Ambient LED',
      desc: 'Automated evening LED illumination and wide-angle HD security camera deter antisocial behavior, protect passengers at night, and stream aggregate ridership densities.',
      cost: '1,200,000 UZS (IP camera + luminescent LED fixtures)',
      adv: 'High-contrast nocturnal safety & deterrence'
    }
  },
  frame: {
    kaa: {
      badge: '5-BÓLEK: BEKKEM KONSTRUKCIYA',
      title: 'Vandalizmge Qarsı Metall Karkas & Orındıq',
      desc: 'Profil trubalardan jıynalǵan antikorrozion sapaǵa iye karkas, qorǵawshı tóbe hám qolaylı ergonomikalıq orındıq. Karkas modullik strukturaǵa iye bolıp, ornatıw hám basqa jerge kóshiriw júdá qolaylı.',
      cost: '9 500 000 som (karkas, tóbe, fundament, orındıq)',
      adv: '15+ jıllıq shıdamlılıq, modullik ornatıw'
    },
    uzb: {
      badge: '5-BO‘LAK: MUSTAHKAM KONSTRUKSIYA',
      title: 'Vandalizmga Qarshi Po‘lat Karkas & O‘rindiq',
      desc: 'Profil quvurlardan yasalgan korroziyaga qarshi metall karkas, soyabon va qulay ergonomik o‘rindiq. Modulli tuzilish sababli o‘rnatish va ko‘chirish juda tez amalga oshiriladi.',
      cost: '9 500 000 so‘m (karkas, tom, poydevor, o‘rindiq)',
      adv: '15+ yillik xizmat muddati, modulli yig‘ish'
    },
    eng: {
      badge: 'PART 5: RUGGED ARCHITECTURE',
      title: 'Anti-Vandal Steel Canopy Frame & Ergonomic Bench',
      desc: 'Heavy-gauge powder-coated structural steel tubing with protective canopy and treated all-weather seating. Modular prefabricated design allows rapid municipal installation and relocation.',
      cost: '9,500,000 UZS (frame, roof, foundation, seating bench)',
      adv: '15+ year operational lifespan, rapid modular assembly'
    }
  }
};

let lastFocusedHotspot = null;

function showHotspotInfo(id) {
  playSound('click');
  const hotspot = localizedHotspots[id];
  if (!hotspot) return;

  const data = hotspot[currentLang] || hotspot.kaa;
  lastFocusedHotspot = document.activeElement;

  const card = document.getElementById('hotspotCard');
  const backdrop = document.getElementById('hotspotBackdrop');
  document.getElementById('hotspotBadge').textContent = data.badge;
  document.getElementById('hotspotTitle').textContent = data.title;
  document.getElementById('hotspotDesc').textContent = data.desc;
  document.getElementById('hotspotCost').textContent = data.cost;
  document.getElementById('hotspotAdv').textContent = data.adv;

  if (card) card.classList.add('active');
  if (backdrop) backdrop.classList.add('active');

  const closeBtn = card ? card.querySelector('.close-card-btn') : null;
  if (closeBtn) closeBtn.focus();
}

function closeHotspotInfo() {
  playSound('click');
  const card = document.getElementById('hotspotCard');
  const backdrop = document.getElementById('hotspotBackdrop');
  if (card) card.classList.remove('active');
  if (backdrop) backdrop.classList.remove('active');

  if (lastFocusedHotspot && typeof lastFocusedHotspot.focus === 'function') {
    lastFocusedHotspot.focus();
  }
}

function handleHotspotKey(event, id) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    showHotspotInfo(id);
  }
}

// Global Esc listener for accessible modal closing
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeHotspotInfo();
    closeMobileMenu();
  }
});

/* ========================================================
   RESPONSIVE MOBILE MENU CONTROLS
   ======================================================== */
function toggleMobileMenu() {
  playSound('click');
  const drawer = document.getElementById('mobileNavDrawer');
  const btn = document.getElementById('mobileMenuBtn');
  if (!drawer) return;

  const isOpen = drawer.classList.contains('open');
  if (isOpen) {
    closeMobileMenu();
  } else {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    if (btn) {
      btn.setAttribute('aria-expanded', 'true');
      const openIcon = btn.querySelector('.icon-menu-open');
      const closeIcon = btn.querySelector('.icon-menu-close');
      if (openIcon) openIcon.style.display = 'none';
      if (closeIcon) closeIcon.style.display = 'block';
    }
  }
}

function closeMobileMenu() {
  const drawer = document.getElementById('mobileNavDrawer');
  const btn = document.getElementById('mobileMenuBtn');
  if (drawer && drawer.classList.contains('open')) {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    if (btn) {
      btn.setAttribute('aria-expanded', 'false');
      const openIcon = btn.querySelector('.icon-menu-open');
      const closeIcon = btn.querySelector('.icon-menu-close');
      if (openIcon) openIcon.style.display = 'block';
      if (closeIcon) closeIcon.style.display = 'none';
    }
  }
}

/* ========================================================
   ENVIRONMENT & SIMULATION CONTROLS
   ======================================================== */
let currentMode = 'day';
let projectorOn = true;
let ledOn = true;

function setEnvironmentMode(mode) {
  playSound('click');
  currentMode = mode;
  const sky = document.getElementById('skyLayer');
  if (sky) sky.className = `sky-layer ${mode}-mode`;

  ['btnModeDay', 'btnModeSunset', 'btnModeNight'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.classList.remove('active');
      btn.setAttribute('aria-pressed', 'false');
    }
  });

  if (mode === 'day') {
    const b = document.getElementById('btnModeDay');
    if (b) { b.classList.add('active'); b.setAttribute('aria-pressed', 'true'); }
  } else if (mode === 'sunset') {
    const b = document.getElementById('btnModeSunset');
    if (b) { b.classList.add('active'); b.setAttribute('aria-pressed', 'true'); }
  } else {
    const b = document.getElementById('btnModeNight');
    if (b) { b.classList.add('active'); b.setAttribute('aria-pressed', 'true'); }
  }

  const lightCone = document.getElementById('svgLightCone');
  const projectedContent = document.getElementById('projectedContentGlow');
  const ledStrip = document.getElementById('svgLedStrip');
  const groundGlow = document.getElementById('svgGroundGlow');

  if (mode === 'night') {
    if (lightCone && projectorOn) lightCone.style.opacity = '0.95';
    if (projectedContent && projectorOn) projectedContent.style.filter = 'url(#glowFilter)';
    if (ledStrip && ledOn) ledStrip.style.opacity = '1';
    if (groundGlow && ledOn) groundGlow.style.opacity = '1';
  } else if (mode === 'sunset') {
    if (lightCone && projectorOn) lightCone.style.opacity = '0.75';
    if (ledStrip && ledOn) ledStrip.style.opacity = '0.7';
    if (groundGlow && ledOn) groundGlow.style.opacity = '0.7';
  } else {
    if (lightCone && projectorOn) lightCone.style.opacity = '0.45';
    if (ledStrip && ledOn) ledStrip.style.opacity = '0.35';
    if (groundGlow && ledOn) groundGlow.style.opacity = '0.3';
  }
}

function toggleProjector() {
  playSound('click');
  projectorOn = !projectorOn;
  const lightCone = document.getElementById('svgLightCone');
  const projectedContent = document.getElementById('projectedContentGlow');
  const projLens = document.getElementById('projLens');

  if (projectorOn) {
    if (lightCone) lightCone.style.display = 'block';
    if (projectedContent) projectedContent.style.display = 'block';
    if (projLens) projLens.style.fill = '#00e5ff';
  } else {
    if (lightCone) lightCone.style.display = 'none';
    if (projectedContent) projectedContent.style.display = 'none';
    if (projLens) projLens.style.fill = '#475569';
  }
  updateControlsLanguage();
}

function toggleLedLights() {
  playSound('click');
  ledOn = !ledOn;
  const ledStrip = document.getElementById('svgLedStrip');
  const groundGlow = document.getElementById('svgGroundGlow');

  if (ledOn) {
    if (ledStrip) ledStrip.style.display = 'block';
    if (groundGlow) groundGlow.style.display = 'block';
  } else {
    if (ledStrip) ledStrip.style.display = 'none';
    if (groundGlow) groundGlow.style.display = 'none';
  }
  updateControlsLanguage();
}

/* ========================================================
   DIGITAL CLOCK & BUS TRACKER WITH SYNCHRONIZATION
   ======================================================== */
let seconds5 = 105;
let seconds14 = 420;
let seconds22 = 840;
let isBusArrived5 = false;
let isBusDelayed5 = false;

function simulateBusArrivalEvent() {
  playSound('chime');
  isBusArrived5 = true;
  isBusDelayed5 = false;

  const bus = document.getElementById('simBusAnim');
  if (bus) {
    bus.classList.remove('arriving');
    void bus.offsetWidth;
    bus.classList.add('arriving');
  }

  const arrivalMsgs = {
    kaa: 'Dıqqat! 5-sanlı avtobus toqtawǵa kelip toqtadı. Baǵdarı: Temir jol vokzalı.',
    uzb: 'Diqqat! 5-sonli avtobus bekatga yetib keldi. Yo‘nalishi: Temir yo‘l vokzali.',
    eng: 'Attention! Route 5 has arrived at the stop. Destination: Central Railway Station.'
  };

  setTimeout(() => {
    speakVoiceAssistantText(arrivalMsgs[currentLang] || arrivalMsgs.kaa);
  }, 1000);

  const eta5 = document.getElementById('route5Eta');
  if (eta5) eta5.textContent = currentLang === 'eng' ? 'At Stop 🟢' : (currentLang === 'uzb' ? 'Bekatda 🟢' : 'Toqtawda 🟢');
  const miniEta = document.getElementById('hudTimeMini1');
  if (miniEta) miniEta.textContent = currentLang === 'eng' ? 'Arrived' : (currentLang === 'uzb' ? 'Yetib keldi' : 'Keldi');
  const miniEtaHero = document.getElementById('miniEtaHero');
  if (miniEtaHero) miniEtaHero.textContent = currentLang === 'eng' ? 'At Stop' : (currentLang === 'uzb' ? 'Bekatda' : 'Toqtawda');

  // Keep arrival state for 12 seconds then resume normal interval
  setTimeout(() => {
    isBusArrived5 = false;
    seconds5 = 180;
  }, 12000);
}

function updateDigitalClock() {
  const now = new Date();
  const hrs = String(now.getHours()).padStart(2, '0');
  const mins = String(now.getMinutes()).padStart(2, '0');
  const secs = String(now.getSeconds()).padStart(2, '0');

  const clockEl = document.getElementById('hudDigitalClock');
  if (clockEl) clockEl.textContent = `${hrs}:${mins}:${secs}`;

  const miniClock = document.getElementById('hudClockMini');
  if (miniClock) miniClock.textContent = `${hrs}:${mins}`;

  const miniClockHero = document.getElementById('miniClockHero');
  if (miniClockHero) miniClockHero.textContent = `${hrs}:${mins}`;

  // Route 5 Countdown
  if (!isBusArrived5) {
    if (seconds5 > 0) {
      seconds5--;
      const m = Math.floor(seconds5 / 60);
      const s = seconds5 % 60;
      const eta5 = document.getElementById('route5Eta');
      const miniEtaHero = document.getElementById('miniEtaHero');
      const miniEtaSvg = document.getElementById('hudTimeMini1');

      const secWord = currentLang === 'eng' ? 'sec' : (currentLang === 'uzb' ? 'soniya' : 'sek');
      const minWord = currentLang === 'eng' ? 'min' : (currentLang === 'uzb' ? 'daq' : 'min');
      const delayTag = isBusDelayed5 ? (currentLang === 'eng' ? ' (Delayed ⚠️)' : (currentLang === 'uzb' ? ' (Kechikish ⚠️)' : ' (Keshigiw ⚠️)')) : '';

      const timeStr = m > 0 ? `${m} ${minWord} ${s} ${secWord}${delayTag}` : `${s} ${secWord}${delayTag}`;

      if (eta5) eta5.textContent = timeStr;
      if (miniEtaHero) miniEtaHero.textContent = timeStr;
      if (miniEtaSvg) miniEtaSvg.textContent = m > 0 ? `${m} ${minWord}` : `${s} ${secWord}`;
    } else {
      seconds5 = 300;
      isBusDelayed5 = false;
    }
  }

  // Route 14 Countdown
  if (seconds14 > 0) {
    seconds14--;
    const eta14 = document.getElementById('route14Eta');
    const miniEtaSvg2 = document.getElementById('hudTimeMini2');
    const m14 = Math.ceil(seconds14 / 60);
    const minWord = currentLang === 'eng' ? 'min' : (currentLang === 'uzb' ? 'daq' : 'min');
    if (eta14) eta14.textContent = `${m14} ${minWord}`;
    if (miniEtaSvg2) miniEtaSvg2.textContent = `${m14} ${minWord}`;
  } else {
    seconds14 = 480;
  }

  // Route 22 Countdown (Fixed: previously was never decremented)
  if (seconds22 > 0) {
    seconds22--;
    const eta22 = document.getElementById('route22Eta');
    const m22 = Math.ceil(seconds22 / 60);
    const minWord = currentLang === 'eng' ? 'min' : (currentLang === 'uzb' ? 'daq' : 'min');
    if (eta22) eta22.textContent = `${m22} ${minWord}`;
  } else {
    seconds22 = 900;
  }
}
setInterval(updateDigitalClock, 1000);

function refreshBusData() {
  playSound('click');
  isBusArrived5 = false;
  isBusDelayed5 = false;
  seconds5 = Math.floor(Math.random() * 90) + 60;
  seconds14 = Math.floor(Math.random() * 300) + 240;
  seconds22 = Math.floor(Math.random() * 400) + 600;

  const ticker = document.getElementById('tickerContent');
  if (ticker) {
    const t = new Date().toLocaleTimeString();
    if (currentLang === 'eng') {
      ticker.textContent = `GPS Telemetry synchronized (${t}): All 12 fleet vehicles actively tracked on grid.`;
    } else if (currentLang === 'uzb') {
      ticker.textContent = `GPS yangilandi (${t}): Barcha 12 avtobus koordinatalari faol harakatlanmoqda.`;
    } else {
      ticker.textContent = `GPS jańalandı (${t}): Barlıq 12 avtobus koordinataları aktiv háreketlenbekte.`;
    }
  }
  showToast(currentLang === 'eng' ? 'GPS fleet data synchronized!' : (currentLang === 'uzb' ? 'GPS ma’lumotlari yangilandi!' : 'GPS maǵlıwmatları jańalandı!'));
}

function simulateDelay() {
  playSound('alert');
  isBusDelayed5 = true;
  seconds5 += 180;

  const ticker = document.getElementById('tickerContent');
  if (ticker) {
    if (currentLang === 'eng') {
      ticker.textContent = 'ROADWORKS ADVISORY: Construction on Central Avenue causes a 3-minute delay for Bus #5.';
    } else if (currentLang === 'uzb') {
      ticker.textContent = 'Yo‘l ta’miri sababli Markaziy ko‘chadagi 5-sonli avtobus 3 daqiqaga kechikmoqda.';
    } else {
      ticker.textContent = 'Oraylıq kóshesindegi jol ońlaw jumısları sebepli 5-sanlı avtobus 3 minutqa keshigip keledi.';
    }
  }
  showToast(currentLang === 'eng' ? 'Route 5 delay applied (+3 min)' : (currentLang === 'uzb' ? '5-avtobus kechikishi qo‘shildi (+3 daq)' : '5-avtobus keshigiwi qosıldı (+3 min)'));
}

function triggerUrgentAlert() {
  playSound('alert');
  const ticker = document.getElementById('tickerContent');
  if (ticker) {
    if (currentLang === 'eng') {
      ticker.textContent = 'MUNICIPAL ANNOUNCEMENT: Effective 18:00 today, 10 new high-capacity low-floor electric buses enter service!';
    } else if (currentLang === 'uzb') {
      ticker.textContent = 'SHAHAR XABARI: Bugun soat 18:00 dan boshlab shaharda 10 ta yangi zamonaviy avtobus qatnovga chiqadi!';
    } else {
      ticker.textContent = 'QALALÍQ XABAR: Búgin saat 18:00 den baslap qalada qosımsha 10 dana jańa zamanagóy avtobus qatnawǵa shıǵadı!';
    }
  }
  showToast(currentLang === 'eng' ? 'City alert broadcasted!' : (currentLang === 'uzb' ? 'Shahar xabari e’lon qilindi!' : 'Qalalıq xabarlandırıw jiberildi!'));
}

/* ========================================================
   AI VOICE ASSISTANT & WAVEFORM CANVAS (LOCALIZED)
   ======================================================== */
const voiceAnswers = {
  kaa: {
    '5-avtobus qashan keledi?': '5-sanlı avtobus 1 minut 45 sekundtan keyin toqtawǵa keledi. Baǵdarı: Temir jol vokzalı. Keyingi toqtaw: Botanika baǵı.',
    'Bazarǵa qaysı avtobus baradı?': 'Oraylıq Bazarǵa 14-sanlı hám 22-sanlı avtobuslar baradı. 14-avtobus 7 minuttan soń, 22-avtobus 14 minuttan soń keledi.',
    'Emlewxanaǵa qalay baraman?': 'Qalalıq emlewxanaǵa 14-sanlı ekspress avtobus arqalı barıwıńız múmkin. Ol 7 minuttan soń bándirgige jetip keledi.',
    'Quyash batareyası quwatı qansha?': 'Házirgi waqıtta quyash panelleri bándirginiń batareyasın 94% quwat penen támiyinlep tur. Sistema qalalıq tarmaqqa baylanıssız tolıq avtonom islemekte.',
    'Nege monitor emes, proektor?': 'Monitorlar sırtqı ortalıqta tez sınadı hám qımbat turadı. Proektor bolsa tóbedegi jabıq qorǵalǵan korpusta turıp, shıyshege jaqtılıq túsiredi. Shıyshe sınsa da proektor qáwipsiz saqlanadı.'
  },
  uzb: {
    '5-avtobus qashan keledi?': '5-sonli avtobus 1 daqiqa 45 soniyadan so‘ng bekatga yetib keladi. Yo‘nalishi: Temir yo‘l vokzali.',
    'Bazarǵa qaysı avtobus baradı?': 'Markaziy Bozorga 14- va 22-sonli avtobuslar boradi. 14-avtobus 7 daqiqadan, 22-avtobus 14 daqiqadan so‘ng keladi.',
    'Emlewxanaǵa qalay baraman?': 'Shahar shifoxonasiga 14-sonli ekspress avtobus orqali borish mumkin. U 7 daqiqadan so‘ng bekatga yetib keladi.',
    'Quyash batareyası quwatı qansha?': 'Hozirgi vaqtda quyosh panellari bekat batareyasini 94% quvvat bilan ta’minlab turibdi. Tizim to‘liq avtonom ishlamoqda.',
    'Nege monitor emes, proektor?': 'Monitorlar tashqi muhitda tez sinadi va qimmat. Proyektor esa tepada xavfsiz korpusda turib oynaga tasvir tushiradi.'
  },
  eng: {
    '5-avtobus qashan keledi?': 'Bus route #5 will arrive in 1 minute 45 seconds. Destination: Central Railway Station.',
    'Bazarǵa qaysı avtobus baradı?': 'Buses #14 and #22 service Central Bazaar. Route #14 arrives in 7 mins, #22 in 14 mins.',
    'Emlewxanaǵa qalay baraman?': 'Take express bus #14 towards City Hospital. Expected arrival at this stop is in 7 minutes.',
    'Quyash batareyası quwatı qansha?': 'Solar storage is currently charged at 94%. The stop is operating completely off-grid.',
    'Nege monitor emes, proektor?': 'Outdoor LCD monitors are fragile and expensive ($1,200+). Projectors are sealed overhead, shining safely onto durable optical glass.'
  }
};

let isAssistantSpeaking = false;
let wavePhase = 0;
const waveCanvas = document.getElementById('voiceWaveCanvas');
const waveCtx = waveCanvas ? waveCanvas.getContext('2d') : null;

function drawWaveform() {
  if (!waveCtx || !waveCanvas) return;
  const width = waveCanvas.width;
  const height = waveCanvas.height;

  waveCtx.clearRect(0, 0, width, height);

  const lines = [
    { color: 'rgba(0, 229, 255, 0.75)', amp: isAssistantSpeaking ? 26 : 5, speed: 0.08 },
    { color: 'rgba(56, 189, 248, 0.5)', amp: isAssistantSpeaking ? 18 : 3, speed: 0.06 },
    { color: 'rgba(16, 185, 129, 0.4)', amp: isAssistantSpeaking ? 12 : 2, speed: 0.04 }
  ];

  wavePhase += 0.05;

  lines.forEach(line => {
    waveCtx.beginPath();
    waveCtx.lineWidth = 2;
    waveCtx.strokeStyle = line.color;

    for (let x = 0; x < width; x++) {
      const y = height / 2 + Math.sin(x * 0.02 + wavePhase * (line.speed / 0.05)) * line.amp * Math.sin(x / width * Math.PI);
      if (x === 0) waveCtx.moveTo(x, y);
      else waveCtx.lineTo(x, y);
    }
    waveCtx.stroke();
  });

  requestAnimationFrame(drawWaveform);
}
requestAnimationFrame(drawWaveform);

function speakVoiceAssistantText(text, userQuery = '') {
  isAssistantSpeaking = true;
  playSound('chime');

  const waveText = document.getElementById('waveStatusText');
  if (waveText) {
    waveText.textContent = currentLang === 'eng' ? '🔊 Voice AI speaking...' : (currentLang === 'uzb' ? '🔊 Ovozli yordamchi javob bermoqda...' : '🔊 Dawıslı járdemshi juwap bermekte...');
  }

  const dialogueBox = document.getElementById('dialogueBox');
  if (dialogueBox) {
    const userLabel = currentLang === 'eng' ? 'You' : (currentLang === 'uzb' ? 'Siz' : 'Siz');
    const aiLabel = currentLang === 'eng' ? 'Smart Assistant' : (currentLang === 'uzb' ? 'Aqlli Yordamchi' : 'Aqıllı Járdemshi');

    if (userQuery) {
      const userEl = document.createElement('div');
      userEl.className = 'dialogue-msg user';
      userEl.innerHTML = `
        <div class="msg-bubble"><strong>${userLabel}:</strong> ${escapeHtml(userQuery)}</div>
        <span class="msg-time">${new Date().toLocaleTimeString()}</span>
      `;
      dialogueBox.appendChild(userEl);
    }

    const aiEl = document.createElement('div');
    aiEl.className = 'dialogue-msg assistant';
    aiEl.innerHTML = `
      <div class="msg-bubble"><strong>${aiLabel}:</strong> ${escapeHtml(text)}</div>
      <span class="msg-time">${new Date().toLocaleTimeString()}</span>
    `;
    dialogueBox.appendChild(aiEl);
    dialogueBox.scrollTop = dialogueBox.scrollHeight;
  }

  if (soundEnabled && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = currentLang === 'eng' ? 'en-US' : (currentLang === 'uzb' ? 'uz-UZ' : 'uz-UZ');
    utterance.rate = 1.0;

    const resetIdleText = () => {
      isAssistantSpeaking = false;
      if (waveText) waveText.textContent = currentLang === 'eng' ? 'Tap microphone button to speak' : (currentLang === 'uzb' ? 'Savol berish uchun tugmani bosing' : 'Soraw beriw ushın túymeni basıń');
    };

    utterance.onend = resetIdleText;
    utterance.onerror = resetIdleText;

    window.speechSynthesis.speak(utterance);
  } else {
    setTimeout(() => {
      isAssistantSpeaking = false;
      if (waveText) waveText.textContent = currentLang === 'eng' ? 'Tap microphone button to speak' : (currentLang === 'uzb' ? 'Savol berish uchun tugmani bosing' : 'Soraw beriw ushın túymeni basıń');
    }, 3200);
  }
}

function askPresetQuestion(queryKey) {
  const currentDict = voiceAnswers[currentLang] || voiceAnswers.kaa;
  const answer = currentDict[queryKey] || (currentLang === 'eng' ? 'Processing live route telemetry for this inquiry...' : (currentLang === 'uzb' ? 'Ushbu yo‘nalish bo‘yicha ma’lumot qayta ishlanmoqda.' : 'Bul baǵdar boyınsha maǵlıwmat qayta islenbekte.'));
  speakVoiceAssistantText(answer, queryKey);
}

function startVoiceInteraction() {
  playSound('click');
  const btn = document.getElementById('btnTalk');
  const talkBtnText = document.getElementById('talkBtnText');

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.lang = currentLang === 'eng' ? 'en-US' : 'uz-UZ';
    recognition.interimResults = false;

    if (btn) btn.classList.add('listening');
    if (talkBtnText) talkBtnText.textContent = currentLang === 'eng' ? 'Listening to your voice...' : (currentLang === 'uzb' ? 'Sizni tinglayapman...' : 'Sizdi esitip atırman...');

    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      if (btn) btn.classList.remove('listening');
      if (talkBtnText) talkBtnText.textContent = currentLang === 'eng' ? 'Ask Question (Mic)' : (currentLang === 'uzb' ? 'Savol berish (Mikrofon)' : 'Soraw beriw (Mikrofon)');

      const currentDict = voiceAnswers[currentLang] || voiceAnswers.kaa;
      let matched = false;
      for (const [key, val] of Object.entries(currentDict)) {
        if (transcript.toLowerCase().includes(key.toLowerCase().substring(0, 5))) {
          speakVoiceAssistantText(val, transcript);
          matched = true;
          break;
        }
      }
      if (!matched) {
        const fallbackMsg = currentLang === 'eng' ? `«${transcript}» received. Route #5 is arriving in 1 minute 45 seconds.` : (currentLang === 'uzb' ? `«${transcript}» so‘rovingiz qabul qilindi. 5-avtobus 1 daqiqa 45 soniyada keladi.` : `«${transcript}» sorawıńız qabıllandı. 5-sanlı avtobus 1 minut 45 sekundta toqtawǵa keledi.`);
        speakVoiceAssistantText(fallbackMsg, transcript);
      }
    };

    recognition.onerror = () => {
      if (btn) btn.classList.remove('listening');
      if (talkBtnText) talkBtnText.textContent = currentLang === 'eng' ? 'Ask Question (Mic)' : (currentLang === 'uzb' ? 'Savol berish (Mikrofon)' : 'Soraw beriw (Mikrofon)');
      askPresetQuestion('5-avtobus qashan keledi?');
    };

    recognition.start();
  } else {
    askPresetQuestion('5-avtobus qashan keledi?');
  }
}

/* ========================================================
   COST CALCULATOR
   ======================================================== */
function updateCalculator(val) {
  const count = parseInt(val, 10);
  const display = document.getElementById('stopCountDisplay');
  const totalCost = document.getElementById('calcTotalCost');
  const savings = document.getElementById('calcSavings');

  const unitWord = currentLang === 'eng' ? 'units' : (currentLang === 'uzb' ? 'dona' : 'dana');
  const somWord = currentLang === 'eng' ? 'UZS' : (currentLang === 'uzb' ? 'so‘m' : 'som');

  if (display) display.textContent = `${count} ${unitWord}`;

  const singleCost = 20000000;
  const total = count * singleCost;
  const traditionalCost = count * 60000000;
  const saved = traditionalCost - total;

  if (totalCost) totalCost.textContent = `${formatNumber(total)} ${somWord}`;
  if (savings) savings.textContent = `~${formatNumber(saved)} ${somWord}`;
}

function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function highlightPipelineStep(stepNum) {
  playSound('click');
  const cards = document.querySelectorAll('.flow-step-card');
  cards.forEach((card, idx) => {
    if (idx + 1 === stepNum) {
      card.classList.add('active-step');
    } else {
      card.classList.remove('active-step');
    }
  });
}

function handleFeedback(event) {
  event.preventDefault();
  playSound('chime');
  const result = document.getElementById('feedbackResult');
  if (result) {
    result.style.color = 'var(--color-success)';
    const msgs = {
      kaa: 'Usınısıńız qabıllandı. Joybar basshısı Jumabaev Artur siz benen baylanısadı.',
      uzb: 'Taklifingiz qabul qilindi. Loyiha rahbari Jumabayev Artur siz bilan bog‘lanadi.',
      eng: 'Inquiry received successfully! Project lead Artur Jumabaev will contact you.'
    };
    result.textContent = msgs[currentLang] || msgs.kaa;
  }
  event.target.reset();
}

function exportPresentationData() {
  playSound('click');
  const summaries = {
    kaa: `AQILLI BÁNDIRGI JOYBARÍ (2026)
Joybar basshısı: Jumabaev Artur
Tiykarǵı kórsetkishler:
1. Proektorlı shıyshe (2 000 000 som) — monitor ornına sınıwǵa shıdamlı proekciya.
2. Dawıslı járdemshi (JI) — jası úlkenler, balalar hám kóriw qábileti tómenler ushın.
3. 100% Quyash paneli + batareya (avtonom támiynat).
4. Pilot bándirgi shıǵını: 20 000 000 som.
5. Satıw túsimi: 100 000 000 som (A scenariyi: 88 mln marja; B scenariyi: 68 mln marja).`,
    uzb: `AQLLI BEKAT LOYIHASI (2026)
Loyiha rahbari: Jumabayev Artur
Asosiy ko‘rsatkichlar:
1. Proyektorli oyna (2 000 000 so‘m) — sinishga chidamli optik proyeksiya.
2. Ovozli yordamchi (AI) — keksalar va bolalar uchun qulay.
3. 100% Quyosh paneli + akkumulyator (to‘liq avtonom).
4. Pilot bekat xarajati: 20 000 000 so‘m.
5. Sotuv tushumi: 100 000 000 so‘m (A senariysi: 88 mln marja; B senariysi: 68 mln marja).`,
    eng: `SMART TRANSIT SHELTER PROJECT (2026)
Project Lead: Artur Jumabaev
Key Indicators:
1. Projector Glass HUD (2,000,000 UZS) — vandal-proof optical projection vs LCD.
2. Conversational Voice AI — barrier-free access for seniors and children.
3. 100% Off-grid solar + battery resilience.
4. Pilot station CAPEX: 20,000,000 UZS.
5. Gross commercial contract: 100,000,000 UZS (Scenario A: 88M margin; Scenario B: 68M margin).`
  };

  const summaryText = summaries[currentLang] || summaries.kaa;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(summaryText).then(() => {
      showToast(currentLang === 'eng' ? 'Executive brief copied to clipboard!' : (currentLang === 'uzb' ? 'Loyiha ma’lumotlari nusxalandi!' : 'Joybar maǵlıwmatları buferge kóshirildi!'));
    });
  } else {
    alert(summaryText);
  }
}

function showToast(msg) {
  let toast = document.getElementById('appToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'appToast';
    toast.className = 'app-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('visible');
  setTimeout(() => {
    toast.classList.remove('visible');
  }, 3200);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Initial Setup
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(currentTheme);
  setEnvironmentMode('day');
  changeLanguage(currentLang);
  updateCalculator(3);
});
