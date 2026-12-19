
(function(){
  "use strict";

  /* ---------------- icons ---------------- */
  var ICON_PATHS = {
    share: '<path d="M12 15V4"/><path d="M8 8l4-4 4 4"/><path d="M6 12v7a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-7"/>',
    chart: '<path d="M4 20h16"/><path d="M7 16v-5"/><path d="M12 16V7"/><path d="M17 16v-8"/>',
    home: '<path d="M4 11.5 12 4l8 7.5"/><path d="M6 10v9a1 1 0 0 0 1 1h3v-5h4v5h3a1 1 0 0 0 1-1v-9"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    settings: '<line x1="4" y1="7" x2="20" y2="7"/><circle cx="15" cy="7" r="2"/><line x1="4" y1="12" x2="20" y2="12"/><circle cx="9" cy="12" r="2"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="13" cy="17" r="2"/>',
    check: '<path d="M5 13l4 4L19 7"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    back: '<path d="M15 6l-6 6 6 6"/>',
    pencil: '<path d="M4 20l3.3-.7L18 8.6a1.5 1.5 0 0 0 0-2.1l-.5-.5a1.5 1.5 0 0 0-2.1 0L4.7 16.7 4 20z"/>',
    trash: '<path d="M5 7h14"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/><path d="M7 7l1 12a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1l1-12"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    lock: '<rect x="6" y="10" width="12" height="9" rx="1.5"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
    close: '<line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/>',
    ticket: '<path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a1.6 1.6 0 0 0 0 3v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a1.6 1.6 0 0 0 0-3z"/>',
    cloud: '<path d="M7 18a4 4 0 0 1-.6-7.96A5 5 0 0 1 16 9.2 3.8 3.8 0 0 1 15.4 18H7Z"/>',
    up: '<path d="M6 15l6-6 6 6"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    left: '<path d="M15 6l-6 6 6 6"/>',
    right: '<path d="M9 6l6 6-6 6"/>',
    stop: '<circle cx="12" cy="12" r="8.5"/><rect x="9.2" y="9.2" width="5.6" height="5.6" rx="1"/>',
    pause: '<path d="M9 6.5v11M15 6.5v11"/>',
    play: '<path d="M8.5 6.2v11.6a.8.8 0 0 0 1.2.7l9.2-5.8a.8.8 0 0 0 0-1.4L9.7 5.5a.8.8 0 0 0-1.2.7z"/>',
    film: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 6v12M18 6v12"/>'
  };
  function icon(name, cls){
    return '<svg class="icon ' + (cls||'') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICON_PATHS[name]||'') + '</svg>';
  }

  var GRADIENTS = [
    ['#6C4AB6','#B6467E'],
    ['#1F6F78','#39B7A0'],
    ['#8A3B12','#E8B14B'],
    ['#1B2A4A','#4A73B8'],
    ['#7A1E3A','#D9536A'],
    ['#264D3B','#5FAE73'],
    ['#3A2E5C','#8067C7'],
    ['#5C3A21','#C98A4B']
  ];
  var WEEKDAY_LABELS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  // v2.31: the week starts on Monday, and each day has its colour (see --d0…--d6 in index.html):
  // Mon yellow, Tue pink, Wed green, Thu orange, Fri blue, Sat purple, Sun red. Indexes are JS getDay() (0 = Sunday).
  var WEEK_ORDER = [1,2,3,4,5,6,0];
  function weekSort(a, b){ return (a + 6) % 7 - (b + 6) % 7; }
  function wdDot(d){ var i = typeof d === 'number' ? d : (d && !isNaN(d.getTime()) ? d.getDay() : -1); return i < 0 ? '' : '<i class="wd-dot wd' + i + '" aria-hidden="true"></i>'; }
  var PLATFORM_OPTIONS = ['Netflix','Viu','WeTV','iQIYI','Disney+','Apple TV+','HBO Go','YouTube','Local TV','Other'];
  var GENRE_OPTIONS_DEFAULT = ['Action','Comedy','Crime','Drama','Fantasy','Historical','Horror','Legal','Medical','Mystery','Political','Romance','School','Sci-Fi','Slice of Life','Sports','Supernatural','Thriller','War'];
  var VARIETY_GENRES_DEFAULT = ['Talk Show','Game Show','Reality','Cooking','Travel','Music','Talent Show','Documentary','Survival','Dating','Comedy Sketch','Awards Show','Interview','Prank'];
  var MOVIE_GENRES_DEFAULT = ['Drama','Romance','Comedy','Thriller','Action','Horror','Sci-Fi','Fantasy','Animation','Documentary','Crime','Mystery'];
  var RELATIONSHIP_TYPES_DEFAULT = ['Season 1','Season 2','Season 3','Prequel','Sequel','Spin-off','Standalone movie','Same universe'];
  var NATIONALITY_OPTIONS_DEFAULT = ['Korean','Japanese','Thai','Chinese'];
  var FEELING_OPTIONS_DEFAULT = ['🥰 Flutter','😂 Funny','😭 Cried','😱 Shocked','😰 Tense','😡 Angry','🔥 Hype','😴 Boring'];
  var SEASON_LABELS_DEFAULT = ['Season 1','Season 2','Season 3','Prequel','Sequel','Spin-off','Standalone movie'];
  var TZ_OPTIONS = [
    { v:'TH', l:'Thailand (ICT)', offset:7 },
    { v:'KR', l:'Korea (KST)', offset:9 },
    { v:'JP', l:'Japan (JST)', offset:9 },
    { v:'CN', l:'China (CST)', offset:8 }
  ];
  function tzOffset(code){ var m = TZ_OPTIONS.filter(function(t){return t.v===code;})[0]; return m ? m.offset : 7; }
  function convertToThaiTime(timeStr, tzCode){
    var diff = tzOffset(tzCode) - 7; // hours ahead of Thailand
    var parts = (timeStr||'20:00').split(':');
    var h = parseInt(parts[0],10) || 0, m = parseInt(parts[1],10) || 0;
    var total = ((h*60 + m - diff*60) % 1440 + 1440) % 1440;
    return pad(Math.floor(total/60)) + ':' + pad(total%60);
  }
  var APP_VERSION = 'v2.32.0';

  /* ---------------- date helpers ---------------- */
  function pad(n){ return n < 10 ? '0'+n : ''+n; }
  function uid(prefix){ return prefix + Date.now() + Math.floor(Math.random()*1000); }
  function isoDateOffset(days){
    var d = new Date();
    d.setHours(0,0,0,0);
    d.setDate(d.getDate() + days);
    return d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate());
  }
  function isoDate(d){ return d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate()); }
  function computeEpisodeDate(show, episodeNumber){
    var d = epApplyTime(show, episodeNumber, schedDate(show, episodeNumber));
    if(show.aired){ var a = airedSince(show); if(isNaN(d.getTime()) || d.getTime() > a) return new Date(a); }
    return d;
  }
  // the date of the n-th air day (1 = the day episode 1 airs)
  function occurrenceDate(show, occurrenceIndex){
    var t = (show.airTime||'20:00').split(':');
    var h = parseInt(t[0],10) || 0, m = parseInt(t[1],10) || 0;
    var base = new Date(show.firstAirDate + 'T00:00:00');
    // v2.18: days marked as a break (show.skipDates) don't count; a break on day 1 moves day 1 itself
    var skip = (show.skipDates && show.skipDates.length) ? show.skipDates : null;
    var days = (show.airDays && show.airDays.length) ? show.airDays : [base.getDay()];
    var guard = 0;
    if(skip && !isNaN(base.getTime())){
      while(skip.indexOf(isoDate(base)) !== -1 && guard < 3000){
        do { base.setDate(base.getDate()+1); guard++; } while(days.indexOf(base.getDay()) === -1 && guard < 3000);
      }
    }
    if(occurrenceIndex <= 1){
      base.setHours(h,m,0,0);
      return base;
    }
    var count = 1;
    var cursor = new Date(base);
    while(count < occurrenceIndex && guard < 3000){
      cursor.setDate(cursor.getDate()+1);
      guard++;
      if(days.indexOf(cursor.getDay()) !== -1 && !(skip && skip.indexOf(isoDate(cursor)) !== -1)){ count++; }
    }
    cursor.setHours(h,m,0,0);
    return cursor;
  }
  function premiereCount(show){
    var per = show.episodesPerAiring || 1, p = parseInt(show.premiereEpisodes, 10);
    return p > 0 ? p : per;
  }
  function getNextEpisodeInfo(show, nowMs){
    var nextNum = show.watched + 1;
    if(nextNum > show.totalEpisodes) return { completed:true };
    var d = computeEpisodeDate(show, nextNum);
    return { number: nextNum, airDate: d, aired: d.getTime() <= nowMs };
  }
  function nextUnairedEpisode(show, nowMs){
    for(var i = show.watched+1; i<=show.totalEpisodes; i++){
      var d = computeEpisodeDate(show,i);
      if(d.getTime() > nowMs) return { number:i, airDate:d };
    }
    return null;
  }
  var DFMT_DATE = { weekday:'short', month:'short', day:'numeric' };
  var DFMT_TIME = { hour:'numeric', minute:'2-digit' };
  function fmtDate(d){ return d.toLocaleDateString('en-US', DFMT_DATE); }
  function fmtTime(d){ return d.toLocaleTimeString('en-US', DFMT_TIME); }
  function fmtDateTime(d){ return fmtDate(d) + ' · ' + fmtTime(d); }
  function daysUntil(targetDate, nowMs){
    var now = new Date(nowMs);
    var startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    var startOfTarget = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate()).getTime();
    return Math.round((startOfTarget - startOfToday) / 86400000);
  }
  function ddayLabel(days){
    if(days === 0) return { text:'D-DAY', cls:'dday--today' };
    if(days > 0) return { text:'D-' + days, cls:'dday--soon' };
    return { text:'D+' + Math.abs(days), cls:'dday--over' };
  }
  function fmtRelative(ms){
    if(!ms) return 'never';
    var diff = Date.now() - ms;
    if(diff < 45000) return 'just now';
    var mins = Math.round(diff/60000);
    if(mins < 60) return mins + ' min ago';
    var hrs = Math.round(mins/60);
    if(hrs < 24) return hrs + (hrs===1?' hour ago':' hours ago');
    var days = Math.round(hrs/24);
    return days + (days===1?' day ago':' days ago');
  }
  function scheduleText(show){
    if(show.aired) return airedDetailText(show);
    var days = (show.airDays||[]).slice().sort(weekSort).map(function(i){ return wdDot(i) + WEEKDAY_LABELS[i]; });
    var joined = days.length <= 1 ? (days[0]||'—') : (days.slice(0,-1).join(', ') + ' & ' + days[days.length-1]);
    var perDrop = show.episodesPerAiring || 1;
    var freqPrefix = perDrop > 1 ? (perDrop + ' new episodes ') : 'New episodes ';
    var base = freqPrefix + joined + ' at ' + fmtTime(new Date('2000-01-01T'+(show.airTime||'20:00')+':00')) + ' Thai time';
    var firstDrop = premiereCount(show), total = show.totalEpisodes || 0;
    var dcs = dayCountsOf(show);
    if(dcs && show.firstAirDate){
      var dsum = dcs.reduce(function(a,v){ return a + v; }, 0);
      base = 'Episodes by air day: ' + dcs.join(' · ') + (total && dsum >= total ? ' (' + joined + ' at ' + fmtTime(new Date('2000-01-01T'+(show.airTime||'20:00')+':00')) + ' Thai time)' : ', then ' + base.charAt(0).toLowerCase() + base.slice(1));
    } else if(firstDrop !== perDrop && show.firstAirDate){
      var d1 = computeEpisodeDate(show, 1);
      if(total && firstDrop >= total) base = 'All ' + total + ' episodes on ' + wdDot(d1) + fmtDate(d1) + ' at ' + fmtTime(d1) + ' Thai time';
      else base = firstDrop + ' episode' + (firstDrop === 1 ? '' : 's') + ' on premiere day (' + wdDot(d1) + fmtDate(d1) + '), then ' + base.charAt(0).toLowerCase() + base.slice(1);
    }
    base += skScheduleNote(show);
    if(show.airTimeZone && show.airTimeZone !== 'TH' && show.airTimeOriginal){
      var tzInfo = TZ_OPTIONS.filter(function(t){return t.v===show.airTimeZone;})[0];
      base += ' (' + fmtTime(new Date('2000-01-01T'+show.airTimeOriginal+':00')) + ' ' + (tzInfo?tzInfo.l:show.airTimeZone) + ')';
    }
    return base + (show.episodeMinutes ? ' · ~' + show.episodeMinutes + ' min each' : '');
  }
  function posterStyle(show){
    var g = GRADIENTS[(show.posterIndex||0) % GRADIENTS.length];
    return 'background:linear-gradient(135deg,' + g[0] + ',' + g[1] + ');';
  }
  function initialOf(show){ return (show.title||'?').trim().charAt(0).toUpperCase(); }
  function clamp(n, lo, hi){ return Math.max(lo, Math.min(hi, n)); }
  function defaultCrops(){ return { thumbnail:{x:50,y:50,zoom:100}, grid:{x:50,y:50,zoom:100}, banner:{x:50,y:50,zoom:100} }; }
  function castEntry(c){
    if(typeof c === 'string') return { name:c, photo:null, crop:{x:50,y:50,zoom:100} };
    return { name:(c && c.name) || '', photo:(c && c.photo) || null, crop:(c && c.crop) || {x:50,y:50,zoom:100} };
  }
  // Pictures are kept as data: URIs in the saved data. Putting those long strings into the page on
  // every render made each screen several MB of HTML to rebuild (slow tab switches); a short blob:
  // address per picture (made once, then reused) shows the very same image with almost nothing to parse.
  var imgUrlCache = {};
  function imgUrl(u){
    if(typeof u !== 'string' || u.slice(0,5) !== 'data:' || !window.URL || !URL.createObjectURL || !window.Blob) return u;
    var key = u.length + ':' + u.slice(-48) + ':' + u.slice(5, 60), list = imgUrlCache[key] || (imgUrlCache[key] = []);
    for(var k = 0; k < list.length; k++) if(list[k].src === u) return list[k].url;
    try {
      var comma = u.indexOf(','), meta = u.slice(5, comma), b64 = /;base64/.test(meta), mime = meta.split(';')[0] || 'application/octet-stream';
      var raw = b64 ? atob(u.slice(comma + 1)) : decodeURIComponent(u.slice(comma + 1)), arr = new Uint8Array(raw.length);
      for(var i = 0; i < raw.length; i++) arr[i] = raw.charCodeAt(i);
      var url = URL.createObjectURL(new Blob([arr], { type:mime }));
      list.push({ src:u, url:url });
      return url;
    } catch(e){ return u; }
  }
  function cropImgTag(photoUrl, crop, cls){
    if(!photoUrl) return '';
    var c = crop || {x:50,y:50,zoom:100};
    return '<img class="poster-img ' + (cls||'') + '" src="' + imgUrl(photoUrl) + '" alt="" draggable="false" style="object-position:' + c.x + '% ' + c.y + '%; transform-origin:' + c.x + '% ' + c.y + '%; transform:scale(' + (c.zoom/100) + ');">';
  }
  function posterImgTag(showLike, slot, cls){
    if(!showLike || !showLike.posterImage) return '';
    var c = (showLike.posterCrops && showLike.posterCrops[slot]) || {x:50,y:50,zoom:100};
    return cropImgTag(showLike.posterImage, c, cls);
  }
  function castImgTag(castObj, cls){
    if(!castObj || !castObj.photo) return '';
    return cropImgTag(castObj.photo, castObj.crop, cls);
  }
  function isWideLayout(){
    return window.matchMedia && window.matchMedia('(min-width: 700px)').matches;
  }

  /* ---------------- state ---------------- */
  var STORAGE_KEY = 'twatched_state_v1';
  var GH_KEY = 'twatched_gh_v1';

  var state = {
    activeTab: 'home',
    overlay: null,          // null | 'detail' | 'form'
    justOpenedOverlay: false,
    detailShowId: null,
    editingShowId: null,
    formOrigin: null,        // 'browse' | 'detail'
    formDraft: null,
    confirmDeleteId: null,
    theme: 'system',         // 'system' | 'light' | 'dark'
    shows: [],
    updatedAt: 0,            // last local data change, for sync comparison
    metaUpdatedAt: 0,        // last change to the shared lists (genres, folders, nationalities, labels)
    deleted: {},             // id -> time deleted, so a deletion survives a merge with another device
    syncQueued: false,       // a sync was requested while one was running; re-run when it finishes
    gh: null,                // { owner, repo, token } | null
    ghSha: null,
    ghStatus: null,          // { type: 'info'|'success'|'error', msg }
    lastSyncedAt: null,
    syncing: false,
    categories: null,
    folders: [],
    nationalityOptions: NATIONALITY_OPTIONS_DEFAULT.slice(),
    relationshipTypes: RELATIONSHIP_TYPES_DEFAULT.slice(),
    seasonLabels: SEASON_LABELS_DEFAULT.slice(),
    feelingOptions: FEELING_OPTIONS_DEFAULT.slice(),
    rateSheet: null,         // { showId, ep, isNew, r, e[], animate } while the rate sheet is open
    scoreBoxOpen: false,
    paceBoxOpen: false,
    statsMode: 'week',       // week | month | year | all  (opens on this week)
    statsAnchor: Date.now(),
    addingRelatedFor: null, // show id whose "add related" panel is open
    managingList: null,      // null | 'nationality' | 'season'
    managingCategories: false,
    genrePickerExpanded: false,
    browseEditMode: false,
    browseViewMode: 'all', // 'all' | 'folder' | 'movies'
    formKind: 'show', // 'show' | 'movie' — which form is currently open
    renamingFolderId: null,
    homeCategoryFilter: null,
    addingShowsFolderId: null,
    castCropTargetIndex: null
  };
  var dragState = null;
  var castPhotoTargetIndex = null;
  var resizeTimer = null;

  function buildCategories(source){
    if(source && source.categories && source.categories.length){
      return source.categories.map(function(c){ return { id:c.id, name:c.name, genres:(c.genres||[]).slice() }; });
    }
    if(source && source.genreOptionsByCategory && source.genreOptionsByCategory.drama && source.genreOptionsByCategory.drama.length){
      return [
        { id:'drama', name:'Drama', genres: source.genreOptionsByCategory.drama.slice() },
        { id:'variety', name:'Variety', genres: (source.genreOptionsByCategory.variety && source.genreOptionsByCategory.variety.length) ? source.genreOptionsByCategory.variety.slice() : VARIETY_GENRES_DEFAULT.slice() }
      ];
    }
    if(source && source.genreOptions && source.genreOptions.length){
      return [
        { id:'drama', name:'Drama', genres: source.genreOptions.slice() },
        { id:'variety', name:'Variety', genres: VARIETY_GENRES_DEFAULT.slice() }
      ];
    }
    return [
      { id:'drama', name:'Drama', genres: GENRE_OPTIONS_DEFAULT.slice() },
      { id:'variety', name:'Variety', genres: VARIETY_GENRES_DEFAULT.slice() }
    ];
  }
  function ensureMovieCategory(cats){
    if(!cats.some(function(c){ return c.id === 'movie'; })){
      cats.push({ id:'movie', name:'Movie', genres: MOVIE_GENRES_DEFAULT.slice() });
    }
    return cats;
  }
  function getCategory(id){ return state.categories.filter(function(c){return c.id===id;})[0] || null; }
  function genreCategoryId(id){ return id === 'movie' ? 'drama' : id; }
  function getFolder(id){ return state.folders.filter(function(f){return f.id===id;})[0] || null; }
  function isCompletedItem(item){
    return item.type === 'movie' ? true : (item.watched >= item.totalEpisodes);
  }
  function finishedTime(item){
    if(item.type === 'movie') return item.watchedDate ? new Date(item.watchedDate).getTime() : 0;
    // Prefer the real watch-completion timestamp; shows completed before this was tracked have
    // no completedAt, so fall back to the old proxy (their last episode's air date) for those.
    if(item.completedAt) return item.completedAt;
    return computeEpisodeDate(item, item.totalEpisodes).getTime();
  }
  function autoSortShows(items, nowMs){
    return items.slice().sort(function(a,b){
      var ca = isCompletedItem(a) ? 1 : 0;
      var cb = isCompletedItem(b) ? 1 : 0;
      if(ca !== cb) return ca - cb; // active/not-started shows first, completed (and movies) last
      if(ca === 1){
        // both completed (or movies): most recently finished/watched first
        return finishedTime(b) - finishedTime(a);
      }
      // both active/not-started: soonest next-episode air date first, same convention as Coming Up
      var infoA = getNextEpisodeInfo(a, nowMs), infoB = getNextEpisodeInfo(b, nowMs);
      var ta = infoA.completed ? Infinity : infoA.airDate.getTime();
      var tb = infoB.completed ? Infinity : infoB.airDate.getTime();
      return ta - tb;
    });
  }
  function orderedFolderItems(folder, items){
    return dropLast(items);
  }

  function migrateShow(s){
    if(!s.folderIds) s.folderIds = [];
    if(!s.type) s.type = 'show';
    if(!s.related) s.related = [];
    if(s.seasonLabel === undefined) s.seasonLabel = '';
    rate10(s);
  }
  /* ---------------- Ratings out of 10 (v2.21) ----------------
     Ratings used to be 1–5 stars. Every show is converted once: each episode rating, the series score and
     a movie's rating are doubled, and the show gets r10:1 so it is never doubled again. This runs whenever
     shows are loaded or arrive from sync, so data from any device or backup ends up the same. */
  function rate10(s){
    if(!s || s.r10) return;
    var m = s.epRatings;
    if(m) Object.keys(m).forEach(function(k){ var x = m[k]; if(x && typeof x.r === 'number' && x.r > 0) x.r = Math.min(10, x.r * 2); });
    if(typeof s.seriesRating === 'number' && s.seriesRating > 0) s.seriesRating = Math.min(10, s.seriesRating * 2);
    if(typeof s.rating === 'number' && s.rating > 0) s.rating = Math.min(10, s.rating * 2);
    s.r10 = 1;
  }
  function fmt10(v){ return (Math.round(v * 10) / 10) + '/10'; }
  // ten stars for showing a score (series page, movie page); tappable when action is given
  function stars10Html(v, action, showId){
    var h = ''; for(var i = 1; i <= 10; i++) h += '<span class="' + (i <= Math.round(v) ? 'on' : '') + '"' + (action ? ' data-action="' + action + '"' + (showId ? ' data-show="' + showId + '"' : '') + ' data-value="' + i + '"' : '') + '>★</span>';
    return '<div class="stars10">' + h + (v ? '<b class="stars10__v">' + fmt10(v) + '</b>' : '') + '</div>';
  }
  // number buttons 1–10 for giving a score
  function numPickHtml(v, action){
    var h = ''; for(var i = 1; i <= 10; i++) h += '<button type="button" class="' + (i === v ? 'on' : i < v ? 'lo' : '') + '" data-action="' + action + '" data-value="' + i + '" aria-pressed="' + (i === v) + '">' + i + '</button>';
    return '<div class="num-pick">' + h + '</div>';
  }
  /* ---------------- v2.22: episodes per air day, genres A–Z, sub / dub ----------------
     show.dayCounts = [2,3,1]: episodes on the 1st, 2nd, 3rd air day; after that episodesPerAiring each air day.
     (The older premiereEpisodes P works the same as dayCounts [P] and is turned into it when the show is next saved.)
     show.watchLang = 'sub' | 'dub' (not set = not tracked), show.dubLang = 'Thai' etc. Both sync like any field. */
  function dayCountsOf(show){
    var a = show && show.dayCounts; if(!a || !a.length) return null;
    var out = []; for(var i = 0; i < a.length; i++){ var v = parseInt(a[i], 10); if(!(v > 0)) return null; out.push(v); }
    return out;
  }
  // which air day (1, 2, 3 …) an episode comes out on
  function epOccurrence(show, n){
    var per = show.episodesPerAiring || 1, dc = dayCountsOf(show);
    if(dc){ var acc = 0; for(var i = 0; i < dc.length; i++){ acc += dc[i]; if(n <= acc) return i + 1; } return dc.length + Math.ceil((n - acc) / per); }
    var first = premiereCount(show);
    return n <= first ? 1 : 1 + Math.ceil((n - first) / per);
  }
  function schedSig(show){ return (show.episodesPerAiring || 1) + '|' + (show.premiereEpisodes || 0) + '|' + (show.dayCounts || []).join(',') + '|' + JSON.stringify(show.epDates || {}) + (show.epTimes ? '|' + JSON.stringify(show.epTimes) : ''); }
  function azSort(a){ return a.slice().sort(function(x, y){ return x.localeCompare(y, undefined, { sensitivity:'base' }) || (x < y ? -1 : x > y ? 1 : 0); }); }
  function genreSetOf(s){ return genreCategoryId(s.type === 'movie' ? 'movie' : s.category); }
  function watchLabel(s){ return s.watchLang === 'sub' ? 'Sub' : s.watchLang === 'dub' ? (s.dubLang ? s.dubLang + ' dub' : 'Dubbed') : ''; }
  var DUB_LANGS = ['Thai','English','Japanese','Chinese','Korean'];

  // draft extras, set whenever the Add / Edit form opens
  function fxInitDraft(){
    var d = state.formDraft; if(!d) return; var s = d.id ? getShow(d.id) : null;
    state.genreEdit = false; state.genreRen = null; state.genreAdding = false; state.dubAdding = false;
    d.watchLang = (s && s.watchLang) || ''; d.dubLang = (s && s.dubLang) || ''; arInitDraft(d, s);
    state.planEdit = null; state.planAll = false; d.epDates = s && s.epDates ? JSON.parse(JSON.stringify(s.epDates)) : {};
    d.epTimes = s && s.epTimes ? JSON.parse(JSON.stringify(s.epTimes)) : {}; state.epMode = null;
    if(d.type === 'movie') return;
    var dc = s ? dayCountsOf(s) : null, p = s ? parseInt(s.premiereEpisodes, 10) : 0;
    if(!dc && p > 0 && p !== (s.episodesPerAiring || 1)) dc = [p];
    d.dayCounts = dc || []; d.dayMode = dc ? 'diff' : 'same'; d.premiereEpisodes = '';
  }
  function fxApplyDraft(s, d){
    if(!s || !d) return;
    if(d.watchLang === 'sub' || d.watchLang === 'dub') s.watchLang = d.watchLang; else delete s.watchLang;
    if(d.watchLang === 'dub' && d.dubLang) s.dubLang = d.dubLang; else delete s.dubLang;
    arApply(s, d);
    if(s.type === 'movie') return;
    var pins = {}; Object.keys(d.epDates || {}).forEach(function(k){ var e = parseInt(k, 10); if(e > 0 && e <= (s.totalEpisodes || 0) && /^\d{4}-\d{2}-\d{2}$/.test(d.epDates[k] || '')) pins[String(e)] = d.epDates[k]; });
    if(Object.keys(pins).length) s.epDates = pins; else delete s.epDates;
    var tms = {}; Object.keys(d.epTimes || {}).forEach(function(k){ var e = parseInt(k, 10), v = d.epTimes[k]; if(e > 0 && e <= (s.totalEpisodes || 0) && v && /^\d{2}:\d{2}$/.test(v.o || '')) tms[String(e)] = v.a ? { o:v.o, a:1 } : { o:v.o }; });
    if(Object.keys(tms).length) s.epTimes = tms; else delete s.epTimes;
    var per = s.episodesPerAiring || 1, total = s.totalEpisodes || 1, out = [], acc = 0;
    if(d.dayMode === 'diff') (d.dayCounts || []).forEach(function(v){ v = parseInt(v, 10); if(v > 0 && acc < total){ out.push(Math.min(99, v)); acc += v; } });
    if(out.every(function(v){ return v === per; })) out = [];   // nothing different from the normal rule
    if(out.length){ s.dayCounts = out; delete s.premiereEpisodes; } else delete s.dayCounts;
  }
  function fxDraftSched(d){
    return { firstAirDate:d.firstAirDate, airDays:(d.airDays && d.airDays.length) ? d.airDays : [0], airTime:d.airTime || '20:00',
      episodesPerAiring:Math.max(1, parseInt(d.episodesPerAiring, 10) || 1), dayCounts: d.dayMode === 'diff' ? d.dayCounts : null, skipDates:d.skipDates || null, epDates:d.epDates || null,
      airTimeZone:d.airTimeZone || 'TH', airTimeOriginal:d.airTimeOriginal || d.airTime || '20:00', epTimes:d.epTimes || null };
  }
  function fxStep(v, action, i, label){
    return '<span class="fx-step"><button type="button" data-action="' + action + '" data-i="' + i + '" data-d="-1"' + (v <= 1 ? ' disabled' : '') + ' aria-label="Fewer episodes ' + label + '">−</button><b>' + v + '</b>' +
      '<button type="button" data-action="' + action + '" data-i="' + i + '" data-d="1"' + (v >= 99 ? ' disabled' : '') + ' aria-label="More episodes ' + label + '">+</button></span>';
  }
  function fxSeg(items, cur, action){
    return '<div class="fx-seg">' + items.map(function(it){ var on = cur === it[0]; return '<button type="button" class="' + (on ? 'on' : '') + '" data-action="' + action + '" data-value="' + it[0] + '" aria-pressed="' + on + '">' + it[1] + '</button>'; }).join('') + '</div>';
  }
  function fxDaysHtml(d){
    var diff = d.dayMode === 'diff', per = Math.max(1, parseInt(d.episodesPerAiring, 10) || 1);
    var h = '<div class="field"><label>Episodes per air day</label>' + fxSeg([['same','Same every day'],['diff','Different per day']], diff ? 'diff' : 'same', 'fx-daymode');
    if(!diff) return h + '<div class="fx-sub"><label for="f_perdrop">Episodes released together</label><input type="number" id="f_perdrop" data-field="episodesPerAiring" min="1" value="' + per + '"></div></div>';
    var sh = fxDraftSched(d), total = Math.max(1, parseInt(d.totalEpisodes, 10) || 1), acc = 0, rows = '';
    var okDate = d.firstAirDate && !isNaN(new Date(d.firstAirDate + 'T00:00:00').getTime());
    d.dayCounts.forEach(function(v, i){
      var a = acc + 1, b = Math.min(total, acc + v); acc += v;
      rows += '<div class="fx-day"><div class="fx-day__t"><b>Day ' + (i + 1) + '</b>' + (okDate && a <= total ? ' · ' + wdDot(computeEpisodeDate(sh, a)) + fmtDate(computeEpisodeDate(sh, a)) : okDate ? ' · ' + wdDot(occurrenceDate(sh, i + 1)) + fmtDate(occurrenceDate(sh, i + 1)) : '') +
        '<small>' + (a > total ? 'No episodes left' : a === b ? 'Ep ' + a : 'Ep ' + a + '–' + b) + '</small></div>' + fxStep(v, 'fx-day-step', i, 'on day ' + (i + 1)) +
        (d.dayCounts.length > 1 && i === d.dayCounts.length - 1 ? '<button type="button" class="fx-day__x" data-action="fx-day-del" aria-label="Remove day ' + (i + 1) + '">' + icon('close') + '</button>' : d.dayCounts.length > 1 ? '<span class="fx-day__sp"></span>' : '') + '</div>';
    });
    rows += '<button type="button" class="fx-day-add" data-action="fx-day-add"' + (acc >= total ? ' disabled' : '') + '>＋ Add day</button>';
    return h + '<div class="fx-days">' + rows + '</div>' + (acc < total ? '<div class="fx-after"><span>After that, each air day</span>' + fxStep(per, 'fx-per-step', -1, 'after that') + '</div>' : '') + '</div>';
  }
  function fxWatchField(d){
    var w = d.watchLang || '', h = '<div class="field"><label>Watched in <span style="font-weight:400;color:var(--text-muted);">(optional)</span></label>' + fxSeg([['sub','Original · Sub'],['dub','Dubbed']], w, 'fx-watch');
    if(w === 'dub'){
      var o = DUB_LANGS.slice(); state.shows.forEach(function(s){ if(s.dubLang && o.indexOf(s.dubLang) === -1) o.push(s.dubLang); }); if(d.dubLang && o.indexOf(d.dubLang) === -1) o.push(d.dubLang);
      h += '<label class="fx-sublab">Dub language</label><div class="day-chips">' + o.map(function(l){ var on = d.dubLang === l; return '<button type="button" class="opt-chip' + (on ? ' active' : '') + '" data-action="fx-dub" data-value="' + stEsc(l) + '" aria-pressed="' + on + '">' + stEsc(l) + '</button>'; }).join('') +
        (state.dubAdding ? '<input type="text" class="fx-gin" id="fxDubNew" placeholder="Language" maxlength="24" enterkeyhint="done" autocomplete="off">' : '<button type="button" class="opt-chip fx-gnew" data-action="fx-dub-new" aria-label="Add a language">＋</button>') + '</div>';
    }
    return h + (w ? '<p class="crop-hint" style="margin:8px 0 0">Tap the selected one again to clear it.</p>' : '') + '</div>';
  }
  // genres: tap to pick; "Edit list" to rename (tap a name) or delete (✕); "＋ New" adds in A–Z order
  function genrePickerField(d){
    var cat = getCategory(genreCategoryId(d.category)), list = cat ? cat.genres : [], ed = !!(state.genreEdit && cat);
    var display = azSort(list.concat(d.genres.filter(function(g){ return list.indexOf(g) === -1; })));
    var chips = display.map(function(g){
      var q = stEsc(g), inSet = list.indexOf(g) !== -1;
      if(ed){
        if(!inSet) return '';
        if(state.genreRen === g) return '<input type="text" class="fx-gin" id="fxGenreRen" data-old="' + q + '" value="' + q + '" maxlength="40" enterkeyhint="done" autocomplete="off">';
        return '<span class="opt-chip fx-ged"><button type="button" data-action="fx-genre-ren" data-value="' + q + '" aria-label="Rename ' + q + '">' + q + '</button><button type="button" class="fx-ged__x" data-action="fx-genre-del" data-value="' + q + '" aria-label="Delete ' + q + '">' + icon('close') + '</button></span>';
      }
      var on = d.genres.indexOf(g) !== -1;
      return '<button type="button" class="opt-chip' + (on ? ' active' : '') + '" data-action="toggle-genre" data-value="' + q + '" aria-pressed="' + on + '">' + q + '</button>';
    }).join('');
    var add = !cat ? '' : state.genreAdding ? '<input type="text" class="fx-gin" id="fxGenreNew" placeholder="New genre" maxlength="40" enterkeyhint="done" autocomplete="off">' : '<button type="button" class="opt-chip fx-gnew" data-action="fx-genre-new">＋ New</button>';
    return '<div class="field"><div class="fx-ghead"><label>Genre <span style="font-weight:400;color:var(--text-muted);">(' + (cat ? stEsc(cat.name) : '—') + ' set)</span></label>' +
      (cat ? '<button type="button" class="link-btn" data-action="fx-genre-edit">' + (ed ? 'Done' : 'Edit list') + '</button>' : '') + '</div>' +
      ((chips + add) ? '<div class="day-chips">' + chips + add + '</div>' : '<p class="crop-hint" style="margin:0;">Pick a category first.</p>') +
      (ed ? '<p class="crop-hint" style="margin:8px 0 0">Tap a name to rename it · ✕ to delete it · Done to finish.</p>' : '') + '</div>';
  }
  function fxFormCat(){ var d = state.formDraft; return d ? getCategory(genreCategoryId(d.category)) : null; }
  function fxGenreUse(cat, g){ return state.shows.filter(function(s){ return genreSetOf(s) === cat.id && (s.genres || []).indexOf(g) !== -1; }).length; }
  function fxGenreAdd(v){
    if(!state.genreAdding) return; state.genreAdding = false;
    v = (v || '').trim().replace(/\s+/g, ' '); var d = state.formDraft, cat = fxFormCat(); if(!v || !cat) return;
    var ex = cat.genres.filter(function(g){ return g.toLowerCase() === v.toLowerCase(); })[0];
    if(!ex){ cat.genres.push(v); ex = v; }
    if(!state.genreEdit && d.genres.indexOf(ex) === -1) d.genres.push(ex);
    touch();
  }
  function fxGenreRename(old, v){
    if(state.genreRen !== old) return; state.genreRen = null;
    v = (v || '').trim().replace(/\s+/g, ' '); var d = state.formDraft, cat = fxFormCat(); if(!v || !cat || v === old) return;
    var idx = cat.genres.indexOf(old); if(idx === -1) return;
    var clash = cat.genres.filter(function(g){ return g !== old && g.toLowerCase() === v.toLowerCase(); })[0], nv = clash || v;
    if(clash) cat.genres.splice(idx, 1); else cat.genres[idx] = nv;
    var fix = function(arr){ var i = arr.indexOf(old); if(i === -1) return arr; arr = arr.slice(); arr.splice(i, 1); if(arr.indexOf(nv) === -1) arr.splice(i, 0, nv); return arr; };
    state.shows.forEach(function(s){ if(s.genres && genreSetOf(s) === cat.id) s.genres = fix(s.genres); });
    if(d) d.genres = fix(d.genres);
    touch();
  }
  function fxGenreDelete(g){
    var d = state.formDraft, cat = fxFormCat(); if(!cat) return;
    cat.genres = cat.genres.filter(function(x){ return x !== g; });
    state.shows.forEach(function(s){ if(s.genres && genreSetOf(s) === cat.id && s.genres.indexOf(g) !== -1) s.genres = s.genres.filter(function(x){ return x !== g; }); });
    if(d) d.genres = d.genres.filter(function(x){ return x !== g; });
    touch();
  }
  function fxGenreAskDelete(g){
    var cat = fxFormCat(); if(!cat) return; var n = fxGenreUse(cat, g);
    if(!n){ fxGenreDelete(g); render(); return; }
    stOpenSheet('<h4>Delete “' + stEsc(g) + '”?</h4><p class="drop-sub">' + n + ' title' + (n === 1 ? ' uses' : 's use') + ' it. It will be removed from ' + (n === 1 ? 'it' : 'them') + '.</p>' +
      '<div class="drop-acts"><button type="button" class="btn btn-ghost" data-action="stats-close-sheet">Cancel</button><button type="button" class="btn drop-btn-stop" data-action="fx-genre-del-ok" data-value="' + stEsc(g) + '">Delete</button></div>');
  }
  // the little text boxes (new genre, rename, new dub language): Enter or leaving the box saves, Esc cancels
  function fxCommit(t, cancel, noRender){
    var v = cancel ? '' : t.value;
    if(t.id === 'fxGenreNew'){ if(!state.genreAdding) return; fxGenreAdd(v); }
    else if(t.id === 'fxGenreRen'){ var old = t.getAttribute('data-old'); if(state.genreRen !== old) return; fxGenreRename(old, v); }
    else if(t.id === 'fxDubNew'){ if(!state.dubAdding) return; state.dubAdding = false; v = (v || '').trim(); if(v && state.formDraft) state.formDraft.dubLang = v; }
    else return;
    if(!noRender) render();
  }
  function fxFlush(){ ['fxGenreNew','fxGenreRen','fxDubNew'].forEach(function(id){ var el = document.getElementById(id); if(el) fxCommit(el, false, true); }); }
  document.addEventListener('keydown', function(e){
    var t = e.target; if(!t || (t.id !== 'fxGenreNew' && t.id !== 'fxGenreRen' && t.id !== 'fxDubNew')) return;
    if(e.key === 'Enter'){ e.preventDefault(); fxCommit(t); }
    else if(e.key === 'Escape'){ e.preventDefault(); fxCommit(t, true); }
  });
  document.addEventListener('focusout', function(e){
    var t = e.target; if(!t || (t.id !== 'fxGenreNew' && t.id !== 'fxGenreRen' && t.id !== 'fxDubNew')) return;
    setTimeout(function(){ if(document.body.contains(t)) fxCommit(t); }, 0);
  });
  // in "Different per day", the day rows follow changes to the episode count and the first air date
  document.addEventListener('input', function(e){
    var t = e.target; if(!t.matches || !t.matches('[data-field="totalEpisodes"], [data-field="firstAirDate"]')) return;
    setTimeout(function(){ var d = state.formDraft, box = document.getElementById('fxDays'); if(d && box && d.dayMode === 'diff') box.innerHTML = fxDaysHtml(d); }, 0);
  });
  function fxAction(act, btn){
    var d = state.formDraft, v = btn.getAttribute('data-value');
    switch(act){
      case 'fx-daymode': if(!d) return; d.dayMode = v === 'diff' ? 'diff' : 'same'; if(d.dayMode === 'diff' && !d.dayCounts.length) d.dayCounts = [Math.max(1, parseInt(d.episodesPerAiring, 10) || 1)]; break;
      case 'fx-day-step': if(!d) return; (function(){ var i = parseInt(btn.getAttribute('data-i'), 10); d.dayCounts[i] = Math.max(1, Math.min(99, (parseInt(d.dayCounts[i], 10) || 1) + parseInt(btn.getAttribute('data-d'), 10))); })(); break;
      case 'fx-per-step': if(!d) return; d.episodesPerAiring = Math.max(1, Math.min(99, (parseInt(d.episodesPerAiring, 10) || 1) + parseInt(btn.getAttribute('data-d'), 10))); break;
      case 'fx-day-add': if(!d) return; d.dayCounts.push(Math.max(1, parseInt(d.episodesPerAiring, 10) || 1)); break;
      case 'fx-day-del': if(!d) return; if(d.dayCounts.length > 1) d.dayCounts.pop(); break;
      case 'fx-watch': if(!d) return; d.watchLang = d.watchLang === v ? '' : v; state.dubAdding = false; break;
      case 'fx-dub': if(!d) return; d.dubLang = d.dubLang === v ? '' : v; break;
      case 'fx-dub-new': state.dubAdding = true; pendingFocusId = 'fxDubNew'; break;
      case 'fx-genre-edit': fxFlush(); state.genreEdit = !state.genreEdit; state.genreRen = null; state.genreAdding = false; break;
      case 'fx-genre-new': fxFlush(); state.genreAdding = true; pendingFocusId = 'fxGenreNew'; break;
      case 'fx-genre-ren': fxFlush(); state.genreRen = v; pendingFocusId = 'fxGenreRen'; break;
      case 'fx-genre-del': fxFlush(); fxGenreAskDelete(v); return;
      case 'fx-genre-del-ok': stCloseSheet(); fxGenreDelete(v); break;
      default: return;
    }
    render();
  }
  // folders: dropped series go last, most recently dropped first
  function dropLast(items){
    var drop = items.filter(isDropped).sort(function(a, b){ return ((b.dropped && b.dropped.at) || 0) - ((a.dropped && a.dropped.at) || 0); });
    return autoSortShows(items.filter(function(s){ return !isDropped(s); }), Date.now()).concat(drop);
  }
  // Stats: how you watched (sub or which dub), by hours
  function stLangCard(st){
    var b = {}, order = [], unset = 0, tot = 0, cols = ['var(--st-c1)','var(--st-c2)','var(--st-c3)','var(--st-c4)','var(--st-c5)','var(--st-c6)','var(--st-c7)'];
    Object.keys(st.titles).forEach(function(id){
      var t = st.titles[id], s = t.s; if(!t.mins) return;
      var k = watchLabel(s); if(k === 'Sub') k = 'Original · Sub';
      if(!k){ unset++; return; }
      if(!(k in b)){ b[k] = 0; order.push(k); } b[k] += t.mins; tot += t.mins;
    });
    if(!tot) return '';
    order.sort(function(x, y){ return (y === 'Original · Sub') - (x === 'Original · Sub') || b[y] - b[x]; });
    var col = function(i){ return cols[i % cols.length]; };
    return '<div class="st-card"><h3>Sub vs Dub</h3><p class="st-sub">Hours watched, by how you watched</p><div class="st-track st-track--big">' +
      order.map(function(k, i){ return '<span style="flex:' + b[k] + ';background:' + col(i) + '" data-tip="' + stEsc(k + ' · ' + stHm(b[k]) + ' (' + Math.round(b[k]/tot*100) + '%)') + '"></span>'; }).join('') + '</div>' +
      '<ul class="st-list">' + order.map(function(k, i){ return '<li><span class="st-dot" style="background:' + col(i) + '"></span><div class="st-li-main"><b>' + stEsc(k) + '</b></div><span class="st-li-v">' + stHmS(b[k]) + ' · ' + Math.round(b[k]/tot*100) + '%</span></li>'; }).join('') + '</ul>' +
      (unset ? '<p class="st-sub" style="margin:8px 0 0">' + unset + ' title' + (unset === 1 ? '' : 's') + ' not set · not counted</p>' : '') + '</div>';
  }

  /* ---------------- v2.24: folders as an overview of cards; each folder opens its own page ----------------
     state.openFolderId = a folder's id, or '__none' for series in no folder (screen state only, not saved). */
  ICON_PATHS.folder = '<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h4.2l2 2h8.8A1.5 1.5 0 0 1 21 9.5v8A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z"/>';
  ICON_PATHS.dots = '<circle cx="6" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18" cy="12" r="1.3" fill="currentColor"/>';
  function folderShows(fid){
    return state.shows.filter(function(s){ return s.type !== 'movie' && (fid === '__none' ? !(s.folderIds && s.folderIds.length) : (s.folderIds || []).indexOf(fid) !== -1); });
  }
  function folderSubText(items){
    var nw = items.filter(function(s){ return !isDropped(s) && statusBadge(s) === 'New episode'; }).length;
    return items.length + ' show' + (items.length === 1 ? '' : 's') + (nw ? ' · <b class="fo-new">' + nw + ' new</b>' : '');
  }
  function folderCollage(items){
    var top = dropLast(items).slice(0, 4);
    if(!top.length) return '<div class="fo-col fo-col--0">' + icon('folder') + '</div>';
    return '<div class="fo-col fo-col--' + top.length + '">' + top.map(function(s){
      return '<div class="fo-cell" style="' + (s.posterImage ? '' : posterStyle(s)) + '">' + (s.posterImage ? posterImgTag(s, 'grid') : '<span>' + initialOf(s) + '</span>') + '</div>';
    }).join('') + '</div>';
  }
  function folderOverviewHtml(){
    var ed = state.browseEditMode, n = state.folders.length, out = '<div class="fo-grid">';
    state.folders.forEach(function(f, i){
      var items = folderShows(f.id), name;
      if(state.renamingFolderId === f.id){
        name = '<div class="fo-ren"><input type="text" id="renameFolderInput_' + f.id + '" class="shelf-rename-input" value="' + stEsc(f.name) + '" data-action-input="rename-folder" data-folder="' + f.id + '">' +
          '<button class="icon-btn-sm" data-action="confirm-rename-folder" data-folder="' + f.id + '" aria-label="Save name">' + icon('check') + '</button></div>';
      } else name = '<p class="fo-name">' + stEsc(f.name) + '</p>';
      out += '<div class="fo-card' + (ed ? ' fo-card--ed' : '') + '"' + (ed ? '' : ' data-action="open-folder" data-folder="' + f.id + '" role="button" tabindex="0" aria-label="Open ' + stEsc(f.name) + '"') + '>' +
        folderCollage(items) + name + '<p class="fo-sub">' + folderSubText(items) + '</p>' +
        (ed ? '<div class="fo-ctl">' +
          '<button class="icon-btn-sm" data-action="move-folder" data-folder="' + f.id + '" data-dir="-1"' + (i === 0 ? ' disabled' : '') + ' aria-label="Move earlier">' + icon('left') + '</button>' +
          '<button class="icon-btn-sm" data-action="move-folder" data-folder="' + f.id + '" data-dir="1"' + (i === n - 1 ? ' disabled' : '') + ' aria-label="Move later">' + icon('right') + '</button>' +
          '<button class="icon-btn-sm" data-action="rename-folder" data-folder="' + f.id + '" aria-label="Rename">' + icon('pencil') + '</button>' +
          '<button class="icon-btn-sm icon-btn-sm--danger" data-action="fo-del-ask" data-folder="' + f.id + '" aria-label="Delete folder">' + icon('trash') + '</button></div>' : '') +
      '</div>';
    });
    var loose = folderShows('__none');
    if(loose.length && !ed) out += '<div class="fo-card fo-card--none" data-action="open-folder" data-folder="__none" role="button" tabindex="0" aria-label="Open Not in a folder">' + folderCollage(loose) + '<p class="fo-name">Not in a folder</p><p class="fo-sub">' + folderSubText(loose) + '</p></div>';
    out += state.newFolderCard
      ? '<div class="fo-card"><div class="fo-col fo-col--new"><input type="text" id="newFolderInput" data-action-input="new-folder" placeholder="Folder name" maxlength="40" autocomplete="off"><button type="button" class="fo-create" data-action="add-folder">Create</button></div></div>'
      : '<button type="button" class="fo-card fo-add" data-action="fo-new">' + '<span class="fo-col fo-col--new">' + icon('plus') + 'New folder</span></button>';
    return out + '</div>';
  }
  function folderPageHtml(){
    var fid = state.openFolderId, none = fid === '__none', f = none ? { id:'__none', name:'Not in a folder' } : getFolder(fid);
    var items = folderShows(fid), ed = state.folderPageEdit && !none;
    var act = autoSortShows(items.filter(function(s){ return !isDropped(s); }), Date.now()), drop = dropLast(items.filter(isDropped));
    var tiles = function(list){ return '<div class="browse-grid">' + list.map(function(s){ return tileMarkup(s, ed ? { removeFolderId:fid } : null); }).join('') + '</div>'; };
    var title = state.renamingFolderId === fid
      ? '<div class="fo-ren fo-ren--page"><input type="text" id="renameFolderInput_' + fid + '" class="shelf-rename-input" value="' + stEsc(f.name) + '" data-action-input="rename-folder" data-folder="' + fid + '"><button class="icon-btn-sm" data-action="confirm-rename-folder" data-folder="' + fid + '" aria-label="Save name">' + icon('check') + '</button></div>'
      : '<h1 class="screen-title fo-title">' + stEsc(f.name) + '</h1>';
    return '<div class="screen-pad" style="position:relative;min-height:100%;">' +
      '<div class="fo-head"><button type="button" class="fo-back" data-action="fo-back">' + icon('back') + 'Browse</button>' +
        '<div class="ku-acts">' + (ed ? '' : kuInfoBtn()) + (none ? '' : ed ? '<button class="edit-toggle active" data-action="fo-edit">Done</button>' : '<button type="button" class="fo-more" data-action="fo-menu" aria-label="Folder options">' + icon('dots') + '</button>') + '</div></div>' +
      title + '<p class="screen-kicker fo-kick">' + (ed ? 'Tap ✕ to take a show out of this folder.' : folderSubText(items)) + '</p>' +
      (items.length ? (act.length ? tiles(act) : '') + (drop.length ? '<p class="fo-sep">Dropped</p>' + tiles(drop) : '')
        : '<div class="empty-block"><span>' + icon('folder') + '</span><strong>No shows here yet</strong><p>' + (none ? 'Every series is in a folder.' : 'Use ··· → Add shows.') + '</p></div>') +
      (ed ? '<button class="shelf-addshows-btn" data-action="open-addshows" data-folder="' + fid + '">' + icon('plus') + ' Add shows</button>' : '') +
    '</div>';
  }
  function foMenu(fid){
    var f = getFolder(fid); if(!f) return;
    stOpenSheet('<h4>' + stEsc(f.name) + '</h4><div class="fo-menu">' +
      '<button type="button" data-action="fo-rename" data-folder="' + fid + '">' + icon('pencil') + 'Rename</button>' +
      '<button type="button" data-action="fo-add" data-folder="' + fid + '">' + icon('plus') + 'Add shows</button>' +
      '<button type="button" data-action="fo-edit">' + icon('close') + 'Remove shows</button>' +
      '<button type="button" class="fo-menu__del" data-action="fo-del-ask" data-folder="' + fid + '">' + icon('trash') + 'Delete folder</button></div>');
  }
  function foDelAsk(fid){
    var f = getFolder(fid); if(!f) return; var n = folderShows(fid).length;
    stOpenSheet('<h4>Delete “' + stEsc(f.name) + '”?</h4><p class="drop-sub">' + (n ? 'The ' + n + ' show' + (n === 1 ? '' : 's') + ' in it stay in the app; only the folder goes.' : 'It’s empty.') + '</p>' +
      '<div class="drop-acts"><button type="button" class="btn btn-ghost" data-action="stats-close-sheet">Cancel</button><button type="button" class="btn drop-btn-stop" data-action="fo-del-ok" data-folder="' + fid + '">Delete</button></div>');
  }
  var foScroll = 0;
  function foAction(act, btn){
    var fid = btn.getAttribute('data-folder');
    switch(act){
      case 'open-folder': if(fid !== '__none' && !getFolder(fid)) return; foScroll = window.scrollY; state.openFolderId = fid; state.folderPageEdit = false; state.renamingFolderId = null; render(); window.scrollTo(0, 0); return;
      case 'fo-back': state.openFolderId = null; state.folderPageEdit = false; state.renamingFolderId = null; render(); window.scrollTo(0, foScroll); return;
      case 'fo-menu': foMenu(state.openFolderId); return;
      case 'fo-rename': stCloseSheet(); state.renamingFolderId = fid; pendingFocusId = 'renameFolderInput_' + fid; break;
      case 'fo-add': stCloseSheet(); state.addingShowsFolderId = fid; openOverlay('addshows'); break;
      case 'fo-edit': stCloseSheet(); state.folderPageEdit = !state.folderPageEdit; break;
      case 'fo-del-ask': stCloseSheet(); foDelAsk(fid); return;
      case 'fo-del-ok':
        stCloseSheet();
        state.folders = state.folders.filter(function(x){ return x.id !== fid; });
        state.shows.forEach(function(s){ if(s.folderIds) s.folderIds = s.folderIds.filter(function(x){ return x !== fid; }); });
        if(state.openFolderId === fid){ state.openFolderId = null; state.folderPageEdit = false; }
        touch(); render(); window.scrollTo(0, state.openFolderId ? window.scrollY : foScroll); return;
      case 'fo-new': state.newFolderCard = true; pendingFocusId = 'newFolderInput'; break;
      default: return;
    }
    render();
  }
  // leaving the new-folder box empty puts the "＋ New folder" card back
  document.addEventListener('focusout', function(e){
    if(e.target.id !== 'newFolderInput' || !state.newFolderCard) return;
    var t = e.target; setTimeout(function(){ if(document.body.contains(t) && !t.value.trim() && document.activeElement !== t){ state.newFolderCard = false; render(); } }, 150);
  });

  /* ---------------- v2.25: older series ("Already aired") ----------------
     show.aired = 1: every episode is already out. No air days, times, reminders, Coming up or Keeping up.
     show.airedYear = 2019 (optional). The old schedule fields stay saved, just unused, so switching back
     to "Airing now" brings them back. An aired show's episodes count as out since the day you added it
     (or their real air date, if that is earlier). */
  function airedSince(show){ var t = parseInt(String(show.id).replace(/^\D+/, ''), 10); return (t > 1e12 && t <= Date.now()) ? t : Date.UTC(2000, 0, 1); }
  function airedYearOf(show){ var y = parseInt(show.airedYear, 10); return y > 1900 && y < 3000 ? y : 0; }
  function airedLabel(show){ var y = airedYearOf(show); return y ? 'Aired ' + y : 'Already aired'; }
  function airedDetailText(show){ var y = airedYearOf(show), n = show.totalEpisodes || 0; return (y ? 'Aired ' + y : 'Air date unknown') + ' · ' + (n === 1 ? 'the episode is out' : 'all ' + n + ' episodes out'); }
  function arInitDraft(d, s){ d.aired = !!(s && s.aired); d.airedYear = s && airedYearOf(s) ? String(airedYearOf(s)) : ''; }
  function arApply(s, d){
    if(s.type === 'movie') return;
    if(d.aired){ s.aired = 1; var y = parseInt(d.airedYear, 10); if(y > 1900 && y < 3000) s.airedYear = y; else delete s.airedYear; }
    else { delete s.aired; delete s.airedYear; }
  }
  function arField(d){
    return '<div class="field"><label>Release</label>' + fxSeg([['now','Airing now'],['aired','Already aired']], d.aired ? 'aired' : 'now', 'ar-mode') + '</div>';
  }
  function arYearField(d){
    return '<div class="field"><label>Aired in <span style="font-weight:400;color:var(--text-muted);">(year, optional)</span></label><input type="number" id="f_airedyear" data-field="airedYear" min="1900" max="2999" inputmode="numeric" placeholder="e.g. 2015" value="' + stEsc(d.airedYear || '') + '"></div>';
  }
  function arNote(){ return '<p class="ar-note">' + icon('check') + '<span>Every episode counts as already out. No air days, times, reminders or Coming up — watch at your own pace.' + ' Leave the year empty if you don’t know it.</span></p>'; }

  /* ---------------- v2.26: offline ----------------
     Everything you do is saved on the device first, so the app works with no internet. To show what is still
     waiting and to merge safely, the app keeps a small fingerprint of each series as it was at the last
     successful sync ("sync base", this device only, never synced). When both this device and another one
     changed the same series, the merge keeps both sides' changes field by field (episode by episode for
     watch times, ratings and feelings) instead of letting the newer copy of the whole series win. */
  ICON_PATHS.cloudoff = '<path d="M7 18.5h10.5a3.5 3.5 0 0 0 .5-6.97A5.5 5.5 0 0 0 7.7 9.6 4.5 4.5 0 0 0 7 18.5z"/><path d="M4 4l16 16"/>';
  var SB_KEY = 'twatched_syncbase_v1', syncBase = null, netDown = false, offOpenId = null;
  try { syncBase = JSON.parse(localStorage.getItem(SB_KEY) || 'null'); } catch(e){ syncBase = null; }
  var SB_SUB = { watchLog:1, epRatings:1 };
  function h32(str){ var h = 0x811c9dc5; for(var i = 0; i < str.length; i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); }
  function vh(v){
    if(v === undefined || v === null) return '';
    var s = JSON.stringify(v); if(s === undefined) return '';
    if(s.length > 4000){ var m = s.length >> 1; s = s.length + '|' + s.slice(0, 1500) + s.slice(m, m + 500) + s.slice(-1500); }   // posters: a cheap but safe fingerprint
    return h32(s);
  }
  function mapHashes(o){ var m = {}; if(o && typeof o === 'object') Object.keys(o).forEach(function(k){ var x = vh(o[k]); if(x) m[k] = x; }); return m; }
  function mapSig(m){ var ks = Object.keys(m || {}).sort(); return ks.length ? h32(ks.map(function(k){ return k + ':' + m[k]; }).join(',')) : ''; }
  function fieldHash(k, v){ return SB_SUB[k] ? mapSig(mapHashes(v)) : vh(v); }
  function baseHash(b, k){ var x = b[k]; return SB_SUB[k] ? (x && typeof x === 'object' ? mapSig(x) : '') : (x || ''); }
  function sbShow(s){
    var o = { _t: s.title || '', _w: s.watched || 0 };
    Object.keys(s).forEach(function(k){ if(k === 'modifiedAt' || k.charAt(0) === '_') return; o[k] = SB_SUB[k] ? mapHashes(s[k]) : vh(s[k]); });
    return o;
  }
  function sbRepo(){ return state.gh ? state.gh.owner + '/' + state.gh.repo : ''; }
  function sbOk(){ return !!(syncBase && state.gh && syncBase.repo === sbRepo() && syncBase.shows); }
  // v2.31.1 fix: the sync base must describe what GitHub actually holds. It is taken at the moment the
  // data is read or sent, not when the upload finishes: a rating saved while an upload was still on its
  // way used to be counted as "already in GitHub", and the next sync then threw it away.
  function syncBaseTake(repo){
    var shows = {};
    state.shows.forEach(function(s){ shows[s.id] = sbShow(s); });
    return { at: Date.now(), repo: repo, shows: shows, meta: vh(metaObj()) };
  }
  function syncBaseSave(taken){
    if(!state.gh) return;
    syncBase = taken && taken.repo === sbRepo() ? taken : syncBaseTake(sbRepo());
    try { localStorage.setItem(SB_KEY, JSON.stringify(syncBase)); } catch(e){}
  }
  function syncBaseClear(){ syncBase = null; try { localStorage.removeItem(SB_KEY); } catch(e){} }
  function sbFor(id){ return sbOk() ? syncBase.shows[id] || null : null; }
  function sbChanged(s, b){ var ks = {}; Object.keys(s).forEach(function(k){ ks[k] = 1; }); Object.keys(b).forEach(function(k){ if(k.charAt(0) !== '_') ks[k] = 1; });
    return Object.keys(ks).filter(function(k){ return k !== 'modifiedAt' && fieldHash(k, s[k]) !== baseHash(b, k); }); }
  // both devices changed this series since the last sync: keep each side's changes
  function mergeShow3(l, r){
    var newer = r.modifiedAt > l.modifiedAt ? r : l, b = sbFor(l.id);
    if(!b) return newer;
    var lc = sbChanged(l, b), rc = sbChanged(r, b);
    if(!lc.length) return r;
    if(!rc.length) return l;
    var out = {}, ks = {};
    Object.keys(l).concat(Object.keys(r)).forEach(function(k){ ks[k] = 1; });
    Object.keys(ks).forEach(function(k){
      if(k === 'modifiedAt') return;
      var lch = lc.indexOf(k) !== -1, rch = rc.indexOf(k) !== -1, v;
      if(!rch) v = l[k]; else if(!lch) v = r[k];
      else if(vh(l[k]) === vh(r[k])) v = l[k];
      else if(k === 'watched') v = Math.max(l[k] || 0, r[k] || 0);
      else if(SB_SUB[k]) v = mergeMap3(l[k] || {}, r[k] || {}, b[k] && typeof b[k] === 'object' ? b[k] : {}, newer === r);
      else v = newer[k];
      if(v !== undefined) out[k] = v;
    });
    if(out.totalEpisodes && out.watched > out.totalEpisodes) out.watched = out.totalEpisodes;
    out.modifiedAt = Math.max(l.modifiedAt || 0, r.modifiedAt || 0) + 1;
    return out;
  }
  function mergeMap3(lm, rm, bm, remoteNewer){
    var out = {}, ks = {};
    Object.keys(lm).concat(Object.keys(rm)).forEach(function(k){ ks[k] = 1; });
    Object.keys(ks).forEach(function(k){
      var lch = vh(lm[k]) !== (bm[k] || ''), rch = vh(rm[k]) !== (bm[k] || '');
      var v = !rch ? lm[k] : !lch ? rm[k] : remoteNewer ? rm[k] : lm[k];
      if(v !== undefined) out[k] = v;
    });
    return out;
  }
  // is the device offline? (no network, or the last sync could not reach GitHub)
  function offIsDown(){ return !!state.gh && (netDown || (typeof navigator !== 'undefined' && navigator.onLine === false)); }
  function offNoteResult(res){
    var was = netDown;
    if(res && res.ok) netDown = false;
    else if(res && res.reason === 'error' && /fetch|network|load failed|offline|abort|timed? ?out/i.test(res.error || '')) netDown = true;
    return was !== netDown;
  }
  // what changed on this device since the last sync, per series
  function offPending(){
    if(!sbOk()) return null;
    var items = [], tot = { eps:0, rate:0, edit:0 };
    var feelOf = function(x){ var e = x && x.e; if(!e || !e.length) return ''; return typeof e === 'string' ? e : e.map(feelingShort).join(' '); };
    state.shows.forEach(function(s){
      var b = syncBase.shows[s.id], it = { id:s.id, show:s, title:s.title, eps:[], lines:[], n:{ eps:0, rate:0, edit:0 } };
      if(!b){
        it.lines.push('Added to the app'); it.n.edit++;
        for(var i = 1; i <= (s.watched || 0); i++) it.eps.push({ ep:i, ts: s.watchLog && s.watchLog[String(i)] });
      } else {
        var ch = sbChanged(s, b); if(!ch.length) return;
        var bw = b._w || 0, w = s.watched || 0, seen = {};
        var bl = b.watchLog && typeof b.watchLog === 'object' ? b.watchLog : {};
        Object.keys(s.watchLog || {}).forEach(function(k){ var e = +k; if(e <= w && vh(s.watchLog[k]) !== (bl[k] || '')) seen[e] = 1; });
        for(var j = bw + 1; j <= w; j++) seen[j] = 1;
        Object.keys(seen).map(Number).sort(function(a, c){ return a - c; }).forEach(function(e){ it.eps.push({ ep:e, ts: s.watchLog && s.watchLog[String(e)] }); });
        if(w < bw){ it.lines.push('Unmarked ' + (w + 1 === bw ? 'Ep ' + bw : 'Ep ' + (w + 1) + '–' + bw)); it.n.edit++; }
        var br = b.epRatings && typeof b.epRatings === 'object' ? b.epRatings : {}, cr = s.epRatings || {};
        Object.keys(cr).concat(Object.keys(br)).filter(function(k, i, a){ return a.indexOf(k) === i; }).sort(function(a, c){ return a - c; }).forEach(function(k){
          if(vh(cr[k]) === (br[k] || '')) return;
          var x = cr[k], txt = (x && x.r ? '★ ' + x.r : '') + (feelOf(x) ? (x && x.r ? ' · ' : '') + feelOf(x) : '');
          var e = it.eps.filter(function(q){ return q.ep === +k; })[0];
          if(e) e.extra = txt || 'rating removed'; else it.lines.push('Ep ' + k + ' · ' + (txt || 'rating removed'));
          it.n.rate++;
        });
        if(ch.indexOf('seriesRating') !== -1){ it.lines.push(s.seriesRating ? 'Series score ' + s.seriesRating + '/10' : 'Series score back to the average'); it.n.rate++; }
        if(ch.indexOf('rating') !== -1){ it.lines.push(s.rating ? 'Your rating ' + s.rating + '/10' : 'Rating removed'); it.n.rate++; }
        if(ch.indexOf('watchedDate') !== -1 && s.type === 'movie'){ it.lines.push(s.watchedDate ? 'Watched the movie' : 'Unmarked as watched'); it.n.eps++; }
        var other = ch.filter(function(k){ return ['watched','watchLog','epRatings','seriesRating','rating','watchedDate','r10'].indexOf(k) === -1; });
        if(other.length){ it.lines.push('Edited details'); it.n.edit++; }
      }
      it.n.eps += it.eps.length;
      if(it.eps.length || it.lines.length){ items.push(it); tot.eps += it.n.eps; tot.rate += it.n.rate; tot.edit += it.n.edit; }
    });
    var ids = {}; state.shows.forEach(function(s){ ids[s.id] = 1; });
    Object.keys(syncBase.shows).forEach(function(id){ if(!ids[id]){ items.push({ id:id, show:null, title:syncBase.shows[id]._t || 'A series', eps:[], lines:['Removed from the app'], n:{ eps:0, rate:0, edit:1 } }); tot.edit++; } });
    var meta = vh(metaObj()) !== syncBase.meta; if(meta) tot.edit++;
    return { items:items, tot:tot, meta:meta, count: tot.eps + tot.rate + tot.edit, at: syncBase.at };
  }
  function offChipHtml(){
    if(!offIsDown()) return '';
    var p = offPending(), n = p ? p.count : 0;
    return '<button type="button" class="off-chip" data-action="off-open" aria-label="Offline' + (n ? ', ' + n + ' changes saved on this phone' : '') + '">' + icon('cloudoff') + 'Offline' + (n ? ' · ' + n : '') + '</button>';
  }
  function offWhen(ts){ var d = new Date(ts), t = new Date(); return (d.toDateString() === t.toDateString() ? 'Today ' : fmtDate(d) + ' · ') + fmtTime(d); }
  function offSheetHtml(){
    var p = offPending(), down = offIsDown();
    var h = '<h4>' + (down ? 'Saved offline' : 'Waiting to sync') + '</h4>';
    if(!p) return h + '<p class="drop-sub">Changes you make now will be listed here once this device has synced once.</p>' + offFoot(down);
    h += '<p class="drop-sub">Since your last sync · ' + offWhen(p.at) + ' · on this phone</p>';
    if(!p.count) return h + '<p class="off-empty">Nothing new yet. Anything you tick or change now is saved on this phone.</p>' + offFoot(down);
    h += '<div class="off-tot"><div><b>' + p.tot.eps + '</b><span>episode' + (p.tot.eps === 1 ? '' : 's') + '</span></div><div><b>' + p.tot.rate + '</b><span>rating' + (p.tot.rate === 1 ? '' : 's') + '</span></div><div><b>' + p.tot.edit + '</b><span>edit' + (p.tot.edit === 1 ? '' : 's') + '</span></div></div>';
    p.items.forEach(function(it){
      var open = offOpenId === it.id, sum = [it.n.eps ? it.n.eps + (it.n.eps === 1 ? ' ep' : ' eps') : '', it.n.rate ? '★' : '', it.n.edit ? 'edit' : ''].filter(Boolean).join(' · ');
      var pic = it.show ? '<span class="off-pic" style="' + (it.show.posterImage ? '' : posterStyle(it.show)) + '">' + (it.show.posterImage ? posterImgTag(it.show, 'grid') : '') + '</span>' : '<span class="off-pic off-pic--x">' + icon('trash') + '</span>';
      h += '<div class="off-acc' + (open ? ' open' : '') + '"><button type="button" class="off-acc__h" data-action="off-row" data-show="' + it.id + '" aria-expanded="' + open + '">' + pic + '<b>' + stEsc(it.title) + '</b><em>' + sum + '</em>' + icon(open ? 'up' : 'down') + '</button>' +
        (open ? '<div class="off-acc__b">' + it.eps.map(function(e){ return '<p>Ep ' + e.ep + (e.ts ? ' · ' + offWhen(e.ts).replace(/^Today /, '') : '') + (e.extra ? ' · ' + e.extra : '') + '</p>'; }).join('') + it.lines.map(function(l){ return '<p>' + stEsc(l) + '</p>'; }).join('') + '</div>' : '') + '</div>';
    });
    if(p.meta) h += '<div class="off-acc"><div class="off-acc__h"><span class="off-pic off-pic--x">' + icon('folder') + '</span><b>Folders, categories or lists</b><em>edit</em></div></div>';
    return h + offFoot(down);
  }
  function offFoot(down){ return '<p class="off-foot">' + (down ? 'These sync by themselves as soon as you’re back online. Nothing to do.' : 'You’re online — these are being synced now.') + '</p>'; }
  function offOpenSheet(){ offOpenId = null; stOpenSheet('<div id="offSheet">' + offSheetHtml() + '</div>'); }
  function offRedraw(){ var el = document.getElementById('offSheet'); if(el) el.innerHTML = offSheetHtml(); }
  function offSettingsHtml(){
    var p = offPending(); if(!p || !p.count) return '';
    return '<button type="button" class="off-wait" data-action="off-open">' + icon('clock') + '<span><b>' + p.count + ' change' + (p.count === 1 ? '' : 's') + ' waiting</b>Saved on this phone · they’ll sync as soon as you’re online</span>' + icon('right') + '</button>';
  }
  // back online: sync straight away
  window.addEventListener('online', function(){ netDown = false; if(!booted) return; render(); syncAndMaybeRender(); });
  window.addEventListener('offline', function(){ if(booted) render(); });

  /* ---------------- v2.27: move single episodes ----------------
     show.epDates = { "2": "2026-11-29" }: episode 2 airs on that date (at the usual time). Episodes after a moved
     one carry on from it on the normal air days (and per-day counts / breaks). Set by tapping a date in the release plan. */
  function epPinsOf(show){
    var m = show && show.epDates; if(!m || typeof m !== 'object') return null;
    var out = [];
    Object.keys(m).forEach(function(k){ var e = parseInt(k, 10), d = m[k]; if(e > 0 && /^\d{4}-\d{2}-\d{2}$/.test(d || '') && !isNaN(new Date(d + 'T00:00:00').getTime())) out.push({ ep:e, d:d }); });
    return out.length ? out.sort(function(a, b){ return a.ep - b.ep; }) : null;
  }
  // the k-th air day after a date (not counting that date), skipping break days
  function airDayAfter(show, from, k){
    var days = (show.airDays && show.airDays.length) ? show.airDays : [from.getDay()], skip = (show.skipDates && show.skipDates.length) ? show.skipDates : null;
    var c = new Date(from), n = 0, guard = 0;
    while(n < k && guard < 3000){ c.setDate(c.getDate() + 1); guard++; if(days.indexOf(c.getDay()) !== -1 && !(skip && skip.indexOf(isoDate(c)) !== -1)) n++; }
    return c;
  }
  function schedDate(show, n){
    var pins = epPinsOf(show), p = null;
    if(pins) for(var i = pins.length - 1; i >= 0; i--) if(pins[i].ep <= n){ p = pins[i]; break; }
    if(!p) return occurrenceDate(show, epOccurrence(show, n));
    var t = (show.airTime || '20:00').split(':'), h = parseInt(t[0], 10) || 0, m = parseInt(t[1], 10) || 0;
    var k = epOccurrence(show, n) - epOccurrence(show, p.ep), out = new Date(p.d + 'T00:00:00');
    if(k > 0) out = airDayAfter(show, out, k);
    out.setHours(h, m, 0, 0);
    return out;
  }
  // release plan editor (in the Add / Edit form)
  function planEditorHtml(d, g){
    var ep = state.planEdit, sh = fxDraftSched(d), cur = computeEpisodeDate(sh, ep), pinned = epHasOwn(d, ep);
    if(state.epMode == null) state.epMode = epModeOf(d, ep);
    var pick = g.a === g.b ? '<b>Episode ' + ep + '</b>' : '<select id="fPlanEp" aria-label="Which episode">' + (function(){ var o = ''; for(var i = g.a; i <= g.b; i++) o += '<option value="' + i + '"' + (i === ep ? ' selected' : '') + '>Episode ' + i + '</option>'; return o; })() + '</select>';
    return '<li class="plan-ed"><div class="plan-ed__in"><p>' + pick + ' airs on</p>' + epEdFields('fPlan', isoDate(cur), epClockB(sh, ep), state.epMode, sh) +
      '<div class="plan-ed__bt">' + (pinned ? '<button type="button" data-action="plan-reset">Back to normal</button>' : '<button type="button" data-action="plan-cancel">Cancel</button>') +
      '<button type="button" class="p" data-action="plan-save">Save</button></div></div></li>';
  }
  function planRefresh(){
    var d = state.formDraft; if(!d) return;
    var el = document.getElementById('f_plan'); if(el) el.innerHTML = releasePlanHtml(d);
    var box = document.getElementById('fxDays'); if(box && d.dayMode === 'diff') box.innerHTML = fxDaysHtml(d);
  }
  function planAction(act, btn){
    var d = state.formDraft; if(!d) return;
    if(!d.epDates) d.epDates = {};
    if(!d.epTimes) d.epTimes = {};
    if(act === 'plan-edit'){ var e = parseInt(btn.getAttribute('data-ep'), 10); state.planEdit = state.planEdit === e ? null : e; state.epMode = null; }
    else if(act === 'plan-all') state.planAll = true;
    else if(act === 'plan-cancel') state.planEdit = null;
    else if(act === 'plan-reset'){ delete d.epDates[String(state.planEdit)]; delete d.epTimes[String(state.planEdit)]; state.planEdit = null; }
    else if(act === 'plan-save'){
      epChangeApply(d, fxDraftSched(d), state.planEdit, (document.getElementById('fPlanDate') || {}).value, (document.getElementById('fPlanTime') || {}).value, state.epMode);
      state.planEdit = null;
    }
    planRefresh();
  }
  document.addEventListener('change', function(e){
    if(e.target.id !== 'fPlanEp' || !state.formDraft) return;
    state.planEdit = parseInt(e.target.value, 10); state.epMode = null; planRefresh();
  });

  /* ---------------- v2.28: a different time for some episodes ----------------
     show.epTimes = { "3": { o:"18:00", a:1 }, "10": { o:"17:00", a:1 } }: times as broadcast (in show.airTimeZone).
     a:1 = this episode and the ones after it (until the next change); no a = only this episode. */
  function epTimeList(show){
    var m = show && show.epTimes; if(!m || typeof m !== 'object') return null;
    var out = [];
    Object.keys(m).forEach(function(k){ var e = parseInt(k, 10), v = m[k]; if(e > 0 && v && /^\d{2}:\d{2}$/.test(v.o || '')) out.push({ ep:e, o:v.o, a:!!v.a }); });
    return out.length ? out.sort(function(x, y){ return x.ep - y.ep; }) : null;
  }
  // broadcast time set for episode n, or null when it uses the normal air time
  function epTimeOwn(show, n){
    var l = epTimeList(show), cur = null; if(!l) return null;
    for(var i = 0; i < l.length && l[i].ep <= n; i++) if(l[i].ep === n || l[i].a) cur = l[i].o;
    return cur;
  }
  function epBaseClock(show){ return (show.airTimeZone && show.airTimeZone !== 'TH') ? (show.airTimeOriginal || show.airTime || '20:00') : (show.airTime || '20:00'); }
  function epClockB(show, n){ return epTimeOwn(show, n) || epBaseClock(show); }
  function epApplyTime(show, n, d){
    var o = epTimeOwn(show, n); if(!o || isNaN(d.getTime())) return d;
    var t = convertToThaiTime(o, show.airTimeZone || 'TH').split(':'); d.setHours(parseInt(t[0], 10) || 0, parseInt(t[1], 10) || 0, 0, 0); return d;
  }
  function epModeOf(obj, ep){ var v = obj.epTimes && obj.epTimes[String(ep)]; return v ? (v.a ? 1 : 0) : 1; }
  function epHasOwn(obj, ep){ var k = String(ep); return !!((obj.epDates && obj.epDates[k]) || (obj.epTimes && obj.epTimes[k])); }
  // save a new date / time for one episode; a value equal to the normal one removes the change
  function epChangeApply(obj, sched, ep, dv, tv, mode){
    var k = String(ep);
    if(!obj.epDates) obj.epDates = {}; if(!obj.epTimes) obj.epTimes = {};
    if(dv && /^\d{4}-\d{2}-\d{2}$/.test(dv) && !isNaN(new Date(dv + 'T00:00:00').getTime())){
      var keep = {}; Object.keys(obj.epDates).forEach(function(x){ if(x !== k) keep[x] = obj.epDates[x]; });
      if(isoDate(schedDate(Object.assign({}, sched, { epDates: keep }), ep)) === dv) delete obj.epDates[k]; else obj.epDates[k] = dv;
    }
    if(tv && /^\d{2}:\d{2}$/.test(tv)){
      var other = {}; Object.keys(obj.epTimes).forEach(function(x){ if(x !== k) other[x] = obj.epTimes[x]; });
      if(epClockB(Object.assign({}, sched, { epTimes: other }), ep) === tv) delete obj.epTimes[k]; else obj.epTimes[k] = mode ? { o:tv, a:1 } : { o:tv };
    }
  }
  function epClean(show){
    if(show.epDates && !Object.keys(show.epDates).length) delete show.epDates;
    if(show.epTimes && !Object.keys(show.epTimes).length) delete show.epTimes;
  }
  function epEdFields(idp, dIso, tB, mode, show){
    var tz = (show.airTimeZone && show.airTimeZone !== 'TH') ? ((TZ_OPTIONS.filter(function(t){ return t.v === show.airTimeZone; })[0] || {}).l || show.airTimeZone) : '';
    return '<div class="ep-ed2"><input type="date" id="' + idp + 'Date" value="' + dIso + '" aria-label="Date"><input type="time" id="' + idp + 'Time" value="' + tB + '" aria-label="Time' + (tz ? ' (' + tz + ')' : '') + '"></div>' +
      (tz ? '<p class="ep-tzn">Time as broadcast · ' + tz + '</p>' : '') +
      '<div class="ep-seg" role="group" aria-label="Which episodes get this time"><button type="button" data-action="ep-mode" data-v="0" aria-pressed="' + !mode + '"' + (mode ? '' : ' class="on"') + '>Only this episode</button>' +
      '<button type="button" data-action="ep-mode" data-v="1" aria-pressed="' + !!mode + '"' + (mode ? ' class="on"' : '') + '>This and later</button></div>';
  }
  function epModePick(btn){
    state.epMode = btn.getAttribute('data-v') === '1' ? 1 : 0;
    Array.prototype.forEach.call(btn.parentNode.children, function(b){ var on = b === btn; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
  }
  // series page: tap an episode that isn't watched yet
  function etOpenSheet(showId, ep){
    var show = getShow(showId); if(!show || show.type === 'movie' || show.aired || ep <= show.watched || ep > show.totalEpisodes) return;
    var d = computeEpisodeDate(show, ep), own = epHasOwn(show, ep), at = ' data-show="' + show.id + '" data-ep="' + ep + '"';
    state.epMode = epModeOf(show, ep);
    stOpenSheet('<h4>Episode ' + ep + '</h4><p class="kk-sub">' + stEsc(show.title) + ' · ' + fmtDateTime(d) + '</p>' +
      epEdFields('et', isoDate(d), epClockB(show, ep), state.epMode, show) +
      '<div class="sk-acts et-acts">' + (own ? '<button type="button" class="btn btn-ghost" data-action="et-reset"' + at + '>Back to normal</button>' : '<button type="button" class="btn btn-ghost" data-action="stats-close-sheet">Cancel</button>') +
      '<button type="button" class="btn btn-primary" data-action="et-save"' + at + '>Save</button></div>' +
      '<button type="button" class="et-skip" data-action="et-skip"' + at + '>No episode on ' + fmtDate(d) + '? Mark a break</button>');
  }
  function etSave(showId, ep, reset){
    var show = getShow(showId); if(!show) return; var k = String(ep);
    if(reset){ if(show.epDates) delete show.epDates[k]; if(show.epTimes) delete show.epTimes[k]; }
    else epChangeApply(show, show, ep, (document.getElementById('etDate') || {}).value, (document.getElementById('etTime') || {}).value, state.epMode);
    epClean(show); stCloseSheet(); touch(); render();
    showToast('Episode ' + ep + ' · ' + fmtDateTime(computeEpisodeDate(show, ep)));
  }

  /* ---------------- v2.29: save where I stopped ----------------
     show.stop = { ep:2, s:1935, n:"café scene", at:<when saved> }: stopped 32:15 into episode 2 (the next one to watch).
     Set with the pause button on the Up next card; listed under "Continue watching" on Home. Cleared when that episode is ticked. */
  function stopOf(show){
    var p = show && show.stop;
    return (p && show.type !== 'movie' && !isDropped(show) && p.ep === (show.watched || 0) + 1 && p.ep <= show.totalEpisodes && p.s >= 0) ? p : null;
  }
  function stopFmt(sec){ sec = Math.max(0, Math.round(sec)); var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return (h ? h + ':' + pad(m) : m) + ':' + pad(s); }
  // "32:15", "1:05:30", "32.15", "32" (minutes), "3215" (32:15), "13015" (1:30:15)
  function stopParse(v){
    v = String(v || '').trim(); if(!v) return null;
    var p;
    if(/^\d+$/.test(v)){
      if(v.length <= 2) p = [v, '0'];
      else if(v.length <= 4) p = [v.slice(0, -2), v.slice(-2)];
      else if(v.length <= 6) p = [v.slice(0, -4), v.slice(-4, -2), v.slice(-2)];
      else return null;
    } else {
      if(!/^\d+([:.,\s]\d{1,2}){1,2}$/.test(v)) return null;
      p = v.split(/[:.,\s]/);
    }
    p = p.map(function(x){ return parseInt(x, 10); });
    if(p[p.length - 1] > 59 || (p.length === 3 && p[1] > 59)) return null;
    return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1];
  }
  function stopLeft(show, p){ var m = parseInt(show.episodeMinutes, 10); if(!(m > 0)) return null; return { pct: Math.min(100, Math.round(p.s / (m * 60) * 100)), left: Math.max(0, Math.ceil(m - p.s / 60)) }; }
  function stopTagHtml(show){
    var p = stopOf(show); if(!p) return '';
    return '<span class="stop-tag">' + icon('pause') + '<span>' + stopFmt(p.s) + (p.n ? ' · “' + stEsc(p.n) + '”' : '') + '</span></span>';
  }
  function stopBtnHtml(show, ep){
    var p = stopOf(show);
    return '<button type="button" class="stop-btn' + (p ? ' on' : '') + '" data-action="stop-open" data-show="' + show.id + '" aria-label="' + (p ? 'Change where I stopped in' : 'Save where I stopped in') + ' episode ' + ep + ' of ' + stEsc(show.title) + '">' + icon('pause') + '</button>';
  }
  function continueHtml(){
    var list = state.shows.filter(stopOf).sort(function(a, b){ return (b.stop.at || 0) - (a.stop.at || 0); });
    if(!list.length) return '';
    return '<p class="section-label">Continue watching</p><ul class="cw-list">' + list.map(function(s){
      var p = s.stop, l = stopLeft(s, p);
      return '<li class="cw-row" data-action="stop-open" data-show="' + s.id + '">' +
        '<span class="cw-pic" style="' + (s.posterImage ? '' : posterStyle(s)) + '">' + posterImgTag(s, 'thumbnail') + (s.posterImage ? '' : '<i>' + initialOf(s) + '</i>') + '</span>' +
        '<span class="cw-main"><b>' + stEsc(s.title) + '</b><small>Episode ' + p.ep + ' · stopped at ' + stopFmt(p.s) + (l ? ' · ' + l.left + ' min left' : '') + '</small>' +
        (p.n ? '<small class="cw-note">“' + stEsc(p.n) + '”</small>' : '') +
        (l ? '<span class="cw-bar"><i style="width:' + l.pct + '%"></i></span>' : '') + '</span>' +
        '<button type="button" class="cw-done" data-action="check-episode" data-show="' + s.id + '" aria-label="Mark episode ' + p.ep + ' of ' + stEsc(s.title) + ' watched">Done</button></li>';
    }).join('') + '</ul>';
  }
  function stopOpenSheet(showId){
    var show = getShow(showId); if(!show || show.type === 'movie' || show.watched >= show.totalEpisodes) return;
    var ep = show.watched + 1, p = stopOf(show);
    stOpenSheet('<h4>Save where I stopped</h4><p class="kk-sub">' + stEsc(show.title) + ' · Episode ' + ep + (show.episodeMinutes ? ' · ' + show.episodeMinutes + ' min' : '') + '</p>' +
      '<label class="stop-lab" for="stopT">Time</label><input id="stopT" class="stop-in stop-in--t" inputmode="decimal" autocomplete="off" placeholder="0:32:15" value="' + (p ? stopFmt(p.s) : '') + '">' +
      '<p class="stop-hint" id="stopHint">Type minutes and seconds, like 32:15 or 3215.</p>' +
      '<label class="stop-lab" for="stopN">Note (optional)</label><input id="stopN" class="stop-in" maxlength="80" autocomplete="off" placeholder="e.g. café scene" value="' + (p && p.n ? stEsc(p.n) : '') + '">' +
      '<div class="sk-acts stop-acts"><button type="button" class="btn btn-ghost" data-action="stats-close-sheet">Cancel</button><button type="button" class="btn btn-primary" data-action="stop-save" data-show="' + show.id + '">Save</button></div>' +
      (p ? '<button type="button" class="et-skip" data-action="stop-clear" data-show="' + show.id + '">Clear the saved time</button>' : ''));
    stopPreview();
  }
  function stopPreview(){
    var t = document.getElementById('stopT'), h = document.getElementById('stopHint'); if(!t || !h) return;
    var v = t.value.trim(), s = stopParse(v);
    h.classList.toggle('bad', !!v && s == null);
    h.textContent = !v ? 'Type minutes and seconds, like 32:15 or 3215.' : s == null ? 'Type a time like 32:15 or 1:05:30.' : 'Stopped at ' + stopFmt(s);
  }
  function stopSave(showId, clear){
    var show = getShow(showId); if(!show) return;
    if(clear){ delete show.stop; stCloseSheet(); touch(); render(); showToast('Saved time cleared'); return; }
    var s = stopParse((document.getElementById('stopT') || {}).value), n = ((document.getElementById('stopN') || {}).value || '').trim().slice(0, 80);
    if(s == null){ stopPreview(); var h = document.getElementById('stopHint'); if(h) h.classList.add('bad'); var t = document.getElementById('stopT'); if(t) t.focus(); return; }
    show.stop = { ep: show.watched + 1, s: s, at: Date.now() }; if(n) show.stop.n = n;
    stCloseSheet(); touch(); render(); showToast('Saved · Episode ' + show.stop.ep + ' at ' + stopFmt(s));
  }
  document.addEventListener('input', function(e){ if(e.target && e.target.id === 'stopT') stopPreview(); });
  document.addEventListener('change', function(e){ if(e.target && e.target.id === 'stopT'){ var s = stopParse(e.target.value); if(s != null) e.target.value = stopFmt(s); } });

  /* ---------------- local storage ----------------
     The app's data (with all poster/cast photos) has outgrown localStorage's ~5 MB cap on iPhone, which
     made saves fail silently — so each launch started from an old copy until sync re-downloaded the rest.
     It now lives in IndexedDB, which has no such limit. localStorage only keeps tiny settings. */
  var THEME_KEY = 'twatched_theme_v1';
  var IDB_NAME = 'twatched_db', IDB_STORE = 'kv';
  var booted = false;          // nothing may be saved or synced until the saved data has been loaded
  var dbPromise = null;
  function openDb(){
    if(dbPromise) return dbPromise;
    dbPromise = new Promise(function(resolve, reject){
      try{
        if(!window.indexedDB){ reject(new Error('no indexedDB')); return; }
        var req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = function(){ req.result.createObjectStore(IDB_STORE); };
        req.onsuccess = function(){ resolve(req.result); };
        req.onerror = function(){ reject(req.error); };
        req.onblocked = function(){ reject(new Error('indexedDB blocked')); };
      }catch(e){ reject(e); }
    });
    return dbPromise;
  }
  function idbGet(key){
    return openDb().then(function(db){
      return new Promise(function(resolve, reject){
        var r = db.transaction(IDB_STORE).objectStore(IDB_STORE).get(key);
        r.onsuccess = function(){ resolve(r.result); };
        r.onerror = function(){ reject(r.error); };
      });
    });
  }
  function idbSet(key, val){
    return openDb().then(function(db){
      return new Promise(function(resolve, reject){
        var tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(val, key);
        tx.oncomplete = function(){ resolve(); };
        tx.onerror = function(){ reject(tx.error); };
        tx.onabort = function(){ reject(tx.error); };
      });
    });
  }
  function applyLoaded(loaded){
    state.shows = loaded.shows || [];
    state.shows.forEach(migrateShow);
    state.theme = loaded.theme || 'system';
    state.updatedAt = loaded.updatedAt || 0;
    state.metaUpdatedAt = loaded.metaUpdatedAt || 0;
    state.deleted = loaded.deleted || {};
    state.categories = ensureMovieCategory(buildCategories(loaded));
    state.folders = (loaded.folders && loaded.folders.length) ? loaded.folders : [];
    state.nationalityOptions = (loaded.nationalityOptions && loaded.nationalityOptions.length) ? loaded.nationalityOptions : NATIONALITY_OPTIONS_DEFAULT.slice();
    state.relationshipTypes = (loaded.relationshipTypes && loaded.relationshipTypes.length) ? loaded.relationshipTypes : RELATIONSHIP_TYPES_DEFAULT.slice();
    state.seasonLabels = (loaded.seasonLabels && loaded.seasonLabels.length) ? loaded.seasonLabels : SEASON_LABELS_DEFAULT.slice();
    state.feelingOptions = (loaded.feelingOptions && loaded.feelingOptions.length) ? loaded.feelingOptions : FEELING_OPTIONS_DEFAULT.slice();
  }
  function loadState(done){
    function legacyLocalStorage(){
      try{
        var raw = localStorage.getItem(STORAGE_KEY);
        if(raw) return JSON.parse(raw);
      }catch(e){}
      return null;
    }
    function finish(loaded, fromLegacy){
      try{ if(loaded) applyLoaded(loaded); }catch(e){ /* start empty */ }
      if(!state.categories) state.categories = ensureMovieCategory(buildCategories(null));
      try{
        var rawGh = localStorage.getItem(GH_KEY);
        if(rawGh) state.gh = JSON.parse(rawGh);
      }catch(e){ state.gh = null; }
      done(fromLegacy && !!loaded);
    }
    idbGet(STORAGE_KEY).then(function(rec){
      var loaded = null;
      if(rec){ try{ loaded = JSON.parse(rec); }catch(e){ loaded = null; } }
      if(loaded) finish(loaded, false);
      else finish(legacyLocalStorage(), true);
    }).catch(function(){ finish(legacyLocalStorage(), false); });
  }
  var persistChain = Promise.resolve();
  function persistLocal(){
    if(!booted) return;   // never save before the stored data has been read, or we'd overwrite it with an empty state
    var json;
    try{
      json = JSON.stringify({
        shows: state.shows, theme: state.theme,
        updatedAt: state.updatedAt, metaUpdatedAt: state.metaUpdatedAt, deleted: state.deleted,
        categories: state.categories, folders: state.folders, nationalityOptions: state.nationalityOptions,
        relationshipTypes: state.relationshipTypes, seasonLabels: state.seasonLabels, feelingOptions: state.feelingOptions
      });
    }catch(e){ return; }
    try{ localStorage.setItem(THEME_KEY, state.theme); }catch(e){}
    persistChain = persistChain.then(function(){ return idbSet(STORAGE_KEY, json); }).then(function(){
      try{ localStorage.removeItem(STORAGE_KEY); }catch(e){}   // drop the old, size-limited copy
    }).catch(function(){
      try{ localStorage.setItem(STORAGE_KEY, json); }catch(e){ /* storage unavailable — works in memory this session */ }
    });
  }
  function saveGH(cfg){
    try{ localStorage.setItem(GH_KEY, cfg ? JSON.stringify(cfg) : ''); }catch(e){}
  }
  // Only re-render after a background sync if it actually pulled newer remote data — syncing
  // that confirms "already up to date" or just pushes the local copy changes nothing visible,
  // so rendering anyway was pure flicker (most noticeable right at app launch, when this sync
  // fires immediately after the first render).
  function syncAndMaybeRender(){
    if(!state.gh || !booted) return;
    var wasDown = netDown;
    syncNow().then(function(result){
      if((result && result.action === 'pulled') || wasDown !== netDown || (result && result.ok && state.activeTab === 'settings')) render();
    });
  }
  /* Change tracking for sync. Every show carries modifiedAt; deletions are remembered in state.deleted.
     Rather than touching every edit site, touch() compares each show with a snapshot taken at the last
     touch/sync and stamps only the ones that actually changed. */
  var snapShows = {}, snapMeta = '';
  function showJson(s){ return JSON.stringify(s, function(k, v){ return k === 'modifiedAt' ? undefined : v; }); }
  function metaObj(){
    return { categories: state.categories, folders: state.folders, nationalityOptions: state.nationalityOptions,
             relationshipTypes: state.relationshipTypes, seasonLabels: state.seasonLabels, feelingOptions: state.feelingOptions };
  }
  function resetSnapshot(){
    snapShows = {};
    state.shows.forEach(function(s){ snapShows[s.id] = showJson(s); });
    snapMeta = JSON.stringify(metaObj());
  }
  function stampChanges(){
    var now = Date.now(), cur = {};
    state.shows.forEach(function(s){
      var j = showJson(s); cur[s.id] = j;
      if(snapShows[s.id] !== j){ s.modifiedAt = now; delete state.deleted[s.id]; }
      else if(!s.modifiedAt){ s.modifiedAt = state.updatedAt || 0; }
    });
    Object.keys(snapShows).forEach(function(id){ if(!(id in cur)) state.deleted[id] = now; });
    snapShows = cur;
    var m = JSON.stringify(metaObj());
    if(m !== snapMeta){ state.metaUpdatedAt = now; snapMeta = m; }
  }
  function touch(){ stampChanges(); state.updatedAt = Date.now(); persistLocal(); syncAndMaybeRender(); }
  function currentGenreList(){
    var cat = getCategory(state.formDraft && state.formDraft.category);
    return cat ? cat.genres : [];
  }
  function listByKey(listKey){
    if(listKey === 'genre') return currentGenreList();
    if(listKey === 'season') return state.seasonLabels;
    if(listKey === 'feeling') return state.feelingOptions;
    return state.nationalityOptions;
  }

  function getShow(id){ return state.shows.filter(function(s){return s.id===id;})[0] || null; }

  /* ---------------- GitHub sync ---------------- */
  function b64EncodeUnicode(str){ return btoa(unescape(encodeURIComponent(str))); }
  function b64DecodeUnicode(str){ return decodeURIComponent(escape(atob(str.replace(/\n/g,'')))); }

  function ghGetFile(cfg){
    var base = 'https://api.github.com/repos/' + cfg.owner + '/' + cfg.repo;
    var headers = { 'Authorization':'Bearer ' + cfg.token, 'Accept':'application/vnd.github+json' };
    function parse(b64){ try{ return JSON.parse(b64DecodeUnicode(b64)); }catch(e){ return null; } }
    return fetch(base + '/contents/data.json', { headers: headers, cache:'no-store' })
      .then(function(res){
        if(res.status === 404) return { exists:false };
        if(!res.ok) return res.text().then(function(t){ throw new Error('GitHub GET ' + res.status + ': ' + t); });
        return res.json().then(function(json){
          if(json.size === 0) return { exists:true, sha: json.sha, data: {} };
          if(json.content && json.encoding !== 'none'){
            return { exists:true, sha: json.sha, data: parse(json.content) };
          }
          // Files over 1 MB come back from the contents API with no body — fetch the blob instead.
          return fetch(base + '/git/blobs/' + json.sha, { headers: headers, cache:'no-store' }).then(function(r){
            if(!r.ok) return r.text().then(function(t){ throw new Error('GitHub blob ' + r.status + ': ' + t); });
            return r.json().then(function(blob){ return { exists:true, sha: json.sha, data: parse(blob.content) }; });
          });
        });
      });
  }
  function ghPutFile(cfg, dataObj, sha){
    var url = 'https://api.github.com/repos/' + cfg.owner + '/' + cfg.repo + '/contents/data.json';
    var body = {
      message: 'TWatched sync ' + new Date().toISOString(),
      content: b64EncodeUnicode(JSON.stringify(dataObj))
    };
    if(sha) body.sha = sha;
    return fetch(url, {
      method: 'PUT',
      headers: { 'Authorization':'Bearer ' + cfg.token, 'Accept':'application/vnd.github+json' },
      body: JSON.stringify(body)
    }).then(function(res){
      if(!res.ok) return res.text().then(function(t){ throw new Error('GitHub PUT ' + res.status + ': ' + t); });
      return res.json();
    });
  }

  function syncPayload(){
    return { shows: state.shows, updatedAt: state.updatedAt, metaUpdatedAt: state.metaUpdatedAt, deleted: state.deleted,
             categories: state.categories, folders: state.folders, nationalityOptions: state.nationalityOptions,
             relationshipTypes: state.relationshipTypes, seasonLabels: state.seasonLabels, feelingOptions: state.feelingOptions };
  }

  function stable(v){
    if(Array.isArray(v)) return '[' + v.map(stable).join(',') + ']';
    if(v && typeof v === 'object'){
      return '{' + Object.keys(v).sort().filter(function(k){ return v[k] !== undefined; }).map(function(k){ return JSON.stringify(k) + ':' + stable(v[k]); }).join(',') + '}';
    }
    return JSON.stringify(v);
  }
  function fingerprint(shows, deleted, meta, metaAt){
    var sorted = shows.slice().sort(function(a,b){ return a.id < b.id ? -1 : (a.id > b.id ? 1 : 0); });
    return stable({ shows: sorted, deleted: deleted || {}, meta: meta, metaAt: metaAt || 0 });
  }

  // Merge the remote copy into local state, show by show. Newer modifiedAt wins per show, a show
  // only on one side is kept, and a deletion only removes a show that wasn't edited after it.
  // Nothing is ever dropped just because another device's copy is "newer" overall.
  function applyRemote(rd){
    var lUpd = state.updatedAt || 0, rUpd = rd.updatedAt || 0;
    var remoteShows = (rd.shows || []).slice();
    remoteShows.forEach(migrateShow);
    state.shows.forEach(migrateShow);
    state.shows.forEach(function(s){ if(!s.modifiedAt) s.modifiedAt = lUpd; });
    remoteShows.forEach(function(s){ if(!s.modifiedAt) s.modifiedAt = rUpd; });

    var rMetaAt = rd.metaUpdatedAt || rUpd, lMetaAt = state.metaUpdatedAt || lUpd;
    var remoteMeta = { categories: rd.categories, folders: rd.folders, nationalityOptions: rd.nationalityOptions,
                       relationshipTypes: rd.relationshipTypes, seasonLabels: rd.seasonLabels, feelingOptions: rd.feelingOptions };
    var remoteFp = fingerprint(remoteShows, rd.deleted || {}, remoteMeta, rd.metaUpdatedAt || 0);

    var beforeFp = fingerprint(state.shows, state.deleted, metaObj(), state.metaUpdatedAt);

    var del = {};
    [state.deleted, rd.deleted || {}].forEach(function(m){ Object.keys(m).forEach(function(id){ del[id] = Math.max(del[id] || 0, m[id]); }); });
    var cutoff = Date.now() - 90*24*3600*1000;
    Object.keys(del).forEach(function(id){ if(del[id] < cutoff) delete del[id]; });

    var remoteById = {}; remoteShows.forEach(function(s){ remoteById[s.id] = s; });
    var seen = {}, merged = [];
    state.shows.forEach(function(l){
      seen[l.id] = true;
      var r = remoteById[l.id];
      merged.push(r ? mergeShow3(l, r) : l);
    });
    remoteShows.forEach(function(r){ if(!seen[r.id]) merged.push(r); });
    merged = merged.filter(function(s){
      var d = del[s.id];
      if(d && d >= s.modifiedAt) return false;
      if(d) delete del[s.id];
      return true;
    });

    state.shows = merged;
    state.deleted = del;
    state.updatedAt = Math.max(lUpd, rUpd);

    if(rMetaAt > lMetaAt){
      if(rd.categories || rd.genreOptionsByCategory || rd.genreOptions) state.categories = ensureMovieCategory(buildCategories(rd));
      if(rd.folders) state.folders = rd.folders;
      if(rd.nationalityOptions && rd.nationalityOptions.length) state.nationalityOptions = rd.nationalityOptions;
      if(rd.relationshipTypes && rd.relationshipTypes.length) state.relationshipTypes = rd.relationshipTypes;
      if(rd.seasonLabels && rd.seasonLabels.length) state.seasonLabels = rd.seasonLabels;
      if(rd.feelingOptions && rd.feelingOptions.length) state.feelingOptions = rd.feelingOptions;
      state.metaUpdatedAt = rMetaAt;
    } else if(!state.metaUpdatedAt){
      state.metaUpdatedAt = lMetaAt;
    }
    resetSnapshot();

    var afterFp = fingerprint(state.shows, state.deleted, metaObj(), state.metaUpdatedAt);
    return { changedLocal: afterFp !== beforeFp, needsPush: afterFp !== remoteFp };
  }

  function syncNow(isRetry){
    if(!state.gh) return Promise.resolve({ ok:false, reason:'skip' });
    if(state.syncing){ state.syncQueued = true; return Promise.resolve({ ok:false, reason:'skip' }); }
    state.syncing = true;
    var taken = null;   // what GitHub holds after this sync, taken when it is read or sent
    function finish(){
      state.syncing = false;
      if(state.syncQueued){ state.syncQueued = false; setTimeout(syncAndMaybeRender, 0); }
    }
    return ghGetFile(state.gh).then(function(remote){
      if(!remote.exists){
        var first = syncPayload(); taken = syncBaseTake(sbRepo());
        return ghPutFile(state.gh, first).then(function(put){
          state.ghSha = put.content.sha;
          return { ok:true, action:'created' };
        });
      }
      // Never overwrite a remote file we could not read — that is how data gets wiped.
      if(remote.data === null) throw new Error('Remote data.json could not be read');
      var res = applyRemote(remote.data);
      if(res.changedLocal) persistLocal();
      taken = syncBaseTake(sbRepo());
      if(!res.needsPush){
        state.ghSha = remote.sha;
        return { ok:true, action: res.changedLocal ? 'pulled' : 'up-to-date' };
      }
      return ghPutFile(state.gh, syncPayload(), remote.sha).then(function(put){
        state.ghSha = put.content.sha;
        return { ok:true, action: res.changedLocal ? 'pulled' : 'pushed' };
      });
    }).then(function(result){
      state.lastSyncedAt = Date.now();
      syncBaseSave(taken); netDown = false;
      finish();
      return result;
    }).catch(function(err){
      finish();
      var msg = String(err);
      offNoteResult({ ok:false, reason:'error', error:msg });
      // Someone else wrote between our read and write — read again and merge once more.
      if(!isRetry && /GitHub PUT (409|422)/.test(msg)) return syncNow(true);
      return { ok:false, reason:'error', error:msg };
    });
  }



  /* ================================================================
     STATS TAB + WRAP
     Read-only: nothing here writes to state.shows or saves anything.
     It only reads shows/movies and the per-episode watch log.
     ================================================================ */
  var ST_MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  var ST_MONL = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var ST_DOW = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  var ST_DOWL = ['Mondays','Tuesdays','Wednesdays','Thursdays','Fridays','Saturdays','Sundays'];
  var ST_STATUS = [['Finished','--st-s4'],['Caught up','--st-s3'],['In progress','--st-s2'],['Not started','--st-s1'],['Dropped','--st-drop']];
  function stEsc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  // Chart values: exact under 100 h, then whole hours with a thousands comma, so the number column stays short.
  function stHmS(m){ m = Math.round(m); return m >= 6000 ? Math.round(m/60).toLocaleString('en-US') + 'h' : stHm(m); }
  function stHm(m){ m = Math.round(m); var h = Math.floor(m/60), mm = m % 60; return h ? h + 'h' + (mm ? ' ' + mm + 'm' : '') : mm + 'm'; }
  function stAddDays(d, n){ var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function stMonday(d){ var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
  function stValid(d){ return d instanceof Date && !isNaN(d.getTime()); }

  // Every watched episode / movie as one entry. Episodes ticked since v2.11 carry their real tick
  // time (show.watchLog); older ones fall back to the episode's air date and are marked estimated.
  function statsLog(){
    var out = [];
    state.shows.forEach(function(s){
      if(s.type === 'movie'){
        if(!s.watchedDate) return;
        var md = new Date(s.watchedDate + 'T20:00:00');
        if(stValid(md)) out.push({ s:s, ep:0, ts:md, mins:s.runtimeMinutes || 0, est:false, hasTime:false });
        return;
      }
      var upTo = Math.min(s.watched || 0, s.totalEpisodes || 0);
      for(var e = 1; e <= upTo; e++){
        var logged = s.watchLog && s.watchLog[String(e)];
        var ts = logged ? new Date(logged) : computeEpisodeDate(s, e);
        if(!stValid(ts)) continue;
        out.push({ s:s, ep:e, ts:ts, mins:s.episodeMinutes || 0, est:!logged, hasTime:!!logged });
      }
    });
    out.sort(function(a,b){ return a.ts - b.ts; });
    return out;
  }
  function statsCategories(){
    var names = state.categories.filter(function(c){ return c.id !== 'movie'; }).map(function(c){ return c.name; });
    var list = names.slice(0, 7); if(names.length > 7) list.push('Other');
    list.push('Movie');
    return list;
  }
  function statsCatOf(s){
    if(s.type === 'movie') return 'Movie';
    var cats = statsCategories(); var n = (getCategory(s.category) || {}).name;
    return (n && cats.indexOf(n) !== -1) ? n : 'Other';
  }
  function statsCatColor(name){
    var i = statsCategories().indexOf(name);
    return 'var(--st-c' + (Math.max(0,i) % 8 + 1) + ')';
  }
  function statsCatLabel(name){ return name === 'Movie' ? 'Movies' : name; }

  function statsRange(){
    var a = new Date(state.statsAnchor), mode = state.statsMode;
    if(mode === 'week'){ var s = stMonday(a); return { s:s, e:stAddDays(s,7) }; }
    if(mode === 'month') return { s:new Date(a.getFullYear(), a.getMonth(), 1), e:new Date(a.getFullYear(), a.getMonth()+1, 1) };
    if(mode === 'year') return { s:new Date(a.getFullYear(),0,1), e:new Date(a.getFullYear()+1,0,1) };
    var log = statsLog(); var first = log.length ? log[0].ts : new Date();
    return { s:new Date(first.getFullYear(), first.getMonth(), 1), e:stAddDays(new Date(), 1) };
  }
  function statsShortLabel(){
    var a = new Date(state.statsAnchor);
    if(state.statsMode === 'week'){ var s = stMonday(a); return 'week of ' + s.getDate() + ' ' + ST_MON[s.getMonth()]; }
    if(state.statsMode === 'month') return ST_MONL[a.getMonth()];
    if(state.statsMode === 'year') return String(a.getFullYear());
    return 'all time';
  }
  function statsPeriodLabel(){
    var r = statsRange(), a = new Date(state.statsAnchor);
    if(state.statsMode === 'week'){ var e = stAddDays(r.s,6); return 'Mon ' + r.s.getDate() + ' ' + ST_MON[r.s.getMonth()] + ' – Sun ' + e.getDate() + ' ' + ST_MON[e.getMonth()] + ' <small>' + e.getFullYear() + '</small>'; }
    if(state.statsMode === 'month') return ST_MONL[a.getMonth()] + ' <small>' + a.getFullYear() + '</small>';
    if(state.statsMode === 'year') return String(a.getFullYear());
    return 'Since ' + ST_MON[r.s.getMonth()] + ' ' + r.s.getFullYear();
  }
  function statsCanStep(dir, log){
    if(state.statsMode === 'all') return false;
    var r = statsRange();
    if(dir > 0) return r.e <= new Date();
    return log.length ? r.s > log[0].ts : false;
  }

  function statsCompute(){
    var log = statsLog(), r = statsRange(), now = new Date();
    var es = log.filter(function(x){ return x.ts >= r.s && x.ts < r.e; });
    var st = { log:log, entries:es, mins:0, estMins:0, eps:0, movies:0, noLen:0, titles:{}, byCat:{}, byGenre:{}, genreIds:{}, byNat:{}, byDow:[0,0,0,0,0,0,0], byHour:{}, finished:[] };
    es.forEach(function(x){
      var s = x.s, id = s.id;
      st.mins += x.mins; if(x.est) st.estMins += x.mins;
      if(x.ep) st.eps++; else st.movies++;
      if(!x.mins) st.noLen++;
      var t = st.titles[id] || (st.titles[id] = { s:s, mins:0, eps:0 }); t.mins += x.mins; if(x.ep) t.eps++;
      var c = statsCatOf(s); st.byCat[c] = (st.byCat[c] || 0) + x.mins;
      (s.genres || []).forEach(function(g){ st.byGenre[g] = (st.byGenre[g] || 0) + x.mins; var ids = st.genreIds[g] || (st.genreIds[g] = []); if(ids.indexOf(id) === -1) ids.push(id); });
      if(s.nationality) st.byNat[s.nationality] = (st.byNat[s.nationality] || 0) + x.mins;
      if(!x.est) st.byDow[(x.ts.getDay() + 6) % 7] += x.mins;
      if(x.hasTime){ var h = x.ts.getHours(); st.byHour[h] = (st.byHour[h] || 0) + x.mins; }
      var done = s.type === 'movie' || (x.ep === s.totalEpisodes && s.watched >= s.totalEpisodes);
      if(done && st.finished.indexOf(id) === -1) st.finished.push(id);
    });
    // where each title stood at the end of the period
    var end = r.e < now ? r.e : now; st.status = {};
    state.shows.forEach(function(s){
      var seen = 0; log.forEach(function(x){ if(x.s === s && x.ts < end) seen++; });
      var cat = statsCatOf(s); var o;
      if(s.type === 'movie'){ if(seen){ o = st.status[cat] || (st.status[cat] = {}); o['Finished'] = (o['Finished'] || 0) + 1; } return; }
      var added = parseInt(String(s.id).replace(/^\D+/, ''), 10);
      if(!seen && added && added > 1e12 && added >= end.getTime()) return;   // not in your list yet
      var aired = 0;
      for(var e = 1; e <= s.totalEpisodes; e++){ var d = computeEpisodeDate(s, e); if(stValid(d) && d < end) aired++; else break; }
      var k = seen === 0 ? 'Not started' : (seen >= s.totalEpisodes ? 'Finished' : (seen >= aired ? 'Caught up' : 'In progress'));
      if(isDropped(s) && seen < s.totalEpisodes && (s.dropped.at || 0) < end.getTime()) k = 'Dropped';
      o = st.status[cat] || (st.status[cat] = {}); o[k] = (o[k] || 0) + 1;
    });
    st.ranked = Object.keys(st.titles).map(function(k){ return st.titles[k]; }).sort(function(a,b){ return b.mins - a.mins || b.eps - a.eps; });
    st.genres = Object.keys(st.byGenre).map(function(g){
      return { name:g, m:st.byGenre[g], ids:st.genreIds[g].slice().sort(function(a,b){ return st.titles[b].mins - st.titles[a].mins; }) };
    }).sort(function(a,b){ return b.m - a.m; });
    return st;
  }

  function stPoster(s, extra, style){
    var img = s.posterImage ? '<img src="' + imgUrl(s.posterImage) + '" alt="" draggable="false">' : '<span class="st-ini">' + initialOf(s) + '</span>';
    return '<div class="st-pst" style="' + (style || '') + (s.posterImage ? '' : posterStyle(s)) + '">' + img + (extra || '') + '</div>';
  }
  function stRoundTop(x,y,w,h,r){ r = Math.min(r,h); return 'M'+x+','+(y+h)+'V'+(y+r)+'Q'+x+','+y+' '+(x+r)+','+y+'H'+(x+w-r)+'Q'+(x+w)+','+y+' '+(x+w)+','+(y+r)+'V'+(y+h)+'Z'; }
  // Above 250 h a bigger step keeps it to about 5 grid lines, however large the numbers get (it was every 50 h before).
  function stTickStep(maxH){ var steps = [50,100,200,250,500], m = 1; for(;;){ for(var i = 0; i < steps.length; i++) if(maxH / (steps[i]*m) <= 5) return steps[i]*m; m *= 10; } }
  function stTicks(maxH){ var sH = maxH<=2?0.5: maxH<=5?1: maxH<=12?2: maxH<=30?5: maxH<=60?10: maxH<=150?25: stTickStep(maxH); var t=[0]; while(t[t.length-1] < maxH) t.push(+(t[t.length-1]+sH).toFixed(1)); return t; }

  function renderStats(){
    var st = statsCompute();
    var periodHtml = '<div class="st-seg">' + [['week','Week'],['month','Month'],['year','Year'],['all','All time']].map(function(m){
        return '<button type="button" class="' + (state.statsMode === m[0] ? 'on' : '') + '" data-action="stats-mode" data-value="' + m[0] + '">' + m[1] + '</button>'; }).join('') + '</div>' +
      '<div class="st-stepper">' + (state.statsMode === 'all' ? '<div class="st-label st-label--static">' + statsPeriodLabel() + '</div>' :
        '<button type="button" class="st-arrow" data-action="stats-step" data-value="-1" aria-label="Previous"' + (statsCanStep(-1, st.log) ? '' : ' disabled') + '>' + icon('left') + '</button>' +
        '<button type="button" class="st-label" data-action="stats-pick">' + statsPeriodLabel() + ' ▾</button>' +
        '<button type="button" class="st-arrow" data-action="stats-step" data-value="1" aria-label="Next"' + (statsCanStep(1, st.log) ? '' : ' disabled') + '>' + icon('right') + '</button>') + '</div>';
    var out = '<div class="screen-pad"><h1 class="screen-title">Stats</h1><p class="screen-kicker">What you watched, when, and what you like.</p>' + periodHtml;
    if(!st.log.length){
      return out + '<div class="st-card st-empty">Nothing watched yet. Tick an episode or log a movie and your stats start here.</div></div>';
    }
    if(!st.entries.length){
      return out + '<div class="st-card st-empty">Nothing watched in ' + stEsc(statsShortLabel()) + '.</div>' + stStatusCard(st) + '</div>';
    }
    var top3 = st.ranked.slice(0,3);
    out += '<button type="button" class="st-play" data-action="stats-play"><span class="st-play-ic">▶</span><span class="st-play-tx"><b>Play your ' + stEsc(state.statsMode === 'all' ? 'all-time' : statsShortLabel()) + ' wrap</b><span>' + stWrapLength(st) + '</span></span>' +
      '<span class="st-peek">' + top3.map(function(t){ return stPoster(t.s); }).join('') + '</span></button>';
    out += '<div class="st-kpis"><div class="st-kpi st-kpi--hero"><div class="v">' + Math.floor(st.mins/60) + '<small> h </small>' + Math.round(st.mins % 60) + '<small> m</small></div><div class="l">Time watched · ' + stEsc(statsShortLabel()) + '</div>' +
        (st.estMins ? '<span class="st-est">≈ ' + stHm(st.estMins) + ' estimated from air dates</span>' : '') + '</div>' +
      '<div class="st-kpi"><div class="v">' + st.eps + '</div><div class="l">Episodes</div></div>' +
      '<div class="st-kpi"><div class="v">' + st.movies + '</div><div class="l">Movies</div></div>' +
      '<div class="st-kpi"><div class="v">' + st.ranked.length + '</div><div class="l">Titles watched</div></div>' +
      '<div class="st-kpi"><div class="v">' + st.finished.length + '</div><div class="l">Finished</div></div></div>';
    out += (state.statsMode === 'all' ? stHeatmapCard(st) : stActivityCard(st)) + stKeepCard(st) + stStatusCard(st) + stDropCard() + stTypeCard(st) + stGenreCard(st) + stLangCard(st) + stTopCard(st) + stHabitCard(st);
    if(st.noLen) out += '<p class="st-note">' + st.noLen + ' watched item' + (st.noLen > 1 ? 's have' : ' has') + ' no length set, so ' + (st.noLen > 1 ? 'they count' : 'it counts') + ' toward episodes and movies but adds no time.</p>';
    return out + '</div>';
  }
  var ST_LEGEND_EST = '<div class="st-legend"><span><i style="background:var(--st-bar)"></i>Logged when you ticked</span><span><i style="background:repeating-linear-gradient(45deg,var(--st-bar) 0 2px,transparent 2px 4px)"></i>Estimated (air date)</span></div>';
  function stActivityCard(st){
    var r = statsRange(), b = [], byDay = state.statsMode === 'week' || state.statsMode === 'month';
    if(byDay){ for(var d = new Date(r.s); d < r.e; d = stAddDays(d,1)) b.push({ s:new Date(d), e:stAddDays(d,1), lab: state.statsMode === 'week' ? ST_DOW[(d.getDay()+6)%7] : String(d.getDate()), long: ST_DOW[(d.getDay()+6)%7] + ' ' + d.getDate() + ' ' + ST_MON[d.getMonth()] }); }
    else { for(var m = new Date(r.s); m < r.e; m = new Date(m.getFullYear(), m.getMonth()+1, 1)) b.push({ s:new Date(m), e:new Date(m.getFullYear(), m.getMonth()+1, 1), lab: ST_MON[m.getMonth()].charAt(0), long: ST_MONL[m.getMonth()] + ' ' + m.getFullYear() }); }
    b.forEach(function(x){ x.mins = 0; x.est = 0; x.n = 0; st.entries.forEach(function(e){ if(e.ts >= x.s && e.ts < x.e){ x.mins += e.mins; x.n++; if(e.est) x.est += e.mins; } }); });
    var max = Math.max.apply(null, b.map(function(x){ return x.mins; })) || 1;
    var ticks = stTicks(max/60), tickLab = ticks.map(function(t){ return Number(t).toLocaleString('en-US') + 'h'; });
    var labLen = Math.max.apply(null, tickLab.map(function(l){ return l.length; }));   // wider labels (e.g. "1,000h") get more room
    var W = 340, H = 132, pl = Math.max(28, Math.ceil(8 + 5.5*labLen)), pb = 18, pt = 8, cw = (W-pl)/b.length, bw = Math.max(3, Math.min(24, cw-2)), plotH = H-pb-pt, base = H-pb;
    var top = ticks[ticks.length-1]*60 || 1, every = b.length > 16 ? 5 : 1;
    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="Hours watched per ' + (byDay ? 'day' : 'month') + '">' + stHatchDefs();
    ticks.forEach(function(t, ti){ var y = pt + plotH*(1 - t*60/top); svg += '<line x1="' + pl + '" x2="' + W + '" y1="' + y + '" y2="' + y + '" style="stroke:var(--st-grid)"/><text x="' + (pl-6) + '" y="' + (y+3.5) + '" font-size="9.5" text-anchor="end" style="fill:var(--text-muted)">' + tickLab[ti] + '</text>'; });
    b.forEach(function(x, i){
      var cx = pl + cw*i + cw/2, hh = plotH*(x.mins/top), y = base - hh, he = plotH*(x.est/top);
      if(x.mins){
        var dpath = stRoundTop(cx-bw/2, y, bw, hh, Math.min(4, bw/2));
        svg += '<path d="' + dpath + '" style="fill:var(--st-bar)"/>';
        if(x.est){ var ep = x.est >= x.mins ? dpath : 'M'+(cx-bw/2)+','+base+'V'+(base-he+1)+'H'+(cx+bw/2)+'V'+base+'Z'; svg += '<path d="' + ep + '" style="fill:var(--surface)"/><path d="' + ep + '" fill="url(#stHatch)"/>'; }
      }
      svg += '<rect x="' + (pl+cw*i) + '" y="' + pt + '" width="' + cw + '" height="' + plotH + '" fill="transparent" data-tip="' + stEsc(x.long + ' · ' + (x.mins ? stHm(x.mins) + ' · ' + x.n + ' watched' + (x.est ? ' · ' + stHm(x.est) + ' estimated' : '') : 'nothing watched')) + '"/>';
      if(i === 0 || (i+1) % every === 0 || state.statsMode !== 'month') svg += '<text x="' + cx + '" y="' + (H-4) + '" font-size="9.5" text-anchor="middle" style="fill:var(--text-muted)">' + x.lab + '</text>';
    });
    svg += '</svg>';
    var best = b.slice().sort(function(a,c){ return c.mins - a.mins; })[0];
    return '<div class="st-card"><h3>Watching activity</h3><p class="st-sub">Hours per ' + (byDay ? 'day' : 'month') + (best && best.mins ? ' · busiest: ' + best.long + ' (' + stHm(best.mins) + ')' : '') + '</p>' + (st.estMins ? ST_LEGEND_EST : '') + svg + '</div>';
  }
  function stHatchDefs(){
    return '<defs><pattern id="stHatch" patternUnits="userSpaceOnUse" width="5" height="5" patternTransform="rotate(45)"><rect width="5" height="5" style="fill:var(--st-bar);opacity:.28"/><line x1="0" y1="0" x2="0" y2="5" style="stroke:var(--st-bar);stroke-width:2.4"/></pattern></defs>';
  }
  // Hours printed inside a heatmap month: "8", "120", "3k". If a cell is too narrow for it, CSS hides it
  // (the tooltip still has the exact time), so it never spills out of the square.
  function stHeatLabel(m){ var h = Math.round(m/60), t = h < 1000 ? String(h) : Math.round(h/1000) + 'k'; return '<b class="l' + Math.min(3, t.length) + '">' + t + '</b>'; }
  function stHeatmapCard(st){
    var log = st.log, months = {}, maxM = 1, years = [], now = new Date();
    log.forEach(function(x){ var k = x.ts.getFullYear() + '-' + x.ts.getMonth(); var b = months[k] || (months[k] = { mins:0, est:0, n:0 }); b.mins += x.mins; b.n++; if(x.est) b.est += x.mins; if(b.mins > maxM) maxM = b.mins; });
    for(var y = log[0].ts.getFullYear(); y <= now.getFullYear(); y++) years.push(y);
    var steps = ['--st-q1','--st-q2','--st-q3','--st-q4','--st-q5'], busy = null;
    Object.keys(months).forEach(function(k){ if(!busy || months[k].mins > months[busy].mins) busy = k; });
    var h = '<div class="st-hm"><span></span>' + ST_MON.map(function(m){ return '<span class="ml">' + m.charAt(0) + '</span>'; }).join('') + '<span class="ml" style="text-align:right">Total</span>';
    years.slice().reverse().forEach(function(y){
      var tot = 0; h += '<span class="yl">' + y + '</span>';
      for(var k = 0; k < 12; k++){
        var start = new Date(y, k, 1), b = months[y + '-' + k];
        if(start > now){ h += '<span class="c future"></span>'; continue; }
        if(!b){ h += '<button type="button" class="c" data-action="stats-heat" data-value="' + y + '-' + k + '" data-tip="' + ST_MONL[k] + ' ' + y + ' · nothing watched"></button>'; continue; }
        tot += b.mins; var L = Math.min(4, Math.floor(b.mins/maxM*5));
        h += '<button type="button" class="c' + (b.est >= b.mins/2 && b.mins ? ' est' : '') + '" data-action="stats-heat" data-value="' + y + '-' + k + '" style="background:var(' + steps[L] + ');color:' + (L >= 2 ? '#fff' : 'var(--text)') + '" data-tip="' + stEsc(ST_MONL[k] + ' ' + y + ' · ' + stHm(b.mins) + (b.est ? ' · ' + stHm(b.est) + ' estimated' : '') + ' · tap to open') + '">' + (b.mins >= 300 ? stHeatLabel(b.mins) : '') + '</button>';
      }
      h += '<span class="yt">' + Math.round(tot/60).toLocaleString('en-US') + 'h</span>';
    });
    var bp = busy.split('-');
    h += '</div><div class="st-scale">0h <i style="background:var(--st-q0)"></i>' + steps.map(function(s){ return '<i style="background:var(' + s + ')"></i>'; }).join('') + ' ' + Math.round(maxM/60) + 'h · striped = mostly estimated</div>';
    return '<div class="st-card"><h3>Watching activity</h3><p class="st-sub">Hours per month · busiest: ' + ST_MONL[+bp[1]] + ' ' + bp[0] + ' (' + stHm(months[busy].mins) + '). Tap a month to open it.</p>' + h + '</div>';
  }
  function stStatusCard(st){
    var cats = statsCategories().filter(function(c){ return st.status[c]; }); if(!cats.length) return '';
    var max = Math.max.apply(null, cats.map(function(c){ return Object.keys(st.status[c]).reduce(function(a,k){ return a + st.status[c][k]; }, 0); }));
    var h = '<div class="st-card"><h3>Your list by status</h3><p class="st-sub">Where each title stood at the end of ' + stEsc(statsShortLabel()) + '</p><div class="st-legend">' +
      ST_STATUS.filter(function(s){ return s[0] !== 'Dropped' || cats.some(function(c){ return st.status[c]['Dropped']; }); }).map(function(s){ return '<span><i style="background:var(' + s[1] + ')"></i>' + s[0] + '</span>'; }).join('') + '</div><div class="st-rows">';
    cats.forEach(function(c){
      var o = st.status[c], tot = 0; ST_STATUS.forEach(function(s){ tot += o[s[0]] || 0; });
      var parts = ST_STATUS.filter(function(s){ return o[s[0]]; });
      h += '<div class="st-row"><span class="nm" title="' + stEsc(statsCatLabel(c)) + '">' + stEsc(statsCatLabel(c)) + '</span><div class="st-lane"><div class="st-track" style="width:' + Math.min(100, tot/max*100) + '%">' +
        parts.map(function(s){ return '<span style="flex:' + o[s[0]] + ';background:var(' + s[1] + ')" data-tip="' + stEsc(statsCatLabel(c) + ' · ' + s[0] + ': ' + o[s[0]]) + '"></span>'; }).join('') +
        '</div></div><span class="val">' + tot.toLocaleString('en-US') + ' title' + (tot === 1 ? '' : 's') + '</span></div><p class="st-note st-note--row">' + parts.map(function(s){ return s[0] + ' ' + o[s[0]]; }).join(' · ') + '</p>';
    });
    return h + '</div><p class="st-note">“Caught up” means you have seen every episode that has aired so far.</p></div>';
  }
  function stTypeCard(st){
    var cats = statsCategories().filter(function(c){ return st.byCat[c]; }), tot = st.mins || 1;
    if(!cats.length || !st.mins) return '';
    return '<div class="st-card"><h3>Time by type</h3><p class="st-sub">Share of your ' + stHm(st.mins) + '</p><div class="st-track st-track--big">' +
      cats.map(function(c){ return '<span style="flex:' + st.byCat[c] + ';background:' + statsCatColor(c) + '" data-tip="' + stEsc(statsCatLabel(c) + ' · ' + stHm(st.byCat[c]) + ' (' + Math.round(st.byCat[c]/tot*100) + '%)') + '"></span>'; }).join('') + '</div>' +
      '<ul class="st-list">' + cats.map(function(c){ return '<li><span class="st-dot" style="background:' + statsCatColor(c) + '"></span><div class="st-li-main"><b>' + stEsc(statsCatLabel(c)) + '</b></div><span class="st-li-v">' + stHmS(st.byCat[c]) + ' · ' + Math.round(st.byCat[c]/tot*100) + '%</span></li>'; }).join('') + '</ul></div>';
  }
  function stGenreCard(st){
    if(!st.genres.length || !st.mins) return '';
    // Bars share one scale (the biggest genre), so none can run past its lane. Genres after the top 8 sit
    // behind a "+N more" row instead of a summed "Other" bar, which could be longer than the top genre.
    var rest = st.genres.slice(8), shown = stGenreOpen ? st.genres : st.genres.slice(0,8), max = st.genres[0].m || 1;
    return '<div class="st-card"><h3>Genres</h3><p class="st-sub">Hours on titles with each genre. A title with 3 genres counts toward all 3.</p><div class="st-rows">' +
      shown.map(function(g){ return '<div class="st-row"><span class="nm" title="' + stEsc(g.name) + '">' + stEsc(g.name) + '</span><div class="st-lane"><div class="st-gbar" style="width:' + Math.min(100, Math.max(2, g.m/max*100)) + '%" data-tip="' + stEsc(g.name + ' · ' + stHm(g.m)) + '"></div></div><span class="val">' + stHmS(g.m) + '</span></div>'; }).join('') +
      (rest.length ? '<button type="button" class="st-more" data-action="stats-genres">' + (stGenreOpen ? '<b>Show top 8 only</b>' : '<b>+' + rest.length + ' more genre' + (rest.length === 1 ? '' : 's') + '</b><span>' + stHmS(rest.reduce(function(a,g){ return a + g.m; }, 0)) + ' ›</span>') + '</button>' : '') +
      '</div></div>';
  }
  function stTopCard(st){
    return '<div class="st-card"><h3>Top titles</h3><p class="st-sub">By time watched</p><ul class="st-list">' + st.ranked.slice(0,5).map(function(t, i){
      var s = t.s;
      return '<li class="st-top" data-action="open-detail" data-show="' + s.id + '"><span class="st-rank">' + (i+1) + '</span>' + stPoster(s) + '<div class="st-li-main"><b>' + stEsc(s.title) + '</b><span><span class="st-dot" style="display:inline-block;background:' + statsCatColor(statsCatOf(s)) + ';margin-right:4px"></span>' +
        (s.type === 'movie' ? 'Movie' : t.eps + ' episode' + (t.eps === 1 ? '' : 's')) + (st.finished.indexOf(s.id) !== -1 ? ' · finished' : '') + '</span></div><span class="st-li-v">' + stHmS(t.mins) + '</span></li>';
    }).join('') + '</ul></div>';
  }
  function stHabitCard(st){
    var nat = Object.keys(st.byNat).map(function(k){ return [k, st.byNat[k]]; }).sort(function(a,b){ return b[1]-a[1]; });
    var natHtml = (nat.length && st.mins) ? '<p class="st-sub" style="margin:14px 0 6px;"><b style="color:var(--text)">Nationality</b></p><ul class="st-list">' + nat.map(function(x){ return '<li><div class="st-li-main"><b>' + stEsc(x[0]) + '</b></div><span class="st-li-v">' + stHmS(x[1]) + ' · ' + Math.round(x[1]/st.mins*100) + '%</span></li>'; }).join('') + '</ul>' : '';
    var logged = st.byDow.reduce(function(a,b){ return a+b; }, 0);
    if(!logged) return '<div class="st-card"><h3>Your habits</h3><p class="st-note" style="margin-top:4px">Day-of-week habits use episodes ticked from now on. Older ones only have an estimated air date.</p>' + natHtml + '</div>';
    var max = Math.max.apply(null, st.byDow), bi = st.byDow.indexOf(max);
    var hrs = Object.keys(st.byHour).map(function(k){ return [+k, st.byHour[k]]; }).sort(function(a,b){ return b[1]-a[1]; });
    var hourTxt = hrs.length ? ', usually around ' + (hrs[0][0] % 12 || 12) + (hrs[0][0] >= 12 ? ' PM' : ' AM') : '';
    var W = 300, H = 70, cw = W/7, svg = '<svg viewBox="0 0 ' + W + ' ' + (H+16) + '" width="100%">';
    st.byDow.forEach(function(v, i){
      var hh = H*(v/max), x = cw*i + cw/2 - 9;
      if(v) svg += '<path d="' + stRoundTop(x, H-hh, 18, hh, 4) + '" style="fill:var(--d' + WEEK_ORDER[i] + ');opacity:' + (i === bi ? 1 : .5) + '"/>';
      svg += '<rect x="' + (cw*i) + '" y="0" width="' + cw + '" height="' + H + '" fill="transparent" data-tip="' + ST_DOW[i] + ' · ' + stHm(v) + '"/><text x="' + (cw*i + cw/2) + '" y="' + (H+13) + '" font-size="10" text-anchor="middle" style="fill:var(--text-muted)" font-weight="' + (i === bi ? 800 : 500) + '">' + ST_DOW[i] + '</text>';
    });
    svg += '</svg>';
    return '<div class="st-card"><h3>Your habits</h3><p class="st-sub">You watch most on <b>' + ST_DOWL[bi] + '</b>' + hourTxt + (st.estMins ? ' (ticked episodes only)' : '') + '</p>' + svg + natHtml + '</div>';
  }

  /* ---------- layer outside #appBody: picker sheet, wrap player, tooltip ----------
     Kept out of appBody on purpose: a background sync or any render() replaces appBody's HTML,
     and that must never close or reset an open wrap or picker. */
  var stLayer = null, stStory = { i:0, cards:[], timer:null }, stPickYear = null, stPickMonth = null, stGenreOpen = false;
  function stEnsureLayer(){
    if(stLayer) return stLayer;
    stLayer = document.createElement('div'); stLayer.id = 'statsLayer';
    stLayer.innerHTML = '<div class="st-scrim" id="stScrim" data-action="stats-close-sheet"></div><div class="st-sheet" id="stSheet"></div><div class="st-story" id="stStory"></div><div class="st-scrim st-share-scrim" id="stShareScrim" data-action="share-close"></div><div class="st-sheet st-share" id="stShare"></div><div class="st-tip" id="stTip"></div>';
    document.body.appendChild(stLayer);
    return stLayer;
  }
  function stOpenSheet(h){ stEnsureLayer(); document.getElementById('stSheet').innerHTML = '<div class="st-grab"></div>' + h; document.getElementById('stSheet').classList.add('on'); document.getElementById('stScrim').classList.add('on'); }
  function stCloseSheet(){ if(!stLayer) return; document.getElementById('stSheet').classList.remove('on'); document.getElementById('stScrim').classList.remove('on'); }
  function stMinsIn(log, s, e){ return log.filter(function(x){ return x.ts >= s && x.ts < e; }).reduce(function(a,x){ return a + x.mins; }, 0); }
  function stOpenPicker(){
    var log = statsLog(); if(!log.length) return;
    var now = new Date(), ys = []; for(var y = log[0].ts.getFullYear(); y <= now.getFullYear(); y++) ys.push(y);
    var anchor = new Date(state.statsAnchor), h;
    if(state.statsMode === 'year'){
      h = '<h4>Pick a year</h4><div class="st-pick-grid">' + ys.map(function(y){ return '<button type="button" class="st-pill' + (y === anchor.getFullYear() ? ' on' : '') + '" data-action="stats-pick-y" data-value="' + y + '">' + y + '<small>' + stHm(stMinsIn(log, new Date(y,0,1), new Date(y+1,0,1))) + '</small></button>'; }).join('') + '</div>';
    } else {
      h = '<h4>Pick a ' + (state.statsMode === 'week' ? 'week' : 'month') + '</h4><div class="st-pick-years">' + ys.map(function(y){ return '<button type="button" class="st-pill' + (y === stPickYear ? ' on' : '') + '" data-action="stats-pick-year" data-value="' + y + '">' + y + '</button>'; }).join('') + '</div>';
      if(state.statsMode === 'month'){
        h += '<div class="st-pick-grid">' + ST_MON.map(function(m, i){ var s = new Date(stPickYear, i, 1), mm = stMinsIn(log, s, new Date(stPickYear, i+1, 1));
          return '<button type="button" class="st-pill' + (stPickYear === anchor.getFullYear() && i === anchor.getMonth() ? ' on' : '') + '" data-action="stats-pick-month" data-value="' + i + '"' + (s > now ? ' disabled' : '') + '>' + m + '<small>' + (mm ? stHm(mm).replace(/ \d+m$/, '') : '—') + '</small></button>'; }).join('') + '</div>';
      } else {
        var pm = stPickMonth != null ? stPickMonth : (stPickYear === anchor.getFullYear() ? anchor.getMonth() : 0);
        h += '<div class="st-pick-grid" style="margin-bottom:12px">' + ST_MON.map(function(m, i){ return '<button type="button" class="st-pill' + (i === pm ? ' on' : '') + '" data-action="stats-pick-wmonth" data-value="' + i + '"' + (new Date(stPickYear, i, 1) > now ? ' disabled' : '') + '>' + m + '</button>'; }).join('') + '</div><div class="st-weeks">';
        var s = stMonday(new Date(stPickYear, pm, 1)), cur = stMonday(anchor), monthEnd = new Date(stPickYear, pm+1, 1);
        while(s < monthEnd){ var e = stAddDays(s,7), sun = stAddDays(s,6), mm = stMinsIn(log, s, e);
          if(s <= now) h += '<button type="button" class="st-pill' + (s.getTime() === cur.getTime() ? ' on' : '') + '" data-action="stats-pick-week" data-value="' + s.getTime() + '"><span>Mon ' + s.getDate() + ' ' + ST_MON[s.getMonth()] + ' – Sun ' + sun.getDate() + ' ' + ST_MON[sun.getMonth()] + '</span><span>' + (mm ? stHm(mm) : '—') + '</span></button>';
          s = e; }
        h += '</div>';
      }
    }
    stOpenSheet(h);
  }

  // how many cards the wrap has, and roughly how long it plays (7 s a card)
  function stWrapLength(st){ var n = 5 + (st.genres.length ? 1 : 0) + kuWrapCards().length, secs = n*7; return n + ' cards · ' + (secs >= 55 ? 'about a minute' : 'about ' + Math.round(secs/5)*5 + ' seconds'); }
  function stWrapLabel(){ return state.statsMode === 'all' ? 'All-time' : statsShortLabel().charAt(0).toUpperCase() + statsShortLabel().slice(1); }
  function stWrapCards(st){
    var T = st.ranked, lab = stWrapLabel(), c = [];
    var tiles = ''; for(var k = 0; k < 40; k++) tiles += stPoster(T[k % T.length].s);
    c.push({ edge:'#0B1E28', html:'<div class="st-bgfill"><div class="st-mosaic">' + tiles + '</div><div class="st-shade"></div></div><div style="margin-top:auto"><div class="st-k">Your ' + stEsc(lab) + ' wrap</div><div class="st-big">' + stHm(st.mins) + '</div><div class="st-p">of watching, across ' + T.length + ' title' + (T.length === 1 ? '' : 's') + '.' + (st.estMins ? ' (≈' + stHm(st.estMins) + ' estimated)' : '') + '</div></div>' });
    c.push({ edge:'#1B2036', bg:'linear-gradient(160deg,#3C2F6B,#1B2036)', html:'<div class="st-k">By the numbers</div><div class="st-h">' + st.eps + ' episode' + (st.eps === 1 ? '' : 's') + (st.movies ? ', ' + st.movies + ' movie' + (st.movies > 1 ? 's' : '') : '') + '</div><div class="st-p">All ' + T.length + ' title' + (T.length === 1 ? '' : 's') + ' you watched, most-watched first.</div><div class="st-strip st-fit">' + T.slice(0,15).map(function(t){ return stPoster(t.s); }).join('') + '</div>' + (T.length > 15 ? '<p class="st-p" style="margin-top:8px">+' + (T.length-15) + ' more</p>' : '') });
    var top = T[0], ts = top.s;
    c.push({ edge:'#141414', html:'<div class="st-bgfill">' + (ts.posterImage ? '<div class="st-blurbg" style="background-image:url(' + imgUrl(ts.posterImage) + ')"></div>' : '<div class="st-blurbg" style="' + posterStyle(ts) + '"></div>') + '</div><div class="st-k">Your #1</div>' + stPoster(ts, '', 'width:56%;margin:12px auto 12px;border-radius:14px;').replace('class="st-pst"', 'class="st-pst st-fit"') +
      '<div class="st-h" style="text-align:center;font-size:24px;margin:0">' + stEsc(ts.title) + '</div><div class="st-p" style="text-align:center">' + stHm(top.mins) + (ts.type === 'movie' ? '' : ' · ' + top.eps + ' episode' + (top.eps === 1 ? '' : 's')) + '</div>' +
      (T.length > 1 ? '<div class="st-runners">' + T.slice(1,5).map(function(t, n){ return '<div>' + stPoster(t.s, '<span class="st-badge">#' + (n+2) + '</span>') + stHm(t.mins) + '</div>'; }).join('') + '</div>' : '') });
    if(st.genres.length) c.push({ edge:'#4A2F0A', bg:'linear-gradient(160deg,#A9762A,#4A2F0A)', html:'<div class="st-k">Your taste</div><div class="st-h">You\'re a ' + stEsc(st.genres[0].name) + (st.genres[1] ? ' &amp; ' + stEsc(st.genres[1].name) : '') + ' person</div>' +
      st.genres.slice(0,4).map(function(g){ return '<div class="st-gen"><div class="st-stack">' + g.ids.slice(0,3).map(function(id, n){ return stPoster(st.titles[id].s, '', 'left:' + (n*22) + 'px;transform:rotate(' + ((n-1)*6) + 'deg);z-index:' + (3-n) + ';'); }).join('') + '</div><div><b>' + stEsc(g.name) + '</b><span>' + stHm(g.m) + ' · ' + g.ids.length + ' title' + (g.ids.length === 1 ? '' : 's') + '</span></div></div>'; }).join('') });
    kuWrapCards().forEach(function(k){ c.push(k); });
    var F = st.finished, sh = F.slice(0,6), n = sh.length;
    c.push({ edge:'#0B3D38', bg:'linear-gradient(160deg,#16786F,#0B3D38)', html:'<div class="st-k">Finished</div><div class="st-h">' + (n ? 'You wrapped up ' + F.length + ' title' + (F.length === 1 ? '' : 's') : 'Nothing finished yet') + '</div>' +
      (n ? '<div class="st-fan st-fit st-fit-h">' + sh.map(function(id, k){ var a = (k - (n-1)/2) * (n > 4 ? 11 : 14); return stPoster(st.titles[id].s, '<span class="st-chk">✓</span>', 'transform:translateX(-50%) rotate(' + a + 'deg);z-index:' + k + ';'); }).join('') + '</div>' : '<p class="st-p">Keep going. Your next finale is coming.</p>') +
      (F.length > 6 ? '<p class="st-more">+' + (F.length-6) + ' more</p>' : '') + '<p class="st-p" style="text-align:center">' + sh.map(function(id){ return stEsc(st.titles[id].s.title); }).join(' · ') + '</p>' });
    var cnt = Math.min(9, T.length), use = cnt <= 6 ? cnt : (cnt >= 9 ? 9 : 6), cols = use <= 1 ? 1 : use <= 3 ? use : use === 4 ? 2 : 3;
    c.push({ edge:'#A9762A', bg:'linear-gradient(165deg,#1B2036,#3C2F6B 60%,#A9762A)', html:'<div class="st-k">' + stEsc(lab) + ' · TWatched</div><div class="st-h" style="margin-bottom:0">My ' + stEsc(lab) + ' in posters</div>' +
      '<div class="st-sgrid st-fit" style="grid-template-columns:repeat(' + cols + ',1fr);' + (use === 1 ? 'width:55%;margin-left:auto;margin-right:auto' : '') + '">' + T.slice(0, use).map(function(t, k){ return stPoster(t.s, k === 0 ? '<span class="st-badge">#1</span>' : ''); }).join('') + '</div>' +
      '<div class="st-stats4"><div><b>' + Math.round(st.mins/60) + 'h</b><span>watched</span></div><div><b>' + st.eps + '</b><span>episodes</span></div><div><b>' + st.finished.length + '</b><span>finished</span></div><div><b class="sm' + ((st.genres[0] ? st.genres[0].name : '').length > 8 ? ' st-wrap2' : '') + '">' + stEsc(st.genres[0] ? st.genres[0].name : '—') + '</b><span>top genre</span></div></div>' +
      '<div class="st-brand"><span>TWatched</span><span>' + stEsc(lab) + ' wrap</span></div>' });
    return c;
  }
  function stOpenStory(){
    var st = statsCompute(); if(!st.entries.length) return;
    stEnsureLayer(); stStory.cards = stWrapCards(st); stStory.i = 0; stStory.st = st; stStory.lab = stWrapLabel(); stShare.imgs = null;
    document.getElementById('stStory').classList.add('on'); document.documentElement.classList.add('st-story-open');
    stShowStory();
  }
  function stShowStory(){
    clearTimeout(stStory.timer);
    var c = stStory.cards[stStory.i];
    var host = document.getElementById('stStory');
    host.style.setProperty('--st-edge', c.edge || '#000');
    host.innerHTML = '<div class="st-scard" style="' + (c.bg ? 'background:' + c.bg : '') + '"><div class="st-sbars">' + stStory.cards.map(function(x, k){ return '<span class="' + (k < stStory.i ? 'done' : k === stStory.i ? 'cur' : '') + '"><i></i></span>'; }).join('') + '</div>' +
      '<button type="button" class="st-sx" data-action="story-close" aria-label="Close">' + icon('close') + '</button><div class="st-tapL" data-action="story-prev"></div><div class="st-tapR" data-action="story-next"></div>' + c.html +
      '<button type="button" class="st-sbtn" data-action="wrap-share">' + icon('share') + 'Share</button></div>';
    stFitCard();
    if(!stShare.open) stStory.timer = setTimeout(function(){ stStoryNav(1); }, 7000);
  }
  // Short screens: shrink the poster block of the current card (a little at a time) until
  // nothing reaches past the card's bottom padding, so no text is ever cut off.
  function stFitCard(){
    var card = document.querySelector('#stStory .st-scard'); if(!card) return;
    var fits = card.querySelectorAll('.st-fit'); if(!fits.length) return;
    function overflow(){
      var cr = card.getBoundingClientRect(), limit = cr.bottom - parseFloat(getComputedStyle(card).paddingBottom), worst = 0;
      Array.prototype.forEach.call(card.children, function(el){
        if(/st-bgfill|st-sbars|st-tapL|st-tapR|st-sx|st-sbtn/.test(el.className)) return;
        var b = el.getBoundingClientRect().bottom; if(b - limit > worst) worst = b - limit;
      });
      return worst;
    }
    for(var guard = 0; guard < 40 && overflow() > 0.5; guard++){
      Array.prototype.forEach.call(fits, function(el){
        if(el.classList.contains('st-fit-h')) el.style.height = Math.max(120, el.offsetHeight * 0.93) + 'px';
        else { el.style.width = Math.max(60, el.offsetWidth * 0.93) + 'px'; el.style.marginLeft = 'auto'; el.style.marginRight = 'auto'; }
      });
    }
  }
  window.addEventListener('resize', function(){ if(stLayer && document.getElementById('stStory').classList.contains('on')){ clearTimeout(stStory.timer); stShowStory(); } });
  function stStoryNav(d){ stStory.i += d; if(stStory.i < 0) stStory.i = 0; if(stStory.i >= stStory.cards.length){ stCloseStory(); return; } stShowStory(); }
  function stCloseStory(){ clearTimeout(stStory.timer); if(!stLayer) return; if(stShare.open){ stShare.open = false; stShare.busy++; document.getElementById('stShare').classList.remove('on'); document.getElementById('stShareScrim').classList.remove('on'); } var s = document.getElementById('stStory'); s.classList.remove('paused'); s.classList.remove('on'); s.innerHTML = ''; document.documentElement.classList.remove('st-story-open'); }

  /* ---------------- Share the wrap as a 1080×1920 story image ----------------
     Everything happens on the phone: the image is drawn on a canvas from the wrap's own numbers and
     posters, then handed to the iPhone share sheet (or saved). Nothing is uploaded, nothing is saved
     to the app's data. */
  var stShare = { look:(function(){ try { return localStorage.getItem('twatched_storylook') === 'full' ? 'full' : 'card'; } catch(e){ return 'card'; } })(), open:false, mode:'wrap', style:'grid', hours:true, file:null, imgs:null, busy:0, opt:{ rating:true, feel:true, prog:true, plat:true }, showId:null, ep:0, draft:null, img:null };
  function stShareOpen(){
    if(!stStory.st) return;
    stShare.mode = 'wrap';
    clearTimeout(stStory.timer);
    document.getElementById('stStory').classList.add('paused');
    stShare.open = true; stShare.file = null;
    var host = document.getElementById('stShare');
    host.innerHTML = '<div class="st-grab"></div><div class="st-share-head"><h4>Share to your story</h4><button type="button" class="st-share-x" data-action="share-close" aria-label="Close">' + icon('close') + '</button></div>' +
      '<p class="st-share-sub">' + stEsc(stStory.lab) + ' wrap · 1080 × 1920</p>' +
      '<div class="st-share-styles">' + [['grid','Poster grid'],['hero','#1 spotlight'],['sticker','Sticker']].map(function(s){
        return '<button type="button" class="' + (stShare.style === s[0] ? 'on' : '') + '" data-action="share-style" data-value="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div>' +
      '<div class="st-share-pv"><canvas id="stShareCv" width="1080" height="1920"></canvas></div>' +
      '<button type="button" class="st-share-toggle' + (stShare.hours ? ' on' : '') + '" data-action="share-hours" aria-pressed="' + stShare.hours + '"><span class="sw"><i></i></span>Show hours</button>' +
      '<div class="st-share-actions"><button type="button" data-action="share-save">Save image</button><button type="button" class="primary" data-action="share-go">Share…</button></div>' +
      '<p class="st-share-msg" id="stShareMsg"></p>';
    host.classList.add('on'); document.getElementById('stShareScrim').classList.add('on');
    stShareDraw();
  }
  function stShareClose(){
    if(!stShare.open) return;
    stShare.open = false;
    document.getElementById('stShare').classList.remove('on'); document.getElementById('stShareScrim').classList.remove('on');
    document.documentElement.classList.remove('st-share-open');
    if(stShare.mode !== 'wrap') return;
    var s = document.getElementById('stStory'); s.classList.remove('paused');
    if(s.classList.contains('on')) stShowStory();   // carry on from the same card
  }
  function stShareMsg(t){ var m = document.getElementById('stShareMsg'); if(m) m.textContent = t; }
  function stShareImages(){
    if(stShare.imgs) return Promise.resolve(stShare.imgs);
    var T = stStory.st.ranked.slice(0, 9), out = {};
    return Promise.all(T.map(function(t){
      return new Promise(function(res){
        if(!t.s.posterImage){ res(); return; }
        var im = new Image(); im.onload = function(){ out[t.s.id] = im; res(); }; im.onerror = function(){ res(); }; im.src = t.s.posterImage;
      });
    })).then(function(){ stShare.imgs = out; return out; });
  }
  function stShareFonts(){
    if(!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all(['600 80px Fraunces','800 30px Manrope','700 30px Manrope','600 30px Manrope'].map(function(f){ return document.fonts.load(f).catch(function(){}); })).catch(function(){});
  }
  function stShareDraw(){
    var token = ++stShare.busy; stShare.file = null;
    var btn = document.querySelector('#stShare [data-action="share-go"]'); if(btn) btn.disabled = true;
    stShareMsg('Preparing image…');
    var wrap = stShare.mode === 'wrap';
    Promise.all([wrap ? stShareImages() : stShowImage(), stShareFonts()]).then(function(r){
      if(token !== stShare.busy || !stShare.open) return;
      var cv = document.getElementById('stShareCv'); if(!cv) return;
      if(wrap) stShareRender(cv.getContext('2d'), r[0]); else if(stShare.mode === 'show' && stShare.view === 'review') stShareRenderReview(cv.getContext('2d'), r[0]); else stShareRenderShow(cv.getContext('2d'), r[0]);
      // Made ahead of time so that tapping Share… opens the share sheet straight away
      // (iPhone only allows it right after a tap, with no waiting in between).
      cv.toBlob(function(b){
        if(token !== stShare.busy || !b) return;
        var sh = wrap ? null : getShow(stShare.showId), slug = function(t){ return String(t || '').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''); };
        var name = wrap ? slug(stStory.lab) + '-wrap' : (slug(sh && sh.title) || 'show') + (stShare.mode === 'ep' ? '-ep' + stShare.ep : stShare.view === 'review' ? '-review' : '');
        try { stShare.file = new File([b], 'twatched-' + name + '.png', { type:'image/png' }); } catch(e){ stShare.file = b; }
        var bt = document.querySelector('#stShare [data-action="share-go"]'); if(bt) bt.disabled = false;
        stShareMsg('');
      }, 'image/png');
    });
  }
  // Blurred poster filling the whole 1080×1920 image. The blur is done on the pixels themselves (a quarter-size
  // copy, blurred three times), so the result is smooth on every phone. The old way, blowing up a 27×48 thumbnail,
  // showed big square blocks on iPhone, whose browser doesn't smooth that much enlargement.
  function stBoxBlur(px, w, h, r){
    var tmp = new Uint8ClampedArray(px.length), n = r*2 + 1, x, y, c, i, sum, a, b;
    for(y = 0; y < h; y++){ var row = y*w*4;
      for(c = 0; c < 4; c++){ sum = 0;
        for(i = -r; i <= r; i++) sum += px[row + Math.min(w-1, Math.max(0, i))*4 + c];
        for(x = 0; x < w; x++){ tmp[row + x*4 + c] = sum / n; a = Math.min(w-1, x + r + 1); b = Math.max(0, x - r); sum += px[row + a*4 + c] - px[row + b*4 + c]; } } }
    for(x = 0; x < w; x++){
      for(c = 0; c < 4; c++){ sum = 0;
        for(i = -r; i <= r; i++) sum += tmp[Math.min(h-1, Math.max(0, i))*w*4 + x*4 + c];
        for(y = 0; y < h; y++){ px[y*w*4 + x*4 + c] = sum / n; a = Math.min(h-1, y + r + 1); b = Math.max(0, y - r); sum += tmp[a*w*4 + x*4 + c] - tmp[b*w*4 + x*4 + c]; } } }
  }
  function stBlurBackdrop(ctx, im){
    var W = 270, H = 480, t = document.createElement('canvas'); t.width = W; t.height = H;
    var tc = t.getContext('2d'), k = Math.max(W/im.width, H/im.height);
    tc.imageSmoothingEnabled = true; tc.imageSmoothingQuality = 'high';
    tc.drawImage(im, (W-im.width*k)/2, (H-im.height*k)/2, im.width*k, im.height*k);
    try { var d = tc.getImageData(0, 0, W, H); for(var p = 0; p < 3; p++) stBoxBlur(d.data, W, H, 9); tc.putImageData(d, 0, 0); } catch(e){}
    // enlarge in two gentle steps (2× each) instead of one big jump
    var m = document.createElement('canvas'); m.width = W*2; m.height = H*2; var mc = m.getContext('2d');
    mc.imageSmoothingEnabled = true; mc.imageSmoothingQuality = 'high'; mc.drawImage(t, 0, 0, W*2, H*2);
    ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(m, 0, 0, 1080, 1920); ctx.restore();
  }
  function stRR(ctx,x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }
  function stFitFont(ctx, text, maxW, size, weight, family){
    var min = Math.max(20, Math.round(size*0.6));
    do { ctx.font = weight + ' ' + size + 'px ' + family; size -= 2; } while(ctx.measureText(text).width > maxW && size >= min);
  }
  function stClip(ctx, text, maxW){ if(ctx.measureText(text).width <= maxW) return text; while(text.length > 1 && ctx.measureText(text + '…').width > maxW) text = text.slice(0,-1); return text.replace(/\s+$/,'') + '…'; }
  function stSharePoster(ctx, imgs, s, x, y, w, h, r, shadow){
    ctx.save();
    if(shadow){ ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 36; ctx.shadowOffsetY = 14; stRR(ctx,x,y,w,h,r); ctx.fillStyle = '#222'; ctx.fill(); ctx.shadowColor = 'transparent'; }
    stRR(ctx,x,y,w,h,r); ctx.clip();
    var im = imgs[s.id];
    if(im){ var k = Math.max(w/im.width, h/im.height); ctx.drawImage(im, x+(w-im.width*k)/2, y+(h-im.height*k)/2, im.width*k, im.height*k); }
    else {
      var g = GRADIENTS[(s.posterIndex||0) % GRADIENTS.length], gr = ctx.createLinearGradient(x,y,x+w,y+h); gr.addColorStop(0,g[0]); gr.addColorStop(1,g[1]);
      ctx.fillStyle = gr; ctx.fillRect(x,y,w,h); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = 'italic 600 ' + Math.round(w*0.32) + 'px Fraunces, Georgia, serif'; ctx.fillText(initialOf(s), x+w/2, y+h/2); ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
    }
    ctx.restore();
  }
  function stShareBadge(ctx, txt, x, y){ ctx.save(); ctx.font = '800 30px Manrope, sans-serif'; var w = ctx.measureText(txt).width + 28; stRR(ctx,x,y,w,46,23); ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fill(); ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(txt, x+14, y+24); ctx.restore(); }
  function stShareRender(ctx, imgs){
    var st = stStory.st, T = st.ranked, lab = stStory.lab, hours = stShare.hours, LAB = lab.toUpperCase();
    var hrs = Math.round(st.mins/60) + 'h', genre = st.genres[0] ? st.genres[0].name : '—';
    ctx.clearRect(0,0,1080,1920); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    // Instagram covers roughly the top 250px and bottom 340px, so everything sits between those.
    if(stShare.style === 'grid'){
      var g = ctx.createLinearGradient(0,0,540,1920); g.addColorStop(0,'#1B2036'); g.addColorStop(.6,'#3C2F6B'); g.addColorStop(1,'#A9762A'); ctx.fillStyle = g; ctx.fillRect(0,0,1080,1920);
      ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.font = '800 30px Manrope, sans-serif'; ctx.fillText('MY ' + LAB + ' · TWATCHED', 60, 290);
      ctx.fillStyle = '#fff'; var ttl = 'My ' + (lab === 'All-time' ? 'all-time' : lab) + ' in posters'; stFitFont(ctx, ttl, 960, 76, '600', 'Fraunces, Georgia, serif'); ctx.fillText(stClip(ctx, ttl, 960), 60, 376);
      var n = Math.min(9, T.length), use = n <= 6 ? n : (n >= 9 ? 9 : 6), cols = use <= 1 ? 1 : use <= 3 ? use : use === 4 ? 2 : 3, rows = Math.ceil(use/cols);
      var gap = 22, areaH = 3*266 + 2*gap, cellH = (areaH - gap*(rows-1)) / rows, cellW = (960 - gap*(cols-1))/cols;
      if(rows < 3){ cellW = Math.min(cellW, cellH/1.5); cellH = cellW*1.5; }   // fewer titles: keep real poster shape
      var gridW = cols*cellW + (cols-1)*gap, x0 = 540 - gridW/2;
      var gridH = rows*cellH + (rows-1)*gap, y0 = 420 + (areaH - gridH)/2;
      for(var i = 0; i < use; i++){ var x = x0 + (i%cols)*(cellW+gap), y = y0 + Math.floor(i/cols)*(cellH+gap); stSharePoster(ctx, imgs, T[i].s, x, y, cellW, cellH, 22, true); if(i === 0) stShareBadge(ctx, '#1', x+16, y+16); }
      var items = [[hrs,'watched'],[String(st.eps),'episodes'],[String(st.finished.length),'finished'],[genre,'top genre']]; if(!hours) items.shift();
      var cy = 420 + areaH + 8, cw = (960 - 18*(items.length-1))/items.length;
      items.forEach(function(it, k){ var cx = 60 + k*(cw+18); stRR(ctx,cx,cy,cw,150,30); ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fill();
        ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; stFitFont(ctx, it[0], cw-24, it[0].length > 5 ? 44 : 56, '600', 'Fraunces, Georgia, serif'); ctx.fillText(stClip(ctx, it[0], cw-24), cx+cw/2, cy+78);
        ctx.font = '600 26px Manrope, sans-serif'; ctx.globalAlpha = .8; ctx.fillText(it[1], cx+cw/2, cy+120); ctx.globalAlpha = 1; ctx.textAlign = 'left'; });
      ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.font = '800 28px Manrope, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('TWATCHED · MY ' + LAB + ' WRAP', 540, 1565); ctx.textAlign = 'left';
    } else if(stShare.style === 'hero'){
      var top = T[0], im = imgs[top.s.id];
      ctx.fillStyle = '#141414'; ctx.fillRect(0,0,1080,1920);
      if(im) stBlurBackdrop(ctx, im);
      ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(0,0,1080,1920);
      ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.font = '800 30px Manrope, sans-serif'; ctx.fillText('MY #1 · ' + LAB, 540, 300);
      stSharePoster(ctx, imgs, top.s, 290, 340, 500, 750, 32, true);
      ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; stFitFont(ctx, top.s.title, 960, 66, '600', 'Fraunces, Georgia, serif'); ctx.fillText(stClip(ctx, top.s.title, 960), 540, 1180);
      var line = (hours ? stHm(top.mins) : '') + (top.s.type === 'movie' ? (hours ? '' : 'Movie') : ((hours ? ' · ' : '') + top.eps + ' episode' + (top.eps === 1 ? '' : 's')));
      ctx.font = '600 34px Manrope, sans-serif'; ctx.globalAlpha = .85; ctx.fillText(line, 540, 1236); ctx.globalAlpha = 1;
      var R = T.slice(1,5), w = 170, h2 = 255, rx = 540 - (R.length*w + (R.length-1)*24)/2;
      R.forEach(function(t, i){ var x = rx + i*(w+24); stSharePoster(ctx, imgs, t.s, x, 1280, w, h2, 18, true); stShareBadge(ctx, '#' + (i+2), x+10, 1290); });
      ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.font = '800 26px Manrope, sans-serif';
      ctx.fillText('TWATCHED' + (hours ? ' · ' + hrs : '') + ' · ' + st.eps + ' EPISODES', 540, R.length ? 1578 : 1320); ctx.textAlign = 'left';
    } else {
      var g2 = ctx.createLinearGradient(0,0,0,1920); g2.addColorStop(0,'#E86A8E'); g2.addColorStop(1,'#3C2F6B'); ctx.fillStyle = g2; ctx.fillRect(0,0,1080,1920);
      var F = T.slice(0,4), sw = (680-24)/2, dy = (2 - Math.ceil(F.length/2)) * (sw+24), up = dy/2;
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 60; ctx.shadowOffsetY = 24; stRR(ctx,150,330+up,780,1140-dy,48); ctx.fillStyle = '#FBF8F2'; ctx.fill(); ctx.restore();
      ctx.fillStyle = '#6B6F87'; ctx.font = '800 26px Manrope, sans-serif'; ctx.fillText('MY ' + LAB + ' WRAP', 200, 410+up);
      var head = F.length === 1 ? 'My #1' : 'Top ' + F.length; ctx.fillStyle = '#1B2036'; stFitFont(ctx, head, 680, 60, '600', 'Fraunces, Georgia, serif'); ctx.fillText(stClip(ctx, head, 680), 200, 480+up);
      F.forEach(function(t, j){ var x = 200 + (j%2)*(sw+24) + (F.length === 1 ? (sw+24)/2 : 0), y = 520 + up + Math.floor(j/2)*(sw+24); stSharePoster(ctx, imgs, t.s, x, y, sw, sw, 24, false); stShareBadge(ctx, '#' + (j+1), x+12, y+12); });
      var it2 = [[hrs,'watched'],[String(st.eps),'episodes'],[genre,'top genre']]; if(!hours) it2.shift();
      var cw2 = (680 - 20*(it2.length-1))/it2.length;
      it2.forEach(function(it, i){ var x = 200 + i*(cw2+20); ctx.fillStyle = '#1B2036'; ctx.textAlign = 'center'; stFitFont(ctx, it[0], cw2-10, it[0].length > 5 ? 38 : 50, '600', 'Fraunces, Georgia, serif'); ctx.fillText(stClip(ctx, it[0], cw2-10), x+cw2/2, 1300-up); ctx.font = '600 24px Manrope, sans-serif'; ctx.fillStyle = '#6B6F87'; ctx.fillText(it[1], x+cw2/2, 1342-up); });
      ctx.textAlign = 'center'; ctx.fillStyle = '#A9762A'; ctx.font = '800 24px Manrope, sans-serif'; ctx.fillText('TWATCHED', 540, 1420-up); ctx.textAlign = 'left';
    }
  }

  /* ---------------- Share a series or one episode as a story image ----------------
     Same sheet and same "made ahead, handed to the share sheet on tap" flow as the wrap.
     The picture is look A: the poster on a soft blur of itself. Nothing is saved to the app's data. */
  var ST_DAY = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  function stShareOpenShow(showId, ep, draft, keep){
    var show = getShow(showId); if(!show) return;
    stEnsureLayer();
    if(!keep || !stShare.rv || stShare.rv.showId !== showId) stRvReset(show);
    var review = !ep && stShare.view === 'review';
    stShare.mode = ep ? 'ep' : 'show'; stShare.showId = showId; stShare.ep = ep || 0; stShare.draft = draft || null;
    var canStop = !ep && isDropped(show); stShare.opt.drop = canStop;   // v2.20: on by default for a dropped series
    stShare.open = true; stShare.file = null; if(!keep) stShare.img = null;
    document.documentElement.classList.add('st-share-open');
    var host = document.getElementById('stShare');
    host.innerHTML = '<div class="st-grab"></div><div class="st-share-head"><h4>Share to your story</h4><button type="button" class="st-share-x" data-action="share-close" aria-label="Close">' + icon('close') + '</button></div>' +
      '<p class="st-share-sub">' + (ep ? 'Episode ' + ep + ' · ' : '') + stEsc(show.title) + '</p>' +
      (ep ? '' : '<div class="st-share-styles st-share-views">' + [['story','Story'],['review','Review']].map(function(v){ return '<button type="button" class="' + ((review ? 'review' : 'story') === v[0] ? 'on' : '') + '" data-action="share-view" data-value="' + v[0] + '">' + v[1] + '</button>'; }).join('') + '</div>') +
      '<div class="st-share-pv"><canvas id="stShareCv" width="1080" height="1920"></canvas></div>' +
      (review ? '' : '<div class="st-share-styles st-share-look" role="group" aria-label="Poster size">' + [['card','Card'],['full','Full screen']].map(function(v){ return '<button type="button" class="' + (stShare.look === v[0] ? 'on' : '') + '" data-action="share-look" data-value="' + v[0] + '" aria-pressed="' + (stShare.look === v[0]) + '">' + v[1] + '</button>'; }).join('') + '</div>') +
      (review ? stRvFieldsHtml(show) : '<div class="st-share-opts">' + [['rating','Rating'],['feel','Feelings'],['prog','Progress &amp; time']].concat(canStop ? [['drop','Show that I stopped watching']] : [], ep && show.platform ? [['plat','Platform tag (' + stEsc(show.platform) + ')']] : []).map(function(o){
        return '<button type="button" class="st-share-toggle' + (stShare.opt[o[0]] ? ' on' : '') + '" data-action="share-opt" data-value="' + o[0] + '" aria-pressed="' + stShare.opt[o[0]] + '"><span class="sw"><i></i></span>' + o[1] + '</button>'; }).join('') + '</div>' + (stShare.look === 'full' ? '' : '<div class="st-rv st-pic2">' + stPic2Html() + '</div>')) +
      '<div class="st-share-actions"><button type="button" data-action="share-save">Save image</button><button type="button" class="primary" data-action="share-go">Share…</button></div>' +
      '<p class="st-share-msg" id="stShareMsg"></p>';
    host.classList.add('on'); document.getElementById('stShareScrim').classList.add('on');
    stShareDraw();
  }
  function stShowImage(){
    if(stShare.img) return Promise.resolve(stShare.img);
    var show = getShow(stShare.showId);
    return new Promise(function(res){
      if(!show || !show.posterImage){ res(null); return; }
      var im = new Image(); im.onload = function(){ stShare.img = im; res(im); }; im.onerror = function(){ res(null); }; im.src = show.posterImage;
    });
  }
  function stShortDate(d){ return ST_DAY[d.getDay()] + ' ' + d.getDate() + ' ' + ST_MON[d.getMonth()]; }
  function stEpDate(show, ep){
    var ts = show.watchLog && show.watchLog[String(ep)];
    if(!ts && show.aired) return airedYearOf(show) ? 'Aired ' + airedYearOf(show) : '';
    var d = ts ? new Date(ts) : computeEpisodeDate(show, ep);
    return d && !isNaN(d.getTime()) ? stShortDate(d) : '';
  }
  // the poster as it is cropped in the app's grid tiles (object-fit:cover + object-position + zoom)
  function stCropPoster(ctx, show, im, x, y, w, h, r){
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16; stRR(ctx,x,y,w,h,r); ctx.fillStyle = '#222'; ctx.fill(); ctx.shadowColor = 'transparent';
    stRR(ctx,x,y,w,h,r); ctx.clip();
    if(im){
      var c = (show.posterCrops && show.posterCrops.grid) || { x:50, y:50, zoom:100 }, px = c.x/100, py = c.y/100, z = (c.zoom || 100)/100;
      var k = Math.max(w/im.width, h/im.height), dw = im.width*k, dh = im.height*k, dx = x + (w-dw)*px, dy = y + (h-dh)*py, ox = x + w*px, oy = y + h*py;
      ctx.drawImage(im, ox + (dx-ox)*z, oy + (dy-oy)*z, dw*z, dh*z);
    } else {
      var g = GRADIENTS[(show.posterIndex||0) % GRADIENTS.length], gr = ctx.createLinearGradient(x,y,x+w,y+h); gr.addColorStop(0,g[0]); gr.addColorStop(1,g[1]);
      ctx.fillStyle = gr; ctx.fillRect(x,y,w,h); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = '600 ' + Math.round(w*0.36) + 'px Fraunces, Georgia, serif'; ctx.fillText(initialOf(show), x+w/2, y+h/2); ctx.textBaseline = 'alphabetic';
    }
    ctx.restore();
  }
  function stSpaced(ctx, px){ if(ctx.letterSpacing !== undefined) ctx.letterSpacing = px + 'px'; }
  function stStars(ctx, v, cx, y, sz, align){
    var gap = sz*0.14, w = 10*sz + 9*gap, x = align === 'left' ? cx : cx - w/2;
    ctx.save(); ctx.font = sz + 'px Arial, sans-serif'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    for(var i = 0; i < 10; i++){ var sx = x + i*(sz+gap); ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillText('★', sx, y);
      var f = Math.max(0, Math.min(1, v - i)), part = f >= .75 ? 1 : f >= .25 ? .5 : 0;
      if(part){ ctx.save(); ctx.beginPath(); ctx.rect(sx, y - sz, sz*part, sz*2); ctx.clip(); ctx.fillStyle = '#F2B544'; ctx.fillText('★', sx, y); ctx.restore(); } }
    ctx.restore(); return w;
  }
  function stChips(ctx, items, y){
    var h = 66, pad = 28, gap = 14, F = '700 30px Manrope, "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
    ctx.font = F; var ws = items.map(function(t){ return ctx.measureText(t).width + pad*2; }), keep = [], tot = 0;
    for(var i = 0; i < ws.length; i++){ var add = ws[i] + (keep.length ? gap : 0); if(tot + add > 940) break; tot += add; keep.push(i); }
    var x = 540 - tot/2;
    keep.forEach(function(i){ stRR(ctx, x, y, ws[i], h, h/2); ctx.fillStyle = 'rgba(255,255,255,.16)'; ctx.fill();
      ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = F; ctx.fillText(items[i], x + pad, y + h/2 + 1); x += ws[i] + gap; });
    ctx.textBaseline = 'alphabetic';
  }
  function stShareRenderShow(ctx, im){
    var show = getShow(stShare.showId); if(!show) return;
    if(stShare.mode === 'ep' && stShare.ep && stShare.look === 'full') return stShareRenderEpFull(ctx, im);
    var o = stShare.opt, movie = show.type === 'movie', ep = stShare.mode === 'ep' ? stShare.ep : 0, total = show.totalEpisodes || 0;
    ctx.clearRect(0,0,1080,1920); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    // soft blurred backdrop of the poster
    ctx.fillStyle = '#141414'; ctx.fillRect(0,0,1080,1920);
    if(im) stBlurBackdrop(ctx, im);
    else { var g0 = GRADIENTS[(show.posterIndex||0) % GRADIENTS.length], bg = ctx.createLinearGradient(0,0,1080,1920); bg.addColorStop(0,g0[0]); bg.addColorStop(1,g0[1]); ctx.fillStyle = bg; ctx.fillRect(0,0,1080,1920); }
    ctx.fillStyle = 'rgba(0,0,0,.48)'; ctx.fillRect(0,0,1080,1920);
    var sh = ctx.createLinearGradient(0,1000,0,1920); sh.addColorStop(0,'rgba(0,0,0,0)'); sh.addColorStop(1,'rgba(0,0,0,.55)'); ctx.fillStyle = sh; ctx.fillRect(0,1000,1080,920);
    // Content starts below Instagram's top bar (y 250); the app name sits at the very bottom.
    var stopped = !ep && !movie && o.drop && isDropped(show);
    var kick = ep ? 'Just watched' : movie ? 'Movie night' : stopped ? 'Stopped watching' : show.watched >= total ? 'Finished' : show.watched > 0 ? 'Now watching' : 'On my list';
    // v2.30: the poster as big as the space allows. Text below it is measured first, so turning on
    // Rating / Feelings / Progress makes the poster smaller instead of pushing text off the bottom.
    var pic2 = stShare.rv && stShare.rv.showId === show.id ? stShare.rv.pic2 : null, full = stShare.look === 'full';
    if(full) pic2 = null;   // Full screen uses the poster only
    var _er = ep ? (stShare.draft || epRating(show, ep) || {}) : null;
    var _sub = ep ? [stEpDate(show, ep), o.prog && total ? ep + ' of ' + total : ''].filter(Boolean).join(' · ') : [show.seasonLabel, show.originalTitle || (movie && show.releaseYear ? String(show.releaseYear) : '')].filter(Boolean).join(' · ');
    var _score = ep ? (_er.r || 0) : movie ? (show.rating || 0) : (show.seriesRating || epAverage(show));
    var _feels = ep ? (_er.e || []) : (movie ? [] : feelingCounts(show).slice(0,3));
    var need = 90 + (_sub ? 52 : 0) + (o.rating && _score ? 88 : 0) + (o.feel && _feels.length ? 108 : 0);
    if(stopped && total) need += 120 + (dropReasonText(show) ? 64 : 0);
    else if(o.prog){ if(movie) need += 70; else if(total) need += 70 + (ep ? 0 : 44); }
    var PH, pw1, px0, pTop, pBot, pRight, kickY = 300;
    if(full){
      // poster across the whole top of the story, fading into the dark below
      var FB = 1320; pTop = 335; px0 = 40; pw1 = 1000; PH = FB; pBot = FB - 80; pRight = 1024;
      ctx.save(); stCropPoster(ctx, show, im, -20, -20, 1120, FB + 20, 0); ctx.restore();
      var fd = ctx.createLinearGradient(0, FB - 560, 0, FB); fd.addColorStop(0, 'rgba(14,14,18,0)'); fd.addColorStop(1, 'rgba(14,14,18,1)'); ctx.fillStyle = fd; ctx.fillRect(0, FB - 560, 1080, 562);
      ctx.fillStyle = 'rgba(14,14,18,1)'; ctx.fillRect(0, FB, 1080, 1920 - FB);
      var tp = ctx.createLinearGradient(0, 0, 0, 420); tp.addColorStop(0, 'rgba(0,0,0,.55)'); tp.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = tp; ctx.fillRect(0, 0, 1080, 420);
    } else if(pic2){
      // two pictures side by side, the same size, across the full width
      pTop = 335; PH = Math.min(1180, 1790 - pTop - need - 40); pw1 = Math.round(PH * 2/3);
      if(pw1 * 2 + 20 > 1040){ PH = Math.round(PH * 1040 / (pw1 * 2 + 20)); pw1 = Math.round(PH * 2/3); }
      px0 = Math.round(540 - (pw1 * 2 + 20) / 2); pBot = pTop + PH; pRight = px0 + pw1 * 2 + 20;
      stCropPoster(ctx, show, im, px0, pTop, pw1, PH, 30);
      stRvImage(ctx, pic2, px0 + pw1 + 20, pTop, pw1, PH, 30);
    } else {
      // one picture: starts higher and stops earlier, leaving room at the bottom for your own text in Instagram
      kickY = 215; pTop = 250; PH = Math.max(560, Math.min(1080, 1560 - pTop - need)); pw1 = Math.round(PH * 2/3);
      px0 = Math.round(540 - pw1 / 2); pBot = pTop + PH; pRight = px0 + pw1;
      stCropPoster(ctx, show, im, px0, pTop, pw1, PH, 30);
    }
    ctx.textAlign = 'center'; ctx.fillStyle = full ? '#fff' : 'rgba(255,255,255,.85)'; ctx.font = '800 28px Manrope, sans-serif'; stSpaced(ctx, 4); ctx.fillText(kick.toUpperCase(), 540, kickY); stSpaced(ctx, 0);
    if(ep){ // corner tag
      var tag = 'EPISODE ' + ep; ctx.font = '800 26px Manrope, sans-serif'; stSpaced(ctx, 3); var tw = ctx.measureText(tag).width + 44;
      stRR(ctx, px0 + 20, pTop + 20, tw, 56, 28); ctx.fillStyle = 'rgba(15,17,28,.72)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.fillText(tag, px0 + 42, pTop + 58); stSpaced(ctx, 0); ctx.textAlign = 'center';
      if(o.plat && show.platform) stPlatSticker(ctx, show.platform, pRight + 16, pBot - 10, 32);
    }
    var y = pBot + 90; ctx.fillStyle = '#fff'; stFitFont(ctx, show.title, 940, 64, '600', 'Fraunces, Georgia, serif'); ctx.fillText(stClip(ctx, show.title, 940), 540, y);
    var sub;
    if(ep){ sub = [stEpDate(show, ep), o.prog && total ? ep + ' of ' + total : ''].filter(Boolean).join(' · '); }
    else sub = [show.seasonLabel, show.originalTitle || (movie && show.releaseYear ? String(show.releaseYear) : '')].filter(Boolean).join(' · ');
    if(sub){ y += 52; ctx.globalAlpha = .78; stFitFont(ctx, sub, 900, 32, '600', 'Manrope, sans-serif'); ctx.fillText(stClip(ctx, sub, 900), 540, y); ctx.globalAlpha = 1; }
    var er = ep ? (stShare.draft || epRating(show, ep) || {}) : null;
    var score = ep ? (er.r || 0) : movie ? (show.rating || 0) : (show.seriesRating || epAverage(show));
    if(o.rating && score){
      y += 78;
      var txt = fmt10(score); ctx.font = '600 50px Fraunces, Georgia, serif'; var tw = ctx.measureText(txt).width, sw = 10*44 + 9*44*0.14, x0 = 540 - (sw + 24 + tw)/2;
      stStars(ctx, score, x0, y, 44, 'left');
      ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.fillText(txt, x0 + sw + 24, y + 18); ctx.textAlign = 'center';
      y += 10;
    }
    var feels = ep ? (er.e || []) : (movie ? [] : feelingCounts(show).slice(0,3).map(function(c){ return c[0] + ' ×' + c[1]; }));
    if(o.feel && feels.length){ y += 42; stChips(ctx, feels, y); y += 66; }
    if(stopped && total) y = stShareStopped(ctx, show, y, o.prog);
    else if(o.prog){
      ctx.textAlign = 'center';
      if(movie){ var ml = [show.runtimeMinutes ? stHm(+show.runtimeMinutes) : '', show.watchedDate ? 'watched ' + stShortDate(new Date(show.watchedDate + 'T12:00:00')) : ''].filter(Boolean).join(' · ');
        if(ml){ y += 70; ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.font = '700 32px Manrope, sans-serif'; ctx.fillText(ml, 540, y); } }
      else if(total){
        y += 56; var bw = 560, bx = 540 - bw/2, p = Math.min(1, (ep || show.watched) / total);
        stRR(ctx, bx, y, bw, 14, 7); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fill(); if(p > 0){ stRR(ctx, bx, y, Math.max(14, bw*p), 14, 7); ctx.fillStyle = '#F2B544'; ctx.fill(); } y += 14;
        if(!ep){ var mins = show.watched * (+show.episodeMinutes || 0);
          y += 44; ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.font = '700 30px Manrope, sans-serif'; ctx.fillText(show.watched + ' of ' + total + ' episodes' + (mins ? ' · ' + stHm(mins) : ''), 540, y); }
      }
    }
    // Always centred: the feelings chips leave the alignment on "left", and with Progress & time switched off
    // nothing after them set it back, so the name slid to the right.
    ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.font = '800 26px Manrope, sans-serif'; stSpaced(ctx, 6); ctx.fillText('TWATCHED', 540, 1856); stSpaced(ctx, 0);
    ctx.textAlign = 'left';
  }
  // v2.32: an episode shared in Full screen. Nothing on top of the poster's faces; one tidy block under it:
  // "JUST WATCHED · EPISODE 8", the title, date · platform, then rating, feelings and progress if they are on.
  // The block starts at the same height every time, leaving the bottom free for your own text in Instagram.
  function stShareRenderEpFull(ctx, im){
    var show = getShow(stShare.showId), o = stShare.opt, ep = stShare.ep, total = show.totalEpisodes || 0;
    var er = stShare.draft || epRating(show, ep) || {}, score = er.r || 0, feels = er.e || [];
    var date = stEpDate(show, ep), plat = o.plat && show.platform ? show.platform : '', GOLD = '#F2B544';
    ctx.clearRect(0, 0, 1080, 1920); ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#0e0e12'; ctx.fillRect(0, 0, 1080, 1920);
    var y = 1262;
    stCropPoster(ctx, show, im, 0, 0, 1080, 1620, 0);
    var tp = ctx.createLinearGradient(0, 0, 0, 380); tp.addColorStop(0, 'rgba(0,0,0,.5)'); tp.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = tp; ctx.fillRect(0, 0, 1080, 380);
    var fd = ctx.createLinearGradient(0, y - 440, 0, y - 30); fd.addColorStop(0, 'rgba(14,14,18,0)'); fd.addColorStop(1, 'rgba(14,14,18,1)'); ctx.fillStyle = fd; ctx.fillRect(0, y - 440, 1080, 412);
    ctx.fillStyle = '#0e0e12'; ctx.fillRect(0, y - 30, 1080, 1950 - y);
    ctx.textAlign = 'center';
    ctx.fillStyle = GOLD; ctx.font = '800 30px Manrope, sans-serif'; stSpaced(ctx, 5); ctx.fillText('JUST WATCHED  ·  EPISODE ' + ep, 540, y); stSpaced(ctx, 0);
    y += 92; ctx.fillStyle = '#fff'; stFitFont(ctx, show.title, 940, 70, '600', 'Fraunces, Georgia, serif'); ctx.fillText(stClip(ctx, show.title, 940), 540, y);
    var sub = [date, plat].filter(Boolean).join('  ·  ');
    if(sub){ y += 56; ctx.globalAlpha = .8; ctx.fillStyle = '#fff'; stFitFont(ctx, sub, 900, 32, '600', 'Manrope, sans-serif'); ctx.fillText(stClip(ctx, sub, 900), 540, y); ctx.globalAlpha = 1; }
    if(o.rating && score){
      y += 84; var txt = fmt10(score); ctx.font = '600 49px Fraunces, Georgia, serif'; var tw = ctx.measureText(txt).width, sw = 10*44 + 9*44*0.14, x0 = 540 - (sw + 22 + tw)/2;
      stStars(ctx, score, x0, y, 44, 'left'); ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.fillText(txt, x0 + sw + 22, y + 18); ctx.textAlign = 'center';
      y += 10;
    }
    if(o.feel && feels.length){ y += 52; stChips(ctx, feels, y); y += 64; ctx.textAlign = 'center'; }
    if(o.prog && total){
      y += 54; var bw = 400, bx = 300, p = Math.min(1, ep / total);
      stRR(ctx, bx, y, bw, 12, 6); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fill();
      stRR(ctx, bx, y, Math.max(12, bw * p), 12, 6); ctx.fillStyle = GOLD; ctx.fill();
      ctx.textAlign = 'left'; ctx.font = '800 28px Manrope, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillText(ep + ' / ' + total, bx + bw + 24, y + 14);
    }
    ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.font = '800 26px Manrope, sans-serif'; stSpaced(ctx, 6); ctx.fillText('TWATCHED', 540, 1856); stSpaced(ctx, 0);
    ctx.textAlign = 'left';
  }
  // v2.20: the progress bar ends where you stopped, with a ✕, then "Stopped at Episode 6 of 12" and your reason
  function stShareStopped(ctx, show, y, withTime){
    var total = show.totalEpisodes, w = show.watched, bw = 560, bx = 540 - bw/2, p = Math.min(1, w / total), mx = bx + bw*p;
    y += 56; ctx.textAlign = 'center';
    stRR(ctx, bx, y, bw, 14, 7); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fill();
    if(p > 0){ stRR(ctx, bx, y, Math.max(14, bw*p), 14, 7); ctx.fillStyle = '#FF8A75'; ctx.fill(); }
    ctx.beginPath(); ctx.arc(mx, y + 7, 24, 0, Math.PI*2); ctx.fillStyle = '#FF6B57'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.stroke();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(mx - 8, y - 1); ctx.lineTo(mx + 8, y + 15); ctx.moveTo(mx + 8, y - 1); ctx.lineTo(mx - 8, y + 15); ctx.stroke(); ctx.lineCap = 'butt';
    y += 14 + 50;
    var mins = withTime ? w * (+show.episodeMinutes || 0) : 0;
    var line = (w > 0 ? 'Stopped at Episode ' + w + ' of ' + total : 'Stopped before Episode 1') + (mins ? ' · ' + stHm(mins) : '');
    var why = dropReasonText(show);
    ctx.font = '700 30px Manrope, sans-serif'; var lw = ctx.measureText(line).width, pw = 0;
    if(why){ ctx.font = '800 28px Manrope, sans-serif'; pw = ctx.measureText(why).width + 44; }
    var gap = why ? 22 : 0, tw = lw + gap + pw;
    if(tw <= 940){
      var x0 = 540 - tw/2; ctx.textAlign = 'left'; ctx.fillStyle = 'rgba(255,255,255,.88)'; ctx.font = '700 30px Manrope, sans-serif'; ctx.fillText(line, x0, y);
      if(why){ var px = x0 + lw + gap; stRR(ctx, px, y - 38, pw, 54, 27); ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.font = '800 28px Manrope, sans-serif'; ctx.fillText(why, px + 22, y); }
      ctx.textAlign = 'center';
    } else {
      ctx.fillStyle = 'rgba(255,255,255,.88)'; ctx.font = '700 30px Manrope, sans-serif'; ctx.fillText(stClip(ctx, line, 940), 540, y);
      if(why){ y += 64; ctx.font = '800 28px Manrope, sans-serif'; stRR(ctx, 540 - pw/2, y - 38, pw, 54, 27); ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(why, 540, y); }
    }
    return y;
  }
  /* ---- v2.21: the "Review" style for a series or movie — poster, title, a big empty panel for the text you
     write in Instagram, and your score at the bottom. The 2nd picture lives only in this sheet. ---- */
  var ST_PLAT = { 'Netflix':['#000000','#E50914'], 'Disney+':['#0B2A7A','#FFFFFF'], 'Prime Video':['#1A98FF','#FFFFFF'], 'HBO Max':['#000000','#FFFFFF'], 'Max':['#000000','#FFFFFF'], 'VIU':['#F6C600','#000000'], 'Viu':['#F6C600','#000000'], 'iQIYI':['#00CC36','#FFFFFF'], 'WeTV':['#FF6A00','#FFFFFF'], 'YouTube':['#FF0000','#FFFFFF'], 'Apple TV+':['#000000','#FFFFFF'], 'TrueID':['#E4002B','#FFFFFF'], 'TVING':['#FF153C','#FFFFFF'], 'Coupang Play':['#1A1A1A','#FFFFFF'] };
  function stRvDefaultScore(show){
    if(show.type === 'movie') return show.rating ? show.rating + '/10' : '';
    if(show.seriesRating) return show.seriesRating + '/10';
    var a = epAverage(show); return a ? fmt10(a) : '';
  }
  function stRvYear(show){ var y = show.type === 'movie' ? show.releaseYear : show.aired ? airedYearOf(show) : (show.firstAirDate || '').slice(0, 4); return y ? String(y) : ''; }
  function stRvReset(show){ stShare.rv = { showId:show.id, score:stRvDefaultScore(show), line:'', plat:true, light:false, pic2:null }; }
  function stRvFieldsHtml(show){
    var rv = stShare.rv;
    return '<div class="st-rv">' +
      '<label class="st-rv-l" for="stRvScore">Score</label><input type="text" id="stRvScore" class="st-rv-in" value="' + stEsc(rv.score) + '" placeholder="e.g. 8/10" maxlength="24" autocomplete="off">' +
      '<p class="st-rv-hint">From your rating. Type anything, e.g. 8.5/10 or ∞/10. Empty = no score.</p>' +
      '<label class="st-rv-l" for="stRvLine">One-liner <span>(optional)</span></label><input type="text" id="stRvLine" class="st-rv-in" value="' + stEsc(rv.line) + '" placeholder="e.g. ยอมรับตรงๆเลย" maxlength="60" autocomplete="off">' +
      '<div class="st-share-opts st-rv-opts">' +
        (show.platform ? '<button type="button" class="st-share-toggle' + (rv.plat ? ' on' : '') + '" data-action="share-rv-opt" data-value="plat" aria-pressed="' + rv.plat + '"><span class="sw"><i></i></span>Platform tag (' + stEsc(show.platform) + ')</button>' : '') +
        '<button type="button" class="st-share-toggle' + (rv.light ? ' on' : '') + '" data-action="share-rv-opt" data-value="light" aria-pressed="' + rv.light + '"><span class="sw"><i></i></span>Light background</button>' +
      '</div>' +
      stPic2Html() + '</div>';
  }
  function stPic2Html(){
    return stShare.rv && stShare.rv.pic2 ? '<div class="st-rv-pic"><span>2nd picture added</span><button type="button" data-action="share-rv-pic-x">Remove</button></div>'
      : '<label class="st-rv-add">＋ Add a 2nd picture from Photos<input type="file" id="stRvPic" accept="image/*" hidden></label>';
  }
  function stShareReopen(){ stShareOpenShow(stShare.showId, stShare.mode === 'ep' ? stShare.ep : 0, stShare.draft, true); }
  var stRvTimer = null;
  document.addEventListener('input', function(e){
    if(!stShare.open || !stShare.rv || (e.target.id !== 'stRvScore' && e.target.id !== 'stRvLine')) return;
    stShare.rv[e.target.id === 'stRvScore' ? 'score' : 'line'] = e.target.value;
    stShare.file = null; var b = document.querySelector('#stShare [data-action="share-go"]'); if(b) b.disabled = true;
    clearTimeout(stRvTimer); stRvTimer = setTimeout(stShareDraw, 350);
  });
  document.addEventListener('change', function(e){
    if(e.target.id !== 'stRvPic' || !e.target.files || !e.target.files[0] || !stShare.rv) return;
    var fr = new FileReader();
    fr.onload = function(){ var im = new Image(); im.onload = function(){ if(!stShare.open) return; stShare.rv.pic2 = im; stShareReopen(); }; im.src = fr.result; };
    fr.readAsDataURL(e.target.files[0]);
  });
  // is the poster light overall? (decides dark or light text when "Light background" is off)
  function stRvIsLight(im){
    if(!im) return false;
    try { var c = document.createElement('canvas'); c.width = 12; c.height = 18; var x = c.getContext('2d'); x.drawImage(im, 0, 0, 12, 18);
      var d = x.getImageData(0, 0, 12, 18).data, s = 0; for(var i = 0; i < d.length; i += 4) s += (0.2126*d[i] + 0.7152*d[i+1] + 0.0722*d[i+2]) / 255;
      return s / (d.length / 4) > 0.6; } catch(e){ return false; }
  }
  function stRvImage(ctx, im, x, y, w, h, r){
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 36; ctx.shadowOffsetY = 14; stRR(ctx, x, y, w, h, r); ctx.fillStyle = '#222'; ctx.fill(); ctx.shadowColor = 'transparent';
    stRR(ctx, x, y, w, h, r); ctx.clip();
    var k = Math.max(w/im.width, h/im.height), dw = im.width*k, dh = im.height*k; ctx.drawImage(im, x + (w-dw)/2, y + (h-dh)/2, dw, dh); ctx.restore();
  }
  // tilted platform tag in its brand colours; (rightX, cy) = where its right end and middle sit
  function stPlatSticker(ctx, t, rightX, cy, fs){
    var col = ST_PLAT[t] || ['#111111','#FFFFFF']; ctx.save(); ctx.font = '800 ' + fs + 'px Manrope, sans-serif'; var tw = ctx.measureText(t).width + fs * 1.2, th = Math.round(fs * 1.8);
    ctx.translate(rightX - tw/2, cy); ctx.rotate(-6 * Math.PI / 180);
    ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4; stRR(ctx, -tw/2, -th/2, tw, th, 10); ctx.fillStyle = col[0]; ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.fillStyle = col[1]; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, 0, 2); ctx.restore(); ctx.textBaseline = 'alphabetic';
  }
  function stShareRenderReview(ctx, im){
    var show = getShow(stShare.showId); if(!show) return;
    var rv = stShare.rv, pic2 = rv.pic2;
    ctx.clearRect(0,0,1080,1920); ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#141414'; ctx.fillRect(0,0,1080,1920);
    if(im) stBlurBackdrop(ctx, im);
    else { var g0 = GRADIENTS[(show.posterIndex||0) % GRADIENTS.length], bg = ctx.createLinearGradient(0,0,1080,1920); bg.addColorStop(0,g0[0]); bg.addColorStop(1,g0[1]); ctx.fillStyle = bg; ctx.fillRect(0,0,1080,1920); }
    var light = rv.light || stRvIsLight(im), fg = light ? '#161616' : '#FFFFFF';
    ctx.fillStyle = light ? 'rgba(255,255,255,.42)' : 'rgba(0,0,0,.40)'; ctx.fillRect(0,0,1080,1920);
    // pictures, centred, starting just under Instagram's account name (y 150)
    var H = pic2 ? 470 : 520, w1 = Math.round(H * 2/3), w2 = pic2 ? Math.round(H * Math.max(.55, Math.min(1.2, pic2.width / pic2.height))) : 0, gap = 30;
    if(w1 + (pic2 ? gap + w2 : 0) > 940){ var k = 940 / (w1 + gap + w2); H = Math.round(H*k); w1 = Math.round(w1*k); w2 = Math.round(w2*k); }
    var x0 = 540 - (w1 + (pic2 ? gap + w2 : 0)) / 2, top = 150;
    stCropPoster(ctx, show, im, x0, top, w1, H, 18);
    if(pic2) stRvImage(ctx, pic2, x0 + w1 + gap, top, w2, H, 18);
    if(rv.plat && show.platform){
      stPlatSticker(ctx, show.platform, x0 + w1 + (pic2 ? gap + w2 : 0) + 14, top + H - 8, 30);
    }
    // "Title, Year", then the one-liner under it
    var yr = stRvYear(show), title = show.title + (yr ? ', ' + yr : ''), ty = top + H + 104;
    ctx.fillStyle = fg; ctx.textAlign = 'center'; stFitFont(ctx, title, 960, 64, '800', 'Manrope, sans-serif'); ctx.fillText(stClip(ctx, title, 960), 540, ty);
    var score = (rv.score || '').trim(), line = (rv.line || '').trim();
    if(line){ ctx.fillStyle = light ? 'rgba(22,22,22,.75)' : 'rgba(255,255,255,.85)'; stFitFont(ctx, line, 940, 40, '700', 'Manrope, sans-serif'); ctx.fillText(stClip(ctx, line, 940), 540, ty + 58); }
    // the empty frosted panel for your text, down to the bottom; your score is a tab on its top-right edge
    var pt = line ? ty + 130 : ty + 84, pb = 1860;
    stRR(ctx, 60, pt, 960, pb - pt, 52); ctx.fillStyle = light ? 'rgba(255,255,255,.34)' : 'rgba(0,0,0,.30)'; ctx.fill();
    ctx.strokeStyle = light ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.14)'; ctx.lineWidth = 2; ctx.stroke();
    if(score){
      var st = '★ ' + score; stFitFont(ctx, st, 560, 40, '800', 'Manrope, sans-serif'); st = stClip(ctx, st, 560);
      var tw = ctx.measureText(st).width + 56, tx = 980 - tw;
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.30)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4; stRR(ctx, tx, pt - 34, tw, 68, 34); ctx.fillStyle = '#F2B544'; ctx.fill(); ctx.restore();
      ctx.fillStyle = '#1d1300'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(st, tx + tw/2, pt + 2); ctx.textBaseline = 'alphabetic';
    }
  }
  function stShareGo(){
    var f = stShare.file; if(!f) return;
    var files = [f];
    if(navigator.canShare && navigator.share && navigator.canShare({ files:files })){
      // After a successful share (e.g. to Instagram and back) the sheet closes by itself, so you land on
      // exactly the screen you shared from. Cancelling the iPhone share sheet keeps it open.
      stShare.pending = true; stShare.left = false;
      navigator.share({ files:files }).then(function(){ stShare.pending = false; stShare.left = false; stShareMsg(''); stShareClose(); }).catch(function(err){
        stShare.pending = false;
        if(stShare.left){ stShare.left = false; stShareClose(); return; }   // went to another app and came back
        stShareMsg(err && err.name === 'AbortError' ? '' : 'Couldn\'t open the share sheet. Use Save image, then add it from Instagram.');
      });
    } else stShareMsg('Sharing images isn\'t supported here. Use Save image instead.');
  }
  // Backup for the auto-close: if the app was left while sharing (another app opened), close the sheet on return.
  document.addEventListener('visibilitychange', function(){
    if(document.visibilityState === 'hidden'){ if(stShare.pending) stShare.left = true; }
    else if(stShare.left && stShare.open){ stShare.left = false; stShareClose(); }
  });
  function stShareSave(){
    var f = stShare.file; if(!f) return;
    var a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name || 'twatched-wrap.png';
    document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 4000);
    stShareMsg('Saved.');
  }
  function stShowTip(el, x, y){ stEnsureLayer(); var tip = document.getElementById('stTip'); tip.textContent = el.getAttribute('data-tip'); tip.classList.add('on'); var w = tip.offsetWidth; tip.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, x - w/2)) + 'px'; tip.style.top = Math.max(8, y - 48) + 'px'; }
  function stHideTip(){ if(stLayer) document.getElementById('stTip').classList.remove('on'); }
  document.addEventListener('pointermove', function(e){ if(e.pointerType !== 'mouse') return; var el = e.target.closest && e.target.closest('[data-tip]'); if(el) stShowTip(el, e.clientX, e.clientY); else stHideTip(); });
  var stTipTimer = null;
  document.addEventListener('pointerdown', function(e){ var el = e.target.closest && e.target.closest('[data-tip]'); if(el && e.pointerType !== 'mouse'){ stShowTip(el, e.clientX, e.clientY); clearTimeout(stTipTimer); stTipTimer = setTimeout(stHideTip, 1600); } });
  document.addEventListener('keydown', function(e){ if(!stLayer || !document.getElementById('stStory').classList.contains('on')) return; if(stShare.open){ if(e.key === 'Escape') stShareClose(); return; } if(e.key === 'ArrowRight') stStoryNav(1); if(e.key === 'ArrowLeft') stStoryNav(-1); if(e.key === 'Escape') stCloseStory(); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && stShare.open && stShare.mode !== 'wrap') stShareClose(); });
  function statsResetPeriod(){ state.statsMode = 'week'; state.statsAnchor = Date.now(); }

  function renderStatsSafe(){
    try { return renderStats(); }
    catch(err){ return '<div class="screen-pad"><h1 class="screen-title">Stats</h1><div class="st-card st-empty">Stats couldn\'t be shown right now. Your data is safe.</div></div>'; }
  }

  /* ---------------- render dispatch ---------------- */
  var appEl = document.getElementById('app');
  var appBody = document.getElementById('appBody');
  var pendingFocusId = null;
  // With #app no longer position:fixed, the page scrolls normally and there is only one
  // scroll position (window.scrollY) shared by whatever's currently in appBody — so each
  // tab's place in its own content has to be remembered explicitly across renders instead
  // of living on that tab's own (now nonexistent) independent scroll container.
  var tabScrollMemory = { home:0, browse:0, settings:0 };
  function saveTabScroll(){ tabScrollMemory[state.activeTab] = window.scrollY; }
  function restoreTabScroll(){ window.scrollTo(0, tabScrollMemory[state.activeTab] || 0); }

  function tabNavHtml(){
    var tabs = [['home','Home'],['browse','Browse'],['stats','Stats'],['settings','Settings']];
    return '<nav class="tab-nav" style="--i:' + Math.max(0, NAV_TABS.indexOf(state.activeTab)) + '"><span class="tab-ind" aria-hidden="true"></span>' + tabs.map(function(t){
      var key = t[0], label = t[1];
      var iconKey = key==='home'?'home':(key==='browse'?'grid':(key==='stats'?'chart':'settings'));
      return '<button type="button" class="tab-nav-btn' + (state.activeTab===key?' active':'') + '" data-action="set-tab" data-tab="' + key + '">' +
        icon(iconKey) + '<span>' + label + '</span></button>';
    }).join('') + '</nav>';
  }
  function render(){
    if(!booted) return;   // saved data not loaded yet — nothing meaningful to draw
    // Set on <html> (not #app) so the theme's --bg/--surface custom properties cascade to
    // <body> too — see the CSS comment on body's background for why that now matters.
    document.documentElement.setAttribute('data-theme', state.theme==='system' ? '' : state.theme);

    var html = '';
    // When an overlay is open, the 3 base-tab screens are not generated at all — not hidden via
    // CSS, not present in the DOM in any form. Every previous attempt kept them (hidden one way
    // or another) alongside the overlay, and each one failed differently: display:none caused a
    // total freeze, visibility:hidden kept them contributing nothing visible but the overlay was
    // then position:fixed to avoid re-triggering the old scroll bugs, which reintroduced the
    // original iOS platform quirk (a fixed-position box is capped short of the true screen height,
    // proven unfixable months ago for the base shell) for overlays instead. With nothing else in
    // the document at all, the overlay can go back to being normal, ordinary page content — no
    // special positioning needed — which reaches the true bottom exactly like Home/Browse/Settings
    // already correctly do, because it's now sharing their same proven mechanism instead of
    // fighting it from alongside.
    if(!state.overlay){
      html += '<div class="app-screen" style="display:' + (state.activeTab==='home' ? 'block':'none') + '">' + renderHome() + tabNavHtml() + '</div>';
      html += '<div class="app-screen" style="display:' + (state.activeTab==='browse' ? 'block':'none') + '">' + renderBrowse() + tabNavHtml() + '</div>';
      html += '<div class="app-screen" style="display:' + (state.activeTab==='stats' ? 'block':'none') + '">' + (state.activeTab==='stats' ? renderStatsSafe() : '') + tabNavHtml() + '</div>';
      html += '<div class="app-screen" style="display:' + (state.activeTab==='settings' ? 'block':'none') + '">' + renderSettings() + tabNavHtml() + '</div>';
    } else if(state.overlay === 'detail'){
      html += '<div class="app-screen app-screen--overlay detail-ov' + (state.justOpenedOverlay?' is-animating-in':'') + '">' + renderDetailScreen() + '</div>';
    } else if(state.overlay === 'form'){
      html += '<div class="app-screen app-screen--overlay form-ov' + (state.justOpenedOverlay?' is-animating-in':'') + '">' + renderFormScreen() + '</div>';
    } else if(state.overlay === 'addshows'){
      html += '<div class="app-screen app-screen--overlay form-ov' + (state.justOpenedOverlay?' is-animating-in':'') + '">' + renderAddShowsPanel() + '</div>';
    }

    html += rateSheetHtml();
    appBody.innerHTML = html;
    if(state.rateSheet) state.rateSheet.animate = false;
    if(push.cfg) pushPlanSync(false);

    // window.scrollY (unlike an individual element's scrollTop) naturally survives this innerHTML
    // replacement on its own, as long as the new content is tall enough — no capture/restore
    // needed for ordinary in-place re-renders (toggling a panel, editing a field, etc.). Only a
    // freshly-opened overlay needs an explicit reset to the top.
    if(state.justOpenedOverlay){
      window.scrollTo(0, 0);
      state.justOpenedOverlay = false;
      requestAnimationFrame(function(){
        requestAnimationFrame(function(){
          var ov = appBody.querySelector('.app-screen--overlay');
          if(ov) ov.classList.remove('is-animating-in');
        });
      });
    }
    if(pendingFocusId){
      var el = document.getElementById(pendingFocusId);
      if(el){ el.focus(); if(el.value) { var v=el.value; el.value=''; el.value=v; } }
      pendingFocusId = null;
    }

    var fabEl = document.getElementById('browseFab');
    if(fabEl){
      var showFab = (state.activeTab === 'browse' && !state.overlay && !isWideLayout());
      fabEl.style.display = showFab ? 'flex' : 'none';
    }
  }

  /* ---------------- HOME ---------------- */
  // v2.19: episodes already out that haven't been ticked yet (this one included). Episodes come out in
  // order, so counting stops at the first one still to come. Air times are cached per schedule (kuAir).
  function upWaiting(show, nowMs){
    var n = 0, total = show.totalEpisodes || 0;
    for(var e = (show.watched || 0) + 1; e <= total; e++){ var t = kuAir(show, e); if(t != null && t <= nowMs) n++; else break; }
    return n;
  }
  function renderHome(){
    var now = Date.now();
    var active = [];
    var comingUp = [];
    state.shows.forEach(function(s){
      if(s.type === 'movie') return; // movies don't have an episode schedule — they live in Browse's Movies tab
      if(isDropped(s)) return;       // v2.20: stopped watching — off Up next and Coming up until resumed
      var info = getNextEpisodeInfo(s, now);
      if(info.completed) return;
      if(info.aired) active.push({show:s, info:info});
      if(!s.aired) comingUp.push({show:s, info:info});
    });
    active.sort(function(a,b){ return a.info.airDate - b.info.airDate; });
    comingUp.sort(function(a,b){ return a.info.airDate - b.info.airDate; });
    var comingUpAll = comingUp;
    if(state.homeCategoryFilter){
      comingUp = comingUp.filter(function(c){ return c.show.category === state.homeCategoryFilter; });
    }

    var out = '<div class="screen-pad">';
    out += '<h1 class="screen-title">Up next<span class="ver-pill">' + APP_VERSION + '</span>' + offChipHtml() + '</h1>';
    out += '<p class="screen-kicker">' + (active.length ? 'Tap the check to mark an episode watched.' : 'Nothing waiting on you right now.') + '</p>';

    if(state.shows.length === 0){
      out += '<div class="empty-block"><span>' + icon('ticket') + '</span><strong>No shows yet</strong><p>Add the first thing you\'re watching from Browse.</p>' +
        '<button class="btn btn-primary" data-action="goto-add">' + icon('plus') + ' Add a show</button></div>';
    } else if(active.length === 0){
      out += '<div class="empty-block"><span>' + icon('check') + '</span><strong>You\'re all caught up</strong><p>New episode cards will show up here the moment they air.</p></div>';
    } else {
      active.forEach(function(a){
        var waiting = upWaiting(a.show, now);
        out += '<article class="ep-card ep-card--stop' + (waiting >= 3 ? ' ep-card--pile3' : waiting === 2 ? ' ep-card--pile2' : '') + '" data-show="' + a.show.id + '" data-action="open-detail">' +
          '<div class="ep-card__stub" style="' + (a.show.posterImage ? '' : posterStyle(a.show)) + '">' +
            posterImgTag(a.show,'thumbnail') +
            (a.show.posterImage ? '' : '<span class="ep-card__initial">' + initialOf(a.show) + '</span>') +
          '</div>' +
          '<div class="ep-card__perf"></div>' +
          '<div class="ep-card__body">' +
            '<p class="ep-card__show">' + a.show.title + '</p>' +
            '<h3 class="ep-card__ep">Episode ' + a.info.number + (waiting > 1 ? '<span class="ep-card__count" aria-label="' + waiting + ' episodes out and not watched yet">×' + waiting + '</span>' : '') + '</h3>' +
            '<p class="ep-card__meta">' + (a.show.aired ? airedLabel(a.show) : 'Released ' + wdDot(a.info.airDate) + fmtDateTime(a.info.airDate)) + (a.show.episodeMinutes ? ' · ' + a.show.episodeMinutes + ' min' : '') + '</p>' +
            stopTagHtml(a.show) + stopBtnHtml(a.show, a.info.number) +
          '</div>' +
          '<button class="check-btn" data-action="check-episode" data-show="' + a.show.id + '" aria-label="Mark episode ' + a.info.number + ' of ' + a.show.title + ' watched">' + icon('check') + '</button>' +
        '</article>';
      });
    }

    out += continueHtml();
    if(comingUpAll.length){
      out += '<p class="section-label">Coming up</p>';
      out += '<div class="day-chips" style="margin-bottom:10px;">' +
        '<button type="button" class="opt-chip' + (!state.homeCategoryFilter?' active':'') + '" data-action="set-homecat-filter" data-value="">All</button>' +
        state.categories.map(function(c){
          return '<button type="button" class="opt-chip' + (state.homeCategoryFilter===c.id?' active':'') + '" data-action="set-homecat-filter" data-value="' + c.id + '">' + c.name + '</button>';
        }).join('') +
      '</div>';
      if(comingUp.length){
        out += '<div class="settings-card">';
        comingUp.forEach(function(u){
          var dd = ddayLabel(daysUntil(u.info.airDate, now));
          out += '<div class="upcoming-row" data-action="open-detail" data-show="' + u.show.id + '">' +
            '<div class="upcoming-thumb" style="' + (u.show.posterImage ? '' : posterStyle(u.show)) + '">' +
              posterImgTag(u.show,'thumbnail') +
              (u.show.posterImage ? '' : '<span>' + initialOf(u.show) + '</span>') +
            '</div>' +
            '<div class="upcoming-info"><p class="t1">' + u.show.title + '</p><p class="t2">Episode ' + u.info.number + '</p></div>' +
            '<div class="upcoming-right"><p class="upcoming-when">' + wdDot(u.info.airDate) + fmtDate(u.info.airDate) + '</p><span class="dday ' + dd.cls + '">' + dd.text + '</span></div>' +
          '</div>';
        });
        out += '</div>';
      } else {
        out += '<p class="screen-kicker">No shows in this category.</p>';
      }
    }
    out += '</div>';
    return out;
  }

  /* ---------------- BROWSE ---------------- */
  function statusBadge(show){
    if(show.type === 'movie') return 'Watched';
    if(isDropped(show)) return 'Dropped';
    var info = getNextEpisodeInfo(show, Date.now());
    if(info.completed) return 'Completed';
    if(info.aired) return show.watched > 0 ? (show.aired ? 'Continue' : 'New episode') : 'Ready to start';
    return show.watched > 0 ? 'Caught up' : 'Coming soon';
  }
  function movieBadgeIcon(){
    return '<div class="movie-badge">' + icon('film') + '</div>';
  }
  function tileMarkup(show, opts){
    opts = opts || {};
    var rmBtn = opts.removeFolderId ? '<button class="tile-rm" data-action="remove-from-folder" data-folder="' + opts.removeFolderId + '" data-show="' + show.id + '" aria-label="Remove from this folder">' + icon('close') + '</button>' : '';
    if(show.type === 'movie'){
      return '<div class="tile" data-action="open-detail" data-show="' + show.id + '">' +
        '<div class="tile-poster" style="' + (show.posterImage ? '' : posterStyle(show)) + '">' +
          posterImgTag(show,'grid') +
          movieBadgeIcon() +
          rmBtn +
        '</div>' +
        '<p class="tile-cap">' + show.title + '</p>' +
        '<p class="tile-sub">' + (show.releaseYear||'—') + ' · watched ' + (show.watchedDate ? new Date(show.watchedDate).getFullYear() : '—') + '</p>' +
      '</div>';
    }
    var pct = Math.round((show.watched/show.totalEpisodes)*100), dropped = isDropped(show);
    return '<div class="tile' + (dropped ? ' tile--dropped' : '') + '" data-action="open-detail" data-show="' + show.id + '">' +
      '<div class="tile-poster" style="' + (show.posterImage ? '' : posterStyle(show)) + '">' +
        posterImgTag(show,'grid') +
        '<span class="badge' + (dropped ? ' badge--drop' : '') + '">' + statusBadge(show) + '</span>' +
        kuShowBadge(show) +
        rmBtn +
      '</div>' +
      '<p class="tile-cap">' + show.title + '</p>' +
      '<p class="tile-sub">' + (opts.dropShelf ? dropTileSub(show) : (show.platform||'—') + ' · ' + show.watched + '/' + show.totalEpisodes) + '</p>' +
      '<div class="tile-progress"><i style="width:' + pct + '%"></i></div>' +
    '</div>';
  }
  function renderBrowse(){
    if(isWideLayout()){
      var selected = getShow(state.detailShowId) || state.shows[0] || null;
      var out = '<div class="browse-split">';
      out += '<div class="browse-list-pane"><div class="ku-head"><h1 class="screen-title" style="font-size:22px;margin-top:6px;">Browse</h1>' + kuInfoBtn() + '</div>';
      state.shows.forEach(function(s){
        out += '<button class="list-row' + (selected && selected.id===s.id?' active':'') + '" data-action="select-browse" data-show="' + s.id + '">' +
          '<div class="list-row-thumb" style="' + (s.posterImage ? '' : posterStyle(s)) + '">' + posterImgTag(s,'thumbnail') + (s.posterImage ? '' : '<span>' + initialOf(s) + '</span>') + '</div>' +
          '<div><p class="list-row-title">' + s.title + '</p><p class="list-row-sub">' + statusBadge(s) + kuListLabel(s) + (isDropped(s) && dropReasonText(s) ? ' · ' + dropReasonText(s) : '') + '</p></div>' +
        '</button>';
      });
      out += '<button class="fab fab--inline" data-action="open-add">' + icon('plus') + ' Add show</button>';
      out += '</div>';
      out += '<div class="browse-detail-pane">' + (selected ? renderShowDetailContent(selected, {showBack:false}) : '<p class="screen-kicker">Add a show to get started.</p>') + '</div>';
      out += '</div>';
      return out;
    }
    if(state.browseViewMode === 'folder' && state.openFolderId){
      if(state.openFolderId === '__none' || getFolder(state.openFolderId)) return folderPageHtml();
      state.openFolderId = null;
    }
    var out2 = '<div class="screen-pad" style="position:relative;min-height:100%;">';
    var editable = state.browseViewMode === 'folder';
    out2 += '<div class="row-between"><div><h1 class="screen-title" style="margin-bottom:2px;">Browse</h1><p class="screen-kicker">' + (editable && state.browseEditMode ? 'Reorder, rename or delete folders.' : editable ? 'Tap a folder to open it.' : (state.browseViewMode==='movies' ? 'Sorted by most recently watched.' : state.browseViewMode==='dropped' ? 'Series you stopped watching. Hold a poster to resume.' : 'Tap a poster to open it.')) + '</p></div>' +
      '<div class="ku-acts">' + ((state.browseViewMode === 'all' || state.browseViewMode === 'folder') && !(editable && state.browseEditMode) ? kuInfoBtn() : '') +
      (editable ? '<button class="edit-toggle' + (state.browseEditMode?' active':'') + '" data-action="toggle-browse-edit">' + (state.browseEditMode?'Done':'Edit') + '</button>' : '') + '</div>' +
    '</div>';
    out2 += '<div class="seg-switch">' +
      '<button type="button" class="' + (state.browseViewMode==='all'?'active':'') + '" data-action="set-browse-view" data-value="all">All</button>' +
      '<button type="button" class="' + (state.browseViewMode==='folder'?'active':'') + '" data-action="set-browse-view" data-value="folder">Folder</button>' +
      '<button type="button" class="' + (state.browseViewMode==='movies'?'active':'') + '" data-action="set-browse-view" data-value="movies">Movies</button>' +
      '<button type="button" class="' + (state.browseViewMode==='dropped'?'active':'') + '" data-action="set-browse-view" data-value="dropped">Dropped</button>' +
    '</div>';
    if(state.browseViewMode === 'movies'){
      var movies = autoSortShows(state.shows.filter(function(s){ return s.type==='movie'; }), Date.now());
      if(movies.length === 0){
        out2 += '<div class="empty-block"><span>' + icon('film') + '</span><strong>No movies logged yet</strong><p>Tap the + button to log the first one.</p></div>';
      } else {
        out2 += '<div class="browse-grid">' + movies.map(function(s){ return tileMarkup(s, null); }).join('') + '</div>';
      }
    } else if(state.browseViewMode === 'dropped'){
      var drops = state.shows.filter(isDropped).sort(function(a,b){ return ((b.dropped && b.dropped.at) || 0) - ((a.dropped && a.dropped.at) || 0); });
      if(drops.length === 0) out2 += '<div class="empty-block"><span>' + icon('stop') + '</span><strong>Nothing dropped</strong><p>Series you stop watching land here. Open a series and tap ' + '⏹' + ', or hold its poster in All.</p></div>';
      else out2 += '<div class="browse-grid">' + drops.map(function(s){ return tileMarkup(s, { dropShelf:true }); }).join('') + '</div>';
    } else if(state.shows.length===0){
      out2 += '<div class="empty-block"><span>' + icon('ticket') + '</span><strong>Nothing added yet</strong><p>Tap the + button to add your first show.</p></div>';
    } else if(state.browseViewMode === 'all'){
      var allSorted = autoSortShows(state.shows.filter(function(s){ return s.type !== 'movie' && !isDropped(s); }), Date.now());
      out2 += '<div class="browse-grid">' + allSorted.map(function(s){ return tileMarkup(s, null); }).join('') + '</div>';
    } else {
      out2 += folderOverviewHtml();
    }
    out2 += '</div>';
    return out2;
  }

  /* ---------------- DETAIL ---------------- */
  function relatedSectionHtml(item){
    var rel = item.related || [];
    var chips = rel.map(function(r){
      var target = getShow(r.id);
      if(!target) return '';
      return '<div class="related-chip">' +
        '<div class="related-chip-poster" data-action="open-detail" data-show="' + target.id + '" style="' + (target.posterImage?'':posterStyle(target)) + '">' + posterImgTag(target,'thumbnail') + (target.posterImage?'':'<span>'+initialOf(target)+'</span>') +
          '<button type="button" class="related-chip-rm" data-action="remove-related" data-show="' + item.id + '" data-target="' + target.id + '" aria-label="Remove link">' + icon('close') + '</button>' +
        '</div>' +
        '<p>' + target.title + '</p>' + (target.seasonLabel ? '<span>' + target.seasonLabel + '</span>' : '') +
      '</div>';
    }).join('');
    var adding = state.addingRelatedFor === item.id;
    chips += '<button type="button" class="add-related" data-action="' + (adding ? 'close-add-related' : 'open-add-related') + '" data-show="' + item.id + '" aria-label="Add related title">' + icon(adding ? 'close' : 'plus') + '</button>';
    var panel = '';
    if(adding){
      var linkedIds = rel.map(function(r){ return r.id; });
      var others = state.shows.filter(function(s){ return s.id !== item.id && linkedIds.indexOf(s.id) === -1; });
      panel = others.length ? (
        '<div class="add-related-panel">' +
          '<label class="field-label">Title to link</label>' +
          '<select id="relPickTitle">' + others.map(function(s){ return '<option value="' + s.id + '">' + s.title + (s.seasonLabel ? ' (' + s.seasonLabel + ')' : '') + '</option>'; }).join('') + '</select>' +
          '<p class="detail-meta detail-meta--muted" style="margin:6px 0 10px;">Its "Season / part label" (set on the Edit page) is what shows here — edit that if it\'s wrong.</p>' +
          '<button type="button" class="btn btn-primary" style="width:100%;" data-action="confirm-add-related" data-show="' + item.id + '">Add</button>' +
        '</div>'
      ) : '<p class="detail-meta detail-meta--muted">Nothing left to link.</p>';
    }
    return '<p class="section-label" style="margin-top:22px;">Related</p><div class="related-row">' + chips + '</div>' + panel;
  }
  function renderMovieDetailContent(movie, opts){
    opts = opts || {};
    var deleteConfirming = state.confirmDeleteId === movie.id;
    var stars = stars10Html(movie.rating || 0);
    return (opts.showBack ? '<button class="icon-btn back-btn" data-action="close-detail">' + icon('back') + ' Back</button>' : '') +
      '<div class="detail-hero" style="' + (movie.posterImage ? '' : posterStyle(movie)) + '">' +
        posterImgTag(movie,'banner') +
        (movie.posterImage ? '' : '<span class="detail-hero__initial">' + initialOf(movie) + '</span>') +
        '<div class="detail-hero__actions">' +
          '<button class="icon-btn" data-action="share-show" data-show="' + movie.id + '" aria-label="Share ' + movie.title + '">' + icon('share') + '</button>' +
          '<button class="icon-btn" data-action="edit-show" data-show="' + movie.id + '" aria-label="Edit ' + movie.title + '">' + icon('pencil') + '</button>' +
          '<button class="icon-btn icon-btn--danger' + (deleteConfirming?' danger-confirm':'') + '" data-action="delete-show" data-show="' + movie.id + '" aria-label="Delete ' + movie.title + '">' + icon('trash') + '</button>' +
        '</div>' +
      '</div>' +
      (deleteConfirming ? '<p class="screen-kicker" style="color:var(--danger);font-weight:700;">Tap delete again to remove ' + movie.title + '.</p>' : '') +
      '<h2 class="detail-title">' + movie.title + '</h2>' +
      (movie.seasonLabel ? '<p class="chip" style="display:inline-block;margin:2px 0 4px;">' + movie.seasonLabel + '</p>' : '') +
      (movie.originalTitle ? '<p class="detail-meta detail-meta--muted" style="margin-top:-2px;">' + movie.originalTitle + '</p>' : '') +
      '<p class="detail-meta">' + [movie.nationality].concat(movie.genres||[], [watchLabel(movie)]).filter(Boolean).join(' · ') + '</p>' +
      '<p class="detail-meta detail-meta--muted">' + [movie.releaseYear, movie.runtimeMinutes ? (movie.runtimeMinutes+' min') : null, movie.platform].filter(Boolean).join(' · ') + '</p>' +
      '<p class="detail-meta detail-meta--muted">Watched ' + (movie.watchedDate ? fmtDate(new Date(movie.watchedDate + 'T00:00:00')) : '—') + '</p>' +
      ((movie.cast||[]).length ? '<div class="chip-row">' + movie.cast.map(function(c){
        var ce = castEntry(c);
        return '<span class="chip cast-chip">' + (ce.photo ? '<span class="cast-chip-photo">' + castImgTag(ce) + '</span>' : '<span class="cast-chip-init">'+(ce.name.trim().charAt(0).toUpperCase()||'?')+'</span>') + ce.name + '</span>';
      }).join('') + '</div>' : '') +
      '<div style="margin:8px 0 0;max-width:340px">' + stars + '</div>' +
      relatedSectionHtml(movie);
  }

  /* ---------------- episode ratings & feelings ---------------- */
  function feelingParts(opt){
    var i = opt.indexOf(' ');
    var first = i > 0 ? opt.slice(0, i) : opt;
    var isEmoji = /[^\u0000-ɏ]/.test(first) && first.length <= 8;
    if(!isEmoji) return { emoji:'', label:opt };
    return { emoji:first, label: i > 0 ? opt.slice(i+1).trim() : '' };
  }
  function feelingShort(opt){ var p = feelingParts(opt); return p.emoji || p.label; }
  function epRating(show, ep){ return (show.epRatings && show.epRatings[String(ep)]) || null; }
  function epAverage(show){
    var vals = []; var m = show.epRatings || {};
    Object.keys(m).forEach(function(k){ if(+k <= show.totalEpisodes && m[k] && m[k].r) vals.push(m[k].r); });
    return vals.length ? vals.reduce(function(a,b){ return a+b; }, 0) / vals.length : 0;
  }
  function feelingCounts(show){
    var c = {}; var m = show.epRatings || {};
    Object.keys(m).forEach(function(k){ if(+k > show.totalEpisodes) return; ((m[k] && m[k].e) || []).forEach(function(f){ c[f] = (c[f]||0) + 1; }); });
    return Object.keys(c).map(function(f){ return [f, c[f]]; }).sort(function(a,b){ return b[1]-a[1]; });
  }
  function miniRatingHtml(show, ep){
    var r = epRating(show, ep);
    if(!r) return '';
    var s = (r.r ? '<span class="ep-mini-score">★ ' + r.r + '</span>' : '') +
            ((r.e||[]).length ? '<span class="ep-mini-feel">' + r.e.map(feelingShort).join(' ') + '</span>' : '');
    return s ? '<span class="ep-row__rating">' + s + '</span>' : '';
  }
  function seriesScoreBoxHtml(show){
    var avg = epAverage(show);
    var own = show.seriesRating || 0;
    var counts = feelingCounts(show);
    var summary = (own ? '<span class="g">★</span> ' + own + '/10' : (avg ? '<span class="g">★</span> ' + fmt10(avg) : 'Not rated yet')) +
      (counts.length ? ' · ' + feelingShort(counts[0][0]) + ' ×' + counts[0][1] : '');
    var bars = ''; var every = show.totalEpisodes > 16 ? 5 : 1;
    for(var e=1;e<=show.totalEpisodes;e++){
      var rr = epRating(show, e); var v = rr && rr.r ? rr.r : 0;
      bars += '<div class="' + (v?'has':'') + '" style="height:' + (v ? v*10 : 7) + '%">' + ((e===1 || e%every===0) ? '<small>' + e + '</small>' : '') + '</div>';
    }
    var mx = counts.length ? counts[0][1] : 1;
    var feel = counts.length ? counts.map(function(c){
      return '<div class="feel-bar"><span class="t">' + feelingShort(c[0]) + '</span><div class="track"><i style="width:' + (c[1]/mx*100) + '%"></i></div><span class="n">' + c[1] + '</span></div>';
    }).join('') : '<p class="score-note">No feelings logged yet.</p>';
    return '<div class="score-box' + (state.scoreBoxOpen ? ' open' : '') + '">' +
      '<button type="button" class="score-head" data-action="toggle-score-box"><span class="lbl">Your series score</span><span class="sum">' + summary + '</span><span class="chev">' + icon('down') + '</span></button>' +
      (state.scoreBoxOpen ? '<div class="score-inner">' +
        '<p class="score-sub">Overall</p>' + stars10Html(own || avg, 'set-series-rating', show.id) +
        '<p class="score-note">' + (avg ? 'Episode average ' + fmt10(avg) + ' · ' : '') + (own ? 'your own score. Tap the same star again to go back to the average.' : 'tap a star to set your own score') + '</p>' +
        '<p class="score-sub">Each episode</p><div class="score-graph">' + bars + '</div>' +
        '<p class="score-sub">Feelings so far</p><div class="feel-bars">' + feel + '</div>' +
      '</div>' : '') +
    '</div>';
  }
  function openRateSheet(showId, ep, isNew){
    var show = getShow(showId); if(!show) return;
    var existing = epRating(show, ep) || {};
    state.rateSheet = { showId:showId, ep:ep, isNew:isNew, r: existing.r || 0, e: (existing.e || []).slice(), animate:true };
    if(state.managingList === 'feeling') state.managingList = null;
    render();
  }
  function rateSheetInner(){
    var rs = state.rateSheet; var show = rs && getShow(rs.showId); if(!show) return '';

    var feels = state.feelingOptions.map(function(opt){
      var p = feelingParts(opt); var on = rs.e.indexOf(opt) !== -1;
      return '<button type="button" class="feel' + (on?' on':'') + '" data-action="rate-feel" data-value="' + opt.replace(/"/g,'&quot;') + '">' + (p.emoji ? '<b>' + p.emoji + '</b>' : '') + '<span>' + (p.label || '&nbsp;') + '</span></button>';
    }).join('');
    var managing = state.managingList === 'feeling';
    return '<div class="rate-grab"></div>' +
      '<div class="rate-top"><div class="rate-thumb" style="' + (show.posterImage ? '' : posterStyle(show)) + '">' + posterImgTag(show,'thumbnail') + '</div>' +
        '<div class="rate-top__text"><h3>Episode ' + rs.ep + (rs.isNew ? ' watched ✓' : '') + '</h3><p>' + show.title + (rs.isNew ? ' · both optional' : ' · edit your rating') + '</p></div>' +
        '<button type="button" class="rate-share" data-action="share-rate">' + icon('share') + 'Share</button></div>' +
      numPickHtml(rs.r, 'rate-star') +
      '<p class="score-sub" style="margin-top:14px;">How did it make you feel?</p>' +
      '<div class="feel-grid">' + feels + '</div>' +
      '<button type="button" class="link-btn" data-action="toggle-manage-list" data-list="feeling">' + (managing ? 'Done' : 'Edit feelings list') + '</button>' +
      (managing ? manageListPanel('feeling', state.feelingOptions) : '') +
      '<div class="rate-actions"><button type="button" class="btn btn-ghost" data-action="rate-close">' + (rs.isNew ? 'Skip' : 'Cancel') + '</button>' +
        '<button type="button" class="btn btn-primary" data-action="rate-save">Save</button></div>' +
      ((!rs.isNew && rs.ep === show.watched) ? '<button type="button" class="rate-unwatch" data-action="rate-unwatch">Mark as unwatched</button>' : '');
  }
  function rateSheetHtml(){
    if(!state.rateSheet) return '';
    return '<div class="rate-scrim" data-action="rate-close"></div>' +
      '<div class="rate-sheet' + (state.rateSheet.animate ? ' is-opening' : '') + '" id="rateSheet">' + rateSheetInner() + '</div>';
  }
  function redrawRateSheet(){
    var el = document.getElementById('rateSheet');
    if(el) el.innerHTML = rateSheetInner(); else render();
  }
  function closeRateSheet(){ state.rateSheet = null; if(state.managingList === 'feeling') state.managingList = null; render(); }
  var toastTimer = null;
  function showToast(msg){
    var t = document.getElementById('appToast');
    if(!t){ t = document.createElement('div'); t.id = 'appToast'; t.className = 'app-toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(function(){ t.classList.remove('on'); }, 1800);
  }

  function epShareBtn(show, ep){ return '<button type="button" class="ep-share" data-action="share-ep" data-show="' + show.id + '" data-ep="' + ep + '" aria-label="Share episode ' + ep + '">' + icon('share') + '</button>'; }
  function renderShowDetailContent(show, opts){
    if(show.type === 'movie') return renderMovieDetailContent(show, opts);
    opts = opts || {};
    var info = getNextEpisodeInfo(show, Date.now());
    var pct = Math.round((show.watched/show.totalEpisodes)*100);
    var rows = '';
    var durSuffix = show.episodeMinutes ? ' · ' + show.episodeMinutes + ' min' : '';
    var skq = skActive(show);
    for(var i=1;i<=show.totalEpisodes;i++){
      var d = computeEpisodeDate(show, i);
      while(skq.length && skq[0] < isoDate(d)) rows += skBreakRow(show, skq.shift());
      if(show.aired && i > show.watched){
        rows += i === show.watched + 1
          ? '<li class="ep-row ep-row--ready"><button class="ep-row__check" data-action="check-episode" data-show="' + show.id + '" aria-label="Mark episode ' + i + ' watched">' + icon('check') + '</button><span class="ep-row__title">Episode ' + i + durSuffix + '</span></li>'
          : '<li class="ep-row ep-row--out"><span class="ep-row__num"></span><span class="ep-row__title">Episode ' + i + durSuffix + '</span></li>';
        continue;
      }
      if(i <= show.watched){
        if(i === show.watched){
          rows += '<li class="ep-row ep-row--watched ep-row--rateable" data-action="open-rate" data-show="' + show.id + '" data-ep="' + i + '"><button class="ep-row__check ep-row__check--done" data-action="uncheck-episode" data-show="' + show.id + '" aria-label="Mark episode ' + i + ' as not watched">' + icon('check') + '</button><span class="ep-row__title">Episode ' + i + durSuffix + miniRatingHtml(show, i) + '</span>' + kuDateCell(show, i, d) + epShareBtn(show, i) + '</li>';
        } else {
          rows += '<li class="ep-row ep-row--watched ep-row--rateable" data-action="open-rate" data-show="' + show.id + '" data-ep="' + i + '"><span class="ep-row__num">' + icon('check') + '</span><span class="ep-row__title">Episode ' + i + durSuffix + miniRatingHtml(show, i) + '</span>' + kuDateCell(show, i, d) + epShareBtn(show, i) + '</li>';
        }
      } else if(i === show.watched+1 && info.aired){
        rows += '<li class="ep-row ep-row--ready" data-action="skip-ask" data-show="' + show.id + '" data-ep="' + i + '"><button class="ep-row__check" data-action="check-episode" data-show="' + show.id + '" aria-label="Mark episode ' + i + ' watched">' + icon('check') + '</button><span class="ep-row__title">Episode ' + i + durSuffix + '</span><span class="ep-row__date">' + wdDot(d) + fmtDateTime(d) + '</span></li>';
      } else if(i === show.watched+1){
        rows += '<li class="ep-row ep-row--waiting" data-action="skip-ask" data-show="' + show.id + '" data-ep="' + i + '"><span class="ep-row__num">' + icon('clock') + '</span><span class="ep-row__title">Episode ' + i + durSuffix + '</span><span class="ep-row__date">Airs ' + wdDot(d) + fmtDateTime(d) + '</span></li>';
      } else {
        rows += '<li class="ep-row ep-row--locked" data-action="skip-ask" data-show="' + show.id + '" data-ep="' + i + '"><span class="ep-row__num">' + icon('lock') + '</span><span class="ep-row__title">Episode ' + i + durSuffix + '</span><span class="ep-row__date">' + wdDot(d) + fmtDate(d) + '</span></li>';
      }
    }
    var deleteConfirming = state.confirmDeleteId === show.id;
    return (opts.showBack ? '<button class="icon-btn back-btn" data-action="close-detail">' + icon('back') + ' Back</button>' : '') +
      '<div class="detail-hero' + (isDropped(show) ? ' detail-hero--dropped' : '') + '" style="' + (show.posterImage ? '' : posterStyle(show)) + '">' +
        posterImgTag(show,'banner') +
        (show.posterImage ? '' : '<span class="detail-hero__initial">' + initialOf(show) + '</span>') +
        '<div class="detail-hero__actions">' +
          '<button class="icon-btn" data-action="share-show" data-show="' + show.id + '" aria-label="Share ' + show.title + '">' + icon('share') + '</button>' +
          '<button class="icon-btn" data-action="edit-show" data-show="' + show.id + '" aria-label="Edit ' + show.title + '">' + icon('pencil') + '</button>' +
          dropHeroBtn(show) +
          '<button class="icon-btn icon-btn--danger' + (deleteConfirming?' danger-confirm':'') + '" data-action="delete-show" data-show="' + show.id + '" aria-label="Delete ' + show.title + '">' + icon('trash') + '</button>' +
        '</div>' +
      '</div>' +
      (deleteConfirming ? '<p class="screen-kicker" style="color:var(--danger);font-weight:700;">Tap delete again to remove ' + show.title + '.</p>' : '') +
      '<h2 class="detail-title">' + show.title + '</h2>' +
      (show.seasonLabel ? '<p class="chip" style="display:inline-block;margin:2px 0 4px;">' + show.seasonLabel + '</p>' : '') +
      (show.originalTitle ? '<p class="detail-meta detail-meta--muted" style="margin-top:-2px;">' + show.originalTitle + '</p>' : '') +
      '<p class="detail-meta">' + [(getCategory(show.category)||{}).name, show.nationality].concat(show.genres||[], [watchLabel(show)]).filter(Boolean).join(' · ') + '</p>' +
      '<p class="detail-meta detail-meta--muted">' + (show.channel||'—') + ' · ' + (show.platform||'—') + '</p>' +
      '<p class="detail-meta detail-meta--muted">' + scheduleText(show) + '</p>' +
      dropBannerHtml(show) +
      ((show.cast||[]).length ? '<div class="chip-row">' + show.cast.map(function(c){
        var ce = castEntry(c);
        return '<span class="chip cast-chip">' + (ce.photo ? '<span class="cast-chip-photo">' + castImgTag(ce) + '</span>' : '<span class="cast-chip-init">'+(ce.name.trim().charAt(0).toUpperCase()||'?')+'</span>') + ce.name + '</span>';
      }).join('') + '</div>' : '') +
      '<div class="progress"><div class="progress__bar" style="width:' + pct + '%"></div></div>' +
      '<p class="progress__label">' + show.watched + ' of ' + show.totalEpisodes + ' watched</p>' +
      seriesScoreBoxHtml(show) +
      paceBoxHtml(show) +
      '<ul class="ep-list' + (isDropped(show) ? ' ep-list--dropped' : '') + '">' + rows + '</ul>' +
      relatedSectionHtml(show);
  }
  function renderDetailScreen(){
    var show = getShow(state.detailShowId);
    if(!show) return '<div class="screen-pad"><p class="screen-kicker">Show not found.</p></div>';
    return '<div class="screen-pad">' + renderShowDetailContent(show, {showBack:true}) + '</div>';
  }

  /* ---------------- FORM ---------------- */
  // Live preview of the dates in the Add / Edit form, from the same calculation the app uses everywhere.
  function releasePlanHtml(d){
    var total = Math.max(1, parseInt(d.totalEpisodes,10) || 1);
    if(!d.firstAirDate || isNaN(new Date(d.firstAirDate + 'T00:00:00').getTime())) return '<p class="crop-hint" style="margin:0">Set the date episode 1 airs to see the plan.</p>';
    var sh = fxDraftSched(d);
    var groups = [], i, dt, k;
    for(i = 1; i <= Math.min(total, 400); i++){ dt = computeEpisodeDate(sh, i); k = dt.toDateString() + ' ' + dt.getHours() + ':' + dt.getMinutes();
      if(!groups.length || groups[groups.length-1].k !== k) groups.push({ k:k, d:dt, a:i, b:i }); else groups[groups.length-1].b = i; }
    var pins = d.epDates || {};
    if(state.planEdit && !groups.some(function(g){ return state.planEdit >= g.a && state.planEdit <= g.b; })) state.planEdit = null;
    var row = function(g){
      var moved = false, tch = false, tms = d.epTimes || {}; for(var e = g.a; e <= g.b; e++){ if(pins[String(e)]) moved = true; if(tms[String(e)]) tch = true; }
      var own = epTimeOwn(sh, g.a); if(own && convertToThaiTime(own, sh.airTimeZone) !== sh.airTime) tch = true;
      var on = state.planEdit && state.planEdit >= g.a && state.planEdit <= g.b;
      return '<li class="plan-row' + (on ? ' on' : '') + '"><button type="button" data-action="plan-edit" data-ep="' + g.a + '" aria-expanded="' + !!on + '" aria-label="Change the date or time of ' + (g.a === g.b ? 'episode ' + g.a : 'episodes ' + g.a + ' to ' + g.b) + '"><span>' + wdDot(g.d) + fmtDate(g.d) + ' <em class="plan-t' + (tch ? ' ch' : '') + '">' + fmtTime(g.d) + '</em>' + (moved ? '<i class="plan-moved">moved</i>' : '') + '</span><b>' + (g.a === g.b ? 'Ep ' + g.a : 'Ep ' + g.a + '–' + g.b) + '</b></button></li>' + (on ? planEditorHtml(d, g) : '');
    };
    var cut = groups.length > 7 && !state.planAll;
    if(cut && state.planEdit && groups.slice(5, groups.length - 1).some(function(g){ return state.planEdit >= g.a && state.planEdit <= g.b; })) cut = false;
    var shown = cut ? groups.slice(0,5) : groups;
    return '<ul>' + shown.map(row).join('') + (cut ? '<li class="more plan-more"><button type="button" data-action="plan-all"><span>…</span><b>' + (groups.length - 6) + ' more</b></button></li>' + row(groups[groups.length-1]) : '') + '</ul>';
  }
  function emptyDraft(){
    return { id:null, type:'show', title:'', originalTitle:'', seasonLabel:'', genres:[], cast:[], nationality:'', category:(state.categories[0]?state.categories[0].id:''), folderIds:[], totalEpisodes:8, airDays:[0],
      airTime:'20:00', airTimeZone:'TH', airTimeOriginal:'20:00',
      firstAirDate: isoDateOffset(0), channel:'', platform:'', posterIndex: Math.floor(Math.random()*GRADIENTS.length),
      posterImage:null, posterCrops: defaultCrops(), episodeMinutes:'', episodesPerAiring:1, premiereEpisodes:'', related:[] };
  }
  function emptyMovieDraft(){
    return { id:null, type:'movie', title:'', originalTitle:'', seasonLabel:'', genres:[], cast:[], nationality:'', category:'movie',
      releaseYear:'', runtimeMinutes:'', watchedDate: isoDateOffset(0), rating:0, platform:'',
      posterIndex: Math.floor(Math.random()*GRADIENTS.length), posterImage:null, posterCrops: defaultCrops(), related:[] };
  }
  function tagField(label, field, values, placeholderText){
    return '<div class="field"><label>' + label + '</label>' +
      (values.length ? '<div class="chip-row" style="margin-top:0;margin-bottom:8px;">' + values.map(function(v,i){
        return '<span class="chip chip-x">' + v + '<button type="button" data-action="remove-chip" data-field="' + field + '" data-index="' + i + '">' + icon('close') + '</button></span>';
      }).join('') + '</div>' : '') +
      '<input type="text" id="tagInput_' + field + '" data-tag-input data-field="' + field + '" placeholder="' + placeholderText + '">' +
      '</div>';
  }
  function manageListPanel(listKey, options){
    var chips = options.map(function(o){
      return '<span class="chip chip-x">' + o + '<button type="button" data-action="remove-list-item" data-list="' + listKey + '" data-value="' + o.replace(/"/g,'&quot;') + '">' + icon('close') + '</button></span>';
    }).join('');
    return '<div class="manage-list-panel">' +
      (chips ? '<div class="chip-row" style="margin-top:0;">' + chips + '</div>' : '<p class="crop-hint" style="margin-top:0;">No options yet.</p>') +
      '<input type="text" id="listAddInput_' + listKey + '" data-list-add-input="' + listKey + '" placeholder="Add a new option, press Enter">' +
    '</div>';
  }
  function categoryField(d){
    var chips = state.categories.filter(function(c){ return c.id !== 'movie'; }).map(function(c){
      return '<button type="button" class="opt-chip' + (d.category===c.id?' active':'') + '" data-action="set-category" data-value="' + c.id + '">' + c.name + '</button>';
    }).join('');
    return '<div class="field"><label>Category</label><div class="day-chips">' + chips + '</div>' +
      '<button type="button" class="link-btn" data-action="toggle-manage-categories">' + (state.managingCategories ? 'Done' : 'Manage categories') + '</button>' +
      (state.managingCategories ? renderManageCategoriesPanel() : '') +
    '</div>';
  }
  function renderManageCategoriesPanel(){
    var out = '';
    state.categories.filter(function(c){ return c.id !== 'movie'; }).forEach(function(c){
      out += '<div class="category-card">' +
        '<div class="category-card-head">' +
          '<input type="text" value="' + c.name.replace(/"/g,'&quot;') + '" data-action-input="rename-category" data-cat="' + c.id + '">' +
          '<button type="button" class="mini-danger-btn" data-action="delete-category" data-cat="' + c.id + '" aria-label="Delete ' + c.name.replace(/"/g,'&quot;') + '">' + icon('trash') + '</button>' +
        '</div>' +
        '<p class="crop-hint" style="margin:0;">' + c.genres.length + ' genre' + (c.genres.length === 1 ? '' : 's') + ' · edit them with “Edit list” under Genre</p>' +
      '</div>';
    });
    out += '<div class="category-card"><label style="display:block;font-size:11px;font-weight:700;color:var(--text-muted);margin-bottom:6px;">NEW CATEGORY</label>' +
      '<input type="text" id="newCategoryInput" class="category-add-input" placeholder="Category name, press Enter"></div>';
    return out;
  }
  function folderField(d){
    var chips = state.folders.map(function(f){
      var active = d.folderIds.indexOf(f.id) !== -1;
      return '<button type="button" class="opt-chip' + (active?' active':'') + '" data-action="toggle-show-folder" data-folder="' + f.id + '">' + f.name + '</button>';
    }).join('');
    return '<div class="field"><label>Folders</label><div class="day-chips">' + (chips || '<span class="crop-hint" style="margin:0;">No folders yet.</span>') + '</div>' +
      '<input type="text" id="newFolderFromForm" class="category-add-input" style="margin-top:10px;" data-action-input="new-folder-from-form" placeholder="Create a new folder, press Enter">' +
    '</div>';
  }
  function nationalityField(d){
    var opts = state.nationalityOptions.map(function(n){
      return '<option value="' + n.replace(/"/g,'&quot;') + '"' + (d.nationality===n?' selected':'') + '>' + n + '</option>';
    }).join('');
    return '<div class="field"><label>Nationality</label>' +
      '<select id="f_nationality" data-field="nationality"><option value=""' + (!d.nationality?' selected':'') + '>—</option>' + opts + '</select>' +
      '<button type="button" class="link-btn" data-action="toggle-manage-list" data-list="nationality">' + (state.managingList==='nationality' ? 'Done' : 'Manage list') + '</button>' +
      (state.managingList === 'nationality' ? manageListPanel('nationality', state.nationalityOptions) : '') +
    '</div>';
  }
  function seasonLabelField(d){
    var opts = state.seasonLabels.map(function(n){
      return '<option value="' + n.replace(/"/g,'&quot;') + '"' + (d.seasonLabel===n?' selected':'') + '>' + n + '</option>';
    }).join('');
    return '<div class="field"><label>Season / part label (optional)</label>' +
      '<select id="f_seasonlabel" data-field="seasonLabel"><option value=""' + (!d.seasonLabel?' selected':'') + '>—</option>' + opts + '</select>' +
      '<button type="button" class="link-btn" data-action="toggle-manage-list" data-list="season">' + (state.managingList==='season' ? 'Done' : 'Manage list') + '</button>' +
      (state.managingList === 'season' ? manageListPanel('season', state.seasonLabels) : '') +
    '</div>';
  }
  function castField(d){
    var rows = d.cast.map(function(c, i){
      var cropOpen = state.castCropTargetIndex === i;
      var row = '<div class="cast-row">' +
        '<button type="button" class="cast-photo" data-action="trigger-cast-photo" data-index="' + i + '" aria-label="Add photo for ' + c.name.replace(/"/g,'&quot;') + '">' +
          (c.photo ? castImgTag(c) : '<span>' + (c.name.trim().charAt(0).toUpperCase()||'?') + '</span>') +
        '</button>' +
        '<span class="cast-name">' + c.name + '</span>' +
        (c.photo ? '<button type="button" class="link-btn" style="margin:0 6px 0 0;" data-action="toggle-cast-crop" data-index="' + i + '">' + (cropOpen ? 'Done' : 'Adjust') + '</button>' : '') +
        '<button type="button" class="cast-remove" data-action="remove-cast" data-index="' + i + '" aria-label="Remove ' + c.name.replace(/"/g,'&quot;') + '">' + icon('close') + '</button>' +
      '</div>';
      if(cropOpen && c.photo){
        row += '<div class="crop-field" style="margin-top:0 0 14px;">' +
          '<div class="crop-box crop-box--avatar" data-crop-box data-crop-target="cast" data-cast-index="' + i + '">' + castImgTag(c) + '</div>' +
          '<input type="range" class="crop-zoom" min="100" max="250" value="' + ((c.crop && c.crop.zoom) || 100) + '" data-crop-zoom data-crop-target="cast" data-cast-index="' + i + '">' +
          '<p class="crop-hint">Drag the photo to reposition · slide to zoom</p>' +
        '</div>';
      }
      return row;
    }).join('');
    return '<div class="field"><label>Cast</label>' +
      (rows ? '<div class="cast-list">' + rows + '</div>' : '') +
      '<input type="text" id="tagInput_castName" data-cast-name-input placeholder="Type a name, press Enter">' +
      '<p class="crop-hint">Add a name, then tap their circle to add a photo — use Adjust to crop it.</p>' +
    '</div>';
  }
  function renderFormScreen(){
    var d = state.formDraft;
    var isEdit = !!d.id;
    var swatches = GRADIENTS.map(function(g,i){
      return '<button type="button" class="swatch' + (d.posterIndex===i?' active':'') + '" style="background:linear-gradient(135deg,' + g[0] + ',' + g[1] + ')" data-action="set-poster" data-index="' + i + '" aria-label="Poster style ' + (i+1) + '"></button>';
    }).join('');
    var posterSection;
    if(d.posterImage){
      var cropSlots = [
        { key:'thumbnail', label:'Thumbnail (home cards & lists)' },
        { key:'grid', label:'Poster (Browse grid)' },
        { key:'banner', label:'Banner (show page)' }
      ];
      posterSection = '<div class="field"><label>Poster image</label>' +
        '<div class="poster-upload-row">' +
          '<div class="poster-upload-preview">' + posterImgTag(d,'thumbnail') + '</div>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-action="trigger-poster-upload">Change image</button>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-action="remove-poster-image">Remove</button>' +
        '</div></div>' +
        cropSlots.map(function(slot){
          var c = (d.posterCrops && d.posterCrops[slot.key]) || {x:50,y:50,zoom:100};
          return '<div class="crop-field"><label>' + slot.label + '</label>' +
            '<div class="crop-box crop-box--' + slot.key + '" data-crop-box data-slot="' + slot.key + '">' + posterImgTag(d, slot.key) + '</div>' +
            '<input type="range" class="crop-zoom" min="100" max="250" value="' + c.zoom + '" data-crop-zoom data-slot="' + slot.key + '">' +
            '<p class="crop-hint">Drag the image to reposition · slide to zoom</p>' +
          '</div>';
        }).join('');
    } else {
      posterSection = '<div class="field"><label>Poster style</label><div class="swatches">' + swatches + '</div>' +
        '<div class="poster-upload-row"><button type="button" class="btn btn-ghost btn-sm" data-action="trigger-poster-upload">Upload a poster image instead</button></div>' +
      '</div>';
    }

    if(state.formKind === 'movie'){
      var stars = numPickHtml(d.rating || 0, 'set-movie-rating');
      return '<div class="screen-pad">' +
        '<div class="form-head"><h2>' + (isEdit ? 'Edit movie' : 'Add movie') + '</h2><button type="button" data-action="cancel-form">Cancel</button></div>' +
        '<form id="showForm">' +
          '<div class="field"><label>Title</label><input type="text" id="f_title" data-field="title" value="' + (d.title||'').replace(/"/g,'&quot;') + '" placeholder="e.g. Past Lives" required></div>' +
          '<div class="field"><label>Original title (optional)</label><input type="text" id="f_origtitle" data-field="originalTitle" value="' + (d.originalTitle||'').replace(/"/g,'&quot;') + '" placeholder="e.g. 헤어질 결심"></div>' +
          seasonLabelField(d) +
          posterSection +
          genrePickerField(d) +
          nationalityField(d) +
          castField(d) +
          '<div class="two-col">' +
            '<div class="field"><label>Release year</label><input type="number" id="f_relyear" data-field="releaseYear" min="1900" max="2100" value="' + (d.releaseYear||'') + '" placeholder="e.g. 2024"></div>' +
            '<div class="field"><label>Runtime (minutes)</label><input type="number" id="f_runtime" data-field="runtimeMinutes" min="1" value="' + (d.runtimeMinutes||'') + '" placeholder="e.g. 118"></div>' +
          '</div>' +
          '<div class="two-col">' +
            '<div class="field"><label>Watched on</label><input type="date" id="f_watcheddate" data-field="watchedDate" value="' + (d.watchedDate||'') + '"></div>' +
            '<div class="field"><label>Platform</label><input type="text" id="f_platform" data-field="platform" list="platformList" value="' + (d.platform||'').replace(/"/g,'&quot;') + '" placeholder="e.g. Netflix, Theater"><datalist id="platformList">' + PLATFORM_OPTIONS.map(function(p){return '<option value="'+p+'">';}).join('') + '</datalist></div>' +
          '</div>' +
          fxWatchField(d) +
          '<div class="field"><label>Your rating</label>' + stars + '</div>' +
          ((d.id && state.confirmDeleteId === d.id) ? '<p class="screen-kicker" style="color:var(--danger);font-weight:700;margin:-6px 0 12px;">Tap delete again to remove this movie.</p>' : '') +
          '<div class="form-actions">' +
            (isEdit ? '<button type="button" class="btn btn-danger' + (state.confirmDeleteId===d.id?' danger-confirm':'') + '" data-action="delete-show-form">Delete</button>' : '') +
            '<button type="submit" class="btn btn-primary">' + (isEdit ? 'Save changes' : 'Add movie') + '</button>' +
          '</div>' +
        '</form>' +
      '</div>';
    }

    var dayChips = WEEK_ORDER.map(function(i){ var lbl = WEEKDAY_LABELS[i];
      return '<button type="button" class="day-chip wd' + i + (d.airDays.indexOf(i)!==-1?' active':'') + '" data-action="toggle-day" data-day="' + i + '" aria-pressed="' + (d.airDays.indexOf(i)!==-1) + '">' + lbl + '</button>';
    }).join('');
    return '<div class="screen-pad">' +
      '<div class="form-head"><h2>' + (isEdit ? 'Edit show' : 'Add a show') + '</h2><button type="button" data-action="cancel-form">Cancel</button></div>' +
      '<form id="showForm">' +
        '<div class="field"><label>Title</label><input type="text" id="f_title" data-field="title" value="' + (d.title||'').replace(/"/g,'&quot;') + '" placeholder="e.g. Nightbound" required></div>' +
        '<div class="field"><label>Original title (optional)</label><input type="text" id="f_origtitle" data-field="originalTitle" value="' + (d.originalTitle||'').replace(/"/g,'&quot;') + '" placeholder="e.g. 로또 1등도 출근합니다"></div>' +
        seasonLabelField(d) +
        posterSection +
        categoryField(d) +
        genrePickerField(d) +
        nationalityField(d) +
        folderField(d) +
        castField(d) +
        arField(d) +
        '<div class="two-col">' +
          '<div class="field"><label>Total episodes</label><input type="number" id="f_total" data-field="totalEpisodes" min="1" value="' + d.totalEpisodes + '"></div>' +
          (d.aired ? arYearField(d) : '<div class="field"><label>Episode 1 airs</label><input type="date" id="f_date" data-field="firstAirDate" value="' + d.firstAirDate + '"></div>') +
        '</div>' + (d.aired ? arNote() : '') +
        '<div class="field"><label>Episode length (minutes)</label><input type="number" id="f_epmin" data-field="episodeMinutes" min="1" value="' + (d.episodeMinutes||'') + '" placeholder="e.g. 45"></div>' +
        (d.aired ? '' : '<div class="field"><label>Air days</label><div class="day-chips">' + dayChips + '</div></div>' +
        '<div class="sched-drop"><div id="fxDays">' + fxDaysHtml(d) + '</div>' +
        '<div class="field"><label>Release plan <span style="font-weight:400;color:var(--text-muted);">· tap to change a date or time</span></label><div class="release-plan" id="f_plan">' + releasePlanHtml(d) + '</div><p class="plan-hint">A moved date carries on to later episodes. A new time can be for one episode or for later ones too.</p></div></div><!--/sched-drop-->' +
        '<div class="field"><label>Air time (as broadcast)</label><div class="two-col">' +
          '<select id="f_origtz" data-tz-input>' + TZ_OPTIONS.map(function(tz){ return '<option value="' + tz.v + '"' + ((d.airTimeZone||'TH')===tz.v?' selected':'') + '>' + tz.l + '</option>'; }).join('') + '</select>' +
          '<input type="time" id="f_origtime" data-origtime-input value="' + (d.airTimeOriginal||d.airTime) + '">' +
        '</div></div>' +
        '<div class="field"><label>Thai time (auto-converted — used for scheduling)</label><input type="time" id="f_thaitime" value="' + d.airTime + '" disabled></div>') +
        '<div class="two-col">' +
          '<div class="field"><label>Channel</label><input type="text" id="f_channel" data-field="channel" value="' + (d.channel||'').replace(/"/g,'&quot;') + '" placeholder="e.g. ONE31"></div>' +
          '<div class="field"><label>Platform (where you watch)</label><input type="text" id="f_platform" data-field="platform" list="platformList" value="' + (d.platform||'').replace(/"/g,'&quot;') + '" placeholder="e.g. WeTV"><datalist id="platformList">' + PLATFORM_OPTIONS.map(function(p){return '<option value="'+p+'">';}).join('') + '</datalist></div>' +
        '</div>' + fxWatchField(d) +
        ((d.id && state.confirmDeleteId === d.id) ? '<p class="screen-kicker" style="color:var(--danger);font-weight:700;margin:-6px 0 12px;">Tap delete again to remove this show.</p>' : '') +
        '<div class="form-actions">' +
          (isEdit ? '<button type="button" class="btn btn-danger' + (state.confirmDeleteId===d.id?' danger-confirm':'') + '" data-action="delete-show-form">Delete</button>' : '') +
          '<button type="submit" class="btn btn-primary">' + (isEdit ? 'Save changes' : 'Add show') + '</button>' +
        '</div>' +
      '</form>' +
    '</div>';
  }

  /* ---------------- ADD SHOWS TO FOLDER ---------------- */
  function renderAddShowsPanel(){
    var f = getFolder(state.addingShowsFolderId);
    if(!f) return '<div class="screen-pad"><p class="screen-kicker">Folder not found.</p></div>';
    var rows = state.shows.filter(function(s){ return s.type !== 'movie'; }).map(function(s){
      var checked = (s.folderIds||[]).indexOf(f.id) !== -1;
      return '<button type="button" class="checklist-row' + (checked?' checked':'') + '" data-action="toggle-in-folder-panel" data-show="' + s.id + '">' +
        '<span class="checklist-cb">' + (checked?icon('check'):'') + '</span>' +
        '<span class="checklist-poster" style="' + (s.posterImage ? '' : posterStyle(s)) + '">' + posterImgTag(s,'thumbnail') + '</span>' +
        '<span class="checklist-title">' + s.title + '</span>' +
      '</button>';
    }).join('');
    return '<div class="screen-pad">' +
      '<div class="form-head"><h2>Add to "' + f.name + '"</h2><button type="button" data-action="close-addshows">Done</button></div>' +
      (rows || '<p class="screen-kicker">No shows yet — add one from Browse first.</p>') +
    '</div>';
  }

  /* ---------------- SETTINGS ---------------- */
  function statusNoteHtml(){
    if(!state.ghStatus) return '';
    var color = state.ghStatus.type === 'error' ? 'var(--danger)' : state.ghStatus.type === 'success' ? 'var(--teal-strong)' : 'var(--text-muted)';
    return '<p class="sync-note" style="color:' + color + ';font-weight:600;">' + state.ghStatus.msg + '</p>';
  }
  function renderSettings(){
    var trackedShows = state.shows.filter(function(s){ return s.type !== 'movie'; });
    var totalShows = trackedShows.length;
    var totalWatched = trackedShows.reduce(function(a,s){return a+s.watched;},0);
    var completed = trackedShows.filter(function(s){return s.watched>=s.totalEpisodes;}).length;
    var totalMinutes = trackedShows.reduce(function(a,s){return a + s.watched*(s.episodeMinutes||0);},0);
    var hoursWatched = Math.round((totalMinutes/60)*10)/10;

    var syncCard;
    if(state.gh){
      syncCard = '<div class="settings-card"><h3>Sync across devices</h3>' +
        '<div class="sync-row"><span class="sync-dot' + (offIsDown() ? ' down' : '') + '"></span><div><p class="sync-row-title">' + (offIsDown() ? 'Offline' : 'Connected') + ' — ' + state.gh.owner + '/' + state.gh.repo + '</p><p class="sync-row-sub">Last synced ' + fmtRelative(state.lastSyncedAt) + '</p></div></div>' +
        offSettingsHtml() +
        statusNoteHtml() +
        '<button class="btn btn-ghost btn-block btn-sm" data-action="sync-now" style="margin-top:8px;">' + (state.syncing ? 'Syncing…' : 'Sync now') + '</button>' +
        '<button class="btn btn-danger btn-block btn-sm" data-action="disconnect-github" style="margin-top:8px;">Disconnect</button>' +
      '</div>';
    } else {
      syncCard = '<div class="settings-card"><h3>Sync across devices</h3>' +
        '<p class="sync-note">Connect a private GitHub repo to keep your shows in sync between your iPhone and iPad. Create an empty private repo, then a fine-grained token scoped to just that repo with Contents: Read and write — see the README for exact steps.</p>' +
        '<div class="field"><label>GitHub username</label><input type="text" id="gh_owner" placeholder="e.g. warutcha"></div>' +
        '<div class="field"><label>Repo name</label><input type="text" id="gh_repo" placeholder="e.g. twatched-data"></div>' +
        '<div class="field"><label>Personal access token</label><input type="password" id="gh_token" placeholder="fine-grained token"></div>' +
        statusNoteHtml() +
        '<button class="btn btn-primary btn-block" data-action="connect-github">Connect</button>' +
      '</div>';
    }

    return '<div class="screen-pad">' +
      '<h1 class="screen-title">Settings</h1><p class="screen-kicker">Appearance, sync, and your stats.</p>' +

      '<div class="settings-card"><h3>Appearance</h3><div class="segmented">' +
        ['system','light','dark'].map(function(t){
          return '<button data-action="set-theme" data-theme="' + t + '" class="' + (state.theme===t?'active':'') + '">' + (t==='system'?'System':t==='light'?'Light':'Dark') + '</button>';
        }).join('') + '</div></div>' +

      syncCard +
      pushCardHtml() +

      '<div class="settings-card"><h3>Your stats</h3><div class="stat-grid">' +
        '<div class="stat-tile"><span class="n">' + totalShows + '</span><span class="l">Shows tracked</span></div>' +
        '<div class="stat-tile"><span class="n">' + totalWatched + '</span><span class="l">Episodes watched</span></div>' +
        '<div class="stat-tile"><span class="n">' + completed + '</span><span class="l">Completed</span></div>' +
        '<div class="stat-tile"><span class="n">' + hoursWatched + 'h</span><span class="l">Hours watched</span></div>' +
      '</div></div>' +
      '<p style="text-align:center;color:var(--text-muted);font-size:11px;margin:6px 0 0;">TWatched ' + APP_VERSION + '</p>' +
    '</div>';
  }


  /* ---------------- Notifications: Web Push through your own Cloudflare Worker ----------------
     This device signs up with the Worker; the app also sends the Worker the times of upcoming
     episodes (only show id, title, episode number and time). Every 5 minutes the Worker sends a
     notification for each episode that has just aired. Nothing here touches saving or sync. */
  var PUSH_KEY = 'twatched_push_v1';
  var push = { cfg:null, reg:null, sub:null, busy:false, msg:'', status:null, planTimer:null };
  function pushLoad(){ try { push.cfg = JSON.parse(localStorage.getItem(PUSH_KEY) || 'null'); } catch(e){ push.cfg = null; } }
  function pushSave(){ try { if(push.cfg) localStorage.setItem(PUSH_KEY, JSON.stringify(push.cfg)); else localStorage.removeItem(PUSH_KEY); } catch(e){} }
  function pushSupported(){ return ('serviceWorker' in navigator) && ('PushManager' in window) && ('Notification' in window); }
  function pushStandalone(){ return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; }
  function pushDevice(){ return /iPad/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ? 'iPad' : (/iPhone/.test(navigator.userAgent) ? 'iPhone' : 'Browser'); }
  function pushApi(path, body){
    var url = String(push.cfg && push.cfg.url || '').replace(/\/+$/, '') + path, headers = { 'Content-Type':'application/json' };
    if(push.cfg && push.cfg.key) headers['X-App-Key'] = push.cfg.key;
    return fetch(url, { method: body ? 'POST' : 'GET', headers: headers, body: body ? JSON.stringify(body) : undefined, cache:'no-store' }).then(function(r){
      return r.json().catch(function(){ return {}; }).then(function(j){ if(!r.ok) throw new Error(j.error || ('Worker replied ' + r.status)); return j; });
    });
  }
  function pushB64(s){ var b = atob(s.replace(/-/g,'+').replace(/_/g,'/') + '==='.slice((s.length + 3) % 4)), a = new Uint8Array(b.length); for(var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  function pushRefreshSub(){
    if(!push.reg || !push.reg.pushManager) return;
    push.reg.pushManager.getSubscription().then(function(s){ var had = !!push.sub; push.sub = s || null; if(had !== !!push.sub && state.activeTab === 'settings') render(); }).catch(function(){});
  }
  function pushLoadStatus(){
    if(!push.cfg || !push.cfg.key) return;
    pushApi('/status').then(function(st){ push.status = st; if(state.activeTab === 'settings' && !state.overlay) render(); }).catch(function(){});
  }
  // the times of upcoming episodes, from the same calculation the app uses everywhere
  function pushPlanSig(){
    return JSON.stringify(state.shows.filter(function(s){ return s.type !== 'movie'; }).map(function(s){
      return [s.id, s.title, s.firstAirDate, s.airDays, s.airTime, s.episodesPerAiring || 1, s.premiereEpisodes || 0, s.totalEpisodes, s.skipDates || [], isDropped(s) ? 1 : 0, s.dayCounts || [], s.aired ? 1 : 0, s.epDates || {}].concat(s.epTimes ? [s.epTimes] : []); }));
  }
  function pushPlanItems(){
    var now = Date.now(), items = [];
    state.shows.forEach(function(s){
      if(s.type === 'movie' || s.aired || !s.firstAirDate || !s.totalEpisodes || isDropped(s)) return;
      for(var e = 1; e <= Math.min(s.totalEpisodes, 500); e++){
        var d = computeEpisodeDate(s, e), t = d.getTime();
        if(!isNaN(t) && t > now - 3600000) items.push({ id:s.id, t:s.title, ep:e, at:t });
      }
    });
    return items;
  }
  function pushPlanSync(force){
    if(!booted || !push.cfg || !push.cfg.key) return;
    clearTimeout(push.planTimer);
    push.planTimer = setTimeout(function(){
      var sig = pushPlanSig();
      if(!force && sig === push.cfg.planSig && Date.now() - (push.cfg.planAt || 0) < 3*86400000) return;
      pushApi('/plan', { items: pushPlanItems() }).then(function(){ push.cfg.planSig = sig; push.cfg.planAt = Date.now(); pushSave(); }).catch(function(){});
    }, force ? 10 : 1500);
  }
  function pushCardHtml(){
    var h = '<div class="settings-card" id="pushCard"><h3>Notifications</h3>';
    var msg = push.msg ? '<p class="sync-note push-msg">' + stEsc(push.msg) + '</p>' : '';
    if(!pushSupported() || !pushStandalone()){
      return h + '<p class="sync-note" style="margin-top:4px">' + (pushStandalone() ? 'This device can\'t show web app notifications (it needs iOS 16.4 or later).' : 'Open TWatched from its Home Screen icon to turn on notifications.') + '</p></div>';
    }
    if(!push.cfg || !push.cfg.key){
      return h + '<p class="sync-note" style="margin-top:4px">Get a notification when a new episode airs. Paste the address and app key of your Cloudflare Worker.</p>' +
        '<div class="field" style="margin-top:10px"><label>Worker address</label><input type="text" id="push_url" placeholder="https://twatched-push.yourname.workers.dev" autocapitalize="off" autocorrect="off" spellcheck="false"></div>' +
        '<div class="field"><label>App key</label><input type="password" id="push_key" placeholder="the APP_KEY you set on the Worker"></div>' +
        msg + '<button class="btn btn-primary btn-block" data-action="push-connect"' + (push.busy ? ' disabled' : '') + '>' + (push.busy ? 'Checking…' : 'Connect') + '</button></div>';
    }
    var on = !!push.sub, st = push.status, next = st && st.next && st.next[0];
    h += '<div class="sync-row"><span class="sync-dot' + (on ? '' : ' off') + '"></span><div><p class="sync-row-title">' + (on ? 'On for this ' + pushDevice() : 'Off on this ' + pushDevice()) + '</p>' +
      '<p class="sync-row-sub">' + (next ? 'Next: ' + stEsc(next.t) + ' · Ep ' + next.ep + ' · ' + fmtDateTime(new Date(next.at)) : (st ? 'No upcoming episodes yet' : 'Connected to your Worker')) + '</p></div></div>' + msg;
    if(!on) h += '<button class="btn btn-primary btn-block" data-action="push-on" style="margin-top:10px"' + (push.busy ? ' disabled' : '') + '>Turn on notifications</button>';
    else h += '<button class="btn btn-ghost btn-block btn-sm" data-action="push-test" style="margin-top:10px"' + (push.busy ? ' disabled' : '') + '>Send a test notification</button>' +
      '<button class="btn btn-ghost btn-block btn-sm" data-action="push-off" style="margin-top:8px"' + (push.busy ? ' disabled' : '') + '>Turn off on this ' + pushDevice() + '</button>';
    return h + '<button type="button" class="link-btn" data-action="push-forget">Change Worker</button></div>';
  }
  function pushConnect(){
    var url = (document.getElementById('push_url') || {}).value || '', key = (document.getElementById('push_key') || {}).value || '';
    url = url.trim(); key = key.trim();
    if(!/^https:\/\/[^\s]+$/.test(url) || !key){ push.msg = 'Enter the Worker address (starting with https://) and the app key.'; render(); return; }
    push.cfg = { url:url, key:key }; push.busy = true; push.msg = ''; render();
    pushApi('/vapid').then(function(v){ push.cfg.vapid = v.publicKey; return pushApi('/status'); }).then(function(st){
      push.status = st; push.busy = false; pushSave(); push.msg = 'Connected. Now turn notifications on for this device.'; pushPlanSync(true); render();
    }).catch(function(e){ push.cfg = null; push.busy = false; push.msg = 'Couldn\'t connect: ' + e.message; render(); });
  }
  function pushOn(){
    if(!push.reg || !push.cfg || !push.cfg.vapid){ push.msg = 'Not ready yet. Close and reopen TWatched, then try again.'; render(); return; }
    push.busy = true; push.msg = '';
    var p;
    // called straight from the tap: iPhone only shows the permission prompt for a direct tap
    try { p = push.reg.pushManager.subscribe({ userVisibleOnly:true, applicationServerKey: pushB64(push.cfg.vapid) }); } catch(e){ p = Promise.reject(e); }
    render();
    p.then(function(sub){ push.sub = sub; return pushApi('/subscribe', { subscription: sub.toJSON(), device: pushDevice() }); }).then(function(){
      push.busy = false; push.msg = 'Notifications are on. Try “Send a test notification”.'; pushPlanSync(true); pushLoadStatus(); render();
    }).catch(function(e){
      push.busy = false;
      push.msg = (window.Notification && Notification.permission === 'denied') ? 'Notifications are blocked for TWatched. Allow them in iPhone Settings → Notifications → TWatched, then try again.' : 'Couldn\'t turn on: ' + (e && e.message || e);
      render();
    });
  }
  function pushOff(){
    var s = push.sub; if(!s) return;
    push.busy = true; render();
    var endpoint = s.endpoint;
    s.unsubscribe().catch(function(){}).then(function(){ return pushApi('/unsubscribe', { endpoint:endpoint }).catch(function(){}); }).then(function(){
      push.sub = null; push.busy = false; push.msg = 'Notifications are off on this device.'; render();
    });
  }
  function pushTest(){
    if(!push.sub) return;
    push.busy = true; push.msg = ''; render();
    pushApi('/test', { endpoint: push.sub.endpoint }).then(function(r){
      push.busy = false; push.msg = r.sent ? 'Sent. It should arrive in a few seconds.' : 'Not delivered: ' + ((r.errors && r.errors[0]) || 'unknown error'); render();
    }).catch(function(e){ push.busy = false; push.msg = 'Couldn\'t send: ' + e.message; render(); });
  }
  // a tapped notification opens that show
  function openShowFromNotification(id){
    var s = getShow(id); if(!s) return;
    if(stShare.open) stShareClose();
    stCloseStory(); state.rateSheet = null;
    state.detailShowId = id; state.confirmDeleteId = null; state.scoreBoxOpen = false; state.paceBoxOpen = false; stCloseSheet();
    if(isWideLayout()){ saveTabScroll(); state.overlay = null; state.activeTab = 'browse'; render(); restoreTabScroll(); }
    else { openOverlay('detail'); render(); }
  }
  pushLoad();

  /* ---------------- Keeping up: how soon after an episode airs you watch it ----------------
     Read-only: uses the tick times in show.watchLog (kept since v2.11) and the same air-date
     calculation as everywhere else. Nothing here writes to saved data or touches sync. */
  // [stats label, badge label, upper limit in hours, colour, emoji, watcher type, line, meaning]
  var KU_B = [
    ['Live', 'Live', 3, '--st-s4', '⚡', 'Live watcher', 'You’re there when it drops.', 'Within 3 hours of airing'],
    ['Same day', 'Same day', 24, '--st-s3', '☀️', 'Same-day watcher', 'You rarely let a day go by.', 'Later the same day (3–24 h)'],
    ['1–3 days', 'Next day', 72, '--st-s2', '🌙', 'Next-day watcher', 'You save it for the day after.', '1–3 days after airing'],
    ['4–7 days', 'Within a week', 168, '--st-s1', '📅', 'Weekly watcher', 'You catch up within the week.', '4–7 days after airing'],
    ['Later', 'Catch-up', Infinity, '--st-q2', '🐢', 'Catch-up watcher', 'You let them pile up, then dive in.', 'More than a week later']
  ];
  function kuBucket(h){ for(var i = 0; i < KU_B.length; i++) if(h < KU_B[i][2]) return i; return KU_B.length - 1; }
  function kuFmt(h){
    if(h < 1) return Math.max(1, Math.round(h*60)) + ' min';
    if(h < 23.5) return Math.round(h) + ' h';
    var d = h/24;
    if(d < 10) return (Math.round(d*10)/10) + ' day' + (Math.round(d*10)/10 === 1 ? '' : 's');
    if(d < 60) return Math.round(d) + ' days';
    if(d < 365) return Math.round(d/30.4) + ' mo';
    var y = Math.round(d/365*10)/10; return y + ' yr';
  }
  function kuMedian(a){ var s = a.slice().sort(function(x,y){ return x-y; }), m = s.length >> 1; return s.length ? (s.length % 2 ? s[m] : (s[m-1]+s[m])/2) : 0; }
  // air times, remembered per schedule (long shows would otherwise recount the calendar on every render)
  var kuAirCache = {};
  function kuAir(show, ep){
    var sig = show.id + '|' + (show.aired ? 'A' : '') + '|' + (show.skipDates || []).join(',') + '|' + show.firstAirDate + '|' + show.airTime + '|' + (show.airDays || []).join(',') + '|' + schedSig(show);
    var c = kuAirCache[sig]; if(!c){ c = kuAirCache[sig] = {}; }
    if(!(ep in c)){ var d = computeEpisodeDate(show, ep); c[ep] = stValid(d) ? d.getTime() : null; }
    return c[ep];
  }
  // hours between the episode's air time and the tick (watched before it "aired" counts as 0)
  function kuLag(show, ep){
    if(!show || show.type === 'movie' || show.aired) return null;
    var ts = show.watchLog && show.watchLog[String(ep)]; if(!ts || typeof ts !== 'number') return null;
    var air = kuAir(show, ep); if(air == null) return null;
    return Math.max(0, (ts - air) / 3600000);
  }
  function kuShowLags(show){
    var out = []; if(!show || show.type === 'movie') return out;
    for(var e = 1; e <= Math.min(show.watched || 0, show.totalEpisodes || 0); e++){ var l = kuLag(show, e); if(l != null) out.push(l); }
    return out;
  }
  // the series' usual pace, only once at least 2 episodes have a watch time
  function kuShowPace(show){ if(isDropped(show)) return null; var l = kuShowLags(show); if(l.length < 2) return null; var m = kuMedian(l); return { b:kuBucket(m), med:m, n:l.length }; }
  function kuEntries(s, e){
    var out = [], untimed = 0;
    state.shows.forEach(function(show){ if(show.type === 'movie') return;
      for(var ep = 1; ep <= Math.min(show.watched || 0, show.totalEpisodes || 0); ep++){
        var ts = show.watchLog && show.watchLog[String(ep)];
        if(!ts){ if(show.aired) continue; var ad = computeEpisodeDate(show, ep); if(stValid(ad) && ad >= s && ad < e) untimed++; continue; }
        if(ts < s.getTime() || ts >= e.getTime()) continue;
        var l = kuLag(show, ep); if(l == null) continue;
        out.push({ show:show, ep:ep, lag:l });
      } });
    return { list:out, untimed:untimed };
  }
  function kuSummary(){
    var r = statsRange(), E = kuEntries(r.s, r.e), L = E.list.map(function(x){ return x.lag; });
    if(!L.length) return null;
    var cnt = KU_B.map(function(){ return 0; }); L.forEach(function(h){ cnt[kuBucket(h)]++; });
    var by = {}; E.list.forEach(function(x){ (by[x.show.id] = by[x.show.id] || { s:x.show, l:[] }).l.push(x.lag); });
    var rows = Object.keys(by).map(function(k){ return { s:by[k].s, m:kuMedian(by[k].l), n:by[k].l.length }; }).sort(function(a,b){ return a.m - b.m || b.n - a.n; });
    return { L:L, cnt:cnt, med:kuMedian(L), rows:rows, untimed:E.untimed };
  }

  // Stats card
  function stKeepCard(st){
    var k = kuSummary(); if(!k) return '';
    var L = k.L, cnt = k.cnt, rows = k.rows, sameDay = cnt[0] + cnt[1];
    var lmax = Math.log(rows[rows.length-1].m + 1) || 1;
    return '<div class="st-card"><h3>Keeping up</h3><p class="st-sub">How soon after an episode airs you watch it · ' + stEsc(state.statsMode === 'all' ? 'all time' : statsShortLabel()) + '</p>' +
      '<div class="ku-big">' + kuFmt(k.med) + '<small> typical wait</small></div>' +
      '<p class="st-sub" style="margin:2px 0 0">Half your episodes were watched within ' + kuFmt(k.med) + ' of airing · ' + Math.round(sameDay/L.length*100) + '% the same day</p>' +
      '<div class="st-track st-track--big" style="margin-top:12px">' + cnt.map(function(c, i){ return c ? '<span style="flex:' + c + ';background:var(' + KU_B[i][3] + ')" data-tip="' + stEsc(KU_B[i][0] + ': ' + c + ' episode' + (c === 1 ? '' : 's')) + '"></span>' : ''; }).join('') + '</div>' +
      '<div class="ku-legend">' + KU_B.map(function(b, i){ return '<span><i style="background:var(' + b[3] + ')"></i>' + b[0] + '<b>' + Math.round(cnt[i]/L.length*100) + '%</b></span>'; }).join('') + '</div>' +
      '<p class="st-sub" style="margin:14px 0 4px"><b style="color:var(--text)">By show</b> · fastest first</p><div class="st-rows">' +
      rows.map(function(x){ return '<div class="st-row"><span class="nm ku-nm" title="' + stEsc(x.s.title) + '">' + stPoster(x.s) + '<span class="ku-t">' + stEsc(x.s.title) + '</span></span><div class="st-lane"><div class="ku-bar" style="width:' + Math.min(100, Math.max(3, Math.log(x.m+1)/lmax*100)) + '%;background:var(' + KU_B[kuBucket(x.m)][3] + ')" data-tip="' + stEsc(x.s.title + ' · typically ' + kuFmt(x.m) + ' after airing · ' + x.n + ' ep') + '"></div></div><span class="val">' + kuFmt(x.m) + '</span></div>'; }).join('') + '</div>' +
      '<p class="st-note">Based on ' + L.length + ' episode' + (L.length === 1 ? '' : 's') + ' with a watch time.' + (k.untimed ? ' ' + k.untimed + ' earlier tick' + (k.untimed === 1 ? ' has' : 's have') + ' no watch time and ' + (k.untimed === 1 ? 'is' : 'are') + ' left out.' : '') + '</p></div>';
  }

  // Series page: "Your pace" (closed by default, like "Your series score")
  function paceBoxHtml(show){
    if(show.type === 'movie') return '';
    var lags = kuShowLags(show); if(!lags.length) return '';
    var med = kuMedian(lags), fast = null, bars = '', mx = 0, seen = {}, key = '';
    var open = !!state.paceBoxOpen;
    var head = '<button type="button" class="score-head" data-action="toggle-pace-box" aria-expanded="' + open + '"><span class="lbl">Your pace</span><span class="sum">' + KU_B[kuBucket(med)][4] + ' ' + kuFmt(med) + ' after airing</span><span class="chev">' + icon('down') + '</span></button>';
    if(!open) return '<div class="score-box pace-box">' + head + '</div>';
    var total = show.totalEpisodes || 0, upto = Math.min(show.watched || 0, total);
    for(var e = 1; e <= upto; e++){ var l = kuLag(show, e); if(l != null){ mx = Math.max(mx, l); seen[kuBucket(l)] = 1; if(fast == null || l < fast[1]) fast = [e, l]; } }
    var lm = Math.log(mx + 1) || 1, every = total > 16 ? 5 : 1;
    for(var e2 = 1; e2 <= total; e2++){
      var l2 = e2 <= upto ? kuLag(show, e2) : null;
      bars += '<div class="' + (l2 != null ? 'has' : '') + '" style="height:' + (l2 != null ? Math.max(10, Math.log(l2+1)/lm*100) : 7) + '%;' + (l2 != null ? 'background:var(' + KU_B[kuBucket(l2)][3] + ')' : '') + '">' + ((e2 === 1 || e2 % every === 0) ? '<small>' + e2 + '</small>' : '') + '</div>';
    }
    for(var i = 0; i < KU_B.length; i++) if(seen[i]) key += '<span><i style="background:var(' + KU_B[i][3] + ')"></i>' + KU_B[i][0] + '</span>';
    return '<div class="score-box pace-box open">' + head + '<div class="score-inner">' +
      '<p class="pace-note">You usually watch this one <b>' + kuFmt(med) + '</b> after it airs' + (fast && lags.length > 1 ? ' · fastest Ep ' + fast[0] + ' (' + kuFmt(fast[1]) + ')' : '') + '</p>' +
      '<div class="score-graph pace-graph">' + bars + '</div>' +
      '<div class="pace-key">' + key + '<em>Shorter bar = watched sooner</em></div>' +
      (upto > lags.length ? '<p class="pace-note" style="margin:8px 0 0">Grey bars: ticked before watch times were kept.</p>' : '') +
    '</div></div>';
  }
  // Episode list: the date, with a small "x after" under it
  function kuDateCell(show, ep, d){
    if(show.aired) return '';
    var l = kuLag(show, ep);
    if(l == null) return '<span class="ep-row__date">' + wdDot(d) + fmtDate(d) + '</span>';
    return '<span class="ep-row__date ku-date"><span>' + wdDot(d) + fmtDate(d) + '</span><span class="ku-tag" style="--c:var(' + KU_B[kuBucket(l)][3] + ')">' + (l < 1 ? 'within the hour' : kuFmt(l) + ' after') + '</span></span>';
  }
  // Browse: emoji at the bottom-right of the poster
  function kuShowBadge(show){
    if(show.type === 'movie') return '';
    var p = kuShowPace(show); if(!p) return '';
    return '<span class="ku-corner" aria-label="Pace: ' + KU_B[p.b][1] + '">' + KU_B[p.b][4] + '</span>';
  }
  function kuAnyBadge(){ for(var i = 0; i < state.shows.length; i++) if(kuShowPace(state.shows[i])) return true; return false; }
  function kuInfoBtn(){ return kuAnyBadge() ? '<button type="button" class="ku-info" data-action="ku-key" aria-label="What the poster emoji mean">i</button>' : ''; }
  function kuListLabel(show){ var p = kuShowPace(show); return p ? ' · ' + KU_B[p.b][4] + ' ' + KU_B[p.b][1] : ''; }
  function kuOpenKey(){
    var by = KU_B.map(function(){ return []; });
    state.shows.forEach(function(s){ var p = kuShowPace(s); if(p) by[p.b].push(s); });
    stOpenSheet('<h4>Pace badges</h4><p class="kk-sub">The emoji on a poster shows how soon after an episode airs you usually watch that series.</p>' +
      KU_B.map(function(x, i){ return '<div class="kk-row"><span class="kk-e">' + x[4] + '</span><div class="kk-t"><b>' + x[1] + '</b><span>' + x[7] + '</span></div><div class="kk-p">' + (by[i].length ? by[i].slice(0,3).map(function(s){ return stPoster(s); }).join('') + (by[i].length > 3 ? '<em>+' + (by[i].length - 3) + '</em>' : '') : '<em>—</em>') + '</div></div>'; }).join('') +
      '<p class="kk-note">Shows up once a series has 2 or more episodes with a watch time.</p>');
  }
  // Wrap: two cards, "You're a … watcher" (dial) and the race
  function kuWrapCards(){
    var k = kuSummary(); if(!k || k.L.length < 3) return [];
    var L = k.L, cnt = k.cnt, med = k.med, b = kuBucket(med), rows = k.rows, lab = stWrapLabel(), out = [];
    var pct = function(i){ return Math.round(cnt[i]/L.length*100); };
    var R = 54, C = 2*Math.PI*R, off = 0, segs = '', gap = cnt.filter(function(c){ return c; }).length > 1 ? 2 : 0;
    cnt.forEach(function(c, i){ if(!c) return; var len = c/L.length*C; segs += '<circle cx="70" cy="70" r="' + R + '" fill="none" stroke="var(--kw' + i + ')" stroke-width="16" stroke-dasharray="' + Math.max(0.5, len - gap).toFixed(2) + ' ' + (C - Math.max(0.5, len - gap)).toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '" transform="rotate(-90 70 70)"/>'; off += len; });
    out.push({ edge:'#0A1A33', bg:'linear-gradient(165deg,#2A5BA8,#0A1A33 70%)', html:
      '<div class="st-k">' + stEsc(lab) + ' · Keeping up</div><div class="st-h">You’re a<br>' + KU_B[b][5] + '</div>' +
      '<div class="kw-dial st-fit"><svg viewBox="0 0 140 140"><circle cx="70" cy="70" r="' + R + '" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="16"/>' + segs + '</svg><div class="kw-mid"><span>' + KU_B[b][4] + '</span><b>' + kuFmt(med) + '</b><small>typical wait</small></div></div>' +
      '<div class="kw-list">' + KU_B.map(function(x, i){ return '<div class="' + (i === b ? 'on' : '') + '"><span>' + x[4] + '</span><em>' + x[1] + '</em><b>' + pct(i) + '%</b></div>'; }).join('') + '</div>' +
      '<div class="kw-fast">' + stPoster(rows[0].s) + '<div><small>Fastest</small><b>' + stEsc(rows[0].s.title) + '</b><span>' + kuFmt(rows[0].m) + ' after airing</span></div></div>' });
    var top = rows.slice(0, 5), lmax = Math.log(24*14 + 1), P = function(h){ return Math.min(100, Math.log(h+1)/lmax*100); };
    var tick = function(h, t){ return '<span class="kw-tick" style="left:' + P(h) + '%"><i></i><em>' + t + '</em></span>'; };
    out.push({ edge:'#0A1A33', bg:'linear-gradient(165deg,#2A5BA8,#0A1A33 70%)', html:
      '<div class="st-k">' + stEsc(lab) + ' · Keeping up</div><div class="kw-emo">' + KU_B[b][4] + '</div><div class="st-h" style="margin-top:4px">' + KU_B[b][5] + '</div>' +
      '<div class="st-p">' + KU_B[b][6] + ' Typical wait: <b>' + kuFmt(med) + '</b>.</div>' +
      '<div class="kw-race st-fit st-fit-h" style="height:' + (top.length*80 + 28) + 'px"><div class="kw-field">' + tick(0,'Aired') + tick(24,'1 day') + tick(168,'1 week') +
        top.map(function(x){ var p = P(x.m); return '<div class="kw-lane"><div class="kw-run" style="left:' + p + '%">' + stPoster(x.s) + '<span class="kw-val' + (p > 62 ? ' l' : '') + '">' + kuFmt(x.m) + '</span></div></div>'; }).join('') +
      '</div></div>' +
      '<p class="st-p kw-foot">' + (rows.length > 5 ? 'Your ' + top.length + ' fastest series' : 'Each poster sits at that series’ typical wait') + '</p>' });
    return out;
  }

  /* ---------------- Breaks: an air day with no episode (v2.18) ----------------
     show.skipDates holds 'YYYY-MM-DD' days. computeEpisodeDate doesn't count them, so every later
     episode moves to the next air day; everything else (Home, release plan, notifications, Keeping up)
     follows on its own. The list syncs like any other field of the series. */
  function skIsAirDay(show, iso){
    var d = new Date(iso + 'T00:00:00'); if(isNaN(d.getTime())) return false;
    var base = new Date(show.firstAirDate + 'T00:00:00'), days = (show.airDays && show.airDays.length) ? show.airDays : [base.getDay()];
    return days.indexOf(d.getDay()) !== -1 && d >= base;
  }
  // breaks that actually move something: on an air day, and not after the last episode
  function skActive(show){
    if(!show || show.type === 'movie' || show.aired || !(show.skipDates && show.skipDates.length) || !show.firstAirDate) return [];
    var last = computeEpisodeDate(show, show.totalEpisodes || 1), lastIso = isoDate(last);
    return show.skipDates.filter(function(x, i, a){ return a.indexOf(x) === i && skIsAirDay(show, x) && x < lastIso; }).sort();
  }
  function skFirstEpOn(show, ep){ var iso = isoDate(computeEpisodeDate(show, ep)); while(ep > 1 && isoDate(computeEpisodeDate(show, ep - 1)) === iso) ep--; return ep; }
  function skLastEpOn(show, ep){ var iso = isoDate(computeEpisodeDate(show, ep)); while(ep < show.totalEpisodes && isoDate(computeEpisodeDate(show, ep + 1)) === iso) ep++; return ep; }
  function skOpenSheet(showId, ep){
    var show = getShow(showId); if(!show || show.type === 'movie' || ep <= show.watched || ep > show.totalEpisodes) return;
    var a = skFirstEpOn(show, ep); if(a <= show.watched) a = show.watched + 1;
    var b = skLastEpOn(show, ep), d = computeEpisodeDate(show, ep), iso = isoDate(d);
    var after = JSON.parse(JSON.stringify(show)); after.skipDates = (show.skipDates || []).concat([iso]);
    var row = function(e, tag){ return '<li><span>Ep ' + e + (tag || '') + '</span><s>' + fmtDate(computeEpisodeDate(show, e)) + '</s><b>' + fmtDate(computeEpisodeDate(after, e)) + '</b></li>'; };
    var rows = '', upto = Math.min(show.totalEpisodes, a + 2);
    for(var e = a; e <= upto; e++) rows += row(e, e === show.totalEpisodes ? ' (last)' : '');
    if(upto < show.totalEpisodes) rows += (upto < show.totalEpisodes - 1 ? '<li class="dots"><span>…</span></li>' : '') + row(show.totalEpisodes, ' (last)');
    var eps = a === b ? 'Episode ' + a + ' was' : 'Episodes ' + a + '–' + b + ' were';
    stOpenSheet('<h4>No episode on ' + fmtDate(d) + '?</h4><p class="kk-sub">' + stEsc(show.title) + ' · ' + eps + ' due ' + fmtDateTime(d) + '. Mark this day as a break and every later episode moves to the next air day.</p>' +
      '<ul class="sk-prev">' + rows + '</ul>' +
      '<div class="sk-acts"><button type="button" class="btn btn-ghost" data-action="stats-close-sheet">Cancel</button><button type="button" class="btn btn-primary" data-action="skip-confirm" data-show="' + show.id + '" data-date="' + iso + '">Skip ' + WEEKDAY_LABELS[d.getDay()] + ' ' + d.getDate() + '</button></div>' +
      '<p class="kk-note" style="text-align:center">You can undo this from the episode list.</p>');
  }
  function skConfirm(showId, iso){
    var show = getShow(showId); if(!show || !/^\d{4}-\d{2}-\d{2}$/.test(iso || '')) return;
    stCloseSheet();
    var list = (show.skipDates || []).slice(); if(list.indexOf(iso) === -1) list.push(iso);
    show.skipDates = list.sort();
    touch(); render(); showToast(fmtDate(new Date(iso + 'T00:00:00')) + ' skipped · later episodes moved');
  }
  function skUndo(showId, iso){
    var show = getShow(showId); if(!show || !show.skipDates) return;
    var list = show.skipDates.filter(function(x){ return x !== iso; });
    if(list.length) show.skipDates = list; else delete show.skipDates;
    touch(); render(); showToast('Break removed · ' + fmtDate(new Date(iso + 'T00:00:00')));
  }
  function skBreakRow(show, iso){
    return '<li class="ep-row ep-row--break"><span class="ep-row__num">' + icon('close') + '</span><span class="ep-row__title">No episode <small>break</small></span><span class="ep-row__date">' + wdDot(new Date(iso + 'T00:00:00')) + fmtDate(new Date(iso + 'T00:00:00')) + '</span>' +
      '<button type="button" class="sk-undo" data-action="skip-undo" data-show="' + show.id + '" data-date="' + iso + '">Undo</button></li>';
  }
  function skScheduleNote(show){
    var a = skActive(show); if(!a.length) return '';
    return a.length <= 3 ? ' · break ' + a.map(function(x){ return fmtDate(new Date(x + 'T00:00:00')); }).join(', ') : ' · ' + a.length + ' breaks';
  }

  /* Home card: press and hold for a small menu (Open series · No episode on …?)
     v2.18.1: feels like an iPhone preview. The card sinks a little while you hold it, then pops up
     over a soft blur and the menu springs out of it; letting go early bounces it back. A light tap
     is played where the phone allows it from a web app. Nothing on screen can be text-selected. */
  var skPress = { timer:null, x:0, y:0, card:null, fired:0 };
  var SK_HOLD = 450;
  var skHapEl = null;
  function skHaptic(){
    try {
      if(navigator.vibrate){ navigator.vibrate(12); return; }
      if(!skHapEl){
        skHapEl = document.createElement('label'); skHapEl.className = 'sk-hap'; skHapEl.setAttribute('aria-hidden', 'true');
        skHapEl.innerHTML = '<input type="checkbox" switch tabindex="-1">';
        document.body.appendChild(skHapEl);
      }
      skHapEl.click();
      var inp = skHapEl.querySelector('input'); if(document.activeElement === inp) inp.blur();
    } catch(e){}
  }
  function skMenuClose(now){
    var m = document.getElementById('skMenu'); if(!m) return;
    var src = m._card;
    var done = function(){ if(m.parentNode) m.parentNode.removeChild(m); if(src) src.classList.remove('sk-hidden'); if(!document.getElementById('skMenu')) document.documentElement.classList.remove('sk-menu-open'); };
    m.id = ''; 
    if(now === true || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)){ done(); return; }
    m.classList.add('closing'); setTimeout(done, 190);
  }
  function skMenuOpen(card){
    var id = card.getAttribute('data-show'), show = getShow(id); if(!show) return;
    var isTile = card.classList.contains('tile');   // v2.20: Browse posters — Open series · Stop / Resume watching
    var info = isTile ? null : getNextEpisodeInfo(show, Date.now()); if(info && info.completed) return;
    if(isTile && !skTileCanMenu(card)) return;
    skMenuClose(true);
    // the card is slightly shrunk while held: use its real size, centred on where it is now
    var b = card.getBoundingClientRect(), W = card.offsetWidth, H = card.offsetHeight;
    var r = { left:b.left - (W - b.width)/2, top:b.top - (H - b.height)/2, width:W, height:H }; r.right = r.left + W; r.bottom = r.top + H;
    var wrap = document.createElement('div');
    wrap.id = 'skMenu'; wrap.className = 'sk-menu'; wrap._card = card;
    var clone = card.cloneNode(true); clone.removeAttribute('data-action'); clone.classList.remove('sk-pressing'); clone.classList.add('sk-lifted');
    Array.prototype.forEach.call(clone.querySelectorAll('[data-action]'), function(el){ el.removeAttribute('data-action'); });
    clone.style.cssText = 'position:fixed;left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;margin:0;';
    var below = r.bottom + 132 < window.innerHeight, left = isTile ? Math.max(12, Math.min(r.left, window.innerWidth - 12 - 230)) : Math.max(12, r.left + 8);
    var menu = '<div class="sk-pop' + (below ? '' : ' up') + '" style="left:' + left + 'px;' + (below ? 'top:' + (r.bottom + 10) : 'top:' + Math.max(12, r.top - 118)) + 'px">' +
      '<button type="button" data-action="sk-menu-open" data-show="' + id + '">' + icon('right') + 'Open series</button>' +
      (isTile ? (isDropped(show) ? '<button type="button" data-action="sk-menu-resume" data-show="' + id + '">' + icon('play') + 'Resume watching</button>'
                                 : '<button type="button" class="sk-pop__warn" data-action="sk-menu-drop" data-show="' + id + '">' + icon('stop') + 'Stop watching</button>')
              : show.aired ? '' : '<button type="button" data-action="sk-menu-skip" data-show="' + id + '" data-ep="' + info.number + '">' + icon('close') + 'No episode on ' + fmtDate(info.airDate) + '?</button>') + '</div>';
    wrap.innerHTML = '<div class="sk-dim" data-action="sk-menu-close"></div>' + menu;
    wrap.insertBefore(clone, wrap.children[1]);
    document.body.appendChild(wrap); document.documentElement.classList.add('sk-menu-open');
    card.classList.add('sk-hidden'); card.classList.remove('sk-pressing');
    skHaptic();
  }
  function skTileCanMenu(t){ var s = getShow(t.getAttribute('data-show')); return !!(s && !state.browseEditMode && !t.closest('.sk-menu') && (isDropped(s) || canDrop(s))); }
  function skPressCancel(){ clearTimeout(skPress.timer); skPress.timer = null; if(skPress.card) skPress.card.classList.remove('sk-pressing'); skPress.card = null; }
  document.addEventListener('pointerdown', function(e){
    var card = e.target.closest && (e.target.closest('.ep-card[data-show]') || e.target.closest('.tile[data-show]'));
    if(card && card.classList.contains('tile') && (e.target.closest('.tile-rm') || !skTileCanMenu(card))) card = null;
    if(!card || e.target.closest('.check-btn') || e.target.closest('.stop-btn') || (e.pointerType === 'mouse' && e.button !== 0) || document.getElementById('skMenu')) return;
    skPressCancel(); skPress.card = card; skPress.x = e.clientX; skPress.y = e.clientY;
    card.classList.add('sk-pressing');
    skPress.timer = setTimeout(function(){ var c = skPress.card; skPress.timer = null; skPress.card = null; if(!c || !document.body.contains(c)) return; skPress.fired = Date.now(); skMenuOpen(c); }, SK_HOLD);
  });
  document.addEventListener('pointermove', function(e){ if(skPress.card && (Math.abs(e.clientX - skPress.x) > 8 || Math.abs(e.clientY - skPress.y) > 8)) skPressCancel(); });
  document.addEventListener('pointerup', function(){ if(skPress.timer) skPressCancel(); });
  document.addEventListener('pointercancel', skPressCancel);
  window.addEventListener('scroll', function(){ if(skPress.card) skPressCancel(); }, { passive:true });
  // the tap that ends a long press must not also open the card
  document.addEventListener('click', function(e){ var t = e.target.closest ? e.target : null; if(t && t.closest('.sk-hap')) return; if(skPress.fired && Date.now() - skPress.fired < 900 && !(t && t.closest('.sk-pop button'))){ skPress.fired = 0; e.preventDefault(); e.stopPropagation(); } }, true);
  document.addEventListener('contextmenu', function(e){
    if(!e.target.closest) return;
    var c = e.target.closest('.ep-card[data-show]') || e.target.closest('.tile[data-show]');
    if(c || e.target.closest('.sk-menu')){ e.preventDefault(); if(c && !document.getElementById('skMenu') && (!c.classList.contains('tile') || skTileCanMenu(c))){ skPressCancel(); skPress.fired = Date.now(); skMenuOpen(c); } }
  });
  document.addEventListener('selectstart', function(e){ if(document.getElementById('skMenu') || (e.target.closest && (e.target.closest('.ep-card') || e.target.closest('.tile')))) e.preventDefault(); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') skMenuClose(); });

  /* Menu bar: the highlight slides from tab to tab, with a little stretch, like Instagram's */
  var NAV_TABS = ['home','browse','stats','settings'];
  function navSlide(from, to){
    var nav = document.querySelector('.app-screen[style*="block"] .tab-nav'); if(!nav) return;
    var ind = nav.querySelector('.tab-ind'), btn = nav.querySelector('.tab-nav-btn.active .icon');
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(still || !ind || !ind.animate || from < 0 || from === to){ navPressedAt = 0; return; }
    var w = ind.getBoundingClientRect().width + 4, a = from * w, b = to * w, mid = (a + b) / 2, stretch = 1 + Math.min(0.32, Math.abs(to - from) * 0.12);
    try {
      ind.animate([{ transform:'translateX(' + a + 'px)' }, { transform:'translateX(' + mid + 'px) scale(' + stretch + ',0.9)', offset:0.45 }, { transform:'translateX(' + b + 'px)' }],
        { duration:420, easing:'cubic-bezier(.3,.9,.3,1.04)' });
      if(btn) btn.animate([{ transform:'scale(.82)' }, { transform:'scale(1.12)', offset:0.55 }, { transform:'scale(1)' }], { duration:360, easing:'ease-out' });
      if(navPressedAt && Date.now() - navPressedAt < 1500) nav.animate([{ transform:'translateX(-50%) scale(1.035)' }, { transform:'translateX(-50%) scale(1)' }], { duration:280, easing:'cubic-bezier(.3,1.3,.5,1)' });
    } catch(e){}
    navPressedAt = 0;
  }
  var navPressedAt = 0;
  document.addEventListener('pointerdown', function(e){ var nav = e.target.closest && e.target.closest('.tab-nav'); if(nav){ nav.classList.add('is-pressed'); navPressedAt = Date.now(); } });
  function navRelease(){ Array.prototype.forEach.call(document.querySelectorAll('.tab-nav.is-pressed'), function(n){ n.classList.remove('is-pressed'); }); }
  document.addEventListener('pointerup', navRelease); document.addEventListener('pointercancel', navRelease);

  /* ---------------- Stopped watching (v2.20) ----------------
     show.dropped = { at: time you stopped, reason: one of DROP_REASONS keys (optional) }.
     A dropped series keeps all its episodes, ratings and watch times; it just leaves Up next, Coming up,
     notifications and Browse → All, and lives on the Dropped shelf until you resume. Syncs like any field. */
  var DROP_REASONS = [['slow','😴','Too slow'],['bored','🙄','Lost interest'],['worse','😕','Story went downhill'],['time','⏳','No time'],['notme','🤷','Not for me']];
  function isDropped(s){ return !!(s && s.type !== 'movie' && s.dropped && (s.watched || 0) < (s.totalEpisodes || 0)); }
  function canDrop(s){ return !!(s && s.type !== 'movie' && (s.watched || 0) < (s.totalEpisodes || 0)); }
  function dropReason(s){ var k = s && s.dropped && s.dropped.reason; for(var i = 0; i < DROP_REASONS.length; i++) if(DROP_REASONS[i][0] === k) return DROP_REASONS[i]; return null; }
  function dropReasonText(s){ var r = dropReason(s); return r ? r[1] + ' ' + r[2] : ''; }
  function dropDateText(s){ var d = new Date(s.dropped && s.dropped.at); return isNaN(d.getTime()) ? '' : ST_MON[d.getMonth()] + ' ' + d.getDate(); }
  function dropAtText(s){ return s.watched > 0 ? 'At Episode ' + s.watched : 'Before Episode 1'; }
  function dropBannerHtml(show){
    if(!isDropped(show)) return '';
    var why = dropReasonText(show), when = dropDateText(show);
    return '<div class="drop-box" data-action="drop-edit" data-show="' + show.id + '" role="button" aria-label="Change why you stopped">' +
      '<span class="drop-box__ic">' + icon('stop') + '</span>' +
      '<div class="drop-box__txt"><b>Stopped watching</b><span>' + dropAtText(show) + '</span><small>' + [why, when].filter(Boolean).join(' · ') + '</small></div>' +
      '<button type="button" class="drop-box__btn" data-action="drop-resume" data-show="' + show.id + '">Resume</button></div>';
  }
  function dropHeroBtn(show){
    if(isDropped(show)) return '<button class="icon-btn icon-btn--resume" data-action="drop-resume" data-show="' + show.id + '" aria-label="Resume watching ' + show.title + '">' + icon('play') + '</button>';
    if(!canDrop(show)) return '';
    return '<button class="icon-btn" data-action="drop-ask" data-show="' + show.id + '" aria-label="Stop watching ' + show.title + '">' + icon('stop') + '</button>';
  }
  var dropSheet = { id:null, edit:false, reason:'' };
  function dropSheetHtml(){
    var s = getShow(dropSheet.id); if(!s) return '';
    var chips = DROP_REASONS.map(function(r){ return '<button type="button" class="drop-chip' + (dropSheet.reason === r[0] ? ' on' : '') + '" data-action="drop-reason" data-value="' + r[0] + '" aria-pressed="' + (dropSheet.reason === r[0]) + '">' + r[1] + ' ' + r[2] + '</button>'; }).join('');
    return (dropSheet.edit ? '<h4>Why did you stop?</h4><p class="drop-sub">' + stEsc(s.title) + ' · stopped ' + (s.watched > 0 ? 'at Episode ' + s.watched : 'before Episode 1') + '</p>'
        : '<h4>Stop watching ' + stEsc(s.title) + '?</h4><p class="drop-sub">You’ve watched ' + s.watched + ' of ' + s.totalEpisodes + '. It moves to the <b>Dropped</b> shelf in Browse, leaves Up next and Coming up, and notifications for it stop. You can resume any time.</p>') +
      '<p class="drop-lab">Why? <span>(optional)</span></p><div class="drop-chips">' + chips + '</div>' +
      '<div class="drop-acts"><button type="button" class="btn btn-ghost" data-action="stats-close-sheet">Cancel</button>' +
      (dropSheet.edit ? '<button type="button" class="btn btn-primary" data-action="drop-save" data-show="' + s.id + '">Save</button>'
        : '<button type="button" class="btn drop-btn-stop" data-action="drop-confirm" data-show="' + s.id + '">Stop watching</button>') + '</div>';
  }
  function dropOpenSheet(id, edit){
    var s = getShow(id); if(!s || (!edit && !canDrop(s)) || (edit && !isDropped(s))) return;
    dropSheet.id = id; dropSheet.edit = !!edit; dropSheet.reason = edit ? ((s.dropped && s.dropped.reason) || '') : '';
    stOpenSheet('<div id="dropSheet">' + dropSheetHtml() + '</div>');
  }
  function dropRedrawSheet(){ var h = document.getElementById('dropSheet'); if(h) h.innerHTML = dropSheetHtml(); }
  function dropConfirm(id){
    var s = getShow(id); if(!s || !canDrop(s)) return;
    var d = { at: Date.now() }; if(dropSheet.reason) d.reason = dropSheet.reason;
    s.dropped = d; stCloseSheet(); touch(); render(); showToast('Stopped watching ' + s.title);
  }
  function dropSaveReason(id){
    var s = getShow(id); if(!s || !isDropped(s)) return;
    var d = { at: s.dropped.at || Date.now() }; if(dropSheet.reason) d.reason = dropSheet.reason;
    s.dropped = d; stCloseSheet(); touch(); render();
  }
  function dropResume(id){
    var s = getShow(id); if(!s || !s.dropped) return;
    delete s.dropped; touch(); render(); showToast('Back to watching ' + s.title);
  }
  function dropTileSub(s){ var why = dropReasonText(s); return 'Ep ' + s.watched + ' of ' + s.totalEpisodes + (why ? ' · ' + why : ''); }
  // Stats: the Dropped card (all your dropped series, whatever period is picked)
  function stDropCard(){
    var list = state.shows.filter(isDropped); if(!list.length) return '';
    var pcts = list.map(function(s){ return s.watched / s.totalEpisodes * 100; }).sort(function(a,b){ return a - b; }), m = pcts.length >> 1;
    var med = pcts.length % 2 ? pcts[m] : (pcts[m-1] + pcts[m]) / 2, pr = Math.round(med / 5) * 5;
    var cnt = {}, none = 0; list.forEach(function(s){ var r = dropReason(s); if(r) cnt[r[0]] = (cnt[r[0]] || 0) + 1; else none++; });
    var rows = DROP_REASONS.filter(function(r){ return cnt[r[0]]; }).sort(function(a,b){ return cnt[b[0]] - cnt[a[0]]; }).map(function(r){ return '<li><div class="st-li-main"><b>' + r[1] + ' ' + r[2] + '</b></div><span class="st-li-v">' + cnt[r[0]] + '</span></li>'; }).join('') +
      (none ? '<li><div class="st-li-main"><b class="st-muted">No reason given</b></div><span class="st-li-v">' + none + '</span></li>' : '');
    return '<div class="st-card"><h3>Dropped</h3><p class="st-sub">' + list.length + ' series · ' + (list.length === 1 ? 'stopped ' + pr + '% in' : 'you usually stop about ' + pr + '% in') + '</p><ul class="st-list">' + rows + '</ul></div>';
  }

  /* ---------------- interactions ---------------- */
  function openOverlay(name){ saveTabScroll(); state.overlay = name; state.justOpenedOverlay = true; }

  function checkEpisode(showId){
    var btns = appBody.querySelectorAll('[data-action="check-episode"][data-show="' + showId + '"]');
    btns.forEach(function(b){ b.classList.add('is-punching'); });
    setTimeout(function(){
      var show = getShow(showId);
      if(show && show.watched < show.totalEpisodes){
        show.watched += 1;
        if(show.watched >= show.totalEpisodes) show.completedAt = Date.now();
        if(!show.watchLog) show.watchLog = {};
        show.watchLog[String(show.watched)] = Date.now();   // for Stats: when this episode was watched
        if(show.stop && show.stop.ep <= show.watched) delete show.stop;
        touch();
        // The episode is already saved as watched here — the sheet only adds an optional rating.
        openRateSheet(show.id, show.watched, true);
      }
    }, 260);
  }

  /* ---------------- poster upload ---------------- */
  // Shrink an uploaded photo for storage. Big shrinks are done in halving steps with high-quality
  // smoothing: one giant jump (e.g. 4000px -> 900px) makes the browser skip pixels instead of
  // blending them, which is what produced the jagged, pixelated look.
  function resizeToCanvas(img, tw, th){
    var src = img, sw = img.naturalWidth, sh = img.naturalHeight;
    while(sw / 2 >= tw && sh / 2 >= th){
      var nw = Math.round(sw / 2), nh = Math.round(sh / 2);
      var step = document.createElement('canvas');
      step.width = nw; step.height = nh;
      var sctx = step.getContext('2d');
      sctx.imageSmoothingEnabled = true; sctx.imageSmoothingQuality = 'high';
      sctx.drawImage(src, 0, 0, nw, nh);
      src = step; sw = nw; sh = nh;
    }
    var canvas = document.createElement('canvas');
    canvas.width = tw; canvas.height = th;
    var ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(src, 0, 0, tw, th);
    return canvas;
  }
  function readAndDownscaleImage(file, maxDim, quality, callback){
    try{
      var reader = new FileReader();
      reader.onload = function(ev){
        var img = new Image();
        img.onload = function(){
          try{
            var w = img.naturalWidth, h = img.naturalHeight;
            var scale = Math.min(1, maxDim / Math.max(w,h));
            var cw = Math.max(1, Math.round(w*scale)), ch = Math.max(1, Math.round(h*scale));
            callback(resizeToCanvas(img, cw, ch).toDataURL('image/jpeg', quality));
          }catch(err){ callback(null); }
        };
        img.onerror = function(){ callback(null); };
        img.src = ev.target.result;
      };
      reader.onerror = function(){ callback(null); };
      reader.readAsDataURL(file);
    }catch(err){ callback(null); }
  }

  function openAddForm(originTab){
    state.editingShowId = null;
    state.formDraft = emptyDraft();
    state.formKind = 'show';
    state.formOrigin = originTab || 'browse';
    state.confirmDeleteId = null;
    state.castCropTargetIndex = null;
    state.genrePickerExpanded = false;
    fxInitDraft();
    openOverlay('form');
  }
  function openAddMovieForm(originTab){
    state.editingShowId = null;
    state.formDraft = emptyMovieDraft();
    state.formKind = 'movie';
    state.formOrigin = originTab || 'browse';
    state.confirmDeleteId = null;
    state.castCropTargetIndex = null;
    state.genrePickerExpanded = false;
    fxInitDraft();
    openOverlay('form');
  }
  function openEditForm(showId, origin){
    var s = getShow(showId);
    if(!s) return;
    state.editingShowId = showId;
    if(s.type === 'movie'){
      state.formKind = 'movie';
      state.formDraft = { id:s.id, type:'movie', title:s.title, originalTitle: s.originalTitle || '', seasonLabel: s.seasonLabel || '', genres:(s.genres||[]).slice(), cast:(s.cast||[]).map(castEntry), nationality: s.nationality || '', category:'movie',
        releaseYear: s.releaseYear || '', runtimeMinutes: s.runtimeMinutes || '', watchedDate: s.watchedDate || isoDateOffset(0), rating: s.rating || 0, platform: s.platform || '',
        posterIndex: s.posterIndex||0, posterImage: s.posterImage || null,
        posterCrops: s.posterCrops ? JSON.parse(JSON.stringify(s.posterCrops)) : defaultCrops(),
        related: (s.related||[]).slice() };
    } else {
      state.formKind = 'show';
      state.formDraft = { id:s.id, type:'show', title:s.title, originalTitle: s.originalTitle || '', seasonLabel: s.seasonLabel || '', genres:(s.genres||[]).slice(), cast:(s.cast||[]).map(castEntry), nationality: s.nationality || '', category: s.category || (state.categories[0]?state.categories[0].id:''), folderIds:(s.folderIds||[]).slice(),
        totalEpisodes:s.totalEpisodes, airDays:(s.airDays||[]).slice(),
        airTime:s.airTime, airTimeZone: s.airTimeZone || 'TH', airTimeOriginal: s.airTimeOriginal || s.airTime,
        firstAirDate:s.firstAirDate, skipDates:s.skipDates ? s.skipDates.slice() : null,
        channel:s.channel||'', platform:s.platform||'', posterIndex:s.posterIndex||0,
        posterImage: s.posterImage || null,
        posterCrops: s.posterCrops ? JSON.parse(JSON.stringify(s.posterCrops)) : defaultCrops(),
        episodeMinutes: s.episodeMinutes || '', episodesPerAiring: s.episodesPerAiring || 1, premiereEpisodes: s.premiereEpisodes || '', related: (s.related||[]).slice() };
    }
    state.formOrigin = origin || 'browse';
    state.confirmDeleteId = null;
    state.castCropTargetIndex = null;
    state.genrePickerExpanded = false;
    fxInitDraft();
    openOverlay('form');
  }
  function closeForm(){
    state.overlay = (state.formOrigin === 'detail') ? 'detail' : null;
    if(state.overlay === 'detail') state.justOpenedOverlay = false;
    state.formDraft = null; state.editingShowId = null;
    render();
    if(state.overlay === null){
      restoreTabScroll();
    } else {
      window.scrollTo(0, 0);
    }
  }
  function submitForm(){
    fxFlush();
    if(state.formKind === 'movie'){ submitMovieForm(); return; }
    var d = state.formDraft;
    if(!d.title || !d.title.trim()) return;
    var total = Math.max(1, parseInt(d.totalEpisodes,10) || 1);
    var mins = parseInt(d.episodeMinutes,10);
    if(!mins || mins <= 0) mins = null;
    var perDrop = Math.max(1, parseInt(d.episodesPerAiring,10) || 1);
    var prem = parseInt(d.premiereEpisodes,10); prem = (prem > 0 && prem !== perDrop) ? Math.min(prem, total) : 0;   // 0 = same as "released together": not stored
    if(d.id){
      var s = getShow(d.id);
      if(s){
        s.title = d.title.trim(); s.originalTitle = (d.originalTitle||'').trim(); s.seasonLabel = (d.seasonLabel||'').trim(); s.genres = d.genres; s.cast = d.cast; s.nationality = d.nationality || ''; s.category = d.category || ''; s.folderIds = d.folderIds.slice(); s.totalEpisodes = total;
        s.airDays = d.airDays.length ? d.airDays : [0]; s.airTime = d.airTime; s.airTimeZone = d.airTimeZone || 'TH'; s.airTimeOriginal = d.airTimeOriginal || d.airTime; s.firstAirDate = d.firstAirDate;
        s.channel = d.channel; s.platform = d.platform; s.posterIndex = d.posterIndex;
        s.posterImage = d.posterImage || null; s.posterCrops = d.posterCrops || defaultCrops();
        s.episodeMinutes = mins; s.episodesPerAiring = perDrop;
        if(prem) s.premiereEpisodes = prem; else delete s.premiereEpisodes;
        if(s.watched > s.totalEpisodes) s.watched = s.totalEpisodes;
      }
    } else {
      state.shows.push({ id:'s'+Date.now(), r10:1, type:'show', title:d.title.trim(), originalTitle:(d.originalTitle||'').trim(), seasonLabel:(d.seasonLabel||'').trim(), genres:d.genres, cast:d.cast, nationality: d.nationality || '', category: d.category || '', folderIds: d.folderIds.slice(), totalEpisodes:total,
        airDays: d.airDays.length ? d.airDays : [0], airTime:d.airTime, airTimeZone: d.airTimeZone || 'TH', airTimeOriginal: d.airTimeOriginal || d.airTime, firstAirDate:d.firstAirDate,
        channel:d.channel, platform:d.platform, posterIndex:d.posterIndex,
        posterImage: d.posterImage || null, posterCrops: d.posterCrops || defaultCrops(),
        episodeMinutes: mins, episodesPerAiring: perDrop, watched:0, related: d.related ? d.related.slice() : [] });
      if(prem) state.shows[state.shows.length-1].premiereEpisodes = prem;
    }
    fxApplyDraft(d.id ? getShow(d.id) : state.shows[state.shows.length-1], d);
    touch();
    state.overlay = null; state.formDraft = null; state.editingShowId = null;
    render();
  }
  function submitMovieForm(){
    var d = state.formDraft;
    if(!d.title || !d.title.trim()) return;
    var year = parseInt(d.releaseYear,10) || null;
    var runtime = parseInt(d.runtimeMinutes,10) || null;
    var rating = Math.max(0, Math.min(10, parseInt(d.rating,10) || 0));
    if(d.id){
      var s = getShow(d.id);
      if(s){
        s.title = d.title.trim(); s.originalTitle = (d.originalTitle||'').trim(); s.seasonLabel = (d.seasonLabel||'').trim(); s.genres = d.genres; s.cast = d.cast; s.nationality = d.nationality || '';
        s.releaseYear = year; s.runtimeMinutes = runtime; s.watchedDate = d.watchedDate || isoDateOffset(0); s.rating = rating; s.platform = d.platform;
        s.posterIndex = d.posterIndex; s.posterImage = d.posterImage || null; s.posterCrops = d.posterCrops || defaultCrops();
      }
    } else {
      state.shows.push({ id:'s'+Date.now(), r10:1, type:'movie', title:d.title.trim(), originalTitle:(d.originalTitle||'').trim(), seasonLabel:(d.seasonLabel||'').trim(), genres:d.genres, cast:d.cast, nationality: d.nationality || '', category:'movie',
        releaseYear: year, runtimeMinutes: runtime, watchedDate: d.watchedDate || isoDateOffset(0), rating: rating, platform: d.platform,
        posterIndex: d.posterIndex, posterImage: d.posterImage || null, posterCrops: d.posterCrops || defaultCrops(),
        related: d.related ? d.related.slice() : [] });
    }
    fxApplyDraft(d.id ? getShow(d.id) : state.shows[state.shows.length-1], d);
    touch();
    state.overlay = null; state.formDraft = null; state.editingShowId = null;
    render();
  }
  function deleteShow(showId){
    if(state.confirmDeleteId !== showId){ state.confirmDeleteId = showId; render(); return; }
    state.shows = state.shows.filter(function(s){return s.id!==showId;});
    state.confirmDeleteId = null;
    if(state.detailShowId === showId) state.detailShowId = null;
    state.overlay = null;
    touch(); render(); restoreTabScroll();
  }

  function fieldVal(id){ var el = document.getElementById(id); return el ? el.value.trim() : ''; }

  function connectGithub(){
    var owner = fieldVal('gh_owner'), repo = fieldVal('gh_repo'), token = fieldVal('gh_token');
    if(!owner || !repo || !token){
      state.ghStatus = { type:'error', msg:'Please fill in all three fields.' };
      render(); return;
    }
    var candidate = { owner:owner, repo:repo, token:token };
    state.ghStatus = { type:'info', msg:'Connecting…' };
    render();
    var cTaken = null, cRepo = candidate.owner + '/' + candidate.repo;
    ghGetFile(candidate).then(function(remote){
      if(!remote.exists){
        var first = syncPayload(); cTaken = syncBaseTake(cRepo);
        return ghPutFile(candidate, first).then(function(put){
          state.ghSha = put.content.sha;
        });
      }
      if(remote.data === null) throw new Error('Remote data.json could not be read');
      var res = applyRemote(remote.data);
      if(res.changedLocal) persistLocal();
      cTaken = syncBaseTake(cRepo);
      state.ghSha = remote.sha;
      if(res.needsPush){
        return ghPutFile(candidate, syncPayload(), remote.sha).then(function(put){ state.ghSha = put.content.sha; });
      }
    }).then(function(){
      state.gh = candidate;
      saveGH(candidate);
      state.lastSyncedAt = Date.now();
      syncBaseSave(cTaken); netDown = false;
      state.ghStatus = { type:'success', msg:'Connected.' };
      persistLocal();
      render();
    }).catch(function(err){
      state.ghStatus = { type:'error', msg:'Could not connect — check the username, repo name, and token permissions.' };
      render();
    });
  }

  document.addEventListener('click', function(e){
    var btn = e.target.closest('[data-action]');
    if(!btn) return;
    var action = btn.getAttribute('data-action');
    switch(action){
      case 'set-tab':
        (function(){
          var fromTab = state.overlay ? -1 : NAV_TABS.indexOf(state.activeTab);
          state.activeTab = btn.getAttribute('data-tab');
          state.overlay = null;
          if(state.activeTab === 'browse'){ state.browseViewMode = 'all'; state.browseEditMode = false; state.openFolderId = null; state.folderPageEdit = false; state.newFolderCard = false; }
          if(state.activeTab === 'stats') statsResetPeriod();
          render();
          window.scrollTo(0, 0);
          tabScrollMemory[state.activeTab] = 0;
          navSlide(fromTab, NAV_TABS.indexOf(state.activeTab));
        })(); break;
      case 'open-rate':
        openRateSheet(btn.getAttribute('data-show'), parseInt(btn.getAttribute('data-ep'),10), false); break;
      case 'rate-star':
        (function(){ if(!state.rateSheet) return; var v = parseInt(btn.getAttribute('data-value'),10); state.rateSheet.r = (state.rateSheet.r === v) ? 0 : v; redrawRateSheet(); })(); break;
      case 'rate-feel':
        (function(){ if(!state.rateSheet) return; var v = btn.getAttribute('data-value'); var a = state.rateSheet.e; var i = a.indexOf(v); if(i === -1) a.push(v); else a.splice(i,1); redrawRateSheet(); })(); break;
      case 'rate-save':
        (function(){
          var rs = state.rateSheet; var s = rs && getShow(rs.showId); if(!s) return;
          if(!s.epRatings) s.epRatings = {};
          if(rs.r || rs.e.length) s.epRatings[String(rs.ep)] = { r: rs.r, e: rs.e.slice() };
          else delete s.epRatings[String(rs.ep)];
          var msg = rs.isNew ? 'Episode ' + rs.ep + ' marked watched' + (rs.r || rs.e.length ? ' · ' + (rs.r ? '★ ' + rs.r + '/10 ' : '') + rs.e.map(feelingShort).join(' ') : '') : 'Rating saved';
          state.rateSheet = null; if(state.managingList === 'feeling') state.managingList = null;
          touch(); render(); showToast(msg);
        })(); break;
      case 'rate-close':
        (function(){ var rs = state.rateSheet; closeRateSheet(); if(rs && rs.isNew) showToast('Episode ' + rs.ep + ' marked watched'); })(); break;
      case 'rate-unwatch':
        (function(){
          var rs = state.rateSheet; var s = rs && getShow(rs.showId);
          if(s && s.watched > 0 && rs.ep === s.watched){
            if(s.watchLog) delete s.watchLog[String(s.watched)];
            s.watched -= 1;
            if(s.watched < s.totalEpisodes) s.completedAt = null;
            state.rateSheet = null; touch(); render(); showToast('Episode ' + rs.ep + ' unmarked');
          }
        })(); break;
      case 'skip-ask':
        etOpenSheet(btn.getAttribute('data-show'), parseInt(btn.getAttribute('data-ep'),10)); break;
      case 'et-skip':
        skOpenSheet(btn.getAttribute('data-show'), parseInt(btn.getAttribute('data-ep'),10)); break;
      case 'et-save': case 'et-reset':
        etSave(btn.getAttribute('data-show'), parseInt(btn.getAttribute('data-ep'),10), action === 'et-reset'); break;
      case 'ep-mode':
        epModePick(btn); break;
      case 'skip-confirm':
        skConfirm(btn.getAttribute('data-show'), btn.getAttribute('data-date')); break;
      case 'skip-undo':
        skUndo(btn.getAttribute('data-show'), btn.getAttribute('data-date')); break;
      case 'sk-menu-close':
        skMenuClose(); break;
      case 'sk-menu-open':
        skMenuClose(true); openShowFromNotification(btn.getAttribute('data-show')); break;
      case 'sk-menu-skip':
        skMenuClose(true); skOpenSheet(btn.getAttribute('data-show'), parseInt(btn.getAttribute('data-ep'),10)); break;
      case 'drop-ask':
        dropOpenSheet(btn.getAttribute('data-show'), false); break;
      case 'drop-edit':
        if(e.target.closest('[data-action="drop-resume"]')) break;
        dropOpenSheet(btn.getAttribute('data-show'), true); break;
      case 'drop-reason':
        (function(){ var v = btn.getAttribute('data-value'); dropSheet.reason = dropSheet.reason === v ? '' : v; dropRedrawSheet(); })(); break;
      case 'drop-confirm':
        dropConfirm(btn.getAttribute('data-show')); break;
      case 'drop-save':
        dropSaveReason(btn.getAttribute('data-show')); break;
      case 'drop-resume':
        dropResume(btn.getAttribute('data-show')); break;
      case 'sk-menu-drop':
        skMenuClose(true); dropOpenSheet(btn.getAttribute('data-show'), false); break;
      case 'sk-menu-resume':
        skMenuClose(true); dropResume(btn.getAttribute('data-show')); break;
      case 'toggle-pace-box':
        state.paceBoxOpen = !state.paceBoxOpen; render(); break;
      case 'ku-key':
        kuOpenKey(); break;
      case 'toggle-score-box':
        state.scoreBoxOpen = !state.scoreBoxOpen; render(); break;
      case 'set-series-rating':
        (function(){
          var s = getShow(btn.getAttribute('data-show')); if(!s) return;
          var v = parseInt(btn.getAttribute('data-value'),10);
          s.seriesRating = (s.seriesRating === v) ? 0 : v;
          touch(); render();
        })(); break;
      case 'stats-mode':
        state.statsMode = btn.getAttribute('data-value'); state.statsAnchor = Date.now(); render(); break;
      case 'stats-step':
        (function(){
          var d = parseInt(btn.getAttribute('data-value'),10), a = new Date(state.statsAnchor);
          if(state.statsMode === 'week') a.setDate(a.getDate() + 7*d);
          else if(state.statsMode === 'month') a = new Date(a.getFullYear(), a.getMonth() + d, 1);
          else if(state.statsMode === 'year') a = new Date(a.getFullYear() + d, 0, 1);
          state.statsAnchor = a.getTime(); render();
        })(); break;
      case 'stats-pick':
        stPickYear = new Date(state.statsAnchor).getFullYear(); stPickMonth = null; stOpenPicker(); break;
      case 'stats-pick-year':
        stPickYear = parseInt(btn.getAttribute('data-value'),10); stPickMonth = null; stOpenPicker(); break;
      case 'stats-pick-wmonth':
        stPickMonth = parseInt(btn.getAttribute('data-value'),10); stOpenPicker(); break;
      case 'stats-pick-month':
        state.statsAnchor = new Date(stPickYear, parseInt(btn.getAttribute('data-value'),10), 1).getTime(); stCloseSheet(); render(); break;
      case 'stats-pick-week':
        state.statsAnchor = parseInt(btn.getAttribute('data-value'),10); stCloseSheet(); render(); break;
      case 'stats-pick-y':
        state.statsAnchor = new Date(parseInt(btn.getAttribute('data-value'),10), 0, 1).getTime(); stCloseSheet(); render(); break;
      case 'stats-close-sheet':
        stCloseSheet(); break;
      case 'stats-heat':
        (function(){ var p = btn.getAttribute('data-value').split('-'); state.statsMode = 'month'; state.statsAnchor = new Date(+p[0], +p[1], 1).getTime(); render(); window.scrollTo(0,0); })(); break;
      case 'push-connect':
        pushConnect(); break;
      case 'push-on':
        pushOn(); break;
      case 'push-off':
        pushOff(); break;
      case 'push-test':
        pushTest(); break;
      case 'push-forget':
        push.cfg = null; push.status = null; push.msg = ''; pushSave(); render(); break;
      case 'stats-genres':
        stGenreOpen = !stGenreOpen; render(); break;
      case 'stats-play':
        stOpenStory(); break;
      case 'story-next':
        stStoryNav(1); break;
      case 'story-prev':
        stStoryNav(-1); break;
      case 'story-close':
        stCloseStory(); break;
      case 'wrap-share':
        stShareOpen(); break;
      case 'share-close':
        stShareClose(); break;
      case 'share-show':
        stShareOpenShow(btn.getAttribute('data-show'), 0); break;
      case 'share-ep':
        stShareOpenShow(btn.getAttribute('data-show'), parseInt(btn.getAttribute('data-ep'), 10)); break;
      case 'share-rate':
        // shares what's on the sheet right now, even before Save
        if(state.rateSheet) stShareOpenShow(state.rateSheet.showId, state.rateSheet.ep, { r: state.rateSheet.r, e: state.rateSheet.e.slice() }); break;
      case 'share-look':
        stShare.look = btn.getAttribute('data-value') === 'full' ? 'full' : 'card'; try { localStorage.setItem('twatched_storylook', stShare.look); } catch(e){}
        stShareReopen(); break;
      case 'share-view':
        stShare.view = btn.getAttribute('data-value') === 'review' ? 'review' : 'story'; stShareOpenShow(stShare.showId, 0, null, true); break;
      case 'share-rv-opt':
        (function(){ var k = btn.getAttribute('data-value'); stShare.rv[k] = !stShare.rv[k]; btn.classList.toggle('on', stShare.rv[k]); btn.setAttribute('aria-pressed', String(stShare.rv[k])); stShareDraw(); })(); break;
      case 'share-rv-pic-x':
        stShare.rv.pic2 = null; stShareReopen(); break;
      case 'share-opt':
        (function(){ var k = btn.getAttribute('data-value'); stShare.opt[k] = !stShare.opt[k]; btn.classList.toggle('on', stShare.opt[k]); btn.setAttribute('aria-pressed', String(stShare.opt[k])); stShareDraw(); })(); break;
      case 'share-style':
        stShare.style = btn.getAttribute('data-value');
        Array.prototype.forEach.call(document.querySelectorAll('#stShare .st-share-styles button'), function(b){ b.classList.toggle('on', b === btn); });
        stShareDraw(); break;
      case 'share-hours':
        stShare.hours = !stShare.hours; btn.classList.toggle('on', stShare.hours); btn.setAttribute('aria-pressed', String(stShare.hours));
        stShareDraw(); break;
      case 'share-save':
        stShareSave(); break;
      case 'share-go':
        stShareGo(); break;
      case 'check-episode':
        checkEpisode(btn.getAttribute('data-show')); break;
      case 'stop-open':
        stopOpenSheet(btn.getAttribute('data-show')); break;
      case 'stop-save': case 'stop-clear':
        stopSave(btn.getAttribute('data-show'), action === 'stop-clear'); break;
      case 'uncheck-episode':
        (function(){
          var s = getShow(btn.getAttribute('data-show'));
          if(s && s.watched > 0){
            if(s.watchLog) delete s.watchLog[String(s.watched)];
            s.watched -= 1;
            if(s.watched < s.totalEpisodes) s.completedAt = null;
            touch(); render();
          }
        })(); break;
      case 'open-detail':
        state.detailShowId = btn.getAttribute('data-show');
        state.confirmDeleteId = null;
        state.scoreBoxOpen = false;
        state.paceBoxOpen = false;
        if(isWideLayout()){ saveTabScroll(); state.activeTab = 'browse'; render(); restoreTabScroll(); }
        else { openOverlay('detail'); render(); }
        break;
      case 'select-browse':
        state.detailShowId = btn.getAttribute('data-show');
        state.confirmDeleteId = null;
        render(); break;
      case 'close-detail':
        state.overlay = null; state.confirmDeleteId = null; render(); restoreTabScroll(); break;
      case 'open-add':
        if(state.browseViewMode === 'movies'){ openAddMovieForm(state.activeTab); } else { openAddForm(state.activeTab); }
        render(); break;
      case 'goto-add':
        state.activeTab = 'browse';
        openAddForm('browse'); render(); break;
      case 'edit-show':
        openEditForm(btn.getAttribute('data-show'), state.overlay==='detail' ? 'detail' : 'browse'); render(); break;
      case 'delete-show':
        deleteShow(btn.getAttribute('data-show')); break;
      case 'delete-show-form':
        if(state.formDraft && state.formDraft.id) deleteShow(state.formDraft.id);
        break;
      case 'cancel-form':
        closeForm(); break;
      case 'remove-chip':
        (function(){
          var field = btn.getAttribute('data-field');
          var idx = parseInt(btn.getAttribute('data-index'),10);
          state.formDraft[field].splice(idx,1);
          render();
        })(); break;
      case 'plan-edit': case 'plan-all': case 'plan-cancel': case 'plan-reset': case 'plan-save':
        planAction(action, btn); break;
      case 'ar-mode':
        if(state.formDraft){ state.formDraft.aired = btn.getAttribute('data-value') === 'aired'; render(); } break;
      case 'off-open': offOpenSheet(); break;
      case 'off-row': offOpenId = offOpenId === btn.getAttribute('data-show') ? null : btn.getAttribute('data-show'); offRedraw(); break;
      case 'fx-daymode': case 'fx-day-step': case 'fx-per-step': case 'fx-day-add': case 'fx-day-del': case 'fx-watch': case 'fx-dub': case 'fx-dub-new':
      case 'fx-genre-edit': case 'fx-genre-new': case 'fx-genre-ren': case 'fx-genre-del': case 'fx-genre-del-ok':
        fxAction(action, btn); break;
      case 'toggle-day':
        (function(){
          var day = parseInt(btn.getAttribute('data-day'),10);
          var arr = state.formDraft.airDays;
          var pos = arr.indexOf(day);
          if(pos === -1) arr.push(day); else arr.splice(pos,1);
          render();
        })(); break;
      case 'set-poster':
        state.formDraft.posterIndex = parseInt(btn.getAttribute('data-index'),10);
        render(); break;
      case 'set-movie-rating':
        state.formDraft.rating = parseInt(btn.getAttribute('data-value'),10);
        render(); break;
      case 'toggle-genre':
        (function(){
          var val = btn.getAttribute('data-value');
          var arr = state.formDraft.genres;
          var pos = arr.indexOf(val);
          if(pos === -1) arr.push(val); else arr.splice(pos,1);
          render();
        })(); break;
      case 'remove-genre':
        (function(){
          var val = btn.getAttribute('data-value');
          var arr = state.formDraft.genres;
          var pos = arr.indexOf(val);
          if(pos !== -1) arr.splice(pos,1);
          render();
        })(); break;
      case 'toggle-genre-picker':
        state.genrePickerExpanded = !state.genrePickerExpanded;
        render(); break;
      case 'set-category':
        (function(){
          var newCat = btn.getAttribute('data-value');
          if((state.formDraft.category||'drama') !== newCat){
            state.formDraft.category = newCat;
            state.formDraft.genres = []; // drama and variety use different genre vocabularies
          }
          render();
        })(); break;
      case 'open-add-related':
        state.addingRelatedFor = btn.getAttribute('data-show');
        render(); break;
      case 'close-add-related':
        state.addingRelatedFor = null;
        render(); break;
      case 'confirm-add-related':
        (function(){
          var itemId = btn.getAttribute('data-show');
          var item = getShow(itemId);
          var targetSel = document.getElementById('relPickTitle');
          if(!item || !targetSel || !targetSel.value) return;
          var target = getShow(targetSel.value);
          if(!target) return;
          if(!item.related) item.related = [];
          if(!target.related) target.related = [];
          // remove any existing link between these two first, so re-linking replaces
          // rather than duplicates (in either direction)
          item.related = item.related.filter(function(r){ return r.id !== target.id; });
          target.related = target.related.filter(function(r){ return r.id !== item.id; });
          item.related.push({ id: target.id });
          target.related.push({ id: item.id });
          state.addingRelatedFor = null;
          touch(); render();
        })(); break;
      case 'remove-related':
        (function(){
          var itemId = btn.getAttribute('data-show'), targetId = btn.getAttribute('data-target');
          var item = getShow(itemId);
          var target = getShow(targetId);
          if(item && item.related) item.related = item.related.filter(function(r){ return r.id !== targetId; });
          if(target && target.related) target.related = target.related.filter(function(r){ return r.id !== itemId; });
          touch(); render();
        })(); break;
      case 'toggle-manage-categories':
        state.managingCategories = !state.managingCategories; render(); break;
      case 'add-category':
        (function(){
          var inp = document.getElementById('newCategoryInput');
          var name = inp ? inp.value.trim() : '';
          if(!name) return;
          state.categories.push({ id: uid('cat'), name: name, genres: [] });
          pendingFocusId = 'newCategoryInput';
          touch(); render();
        })(); break;
      case 'delete-category':
        (function(){
          var cid = btn.getAttribute('data-cat');
          if(state.categories.length <= 1) return;
          state.categories = state.categories.filter(function(c){ return c.id !== cid; });
          state.shows.forEach(function(s){ if(s.category === cid){ s.category=''; s.genres=[]; } });
          if(state.formDraft && state.formDraft.category === cid){ state.formDraft.category=''; state.formDraft.genres=[]; }
          touch(); render();
        })(); break;
      case 'remove-genre-from-cat':
        (function(){
          var cid = btn.getAttribute('data-cat'), g = btn.getAttribute('data-genre');
          var c = getCategory(cid); if(!c) return;
          c.genres = c.genres.filter(function(x){ return x !== g; });
          touch(); render();
        })(); break;
      case 'toggle-show-folder':
        (function(){
          var fid = btn.getAttribute('data-folder');
          var arr = state.formDraft.folderIds;
          var i = arr.indexOf(fid);
          if(i === -1) arr.push(fid); else arr.splice(i,1);
          render();
        })(); break;
      case 'set-homecat-filter':
        state.homeCategoryFilter = btn.getAttribute('data-value') || null;
        render(); break;
      case 'set-browse-view':
        state.browseViewMode = btn.getAttribute('data-value');
        state.browseEditMode = false; state.openFolderId = null; state.folderPageEdit = false; state.newFolderCard = false; state.renamingFolderId = null;
        render(); break;
      case 'toggle-browse-edit':
        state.browseEditMode = !state.browseEditMode; state.renamingFolderId = null; state.newFolderCard = false; render(); break;
      case 'open-folder': case 'fo-back': case 'fo-menu': case 'fo-rename': case 'fo-add': case 'fo-edit': case 'fo-del-ask': case 'fo-del-ok': case 'fo-new':
        foAction(action, btn); break;
      case 'add-folder':
        (function(){
          var inp = document.getElementById('newFolderInput');
          var name = inp ? inp.value.trim() : '';
          if(!name) return;
          state.folders.push({ id: uid('f'), name: name });
          pendingFocusId = 'newFolderInput';
          touch(); render();
        })(); break;
      case 'add-folder-from-form':
        (function(){
          var inp = document.getElementById('newFolderFromForm');
          var name = inp ? inp.value.trim() : '';
          if(!name) return;
          var f = { id: uid('f'), name: name };
          state.folders.push(f);
          state.formDraft.folderIds.push(f.id);
          pendingFocusId = 'newFolderFromForm';
          touch(); render();
        })(); break;
      case 'rename-folder':
        state.renamingFolderId = btn.getAttribute('data-folder');
        pendingFocusId = 'renameFolderInput_' + state.renamingFolderId;
        render(); break;
      case 'confirm-rename-folder':
        (function(){
          var fid = btn.getAttribute('data-folder');
          var inp = document.getElementById('renameFolderInput_' + fid);
          var f = getFolder(fid);
          if(f && inp && inp.value.trim()) f.name = inp.value.trim();
          state.renamingFolderId = null;
          touch(); render();
        })(); break;
      case 'delete-folder':
        (function(){
          var fid = btn.getAttribute('data-folder');
          state.folders = state.folders.filter(function(f){ return f.id !== fid; });
          state.shows.forEach(function(s){ if(s.folderIds) s.folderIds = s.folderIds.filter(function(x){ return x !== fid; }); });
          touch(); render();
        })(); break;
      case 'move-folder':
        (function(){
          var fid = btn.getAttribute('data-folder'), dir = parseInt(btn.getAttribute('data-dir'),10);
          var idx = -1;
          state.folders.forEach(function(f,i){ if(f.id===fid) idx=i; });
          var swap = idx + dir;
          if(idx === -1 || swap < 0 || swap >= state.folders.length) return;
          var tmp = state.folders[idx]; state.folders[idx] = state.folders[swap]; state.folders[swap] = tmp;
          touch(); render();
        })(); break;
      case 'remove-from-folder':
        (function(){
          var fid = btn.getAttribute('data-folder'), sid = btn.getAttribute('data-show');
          var s = getShow(sid); if(!s || !s.folderIds) return;
          s.folderIds = s.folderIds.filter(function(x){ return x !== fid; });
          touch(); render();
        })(); break;
      case 'open-addshows':
        state.addingShowsFolderId = btn.getAttribute('data-folder');
        openOverlay('addshows'); render(); break;
      case 'close-addshows':
        state.overlay = null; state.addingShowsFolderId = null; render(); restoreTabScroll(); break;
      case 'toggle-in-folder-panel':
        (function(){
          var sid = btn.getAttribute('data-show');
          var s = getShow(sid); if(!s) return;
          if(!s.folderIds) s.folderIds = [];
          var fid = state.addingShowsFolderId;
          var i = s.folderIds.indexOf(fid);
          if(i === -1){ s.folderIds.push(fid); } else {
            s.folderIds.splice(i,1);
          }
          touch(); render();
        })(); break;
      case 'toggle-manage-list':
        state.managingList = (state.managingList === btn.getAttribute('data-list')) ? null : btn.getAttribute('data-list');
        render(); break;
      case 'remove-list-item':
        (function(){
          var listKey = btn.getAttribute('data-list');
          var val = btn.getAttribute('data-value');
          var arr = listByKey(listKey);
          var pos = arr.indexOf(val);
          if(pos !== -1){ arr.splice(pos,1); touch(); }
          render();
        })(); break;
      case 'trigger-poster-upload':
        (function(){
          var input = document.getElementById('posterFileInput');
          if(input) input.click();
        })(); break;
      case 'trigger-cast-photo':
        (function(){
          castPhotoTargetIndex = parseInt(btn.getAttribute('data-index'),10);
          var input = document.getElementById('castFileInput');
          if(input) input.click();
        })(); break;
      case 'remove-cast':
        (function(){
          var idx = parseInt(btn.getAttribute('data-index'),10);
          state.formDraft.cast.splice(idx,1);
          if(state.castCropTargetIndex === idx) state.castCropTargetIndex = null;
          render();
        })(); break;
      case 'toggle-cast-crop':
        (function(){
          var idx = parseInt(btn.getAttribute('data-index'),10);
          state.castCropTargetIndex = (state.castCropTargetIndex === idx) ? null : idx;
          render();
        })(); break;
      case 'remove-poster-image':
        state.formDraft.posterImage = null;
        render(); break;
      case 'set-theme':
        state.theme = btn.getAttribute('data-theme');
        persistLocal(); render(); break;
      case 'connect-github':
        connectGithub(); break;
      case 'disconnect-github':
        state.gh = null; state.ghSha = null; state.ghStatus = null; state.lastSyncedAt = null;
        syncBaseClear(); netDown = false;
        saveGH(null); render(); break;
      case 'sync-now':
        (function(){
          if(!state.gh) return;
          state.ghStatus = { type:'info', msg:'Syncing…' };
          render();
          syncNow().then(function(result){
            if(!result.ok && result.reason === 'skip'){
              state.ghStatus = { type:'info', msg:'A sync is already running — it will finish shortly.' };
            } else if(result.ok){
              var msg = result.action === 'pulled' ? 'Updated from your other device.' :
                        result.action === 'pushed' ? 'Synced.' :
                        result.action === 'created' ? 'Connected and synced.' : 'Already up to date.';
              state.ghStatus = { type:'success', msg: msg };
            } else {
              state.ghStatus = { type:'error', msg:'Sync failed — check your connection and try again.' };
            }
            render();
          });
        })(); break;
      default: break;
    }
  });

  function resolveCropRef(el){
    if(!el || !state.formDraft) return null;
    var target = el.getAttribute('data-crop-target') || 'poster';
    if(target === 'cast'){
      var idx = parseInt(el.getAttribute('data-cast-index'),10);
      var c = state.formDraft.cast[idx];
      if(!c) return null;
      if(!c.crop) c.crop = {x:50,y:50,zoom:100};
      return c.crop;
    }
    var slot = el.getAttribute('data-slot');
    if(!slot) return null;
    if(!state.formDraft.posterCrops) state.formDraft.posterCrops = defaultCrops();
    if(!state.formDraft.posterCrops[slot]) state.formDraft.posterCrops[slot] = {x:50,y:50,zoom:100};
    return state.formDraft.posterCrops[slot];
  }
  document.addEventListener('input', function(e){
    var t = e.target;
    if(t.matches('[data-action-input="rename-category"]')){
      var cat = getCategory(t.getAttribute('data-cat'));
      if(cat){ cat.name = t.value; persistLocal(); }
      return;
    }
    if((t.matches('[data-tz-input]') || t.matches('[data-origtime-input]')) && state.formDraft){
      var tzSel = document.getElementById('f_origtz');
      var timeInput = document.getElementById('f_origtime');
      var tz = tzSel ? tzSel.value : 'TH';
      var origTime = timeInput ? timeInput.value : '20:00';
      state.formDraft.airTimeZone = tz;
      state.formDraft.airTimeOriginal = origTime;
      var thai = convertToThaiTime(origTime, tz);
      state.formDraft.airTime = thai;
      var thaiEl = document.getElementById('f_thaitime');
      if(thaiEl) thaiEl.value = thai;
      if(document.getElementById('f_plan')) planRefresh();
      return;
    }
    if(t.matches('[data-crop-zoom]') && state.formDraft){
      var c = resolveCropRef(t);
      if(!c) return;
      c.zoom = parseInt(t.value,10) || 100;
      var box = t.closest('.crop-field');
      var img = box && box.querySelector('.poster-img');
      if(img){
        img.style.objectPosition = c.x + '% ' + c.y + '%';
        img.style.transform = 'scale(' + (c.zoom/100) + ')';
      }
      return;
    }
    if(t.matches('[data-field]') && state.formDraft && !t.matches('[data-tag-input]')){
      state.formDraft[t.getAttribute('data-field')] = t.value;
      if(/^(totalEpisodes|firstAirDate|episodesPerAiring|premiereEpisodes)$/.test(t.getAttribute('data-field'))){
        var planEl = document.getElementById('f_plan'); if(planEl) planEl.innerHTML = releasePlanHtml(state.formDraft);
        var premEl = document.getElementById('f_premiere'); if(premEl) premEl.placeholder = String(Math.max(1, parseInt(state.formDraft.episodesPerAiring,10) || 1));
      }
    }
  });
  document.addEventListener('change', function(e){
    if((e.target.matches && (e.target.matches('[data-tz-input]') || e.target.matches('[data-origtime-input]'))) && state.formDraft){
      var tzSel = document.getElementById('f_origtz');
      var timeInput = document.getElementById('f_origtime');
      var tz = tzSel ? tzSel.value : 'TH';
      var origTime = timeInput ? timeInput.value : '20:00';
      state.formDraft.airTimeZone = tz;
      state.formDraft.airTimeOriginal = origTime;
      var thai = convertToThaiTime(origTime, tz);
      state.formDraft.airTime = thai;
      var thaiEl = document.getElementById('f_thaitime');
      if(thaiEl) thaiEl.value = thai;
      if(document.getElementById('f_plan')) planRefresh();
      return;
    }
    if(e.target && e.target.id === 'posterFileInput' && state.formDraft){
      var file = e.target.files && e.target.files[0];
      if(!file) return;
      readAndDownscaleImage(file, 1200, 0.82, function(dataUri){
        if(dataUri && state.formDraft){
          state.formDraft.posterImage = dataUri;
          if(!state.formDraft.posterCrops) state.formDraft.posterCrops = defaultCrops();
          render();
        }
      });
    }
    if(e.target && e.target.id === 'castFileInput' && state.formDraft){
      var castFile = e.target.files && e.target.files[0];
      var idx = castPhotoTargetIndex;
      if(!castFile || idx === null || !state.formDraft.cast[idx]) return;
      readAndDownscaleImage(castFile, 480, 0.8, function(dataUri){
        if(dataUri && state.formDraft && state.formDraft.cast[idx]){
          state.formDraft.cast[idx].photo = dataUri;
          state.castCropTargetIndex = idx;
          render();
        }
      });
    }
  });
  document.addEventListener('pointerdown', function(e){
    var box = e.target.closest('[data-crop-box]');
    if(!box || !state.formDraft) return;
    var crop = resolveCropRef(box);
    if(!crop) return;
    var rect = box.getBoundingClientRect();
    var imgEl = box.querySelector('.poster-img');
    var nw = (imgEl && imgEl.naturalWidth) || rect.width || 1;
    var nh = (imgEl && imgEl.naturalHeight) || rect.height || 1;
    var coverScale = Math.max((rect.width||1) / nw, (rect.height||1) / nh);
    var zoomFactor = (crop.zoom || 100) / 100;
    // Overflow is computed at the CURRENT zoom (not just the bare "cover" fit), since
    // transform:scale + a matching transform-origin lets zooming in unlock real pan
    // room even on the axis where object-fit:cover alone has none (e.g. a portrait
    // photo in a square avatar box has zero natural horizontal slack at zoom 100).
    var overflowX = Math.max(0, nw * coverScale * zoomFactor - (rect.width||0));
    var overflowY = Math.max(0, nh * coverScale * zoomFactor - (rect.height||0));
    dragState = {
      box:box, startClientX:e.clientX, startClientY:e.clientY,
      startX:crop.x, startY:crop.y,
      overflowX: overflowX, overflowY: overflowY, pointerId:e.pointerId
    };
    try{ box.setPointerCapture(e.pointerId); }catch(err){}
    e.preventDefault();
  });
  document.addEventListener('pointermove', function(e){
    if(!dragState || !state.formDraft) return;
    var crop = resolveCropRef(dragState.box);
    if(!crop) return;
    var dx = e.clientX - dragState.startClientX;
    var dy = e.clientY - dragState.startClientY;
    if(dragState.overflowX > 0){
      crop.x = clamp(dragState.startX - (100 * dx / dragState.overflowX), 0, 100);
    }
    if(dragState.overflowY > 0){
      crop.y = clamp(dragState.startY - (100 * dy / dragState.overflowY), 0, 100);
    }
    var img = dragState.box.querySelector('.poster-img');
    if(img){
      img.style.objectPosition = crop.x + '% ' + crop.y + '%';
      img.style.transformOrigin = crop.x + '% ' + crop.y + '%';
      img.style.transform = 'scale(' + ((crop.zoom||100)/100) + ')';
    }
  });
  function endDrag(){ dragState = null; }
  document.addEventListener('pointerup', endDrag);
  document.addEventListener('pointercancel', endDrag);
  document.addEventListener('keydown', function(e){
    if(e.key === 'Enter' && e.target.matches('[data-tag-input]')){
      e.preventDefault();
      var field = e.target.getAttribute('data-field');
      var val = e.target.value.trim();
      if(val && state.formDraft){
        state.formDraft[field].push(val);
        pendingFocusId = e.target.id;
        render();
        var el = document.getElementById(e.target.id);
        if(el) el.value = '';
      }
    }
    if(e.key === 'Enter' && e.target.matches('[data-cast-name-input]')){
      e.preventDefault();
      var castName = e.target.value.trim();
      if(castName && state.formDraft){
        state.formDraft.cast.push({ name: castName, photo: null, crop: {x:50,y:50,zoom:100} });
        pendingFocusId = e.target.id;
        render();
        var castEl = document.getElementById(e.target.id);
        if(castEl) castEl.value = '';
      }
    }
    if(e.key === 'Enter' && e.target.matches('[data-list-add-input]')){
      e.preventDefault();
      var listKey = e.target.getAttribute('data-list-add-input');
      var newVal = e.target.value.trim();
      if(newVal){
        var arr = listByKey(listKey);
        if(arr.indexOf(newVal) === -1){ arr.push(newVal); touch(); }
        pendingFocusId = e.target.id;
        render();
      }
    }
    if(e.key === 'Enter' && e.target.matches('[data-action-input="add-genre-to-cat"]')){
      e.preventDefault();
      var cid = e.target.getAttribute('data-cat');
      var gval = e.target.value.trim();
      if(gval){
        var cat = getCategory(cid);
        if(cat && cat.genres.indexOf(gval) === -1) cat.genres.push(gval);
        pendingFocusId = e.target.id;
        touch(); render();
      }
    }
    if(e.key === 'Enter' && e.target.id === 'newCategoryInput'){
      e.preventDefault();
      var cname = e.target.value.trim();
      if(cname){
        state.categories.push({ id: uid('cat'), name: cname, genres: [] });
        pendingFocusId = 'newCategoryInput';
        touch(); render();
      }
    }
    if(e.key === 'Enter' && e.target.id === 'newFolderInput'){
      e.preventDefault();
      var fname = e.target.value.trim();
      if(fname){
        state.folders.push({ id: uid('f'), name: fname });
        pendingFocusId = 'newFolderInput';
        touch(); render();
      }
    }
    if(e.key === 'Enter' && e.target.id === 'newFolderFromForm'){
      e.preventDefault();
      var fname2 = e.target.value.trim();
      if(fname2 && state.formDraft){
        var newF = { id: uid('f'), name: fname2 };
        state.folders.push(newF);
        state.formDraft.folderIds.push(newF.id);
        pendingFocusId = 'newFolderFromForm';
        touch(); render();
      }
    }
    if(e.key === 'Enter' && e.target.matches('[data-action-input="rename-folder"]')){
      e.preventDefault();
      var rfid = e.target.getAttribute('data-folder');
      var rf = getFolder(rfid);
      if(rf && e.target.value.trim()) rf.name = e.target.value.trim();
      state.renamingFolderId = null;
      touch(); render();
    }
  });
  document.addEventListener('focusin', function(e){ if(e.target.matches && e.target.matches('input, textarea, select')) document.documentElement.classList.add('kb-open'); });
  document.addEventListener('focusout', function(){ setTimeout(function(){ var a = document.activeElement; if(!(a && a.matches && a.matches('input, textarea, select'))) document.documentElement.classList.remove('kb-open'); }, 60); });
  document.addEventListener('submit', function(e){
    if(e.target && e.target.id === 'showForm'){
      e.preventDefault();
      submitForm();
    }
  });
  // Only re-render on a genuine width change (the one thing that actually affects layout here,
  // via isWideLayout()'s breakpoint). iOS fires plain resize events for height-only changes too
  // — e.g. the address bar/toolbar collapsing as the page scrolls, which happens constantly now
  // that the page scrolls normally — and re-rendering for those was tearing down and rebuilding
  // every card (posters included) for no layout-relevant reason, which is what looked like a
  // flicker on Home.
  var lastKnownWidth = window.innerWidth;
  window.addEventListener('resize', function(){
    if(window.innerWidth === lastKnownWidth) return;
    lastKnownWidth = window.innerWidth;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(render, 150);
  });
  document.addEventListener('visibilitychange', function(){
    if(document.visibilityState === 'visible'){
      syncAndMaybeRender();
    }
  });

  /* ---------------- disable pinch-zoom so it behaves like a native app ---------------- */
  document.addEventListener('gesturestart', function(e){ e.preventDefault(); });
  document.addEventListener('gesturechange', function(e){ e.preventDefault(); });

  /* ---------------- init ---------------- */
  try{
    var earlyTheme = localStorage.getItem(THEME_KEY);
    if(earlyTheme && earlyTheme !== 'system') document.documentElement.setAttribute('data-theme', earlyTheme);
  }catch(e){}
  loadState(function(migrateFromLegacy){
    booted = true;
    resetSnapshot();
    if(migrateFromLegacy) persistLocal();
    render();
    syncAndMaybeRender();
    setInterval(syncAndMaybeRender, 5*60*1000);
    try {
      var openId = new URLSearchParams(location.search).get('show');
      if(openId){ history.replaceState(null, '', location.pathname); openShowFromNotification(openId); }
    } catch(e){}
    pushLoadStatus();
  });

  if('serviceWorker' in navigator){
    window.addEventListener('load', function(){
      navigator.serviceWorker.register('sw.js', { updateViaCache:'none' }).then(function(reg){
        push.reg = reg; pushRefreshSub();
        // pick up a newly-deployed version as soon as it's ready, without waiting for a manual reopen
        if(reg.update) reg.update();
      }).catch(function(){});
    });
    navigator.serviceWorker.addEventListener('message', function(e){
      if(e.data && e.data.type === 'open-show' && booted) openShowFromNotification(e.data.id);
    });
    var reloadedOnce = false;
    navigator.serviceWorker.addEventListener('controllerchange', function(){
      if(reloadedOnce) return;
      reloadedOnce = true;
      window.location.reload();
    });
  }
})();
