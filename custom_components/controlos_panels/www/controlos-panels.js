// ControlOS Panels: every panel in the house on one page inside Home Assistant.
// Install via HACS (recommended) or panel_custom — see remote/README.md.
// Talks to each panel via its ESPHome actions (controlos_get / controlos_set / controlos_action
// in esphome/model/remote.yaml, plus notify in platform/api.yaml); the panel replies with the
// event esphome.controlos_config. Previews are drawn in the browser; nothing is streamed.

// Stamped into the JavaScript bundle at release time.
const WEB_VERSION = "3.0.0";
// The packaged brand icon at header size, embedded for standalone installs.
const BRAND_ICON = "data:image/webp;base64,UklGRkgEAABXRUJQVlA4WAoAAAAQAAAALwAALwAAQUxQSBoBAAABkGNte2I3r/SPmb0BqKizlxFmxoo34dJuvZIw0yaYmVPHV5r/C865ozZNREwAfw+V0WqsAs0NGJya7fr0EGCNjP7D517/UNfX3148PoQ1MDbfV+uPdxH/YSxLOdfeZk7SChb+MJaVa7VeJ61igLFByVWgd7QLI4SBJ55VZO1vRkOoOKisQrNOUBkXPRXjt4kMvpWX4vo6DtPrJfk8zKkcSUswW9bi/3hzZS3BTKccly/A0PuSvk8QueyplOz3iBXHlIvRWaoQhl56XUbtH8ZDwNiujpfgHR3CAGNFqW6vTlrDAIKxKqXs3j33nKQ1LPwBkb3P1Pqro8TAP42REze+tPH19pkJIk0NmJhb7Pr8JGA0D1Wk1VgF/g5WUDggCAMAAJAPAJ0BKjAAMAA+VSSORaOiIRVargA4BUS2AE6Zb2CgqHvH3L4dwulgD1QeV3slfooepDeXPQA/Z3rVfK7uare5h2ZmPkD+pPYG/VDfK2W9ZQylYOND3+I6YcZHL7fFU4sVuJBRy7YdlKhSVsFgjR/gU+GLRlY/jVj5woLe/MSrTore/hgA/v98keGYTc+mtq9lsVavg2XfDCv6/sKSgHJfWV/NjRGo5NvXVfFCT5F+OsO4yt1/eeJ2Ups8FFL0c+2EJfFD53beMMm2GwYOhhkWn9Mfg0S+13PNwB8X1wSt0CkKZ38g8OF+8dTv7zXVNghuzDFIU9b309HSpgUvpzemP4h5IAXLh9y5B3abCahU3nFUGg01+DftFRMFjPI/TCjbhHJgX9QmF6swO9/8H2Tsv39asK2/tWOWexACfPDtKgTcSZNt8/+KYJ/nQjVHvtR/lsx339vymnSsRkzy4opAl3Z/jf/9QXc+1ffB1ys8SJnd2AS4IoAr0VtKzJTTkvEAxl3ZQ/Jn/jCdx/fzpnzFy9D8+NkkBPfNnP4ffRqBAyVnakzB+wBMbOSii+CRf0PZ6KDc/+MX9hpQFIRluGRdOH/BUi4p5tczLtv/l2omWWlaQd+4ZUsPNn3BfrND4iUHQbyutQX6fuYD84IE8sI5WLFAjUeHQvUrGeJ4XD3nv2/aqeJfEICAVyw3+FEPW/L46i1jTHXeId4D/8HkWzrNgwhIF2mBBoWl7neN1hxa5yqs4lxK3t/LNd/45x8bawsDDswj1jCNZlRFw8S896anVx0fR5TnNYwJ30AmJG/z9TYtph9agTOiKwtKrrLUntbQLQz+bQH/BBjguty1OEv/IzZMWug5e0dPZ8j/QiLHXyFXydLkFYsf+/zc/GcEMU6c5qKolRyRrZ+hybjy70DAJZQETw8OSZNqRcJ0Py5IySur7NxodYO3Ug1zHAUAi5gzbX0MjEsQ/nlZK5MQkeMicF2YTHccKn643pKapKBmGpDHZnuXxIs/TW+J1alFQZ217iGsVYAA";

const T = {
  en: {
    all: "All screens",
    manageSelected: (n) => `Manage ${n} screens`,
    preview: "Home preview",
    selectPanel: (name) => `Select ${name} for bulk management`,
    panelMenu: "Menu",
    selected: (n) => `${n} selected`,
    webUI: "Web UI",
    firmware: "Firmware",
    localBuildName: "Local build",
    none: "No panels found. Update each panel to a ControlOS version with remote management and add it to Home Assistant through ESPHome.",
    refresh: "Refresh",
    selectAll: "Select all",
    clearSel: "Clear",
    waiting: "Connecting…",
    online: "Connected",
    asleep: "Connected · Screen off",
    sending: "Sending…",
    offline: "Not connected",
    queued: "Queued — will send when connected",
    edit: "Edit",
    theme: "Theme",
    dark: "Dark",
    light: "Light",
    auto: "Auto",
    lang: "Language",
    saver: "Clock appears after",
    off: "Screen turns off after",
    dimAfter: "Dim clock after",
    sleepMode: "When screen sleeps",
    sleepOff: "Turn off",
    sleepDim: "Dim clock",
    underClock: "Under the clock",
    music: "Music",
    weather: "Weather",
    redClock: "Dim red clock at night",
    afterSunset: "After sunset",
    h22to6: "22 to 6",
    brightness: "Brightness",
    sky: "Sky behind Home",
    nav: "Bottom bar",
    nightSection: "At night",
    nightDim: "Dim screen at night",
    nightLevel: "Night brightness",
    nightFrom: "Night starts",
    morningFrom: "Starts getting brighter",
    nightNote: "Climbs back to normal brightness over 90 minutes.",
    boilerLook: "Boiler look",
    draining: "Draining",
    ring: "Ring",
    lightMode: "Lights control",
    bulb: "Bulb",
    wallSwitch: "Wall switch",
    on: "On",
    offw: "Off",
    copyFrom: "Copy Home screen from",
    copyBtn: "Queue copy",
    send: (n) => `Send to ${n}`,
    sendOne: "Send to screen",
    saved: "Saved on screen",
    queuedToast: "Screen offline — change queued",
    busyToast: "Someone is using the screen. Try again in a moment.",
    actionSent: "Command sent",
    notifSent: "Notification sent",
    nothing: "Nothing to send",
    failed: "Could not reach the screen",
    back: "All screens",
    home: "Home",
    display: "Display",
    sleep: "Sleep",
    devices: "Devices",
    control: "Control",
    tile: "Selected tile",
    shows: "What it shows",
    name: "Name",
    sensor: "Sensor",
    remove: "Remove tile",
    grid: "Grid",
    copyTo: "Copy Home layout to another screen",
    hint: "Drag a tile to move it (other tiles make room), drag its dot to resize. Tap an empty spot to add a tile.",
    nosel: "Tap a tile on the preview to edit it.",
    never: "Never",
    sec: "s",
    min: "min",
    notChosen: "Not chosen",
    search: "Search…",
    noMatch: "No matching entities",
    tooLong: "Entity ID is longer than 63 characters — the panel cannot save it across restarts yet.",
    discard: "Discard",
    restartNote: "Changing devices or sensors restarts the screen once nobody is touching it.",
    scenes: "Scenes",
    sceneSlot: (n) => `Scene ${n}`,
    sceneName: "Button name (optional)",
    wxAlerts: "Weather alerts in Inbox",
    wxRain: "Rain",
    wxHeat: "Heat > 33°",
    wxStorm: "Storm & hail",
    wxFrost: "Frost ≤ 0°",
    quickActions: "Screen actions",
    identify: "Identify",
    wake: "Wake",
    sleepNow: "Sleep",
    restart: "Restart",
    confirmRestart: "Tap again to restart",
    notifyHead: "Send notification",
    notifyTitle: "Title",
    notifyMsg: "Message",
    notifyUrgent: "Urgent pop-up (stays until dismissed)",
    notifySend: "Send notification",
    updates: "Software update",
    installed: "Installed",
    updateReady: (v) => `Update ready: ${v}`,
    upToDate: "Up to date",
    checking: "Checking for updates…",
    checkFailed: "Last check failed",
    localBuild: "Local build (no update channel)",
    channel: "Update channel",
    stable: "Stable",
    devChan: "Dev",
    autoUpdate: "Auto-update at night",
    checkNow: "Check now",
    installNow: "Install update",
    confirmInstall: "Tap again to install",
    updateOldPanel: "Update this panel to the latest ControlOS to enable remote actions.",
    bulkActions: "Quick actions",
    bulkOpenScreen: "Open screen",
    installAll: (n) => `Install updates (${n})`,
    confirmInstallAll: (n) => `Tap again to update ${n}`,
    open: "Open",
    closed: "Closed",
    opening: "Opening",
    closing: "Closing",
    system: "System",
    openScreen: "Open screen on panel",
    currentScreen: "Showing",
    lockNow: "Lock",
    locked: "Locked",
    panelLocked: "Screen is locked — unlock on the panel to open other screens.",
    timerHead: "Panel timer",
    timerRunning: "Running",
    timerPaused: "Paused",
    timerIdle: "No active timer",
    timerPause: "Pause",
    timerResume: "Resume",
    timerReset: "Reset",
    timerCustomMin: "Minutes",
    timerStart: "Start",
    diagnostics: "Diagnostics",
    wifi: "Wi-Fi",
    ipAddr: "IP address",
    uptime: "Running for",
    loopTime: "Loop time",
    freeMem: "Free memory",
    psram: "PSRAM",
    macAddr: "MAC",
    esphomeVer: "ESPHome",
    refreshStatus: "Refresh status",
    sigWords: ["None", "Weak", "Fair", "Good", "Great"],
    sdCard: "SD card",
    sdReady: "Card is in",
    sdUnreadable: "Card cannot be read",
    sdNone: "No card",
    sdFree: (gb) => `${gb} GB free`,
    sdLastBackup: "Last backup",
    sdNoBackup: "No backup yet",
    sdEncrypted: "Encrypted",
    sdAuto: "Automatic backup",
    sdPhotoFrame: "Photo frame on clock",
    sdWallpaper: "Wallpaper behind Home",
    sdBackupNow: "Back up now",
    sdCheck: "Check card",
    sdOpenUpload: "Send pictures",
    sdUploadReady: "Upload server is open",
    sdUploadCode: "Code",
    sdUploadOpenLink: "Open uploader",
    sdUploadReceived: (n) => `Received: ${n}`,
    sdUploadNote: "Stays open while Send pictures is shown on the panel (same Wi-Fi).",
    sdNeedCard: "Optional. Insert a FAT32 microSD card (8–32 GB) in the panel for backups and pictures.",
    v3Needed: "Update this panel to the latest Dev build for live diagnostics, screen navigation, timer and SD card control.",
    wallHint: "Tap Lights, Music or Boiler on a preview to toggle; tap other tiles to open on the screen.",
    gateOpen: "Gate is open",
    gateOpening: "Gate opening…",
    gateClosing: "Gate closing…",
    boilerOn: "Boiler on",
    boilerMin: (m) => `Boiler, ${m} min`,
    timerStrip: (t) => `Timer ${t}`,
    stripMore: (n) => `, and ${n} more`,
    tapToOpen: "Tap to open",
    rename: "Rename screen",
    renamePlaceholder: "Screen name (e.g. Living room)",
    save: "Save",
    cancel: "Cancel",
    renamed: "Name updated",
    renameFailed: "Could not rename screen",
    screens: {
      splash: "Starting",
      climate_air: "Climate: air",
      lights_rgb: "Light color",
      sensor_history: "Sensor history",
      todo_add: "Add to list",
      timer_custom: "Custom timer",
      sd_password: "Backup password",
      wx_settings: "Weather alerts",
      setup_appearance: "Appearance",
      sleep_settings: "Sleep",
      night: "Night dimming",
      find: "Find my phone",
      screen_lock: "Screen lock",
      customize_home: "Arrange Home",
      home_rename: "Rename tile",
      wifi_saved: "Saved Wi-Fi",
      setup_wifi: "Wi-Fi setup",
      setup_wifi_password: "Wi-Fi password",
      setup_wifi_connecting: "Connecting to Wi-Fi",
      setup_ha: "Home Assistant setup",
      setup_entities: "Choose devices",
      debug_pin: "Debug PIN",
      debug: "Debug",
      launcher: "Home",
      rooms: "Rooms",
      screensaver: "Clock",
      lock: "Locked",
      today: "Today",
      climate: "Climate",
      lights: "Lights",
      music: "Music",
      mail: "Inbox",
      blinds: "Blinds",
      boiler: "Boiler",
      gate: "Gate",
      scenes: "Scenes",
      weather: "Weather",
      sensors: "Sensors",
      calendar: "Calendar",
      lists: "Lists",
      timer: "Timer",
      timer_done: "Timer done",
      all_off: "All off",
      menu: "Apps",
      settings: "Settings",
      sdcard: "SD card",
      sd_send: "Send pictures",
      system: "System",
      software: "Update",
      diagnostics: "Diagnostics",
      setup: "Setup",
      ota: "Updating",
    },
    apps: ["Climate", "Lights", "Music", "Inbox", "Blinds", "Scenes", "Weather", "Sensor", "Empty", "Boiler", "Gate"],
    dev: {
      climate: "Air conditioner",
      light: "Light",
      light_switch: "Light's wall switch",
      media: "Music player",
      mail: "Unread mail sensor",
      temp: "Room temperature",
      blinds: "Blinds",
      gate: "Gate",
      boiler: "Boiler",
      boiler_time: "Boiler time left",
      phone: "Your phone (Find phone)",
      ac_display: "AC display switch",
      ac_health: "AC health switch",
    },
  },
  he: {
    manageSelected: (n) => `ניהול ${n} מסכים`,
    preview: "תצוגה מקדימה של מסך הבית",
    selectPanel: (name) => `בחירת ${name} לניהול משותף`,
    panelMenu: "תפריט",
    selected: (n) => `${n} נבחרו`,
    webUI: "ממשק ניהול",
    firmware: "קושחה",
    localBuildName: "גרסה מקומית",
    all: "כל המסכים",
    none: "לא נמצאו מסכים. צריך לעדכן כל מסך לגרסת ControlOS עם ניהול מרחוק, ולהוסיף אותו ל-Home Assistant דרך ESPHome.",
    refresh: "רענון",
    selectAll: "בחירת הכל",
    clearSel: "ניקוי",
    waiting: "מתחבר…",
    online: "מחובר",
    asleep: "מחובר · מסך כבוי",
    sending: "שולח…",
    offline: "לא מחובר",
    queued: "ממתין בתור — יישלח כשיחזור",
    edit: "עריכה",
    theme: "ערכת צבעים",
    dark: "כהה",
    light: "בהיר",
    auto: "אוטומטי",
    lang: "שפה",
    saver: "השעון מופיע אחרי",
    off: "המסך נכבה אחרי",
    dimAfter: "השעון מתעמעם אחרי",
    sleepMode: "כשהמסך נרדם",
    sleepOff: "כיבוי מסך",
    sleepDim: "שעון עמום",
    underClock: "מתחת לשעון",
    music: "מוזיקה",
    weather: "מזג אוויר",
    redClock: "שעון אדום עמום בלילה",
    afterSunset: "אחרי השקיעה",
    h22to6: "22 עד 6",
    brightness: "בהירות",
    sky: "שמיים מאחורי הבית",
    nav: "סרגל תחתון",
    nightSection: "בלילה",
    nightDim: "עמעום המסך בלילה",
    nightLevel: "בהירות בלילה",
    nightFrom: "הלילה מתחיל",
    morningFrom: "מתחיל להתבהר",
    nightNote: "חוזר לבהירות הרגילה במשך שעה וחצי.",
    boilerLook: "עיצוב הדוד",
    draining: "מתרוקן",
    ring: "טבעת",
    lightMode: "שליטה באור",
    bulb: "נורה",
    wallSwitch: "מתג קיר",
    on: "פועל",
    offw: "כבוי",
    copyFrom: "העתקת מסך הבית מתוך",
    copyBtn: "הוספה להעתקה",
    send: (n) => (n === 1 ? "שליחה למסך אחד" : `שליחה ל-${n} מסכים`),
    sendOne: "שליחה למסך",
    saved: "נשמר במסך",
    queuedToast: "המסך לא מחובר — השינוי נשמר בתור",
    busyToast: "מישהו משתמש במסך. נסה שוב עוד רגע.",
    actionSent: "הפקודה נשלחה",
    notifSent: "ההתראה נשלחה",
    nothing: "אין מה לשלוח",
    failed: "אין תשובה מהמסך",
    back: "כל המסכים",
    home: "מסך הבית",
    display: "תצוגה",
    sleep: "שינה",
    devices: "מכשירים",
    control: "שליטה",
    tile: "האריח שנבחר",
    shows: "מה הוא מציג",
    name: "שם",
    sensor: "חיישן",
    remove: "הסרת האריח",
    grid: "רשת",
    copyTo: "העתקת סידור הבית למסך אחר",
    hint: "גוררים אריח כדי להזיז (השאר מפנים מקום), גוררים את הנקודה כדי לשנות גודל. נגיעה במקום ריק מוסיפה אריח.",
    nosel: "נוגעים באריח בתצוגה כדי לערוך אותו.",
    never: "אף פעם",
    sec: "שנ׳",
    min: "דק׳",
    notChosen: "לא נבחר",
    search: "חיפוש…",
    noMatch: "אין ישויות מתאימות",
    tooLong: "מזהה הישות ארוך מ-63 תווים — המסך עדיין לא שומר אותו אחרי הפעלה מחדש.",
    discard: "ביטול",
    restartNote: "שינוי מכשירים או חיישנים מפעיל את המסך מחדש כשאף אחד לא נוגע בו.",
    scenes: "תרחישים",
    sceneSlot: (n) => `תרחיש ${n}`,
    sceneName: "שם הכפתור (לא חובה)",
    wxAlerts: "התראות מזג אוויר בדואר",
    wxRain: "גשם",
    wxHeat: "חום מעל 33°",
    wxStorm: "סערה וברד",
    wxFrost: "כפור 0° ומטה",
    quickActions: "פעולות במסך",
    identify: "זיהוי מסך",
    wake: "הערה",
    sleepNow: "כיבוי מסך",
    restart: "הפעלה מחדש",
    confirmRestart: "לחיצה נוספת להפעלה מחדש",
    notifyHead: "שליחת התראה",
    notifyTitle: "כותרת",
    notifyMsg: "הודעה",
    notifyUrgent: "חלון דחוף (נשאר עד סגירה)",
    notifySend: "שליחת התראה",
    updates: "עדכון תוכנה",
    installed: "גרסה מותקנת",
    updateReady: (v) => `עדכון מוכן: ${v}`,
    upToDate: "הגרסה עדכנית",
    checking: "בודק עדכונים…",
    checkFailed: "הבדיקה האחרונה נכשלה",
    localBuild: "בנייה מקומית (ללא ערוץ עדכונים)",
    channel: "ערוץ עדכונים",
    stable: "יציב",
    devChan: "פיתוח",
    autoUpdate: "עדכון אוטומטי בלילה",
    checkNow: "בדיקה עכשיו",
    installNow: "התקנת עדכון",
    confirmInstall: "לחיצה נוספת להתקנה",
    updateOldPanel: "עדכנו את המסך לגרסת ControlOS החדשה כדי להפעיל פעולות מרחוק.",
    bulkActions: "פעולות מהירות",
    bulkOpenScreen: "פתיחת מסך",
    installAll: (n) => `התקנת עדכונים (${n})`,
    confirmInstallAll: (n) => `לחיצה נוספת לעדכון ${n}`,
    open: "פתוח",
    closed: "סגור",
    opening: "נפתח",
    closing: "נסגר",
    system: "מערכת",
    openScreen: "פתיחת מסך בפאנל",
    currentScreen: "מוצג כעת",
    lockNow: "נעילה",
    locked: "נעול",
    panelLocked: "המסך נעול — צריך לפתוח את הנעילה במסך כדי לעבור למסכים אחרים.",
    timerHead: "טיימר במסך",
    timerRunning: "פועל",
    timerPaused: "מושהה",
    timerIdle: "אין טיימר פעיל",
    timerPause: "השהיה",
    timerResume: "המשך",
    timerReset: "איפוס",
    timerCustomMin: "דקות",
    timerStart: "התחלה",
    diagnostics: "אבחון",
    wifi: "Wi-Fi",
    ipAddr: "כתובת IP",
    uptime: "זמן פעולה",
    loopTime: "זמן לולאה",
    freeMem: "זיכרון פנוי",
    psram: "PSRAM",
    macAddr: "MAC",
    esphomeVer: "ESPHome",
    refreshStatus: "רענון נתונים",
    sigWords: ["אין", "חלש", "סביר", "טוב", "מצוין"],
    sdCard: "כרטיס זיכרון",
    sdReady: "הכרטיס בפנים",
    sdUnreadable: "הכרטיס לא קריא",
    sdNone: "אין כרטיס",
    sdFree: (gb) => `${gb} GB פנויים`,
    sdLastBackup: "גיבוי אחרון",
    sdNoBackup: "אין גיבוי עדיין",
    sdEncrypted: "מוצפן בסיסמה",
    sdAuto: "גיבוי אוטומטי",
    sdPhotoFrame: "מסגרת תמונות בשעון",
    sdWallpaper: "טפט מאחורי הבית",
    sdBackupNow: "גבה עכשיו",
    sdCheck: "בדיקת כרטיס",
    sdOpenUpload: "שליחת תמונות",
    sdUploadReady: "שרת ההעלאה פתוח",
    sdUploadCode: "קוד",
    sdUploadOpenLink: "פתיחת מסך ההעלאה",
    sdUploadReceived: (n) => `התקבלו: ${n}`,
    sdUploadNote: "נשאר פתוח כל עוד מסך שליחת התמונות פתוח בפאנל (באותו Wi-Fi).",
    sdNeedCard: "לא חובה. מכניסים כרטיס microSD בפורמט FAT32 (8–32GB) לגיבויים ותמונות.",
    v3Needed: "עדכנו את המסך לגרסת הפיתוח החדשה כדי לקבל אבחון חי, מעבר בין מסכים, טיימר ושליטה בכרטיס זיכרון.",
    wallHint: "נגיעה באורות, מוזיקה או דוד בתצוגה מפעילה/מכבה; נגיעה בשאר האריחים פותחת אותם במסך.",
    gateOpen: "השער פתוח",
    gateOpening: "השער נפתח…",
    gateClosing: "השער נסגר…",
    boilerOn: "הדוד דולק",
    boilerMin: (m) => `דוד, ${m} דק׳`,
    timerStrip: (t) => `טיימר ${t}`,
    stripMore: (n) => `, ועוד ${n}`,
    tapToOpen: "נגיעה לפתיחה",
    rename: "שינוי שם המסך",
    renamePlaceholder: "שם המסך (למשל סלון)",
    save: "שמירה",
    cancel: "ביטול",
    renamed: "השם עודכן",
    renameFailed: "לא הצלחנו לשנות את השם",
    screens: {
      splash: "הפעלה",
      climate_air: "אקלים: אוויר",
      lights_rgb: "צבע תאורה",
      sensor_history: "היסטוריית חיישן",
      todo_add: "הוספה לרשימה",
      timer_custom: "טיימר מותאם",
      sd_password: "סיסמת גיבוי",
      wx_settings: "התראות מזג אוויר",
      setup_appearance: "מראה",
      sleep_settings: "שינה",
      night: "עמעום לילה",
      find: "מציאת הטלפון",
      screen_lock: "נעילת מסך",
      customize_home: "סידור הבית",
      home_rename: "שינוי שם אריח",
      wifi_saved: "רשתות שמורות",
      setup_wifi: "הגדרת Wi-Fi",
      setup_wifi_password: "סיסמת Wi-Fi",
      setup_wifi_connecting: "מתחבר ל-Wi-Fi",
      setup_ha: "הגדרת Home Assistant",
      setup_entities: "בחירת מכשירים",
      debug_pin: "קוד Debug",
      debug: "Debug",
      launcher: "בית",
      rooms: "חדרים",
      screensaver: "שעון",
      lock: "נעול",
      today: "היום",
      climate: "מיזוג",
      lights: "אורות",
      music: "מוזיקה",
      mail: "דואר",
      blinds: "תריסים",
      boiler: "דוד",
      gate: "שער",
      scenes: "תרחישים",
      weather: "מזג אוויר",
      sensors: "חיישנים",
      calendar: "יומן",
      lists: "רשימות",
      timer: "טיימר",
      timer_done: "נגמר הטיימר",
      all_off: "כיבוי הכל",
      menu: "אפליקציות",
      settings: "הגדרות",
      sdcard: "כרטיס זיכרון",
      sd_send: "שליחת תמונות",
      system: "מערכת",
      software: "עדכון",
      diagnostics: "אבחון",
      setup: "הגדרה",
      ota: "מעדכן",
    },
    apps: ["מיזוג", "אורות", "מוזיקה", "דואר", "תריסים", "תרחישים", "מזג אוויר", "חיישן", "ריק", "דוד", "שער"],
    dev: {
      climate: "מזגן",
      light: "אור",
      light_switch: "מפסק הקיר של האור",
      media: "נגן מוזיקה",
      mail: "חיישן דואר שלא נקרא",
      temp: "טמפרטורת החדר",
      blinds: "תריס",
      gate: "שער",
      boiler: "דוד",
      boiler_time: "זמן שנותר לדוד",
      phone: "הטלפון שלך (מציאת טלפון)",
      ac_display: "מפסק תצוגת המזגן",
      ac_health: "מפסק מצב בריאות במזגן",
    },
  },
};

// Colours per app (controlos_core/levels.h): [dark fill, light fill, ink]
const HUE = {
  0: ["#6FB9F2", "#7CC3FA", "#06202F"],
  1: ["#FFC83D", "#FFCB45", "#2E2100"],
  2: ["#B79BFF", "#BFA4FF", "#1D0E3A"],
  3: ["#FF8296", "#FF90A1", "#3B0610"],
  4: ["#6FD6B4", "#7ADDBC", "#04241C"],
  5: ["#FF8FD0", "#FF9CD6", "#38082C"],
  6: ["#93A5FF", "#9FAEFF", "#0C1338"],
  7: ["#86DB8B", "#90E095", "#06270A"],
  9: ["#FF8A5E", "#FF9468", "#3A0F03"],
  10: ["#FFAE55", "#FFB463", "#331A00"],
};
const PICK_DOMAINS = {
  climate: ["climate"],
  light: ["light", "switch"],
  light_switch: ["switch"],
  media: ["media_player"],
  mail: ["sensor"],
  temp: ["sensor"],
  blinds: ["cover"],
  gate: ["cover", "switch"],
  boiler: ["switch"],
  boiler_time: ["sensor"],
  phone: ["__notify_phone__"],
  ac_display: ["switch"],
  ac_health: ["switch"],
};
const ICONS = {
  0: '<path d="M10 13V5a2 2 0 0 1 4 0v8a4 4 0 1 1-4 0z"/>',
  1: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11z"/>',
  2: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  3: '<path d="M3 6h18v12H3zM3 7l9 7 9-7"/>',
  4: '<path d="M4 5h16M4 10h16M4 15h16M4 20h16"/>',
  5: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.2 6.1-5.5-3-5.5 3 1.2-6.1-4.5-4.2 6.1-.8z"/>',
  6: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  7: '<path d="M4 18l5-6 4 3 7-9"/>',
  8: '<path d="M6 6l12 12M18 6L6 18"/>',
  9: '<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>',
  10: '<path d="M4 20V6M20 20V6M4 9h16M9 9v11M15 9v11"/>',
};
const NAV_ICONS = [
  '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  '<path d="M13 4H6a2 2 0 0 0-2 2v14M2 20h20M13 4v16M13 4l6 2v14M10 12h.01"/>',
  ICONS[5],
  '<circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/>',
];
const icon = (a, s) =>
  `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[a]}</svg>`;
const svg = (path, s = 18) =>
  `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const APPS = [0, 1, 2, 3, 4, 5, 6, 7, 9, 10];
const APP_SCREENS = { 0: "climate", 1: "lights", 2: "music", 3: "mail", 4: "blinds", 5: "scenes", 6: "weather", 7: "sensors", 9: "boiler", 10: "gate" };
const NAV_SCREENS = [
  "launcher", "rooms", "screensaver", "today", "climate", "lights", "music", "weather", "blinds",
  "boiler", "gate", "scenes", "calendar", "lists", "timer", "settings", "diagnostics",
];
const BULK_SCREENS = ["launcher", "screensaver", "today", "weather"];
const TIMER_PRESETS = [1, 5, 10, 15, 30];
const NIGHT_FROM = [20, 21, 22, 23, 0];
const MORNING_FROM = [5, 6, 7, 8, 9];

const formatMmss = (secs) => {
  const s = Math.max(0, Math.floor(Number(secs) || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`
    : `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
};

const formatUptime = (secs, he) => {
  const s = Math.max(0, Math.floor(Number(secs) || 0));
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  if (he) {
    if (d > 0) return `${d} ימים, ${h} שע׳`;
    if (h > 0) return `${h} שע׳, ${m} דק׳`;
    return `${m} דק׳`;
  }
  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
};

const signalBars = (rssi) => {
  if (!rssi || rssi >= 0) return 0;
  if (rssi >= -60) return 4;
  if (rssi >= -70) return 3;
  if (rssi >= -80) return 2;
  return 1;
};

const boilerMinutesLeft = (raw) => {
  if (!raw || raw === "unknown" || raw === "unavailable") return 0;
  const s = String(raw).trim();
  const hms = s.match(/^(\d+):(\d{2})(?::(\d{2}))?$/);
  if (hms) {
    const secs = hms[3] !== undefined ? +hms[1] * 3600 + +hms[2] * 60 + +hms[3] : +hms[1] * 60 + +hms[2];
    return secs > 0 ? Math.ceil(secs / 60) : 0;
  }
  const ts = Date.parse(s);
  if (!Number.isNaN(ts) && s.includes("-")) {
    const secs = Math.floor((ts - Date.now()) / 1000);
    return secs > 0 ? Math.ceil(secs / 60) : 0;
  }
  const num = Number(s);
  if (!Number.isNaN(num) && num > 0) return Math.ceil(num);
  return 0;
};

const parseNotes = (summary, he) => {
  const parts = String(summary || "").split("|").map((s) => s.trim()).filter(Boolean);
  const heLines = parts.filter((s) => s.startsWith("he:")).map((s) => s.slice(3).trim()).filter(Boolean);
  const enLines = parts.filter((s) => !s.startsWith("he:"));
  return he && heLines.length ? heLines : enLines;
};

// Normalize v1, v2, and v3 config payloads into a consistent shape
const normalizeCfg = (raw) => {
  const c = structuredClone(raw || {});
  c.v = c.v || 1;
  c.channels = Boolean(c.channels);
  c.awake = c.awake !== false;
  c.screen = c.screen || "";
  c.locked = Boolean(c.locked);
  c.lock_enabled = Boolean(c.lock_enabled);
  c.saver_dim = Boolean(c.saver_dim);
  c.saver_widget = c.saver_widget ?? 1;
  c.night_clock = c.night_clock ?? 0;
  c.boiler_ring = Boolean(c.boiler_ring);
  c.light_switch_mode = Boolean(c.light_switch_mode);
  c.night = {
    on: Boolean(c.night?.on),
    level: c.night?.level ?? 10,
    from: c.night?.from ?? 22,
    morning: c.night?.morning ?? 7,
  };
  c.wx = {
    rain: c.wx?.rain ?? true,
    heat: c.wx?.heat ?? true,
    storm: c.wx?.storm ?? true,
    frost: c.wx?.frost ?? false,
  };
  c.update = {
    available: Boolean(c.update?.available),
    version: c.update?.version || "",
    checking: Boolean(c.update?.checking),
    failed: Boolean(c.update?.failed),
    channel: c.update?.channel ?? 0,
    auto: Boolean(c.update?.auto),
    summary: c.update?.summary || "",
  };
  c.timer = {
    running: Boolean(c.timer?.running),
    left: Number(c.timer?.left) || 0,
    total: Number(c.timer?.total) || 0,
    at: Date.now(),
  };
  c.sys = {
    ip: c.sys?.ip || "",
    ssid: c.sys?.ssid || "",
    rssi: Number(c.sys?.rssi) || 0,
    uptime: Number(c.sys?.uptime) || 0,
    loop_ms: c.sys?.loop_ms ?? -1,
    heap: Number(c.sys?.heap) || 0,
    psram_free: Number(c.sys?.psram_free) || 0,
    psram_total: Number(c.sys?.psram_total) || 0,
    mac: c.sys?.mac || "",
    esphome: c.sys?.esphome || "",
  };
  c.sd = {
    card: c.sd?.card ?? 0,
    free_mb: Number(c.sd?.free_mb) || 0,
    backup_at: Number(c.sd?.backup_at) || 0,
    auto: Boolean(c.sd?.auto),
    locked: Boolean(c.sd?.locked),
    photo_frame: Boolean(c.sd?.photo_frame),
    wallpaper: Boolean(c.sd?.wallpaper),
    upload_running: Boolean(c.sd?.upload_running),
    upload_code: c.sd?.upload_code || "",
    upload_received: Number(c.sd?.upload_received) || 0,
  };
  c.scenes = Array.from({ length: 4 }, (_, i) => ({
    entity: c.scenes?.[i]?.entity || "",
    name: c.scenes?.[i]?.name || "",
  }));
  c.devices = {
    climate: "", light: "", light_switch: "", media: "", mail: "", temp: "",
    blinds: "", gate: "", boiler: "", boiler_time: "", phone: "", ac_display: "", ac_health: "",
    ...(c.devices || {}),
  };
  c.tiles = Array.isArray(c.tiles) ? c.tiles : [];
  return c;
};

// ---- Home's grid, matching controlos_core/home.h
const GRIDS = [[3, 2], [4, 3], [4, 4], [5, 4]];
const geo = (grid, nav) => {
  const [cols, rows] = GRIDS[grid] || GRIDS[1];
  const top = nav || rows >= 4 ? 100 : 192;
  const bottom = nav ? 408 : 460;
  const cw = Math.floor((456 - (cols - 1) * 8) / cols);
  const ch = Math.floor((bottom - top - (rows - 1) * 8) / rows);
  return {
    cols, rows, top, cw, ch,
    x: (c) => 12 + c * (cw + 8),
    y: (r) => top + r * (ch + 8),
    w: (n) => n * cw + (n - 1) * 8,
    h: (n) => n * ch + (n - 1) * 8,
  };
};
const encode = ({ c, r, w, h }) =>
  c < 4 && r < 4 && w <= 4 && h <= 4
    ? 256 | c | (r << 2) | ((w - 1) << 4) | ((h - 1) << 6)
    : 4096 | c | (r << 3) | ((w - 1) << 6) | ((h - 1) << 9);
const decode = (v) =>
  v >= 4096
    ? { c: v & 7, r: (v >> 3) & 7, w: ((v >> 6) & 7) + 1, h: ((v >> 9) & 7) + 1 }
    : { c: v & 3, r: (v >> 2) & 3, w: ((v >> 4) & 3) + 1, h: ((v >> 6) & 3) + 1 };
const overlap = (a, b) => a.c < b.c + b.w && b.c < a.c + a.w && a.r < b.r + b.h && b.r < a.r + a.h;
const fits = (cfg, q, skip) => {
  const g = geo(cfg.grid, cfg.nav);
  if (q.c < 0 || q.r < 0 || q.w < 1 || q.h < 1 || q.c + q.w > g.cols || q.r + q.h > g.rows) return false;
  return cfg.tiles.every((t, i) => skip.includes(i) || !t.at || !overlap(q, decode(t.at)));
};
const place = (t, q) => {
  t.at = t.size = encode(q);
};
// Port of controlos::home_geo::move(): tiles in the way shift into the vacated space or nearest free spot
const tryMove = (cfg, i, to) => {
  const g = geo(cfg.grid, cfg.nav);
  if (to.c < 0 || to.r < 0 || to.w < 1 || to.h < 1 || to.c + to.w > g.cols || to.r + to.h > g.rows) return null;
  const from = decode(cfg.tiles[i].at);
  const out = cfg.tiles.map((t) => t.at || 0);
  const used = Array.from({ length: g.rows }, () => Array(g.cols).fill(false));
  const fitsHere = (c, r, w, h) => {
    if (c < 0 || r < 0 || c + w > g.cols || r + h > g.rows) return false;
    for (let y = r; y < r + h; y++) for (let x = c; x < c + w; x++) if (used[y][x]) return false;
    return true;
  };
  const fill = (c, r, w, h) => {
    for (let y = r; y < r + h; y++) for (let x = c; x < c + w; x++) used[y][x] = true;
  };
  const hits = (q) => overlap(to, q);
  out[i] = encode(to);
  fill(to.c, to.r, to.w, to.h);
  for (let j = 0; j < cfg.tiles.length; j++) {
    if (j === i || !cfg.tiles[j].at) continue;
    const q = decode(cfg.tiles[j].at);
    if (!hits(q)) fill(q.c, q.r, q.w, q.h);
  }
  for (let area = g.cols * g.rows; area > 0; area--) {
    for (let j = 0; j < cfg.tiles.length; j++) {
      if (j === i || !cfg.tiles[j].at) continue;
      const q = decode(cfg.tiles[j].at);
      if (q.w * q.h !== area || !hits(q)) continue;
      let bestC = -1, bestR = -1, best = 999;
      for (let k = 0; k < g.rows * g.cols; k++) {
        const x = k % g.cols, y = Math.floor(k / g.cols);
        if (!fitsHere(x, y, q.w, q.h)) continue;
        const inLeft = x >= from.c && y >= from.r && x + q.w <= from.c + from.w && y + q.h <= from.r + from.h;
        const far = inLeft ? 0 : 1 + Math.abs(x - q.c) + Math.abs(y - q.r);
        if (far < best) { best = far; bestC = x; bestR = y; }
      }
      if (bestC < 0) return null;
      out[j] = encode({ c: bestC, r: bestR, w: q.w, h: q.h });
      fill(bestC, bestR, q.w, q.h);
    }
  }
  return out;
};
// After another grid was chosen: keep what still fits, move or shrink the rest, hide what has no room
const rearrange = (cfg) => {
  const g = geo(cfg.grid, cfg.nav);
  const old = cfg.tiles.map((t) => (t.size >= 256 ? decode(t.size) : t.at ? decode(t.at) : { c: 0, r: 0, w: 1, h: 1 }));
  cfg.tiles.forEach((t) => (t.at = 0));
  cfg.tiles.forEach((t, i) => {
    if (t.app !== 8 && fits(cfg, old[i], [i])) t.at = encode(old[i]);
  });
  cfg.tiles.forEach((t, i) => {
    if (t.app === 8 || t.at) return;
    for (const [w, h] of [[old[i].w, old[i].h], [1, 1]]) {
      for (let k = 0; k < g.cols * g.rows && !t.at; k++) {
        const q = { c: k % g.cols, r: Math.floor(k / g.cols), w, h };
        if (fits(cfg, q, [i])) t.at = encode(q);
      }
    }
  });
};

const CSS = `
:host{display:block;height:100vh;height:100dvh;overflow:auto;background:var(--primary-background-color,transparent)}
*{box-sizing:border-box}
.page{--bg:var(--primary-background-color,#111111);--card:var(--card-background-color,#1C1C1C);--ink:var(--primary-text-color,#E1E1E1);--low:var(--secondary-text-color,#A0A0A0);--line:var(--divider-color,#333333);--accent:var(--primary-color,#03A9F4);--accent-ink:var(--text-primary-color,#FFFFFF);--ok:var(--success-color,#43A047);--warn:var(--warning-color,#FFA600);--bad:var(--error-color,#DB4437);
  color-scheme:dark;min-height:100%;display:flex;background:var(--bg);color:var(--ink);font-family:var(--ha-font-family-body,Roboto,Rubik,system-ui,sans-serif)}
.page.lightui{--bg:var(--primary-background-color,#FAFAFA);--card:var(--card-background-color,#FFFFFF);--ink:var(--primary-text-color,#212121);--low:var(--secondary-text-color,#5F6368);--line:var(--divider-color,#E0E0E0);color-scheme:light}
.page{--card2:color-mix(in srgb,var(--ink) 8%,var(--card));--soft:color-mix(in srgb,var(--accent) 14%,var(--card))}
button,select,input,textarea{font:inherit;color:inherit}
button{cursor:pointer;border:0;background:var(--card2);min-height:42px;padding:0 15px;border-radius:21px;font-size:14px;font-weight:500;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:opacity .12s}
button:hover:not(:disabled){opacity:.9}
button:focus-visible,select:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
button.solid{background:var(--accent);color:var(--accent-ink)}
button.accent{background:var(--accent);color:var(--accent-ink)}
button.danger{background:var(--bad);color:#FFFFFF}
button.ghostbtn{background:transparent;border:1px solid var(--line)}
button:disabled{opacity:.42;cursor:default}
main{--pad:clamp(12px,2vw,24px);flex:1;min-width:0;padding:0 var(--pad) var(--pad);display:flex;flex-direction:column;gap:16px}
h1,h2,h3{margin:0;font-weight:600}
h1{font-size:clamp(24px,3vw,32px);line-height:1.2}h2{font-size:18px}h3{font-size:14px;color:var(--low);text-transform:uppercase;letter-spacing:.04em}
.low{color:var(--low);font-size:13px;margin:0;line-height:1.4}
.warn{color:var(--warn);font-size:12px;margin:0;line-height:1.35}
.head{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.head h1{flex:1;min-width:140px}
.app-header{position:sticky;top:0;z-index:10;margin:0 calc(-1*var(--pad));background:var(--app-header-background-color,var(--card));color:var(--app-header-text-color,var(--ink));border-bottom:1px solid var(--line)}
.bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-height:56px;padding:4px var(--pad)}
.bar .brand{flex:1 1 150px;display:flex;align-items:center;gap:10px;font-size:20px;min-width:150px}
.bar .brand bdi{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bar .brand img{flex:none}
.bar button{background:transparent;color:inherit}
.web-version{display:inline-flex;align-items:center;gap:8px;color:var(--low);font-size:12px}
.web-version bdi{background:var(--card2);color:var(--ink);border-radius:8px;padding:4px 8px;font-variant-numeric:tabular-nums;user-select:all}
.editor-head{flex-direction:column;align-items:stretch;gap:12px}
.editor-head>button{align-self:flex-start}
.title-wrap{display:flex;align-items:center;gap:8px;flex:1;min-width:140px}
.title-wrap h1{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer}
.title-wrap h1:hover{text-decoration:underline;text-underline-offset:4px}
.rename-btn{min-height:34px;padding:0 12px;border-radius:17px;font-size:13px;flex:none}
.iconbtn{min-height:34px;min-width:34px;padding:0;border-radius:17px;background:transparent;color:var(--low);flex:none}
.iconbtn:hover:not(:disabled){background:var(--card2);color:var(--ink)}
.rename-row{display:flex;align-items:center;gap:6px;flex:1;min-width:200px;flex-wrap:wrap}
.rename-row input{flex:1;min-width:140px;min-height:38px;padding:6px 12px}
.rename-row button{min-height:38px;padding:0 14px}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:16px;align-items:start}
.column{display:flex;flex-direction:column;gap:8px;min-width:0}
.column.off>.card>.fit{opacity:.55}
.column .fit{max-width:340px;margin-inline:auto}
.column>.card-top,.column>.rename-row{min-height:42px}
.hatiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.hatile{display:flex;align-items:center;gap:10px;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 12px;min-width:0;text-align:start;justify-content:flex-start;min-height:60px}
button.hatile{border-radius:12px;background:var(--card)}
.hatile.wide{grid-column:1/-1}
.hatile>i{width:36px;height:36px;border-radius:50%;background:var(--soft);color:var(--accent);display:grid;place-items:center;flex:none}
.hatile>span{display:flex;flex-direction:column;min-width:0;flex:1}
.hatile small{font-size:12px;color:var(--low);font-weight:400}
.hatile b{font-size:14px;font-weight:500}
.hatile select{border:0;background:transparent;min-height:24px;padding:0;font-size:14px;font-weight:500;width:100%}
.hatile select option{background:var(--card);color:var(--ink)}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:12px;min-width:0}
.card.on{border-color:var(--accent)}
.card>.fit{background:var(--bg);border-radius:20px}
.card>[data-act="edit"]{margin-top:auto}
.card-top{display:flex;align-items:center;gap:4px}
.card-select{display:grid;place-items:center;min-width:40px;min-height:40px;cursor:pointer}
.card-name{display:block;flex:1;min-width:0;padding:0 4px;background:none;text-align:start;font-size:17px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.card-name:hover:not(:disabled){text-decoration:underline}
.selection-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:var(--card);border:1px solid var(--accent);border-radius:16px;padding:8px 12px}
.selection-bar span{flex:1;font-weight:600}
.firmware{display:inline-flex;align-items:center;gap:6px;color:var(--low);font-size:12px}
input[type=checkbox]{appearance:none;-webkit-appearance:none;width:22px;height:22px;margin:0;border-radius:7px;border:2px solid var(--line);background:var(--bg);cursor:pointer;flex:none;display:inline-grid;place-content:center}
input[type=checkbox]:checked{border-color:var(--accent);background:var(--accent)}
input[type=checkbox]:checked::after{content:"";width:6px;height:11px;border:solid var(--accent-ink);border-width:0 2.5px 2.5px 0;transform:rotate(45deg);margin-bottom:2px}
.badge{font-size:12px;font-weight:600;padding:4px 10px;border-radius:999px;background:var(--card2);color:var(--low);white-space:nowrap;direction:ltr}
.badge.upd{background:var(--accent);color:var(--accent-ink)}
.foot{display:flex;align-items:center;justify-content:space-between;gap:10px}
.dot{display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--bad);margin-inline-end:7px;flex:none}
.dot.ok{background:var(--ok)}.dot.busy{background:var(--warn)}
.status{display:inline-flex;align-items:center;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.field{display:flex;flex-direction:column;gap:7px}
.section{display:flex;flex-direction:column;gap:12px;padding-top:12px;border-top:1px solid var(--line)}
.section:first-child{padding-top:0;border-top:0}
.row{display:flex;gap:6px;flex-wrap:wrap}.row>button{flex:1;padding:0 10px;white-space:nowrap}
.tabs{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;padding:0 var(--pad)}
.tabs::-webkit-scrollbar{display:none}
.tabs>button{flex:0 0 auto;min-width:72px;padding:0 14px;height:48px;border-radius:0;background:transparent;border-bottom:2px solid transparent;color:inherit;opacity:.72}
.tabs>button[aria-pressed="true"]{opacity:1;border-bottom-color:currentColor}
input[type=range]{width:100%;accent-color:var(--accent);margin:2px 0}
select,input[type=text],textarea{width:100%;min-height:42px;border-radius:14px;border:1px solid var(--line);background:var(--bg);padding:8px 12px}
textarea{min-height:76px;resize:vertical}
.stage{display:flex;justify-content:center;min-width:0}
.preview-panel{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:clamp(10px,2vw,20px)}
.preview-panel>.low{max-width:480px;margin:12px auto 0}
.settings-panel{display:flex;flex-direction:column;gap:16px;min-width:0;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:clamp(14px,2vw,24px)}
.home-workspace{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);gap:16px;align-items:start}
.preview-toggle{align-self:flex-start}
.empty{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:24px}
.fit{width:100%;max-width:480px;container-type:inline-size;aspect-ratio:1;position:relative}
.screen{position:absolute;top:0;left:0;width:480px;height:480px;transform-origin:top left;transform:scale(calc(100cqw / 480px));border-radius:20px;overflow:hidden;background:#152056;color:#fff;direction:ltr}
.screen.sky-day{background:#66A8E4;color:#0B1A33}.screen.sky-dusk{background:#3A3466;color:#fff}.screen.plain{background:#07080F;color:#fff}.screen.plain.light-theme{background:#F3F0F7;color:#15131F}
.clock{position:absolute;top:14px;left:20px;font-size:76px;font-weight:600;line-height:1}.small .clock{font-size:52px;top:18px}
.screen.rtl .clock{left:auto;right:20px}
.wxline{position:absolute;top:106px;left:24px;font-size:22px;font-weight:500;opacity:.92;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:340px}
.small .wxline{top:46px;left:176px;font-size:18px;max-width:216px}
.screen.rtl .wxline{left:auto;right:24px}
.screen.rtl.small .wxline{left:auto;right:176px}
.strip{position:absolute;display:flex;align-items:center;gap:14px;padding:0 18px;font-weight:600;overflow:hidden}
.strip-body{display:flex;flex-direction:column;min-width:0;line-height:1.2}
.strip-title{font-size:21px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.strip-sub{font-size:14px;opacity:.85;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.strip.compact{gap:10px;padding:0 14px}.strip.compact .strip-title{font-size:17px}
.tile{position:absolute;border-radius:30px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:6px;overflow:hidden;text-align:center;touch-action:none;user-select:none}
.tile.editable{cursor:grab}.tile.editable:active{cursor:grabbing}
.tile.interactive{cursor:pointer;transition:transform .1s,filter .12s}
.tile.interactive:hover{filter:brightness(1.06)}
.tile.interactive:active{transform:scale(.96)}
.tile b{font-size:28px;line-height:1.1;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tile b.long{font-size:16px}
.tile span{font-size:13px;font-weight:500;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile.sel{outline:5px solid #fff;outline-offset:2px;overflow:visible;box-shadow:0 0 0 9px #07080F}
.handle{position:absolute;bottom:-9px;width:28px;height:28px;border-radius:50%;background:#fff;border:4px solid #07080F;right:-9px;cursor:nwse-resize}.rtl .handle{right:auto;left:-9px;cursor:nesw-resize}
.cell{position:absolute;border-radius:30px;border:2px dashed currentColor;opacity:.4;background:none;color:inherit;min-height:0;padding:0;font-size:26px}
.ghost{position:absolute;border-radius:30px;border:4px solid #fff;pointer-events:none}.ghost.bad{border-color:#FF5060}
.navbar{position:absolute;left:12px;right:12px;bottom:10px;height:52px;border-radius:26px;background:#1F1D2B;display:flex;align-items:center;justify-content:space-around;color:#F5F3FF;padding:0 12px}
.screen.light-theme .navbar{background:#E7E3EF;color:#15131F}
.chips{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.chips button{flex-direction:column;gap:4px;height:64px;border-radius:16px;font-size:13px;padding:0 4px;border:3px solid transparent}
.chips button.on{border-color:var(--ink)}
.picker{position:relative}
.picker-btn{width:100%;justify-content:space-between;border-radius:14px;border:1px solid var(--line);background:var(--bg);padding:0 12px;font-weight:400;text-align:start}
.picker-btn .p-val{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex:1;text-align:start}
.picker-pop{margin-top:6px;background:var(--bg);border:1px solid var(--line);border-radius:16px;padding:8px;display:flex;flex-direction:column;gap:6px}
.picker-list{max-height:210px;overflow:auto;display:flex;flex-direction:column;gap:4px}
.picker-item{width:100%;justify-content:space-between;border-radius:10px;min-height:36px;padding:6px 10px;background:transparent;font-size:13px;text-align:start}
.picker-item:hover{background:var(--card2)}
.picker-item.on{background:var(--ink);color:var(--bg)}
.picker-item small{opacity:.7;font-size:11px;direction:ltr;overflow:hidden;text-overflow:ellipsis;max-width:52%}
.checkrow{display:flex;align-items:center;gap:10px;font-size:14px;cursor:pointer;min-height:36px}
.notes{margin:4px 0 0;padding-inline-start:18px;font-size:13px;color:var(--low);display:flex;flex-direction:column;gap:4px}
.upd-card{background:var(--bg);border:1px solid var(--line);border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:10px}
.toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:12px 20px;border-radius:22px;z-index:30;font-weight:500;max-width:calc(100vw - 32px);text-align:center}
.menu{min-height:42px}
.actions-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.nav-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.nav-grid button{min-height:38px;padding:0 8px;font-size:13px;border-radius:14px}
.scene-box{background:var(--bg);border:1px solid var(--line);border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:8px}
.wx-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.meta-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.pill-tag{font-size:12px;font-weight:500;padding:3px 9px;border-radius:999px;background:var(--card2);color:var(--ink);display:inline-flex;align-items:center;gap:5px}
.pill-tag.timer{background:#FFAE55;color:#331A00;direction:ltr}
.pill-tag.lock{background:var(--bad);color:#FFFFFF}
.sig-bars{display:inline-flex;align-items:flex-end;gap:2px;height:12px;vertical-align:middle}
.sig-bars i{display:block;width:3px;border-radius:1px;background:var(--line)}
.sig-bars i.on{background:var(--ok)}
.kv{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:13px;padding:3px 0}
.kv span:first-child{color:var(--low)}
.kv strong{font-weight:600;text-align:end;direction:ltr;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.timer-big{font-size:34px;font-weight:700;letter-spacing:.02em;direction:ltr;line-height:1.1}
.preset-row{display:flex;gap:6px;flex-wrap:wrap}.preset-row button{flex:1;min-width:52px;min-height:38px;padding:0 8px;font-size:13px}
.custom-timer{display:flex;gap:8px;align-items:center}.custom-timer input{flex:1;min-width:0}
.upload-box{background:var(--card2);border:2px solid var(--accent);border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:8px}
.upload-code{font-size:28px;font-weight:700;letter-spacing:.18em;direction:ltr;text-align:center;padding:6px 10px;background:var(--bg);border-radius:12px;user-select:all}
.upload-link{display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:0 14px;border-radius:21px;background:var(--accent);color:var(--accent-ink);font-weight:600;font-size:14px;text-decoration:none}
.savebar{display:flex;gap:8px;flex-wrap:wrap}.savebar>button{flex:1}
input[type=number]{width:100%;min-height:42px;border-radius:14px;border:1px solid var(--line);background:var(--bg);padding:8px 12px}
@media (max-width:960px){
  .page{flex-direction:column;overflow-x:clip}
  main{gap:12px}
  main:has(.savebar){padding-bottom:calc(86px + env(safe-area-inset-bottom))}
  .cards{gap:12px}
  button{min-height:44px}
  .iconbtn,.rename-btn{min-height:44px}
  .iconbtn{min-width:44px}
  .savebar{position:fixed;left:0;right:0;bottom:0;z-index:20;background:var(--card);border-top:1px solid var(--line);padding:10px 14px calc(10px + env(safe-area-inset-bottom));box-shadow:0 -4px 16px rgba(0,0,0,.22)}
  .toast{bottom:calc(74px + env(safe-area-inset-bottom))}
}
@media (max-width:700px){
  .web-version>span{display:none}
  .home-workspace{grid-template-columns:minmax(0,1fr)}
}
`;

class ControlOsPanels extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.panels = new Map(); // action prefix -> { cfg, deviceId, state: "waiting"|"online"|"offline", sending: bool }
    this.chosen = new Set();
    this.bulk = {}; // pending bulk settings
    this.bulkTab = "";
    this.previewOpen = false;
    this.bulkCopyFrom = "";
    this.bulkNotify = { title: "", message: "", urgent: false };
    this.edit = null; // { id, cfg (draft), tab, sel, notify: { title, message, urgent }, timerMin: "5" }
    this.renamingId = ""; // panel id currently being renamed (on wall or in editor)
    this.renameVal = "";
    this.picker = null; // { key, q } for open searchable entity picker
    this.confirmKey = ""; // 2-step confirmation key ("restart:id", "install:id", "bulk_restart", "bulk_install")
    this.pending = JSON.parse(localStorage.getItem("controlos-pending") || "{}");
    this._lastMin = "";
    this._ticks = 0;
  }

  connectedCallback() {
    if (!this._tick) this._tick = setInterval(() => this.tickLive(), 1000);
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._tick) this._tick = setInterval(() => this.tickLive(), 1000);
    if (!this._unsub) {
      this._unsub = hass.connection.subscribeEvents((e) => this.report(e), "esphome.controlos_config");
      this._unsub.then(() => this.discover());
    } else if (this.found().join() !== [...this.panels.keys()].join()) {
      this.discover();
    }
    const sig = this.signature();
    if (sig !== this._sig) {
      this._sig = sig;
      this.render();
    }
  }
  set narrow(v) {
    this._narrow = v;
    this.render();
  }

  disconnectedCallback() {
    if (this._unsub) this._unsub.then((u) => u());
    this._unsub = null;
    clearInterval(this._tick);
    this._tick = null;
    clearTimeout(this._toastTimer);
    for (const p of this.panels.values()) {
      clearTimeout(p.timer);
      clearTimeout(p.ack);
    }
    this.panels.clear();
    this.edit = null;
  }

  timerLeft(cfg) {
    const t = cfg?.timer;
    if (!t) return 0;
    if (!t.running) return Math.max(0, t.left || 0);
    const elapsed = Math.floor((Date.now() - (t.at || Date.now())) / 1000);
    return Math.max(0, (t.left || 0) - Math.max(0, elapsed));
  }

  tickLive() {
    if (!this._hass || !this.shadowRoot) return;
    // A panel reports only when asked: keep asking the ones with changes waiting
    if (++this._ticks % 20 === 0) {
      for (const id of Object.keys(this.pending)) if (this.panels.has(id)) this.ask(id);
    }
    const now = new Date();
    const hm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    if (hm !== this._lastMin) {
      this._lastMin = hm;
      this.shadowRoot.querySelectorAll(".clock").forEach((el) => (el.textContent = hm));
    }
    let expired = false;
    for (const [id, p] of this.panels) {
      if (!p.cfg?.timer?.running) continue;
      const left = this.timerLeft(p.cfg);
      const mmss = formatMmss(left);
      this.shadowRoot.querySelectorAll(`[data-timer-live="${id}"]`).forEach((el) => {
        el.textContent = el.dataset.timerFmt === "strip" ? this.t("timerStrip")(mmss) : mmss;
      });
      if (left <= 0 && !p.timerSynced) {
        p.timerSynced = true;
        expired = true;
        this.ask(id);
      }
    }
    if (expired) this.render();
  }

  found() {
    return Object.keys(this._hass.services.esphome || {})
      .filter((s) => s.endsWith("_controlos_get"))
      .map((s) => s.slice(0, -"_controlos_get".length))
      .sort();
  }

  hasAction(id) {
    return Boolean(this._hass?.services?.esphome?.[`${id}_controlos_action`]);
  }
  hasNotify(id) {
    return Boolean(this._hass?.services?.esphome?.[`${id}_notify`]);
  }

  discover() {
    const ids = this.found();
    for (const id of [...this.panels.keys()]) if (!ids.includes(id)) this.panels.delete(id);
    const keep = new Map(ids.map((id) => [id, this.panels.get(id) || { state: "waiting", sending: false }]));
    this.panels = keep;
    ids.forEach((id) => {
      if (!keep.get(id).cfg) this.ask(id);
    });
    this.render();
  }

  ask(id) {
    const p = this.panels.get(id);
    if (!p) return;
    clearTimeout(p.timer);
    if (!p.cfg) {
      p.timer = setTimeout(() => {
        p.state = "offline";
        this.render();
      }, 5000);
    }
    this._hass.callService("esphome", `${id}_controlos_get`, {}).catch(() => {
      p.state = "offline";
      this.render();
    });
  }

  report(event) {
    const id = String(event.data.panel).replace(/-/g, "_");
    const p = this.panels.get(id);
    if (!p) return;
    let raw;
    try {
      raw = JSON.parse(event.data.config);
    } catch {
      return;
    }
    const cfg = normalizeCfg(raw);
    const wasSending = p.sending;
    const busy = Boolean(raw.busy);
    // What the user changed and has not sent, taken against the config it was made on
    const editing = Boolean(this.edit && this.edit.id === id);
    const draft = editing && (!wasSending || busy) ? this.diff() : {};
    clearTimeout(p.timer);
    clearTimeout(p.ack);
    Object.assign(p, { cfg, state: "online", sending: false, timerSynced: false, deviceId: event.data.device_id });
    // The editor always shows the panel's latest config, with the unsent changes on top
    if (editing) this.edit.cfg = this.applyPatch(cfg, draft);
    const sent = p.inflight;
    p.inflight = null;
    if (wasSending && busy) this.toast(this.t("busyToast"));
    else if (wasSending) this.toast(this.t("saved"));
    if (busy) {
      // Nothing was taken: keep it for the next round
      if (sent && !editing) {
        this.pending[id] = this.mergePatch(this.pending[id] || {}, sent);
        this.store();
      }
      this.render();
      return;
    }
    if (this.pending[id]) {
      const patch = this.pending[id];
      delete this.pending[id];
      this.store();
      this.send(id, patch);
      return;
    }
    this.render();
  }

  applyPatch(cfg, patch) {
    const out = structuredClone(cfg);
    for (const [key, value] of Object.entries(patch)) {
      if (["night", "wx", "update", "devices", "sd"].includes(key)) Object.assign(out[key], value);
      else if (key === "tiles" || key === "scenes") out[key] = out[key].map((old, i) => ({ ...old, ...value[i] }));
      else out[key] = value;
    }
    return out;
  }

  store() {
    localStorage.setItem("controlos-pending", JSON.stringify(this.pending));
  }

  mergePatch(a, b) {
    const out = { ...a, ...b };
    for (const k of ["night", "wx", "update", "devices", "sd"]) {
      if (a?.[k] && b?.[k]) out[k] = { ...a[k], ...b[k] };
    }
    return out;
  }

  async send(id, patch) {
    const p = this.panels.get(id);
    if (!p) return;
    // Changes made before the panel answers travel together, so none is lost if it never does
    p.inflight = this.mergePatch(p.inflight || {}, patch);
    const queue = () => {
      this.pending[id] = this.mergePatch(this.pending[id] || {}, p.inflight || patch);
      p.inflight = null;
      p.state = "offline";
      p.sending = false;
      this.store();
      this.toast(this.t("queuedToast"));
      this.render();
    };
    if (p.state === "offline") {
      queue();
      return this.ask(id);
    }
    p.sending = true;
    this.render();
    clearTimeout(p.ack);
    p.ack = setTimeout(queue, 8000);
    try {
      await this._hass.callService("esphome", `${id}_controlos_set`, { payload: JSON.stringify(patch) });
    } catch {
      clearTimeout(p.ack);
      queue();
    }
  }

  async sendAction(id, action) {
    if (!this.hasAction(id)) return this.toast(this.t("updateOldPanel"));
    try {
      await this._hass.callService("esphome", `${id}_controlos_action`, { action });
      this.toast(this.t("actionSent"));
    } catch {
      this.toast(this.t("failed"));
    }
  }

  async sendNotification(ids, note) {
    const title = (note.title || "").trim();
    const message = (note.message || "").trim();
    if (!title && !message) return;
    let ok = 0;
    for (const id of ids) {
      if (!this.hasNotify(id)) continue;
      try {
        await this._hass.callService("esphome", `${id}_notify`, {
          title: title || "ControlOS",
          message,
          urgent: Boolean(note.urgent),
        });
        ok++;
      } catch {
        // continue with remaining screens
      }
    }
    this.toast(ok ? this.t("notifSent") : this.t("failed"));
  }

  t(key) {
    return T[this._hass?.language === "he" ? "he" : "en"][key];
  }
  wsCall(msg) {
    if (typeof this._hass?.callWS === "function") return this._hass.callWS(msg);
    if (typeof this._hass?.connection?.sendMessagePromise === "function") {
      return this._hass.connection.sendMessagePromise(msg);
    }
    return Promise.reject(new Error("WebSocket unavailable"));
  }
  deviceIdOf(id) {
    const p = this.panels.get(id);
    if (p?.deviceId) return p.deviceId;
    const slug = id.toLowerCase();
    // 1. Look up via any HA entity belonging to this ESPHome panel
    const ents = this._hass?.entities;
    if (ents) {
      for (const e of Object.values(ents)) {
        const eid = (e?.entity_id || "").toLowerCase();
        if (e?.device_id && (eid.startsWith(`update.${slug}_`) || eid.startsWith(`button.${slug}_`) || eid.startsWith(`light.${slug}_`) || eid.startsWith(`sensor.${slug}_`))) {
          return e.device_id;
        }
      }
    }
    // 2. Look up via HA device registry (MAC address, friendly name, or slugified name)
    const devices = this._hass?.devices;
    if (!devices) return "";
    const mac = (p?.cfg?.sys?.mac || "").toLowerCase().replace(/[^0-9a-f]/g, "");
    const friendly = (p?.cfg?.friendly || "").toLowerCase();
    const hit = Object.values(devices).find((d) => {
      if (!d) return false;
      if (mac && Array.isArray(d.connections) && d.connections.some((c) => String(c?.[1] || "").toLowerCase().replace(/[^0-9a-f]/g, "") === mac)) return true;
      const dn = (d.name || "").toLowerCase();
      if (friendly && dn === friendly) return true;
      return dn.replace(/[^a-z0-9]+/g, "_") === slug;
    });
    return hit?.id || "";
  }
  async resolveDeviceId(id) {
    const found = this.deviceIdOf(id);
    if (found) return found;
    const p = this.panels.get(id);
    const slug = id.toLowerCase();
    const mac = (p?.cfg?.sys?.mac || "").toLowerCase().replace(/[^0-9a-f]/g, "");
    const friendly = (p?.cfg?.friendly || "").toLowerCase();
    try {
      const list = await this.wsCall({ type: "config/device_registry/list" });
      if (Array.isArray(list)) {
        const hit = list.find((d) => {
          if (!d) return false;
          if (mac && Array.isArray(d.connections) && d.connections.some((c) => String(c?.[1] || "").toLowerCase().replace(/[^0-9a-f]/g, "") === mac)) return true;
          if (Array.isArray(d.identifiers) && d.identifiers.some((pair) => String(pair?.[1] || "").toLowerCase().replace(/[^0-9a-f]/g, "") === mac && mac)) return true;
          const dn = (d.name || "").toLowerCase();
          if (friendly && dn === friendly) return true;
          return dn.replace(/[^a-z0-9]+/g, "_") === slug;
        });
        if (hit?.id) {
          if (p) p.deviceId = hit.id;
          return hit.id;
        }
      }
    } catch {
      // ignore fallback lookup errors
    }
    return "";
  }
  nameOf(id) {
    const p = this.panels.get(id);
    const devId = this.deviceIdOf(id);
    const dev = devId && this._hass?.devices && this._hass.devices[devId];
    if (p?.customNameSet) {
      if (dev && (dev.name_by_user ?? null) === p.customName) p.customNameSet = false;
      else return p.customName || dev?.name || (p?.cfg && p.cfg.friendly) || id;
    }
    return (dev && (dev.name_by_user || dev.name)) || (p?.cfg && p.cfg.friendly) || id;
  }
  async saveRename() {
    const id = this.renamingId;
    if (!id) return;
    const p = this.panels.get(id);
    const next = (this.renameVal || "").trim();
    const devId = await this.resolveDeviceId(id);
    if (!devId) {
      this.renamingId = "";
      this.toast(this.t("renameFailed"));
      return this.redraw();
    }
    try {
      const updated = await this.wsCall({
        type: "config/device_registry/update",
        device_id: devId,
        name_by_user: next || null,
      });
      if (p) {
        p.deviceId = devId;
        p.customName = updated?.name_by_user ?? (next || null);
        p.customNameSet = true;
      }
      this.renamingId = "";
      this.toast(this.t("renamed"));
    } catch (err) {
      const msg = err?.message ? `${this.t("renameFailed")}: ${err.message}` : this.t("renameFailed");
      this.toast(msg);
    }
    this.redraw();
  }
  stateOf(entity) {
    return entity ? this._hass.states[entity] : undefined;
  }
  friendly(entity) {
    return this.stateOf(entity)?.attributes?.friendly_name || entity;
  }
  weatherEntity() {
    return Object.keys(this._hass.states || {}).find((e) => e.startsWith("weather."));
  }

  // Only entities a preview shows, so unrelated HA updates don't force redraws
  signature() {
    const h = this._hass;
    const ids = ["sun.sun"];
    const wx = this.weatherEntity();
    if (wx) ids.push(wx);
    for (const p of this.panels.values()) {
      if (!p.cfg) continue;
      ids.push(...Object.values(p.cfg.devices || {}), ...p.cfg.tiles.map((t) => t.sensor));
    }
    return [
      h.language,
      h.themes?.darkMode,
      h.themes?.theme,
      ...[...this.panels.keys()].map((id) => this.nameOf(id)),
      ...ids.map((e) => h.states[e]?.last_updated),
    ].join();
  }

  isDarkUi() {
    if (this._hass?.themes?.darkMode === true) return true;
    const isDarkColor = (str) => {
      if (!str) return null;
      const s = str.trim();
      const rgb = s.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s/]+([\d.]+))?\s*\)/i);
      if (rgb) {
        if (rgb[4] !== undefined && parseFloat(rgb[4]) === 0) return null;
        return 0.299 * +rgb[1] + 0.587 * +rgb[2] + 0.114 * +rgb[3] < 128;
      }
      if (s.startsWith("#")) {
        const h = s.slice(1);
        const full = h.length === 3 || h.length === 4 ? h.slice(0, 3).split("").map((c) => c + c).join("") : h.slice(0, 6);
        if (/^[0-9a-f]{6}$/i.test(full)) {
          return 0.299 * parseInt(full.slice(0, 2), 16) + 0.587 * parseInt(full.slice(2, 4), 16) + 0.114 * parseInt(full.slice(4, 6), 16) < 128;
        }
      }
      return null;
    };
    try {
      if (typeof getComputedStyle === "function") {
        const cs = getComputedStyle(this);
        const varBg = cs.getPropertyValue("--primary-background-color");
        for (const c of [varBg, cs.backgroundColor, varBg ? getComputedStyle(document.body).backgroundColor : ""]) {
          const res = isDarkColor(c);
          if (res !== null) return res;
        }
      }
    } catch {
      // fall through when getComputedStyle is unavailable
    }
    return this._hass?.themes?.darkMode !== false;
  }

  statusMeta(id, p) {
    if (!p) return { cls: "", text: this.t("offline") };
    if (this.pending[id]) return { cls: "busy", text: this.t("queued") };
    if (p.sending) return { cls: "busy", text: this.t("sending") };
    if (p.state === "online") return { cls: "ok", text: p.cfg?.awake === false ? this.t("asleep") : this.t("online") };
    if (p.state === "waiting") return { cls: "busy", text: this.t("waiting") };
    return { cls: "", text: this.t("offline") };
  }

  // ---- live Home preview
  values(cfg, tile) {
    const d = cfg.devices || {};
    const st = (e) => this.stateOf(e);
    const attr = (e, a) => st(e)?.attributes?.[a];
    const label = tile.name || this.t("apps")[tile.app];
    switch (tile.app) {
      case 0: {
        const v = attr(d.climate, "temperature");
        return [v != null ? `${v}°` : "", label];
      }
      case 1: {
        const ls = st(d.light);
        const v = attr(d.light, "brightness");
        if (v != null) return [`${Math.round(v / 2.55)}%`, label];
        if (ls?.state === "on" || ls?.state === "off") return [this.t(ls.state === "on" ? "on" : "offw"), label];
        return ["", label];
      }
      case 2: {
        const v = attr(d.media, "media_title");
        return [v || "", v ? attr(d.media, "media_artist") || "" : label];
      }
      case 3:
        return [st(d.mail)?.state ?? "", label];
      case 4: {
        const v = attr(d.blinds, "current_position");
        return [v != null ? `${v}%` : "", label];
      }
      case 5: {
        const count = (cfg.scenes || []).filter((s) => s.entity).length;
        return [count ? String(count) : "", label];
      }
      case 6: {
        const w = st(this.weatherEntity());
        const temp = w?.attributes?.temperature;
        return [temp != null ? `${Math.round(temp)}°` : "", label];
      }
      case 7: {
        const s = st(tile.sensor);
        return [
          s ? `${s.state}${s.attributes.unit_of_measurement || ""}` : "",
          tile.name || (tile.sensor ? this.friendly(tile.sensor) : label),
        ];
      }
      case 9: {
        const b = st(d.boiler);
        if (b?.state === "on") {
          const left = st(d.boiler_time)?.state;
          return [left && left !== "unknown" && left !== "unavailable" ? left : this.t("on"), label];
        }
        return [b ? this.t("offw") : "", label];
      }
      case 10: {
        const gs = st(d.gate);
        const pos = attr(d.gate, "current_position");
        if (pos != null) return [`${pos}%`, label];
        const map = { open: "open", closed: "closed", opening: "opening", closing: "closing", on: "open", off: "closed" };
        return [gs && map[gs.state] ? this.t(map[gs.state]) : "", label];
      }
      default:
        return ["", label];
    }
  }

  skyClass(cfg, light) {
    const sun = this._hass?.states?.["sun.sun"];
    const elev = sun?.attributes?.elevation;
    const themeCls = light ? "light-theme" : "";
    if (!cfg.sky) return `plain ${themeCls}`;
    if (typeof elev === "number") {
      if (elev > 8) return `sky-day ${themeCls}`;
      if (elev > -6) return `sky-dusk ${themeCls}`;
      return themeCls;
    }
    const h = new Date().getHours();
    if (h >= 7 && h < 18) return `sky-day ${themeCls}`;
    if ((h >= 5 && h < 7) || (h >= 18 && h < 20)) return `sky-dusk ${themeCls}`;
    return themeCls;
  }

  screenName(name) {
    if (!name) return "";
    return this.t("screens")?.[name] || name;
  }

  signalBarsHtml(rssi) {
    const bars = signalBars(rssi);
    return `<span class="sig-bars" title="${rssi ? `${rssi} dBm` : ""}">${[4, 7, 10, 12]
      .map((h, i) => `<i class="${i < bars ? "on" : ""}" style="height:${h}px"></i>`)
      .join("")}</span>`;
  }

  stripInfo(cfg) {
    const d = cfg.devices || {};
    const gs = d.gate ? this.stateOf(d.gate)?.state : "";
    const gate = Boolean(d.gate) && (gs === "open" || gs === "opening" || gs === "closing");
    const boiler = Boolean(d.boiler) && this.stateOf(d.boiler)?.state === "on";
    const tLeft = cfg.timer?.running ? this.timerLeft(cfg) : 0;
    const timing = tLeft > 0;
    if (!gate && !boiler && !timing) return null;
    const more = (gate ? 1 : 0) + (boiler ? 1 : 0) + (timing ? 1 : 0) - 1;
    if (gate) {
      const title = gs === "opening" ? this.t("gateOpening") : gs === "closing" ? this.t("gateClosing") : this.t("gateOpen");
      return { kind: "gate", bg: HUE[4][0], ink: HUE[4][2], iconPath: ICONS[10], title, more };
    }
    if (boiler) {
      const mins = boilerMinutesLeft(this.stateOf(d.boiler_time)?.state);
      const title = mins > 0 ? this.t("boilerMin")(mins) : this.t("boilerOn");
      return { kind: "boiler", bg: HUE[9][0], ink: HUE[9][2], iconPath: ICONS[9], title, more };
    }
    return {
      kind: "timer",
      bg: "#FFAE55",
      ink: "#331A00",
      iconPath: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
      title: this.t("timerStrip")(formatMmss(tLeft)),
      more,
    };
  }

  async wallTileTap(id, idx) {
    const p = this.panels.get(id);
    const tile = p?.cfg?.tiles?.[idx];
    if (!p?.cfg || !tile) return;
    const d = p.cfg.devices || {};
    try {
      if (tile.app === 1) {
        const ent = p.cfg.light_switch_mode && d.light_switch ? d.light_switch : d.light;
        if (ent) {
          const dom = ent.split(".")[0];
          await this._hass.callService(dom === "switch" ? "switch" : "light", "toggle", { entity_id: ent });
          this.toast(this.friendly(ent));
          return;
        }
      } else if (tile.app === 2 && d.media) {
        await this._hass.callService("media_player", "media_play_pause", { entity_id: d.media });
        this.toast(this.friendly(d.media));
        return;
      } else if (tile.app === 9 && d.boiler) {
        const dom = d.boiler.split(".")[0];
        await this._hass.callService(dom === "switch" ? "switch" : "homeassistant", "toggle", { entity_id: d.boiler });
        this.toast(this.friendly(d.boiler));
        return;
      }
      const scr = APP_SCREENS[tile.app];
      if (scr && p.cfg.v >= 3 && this.hasAction(id)) {
        await this.sendAction(id, `open:${scr}`);
        return;
      }
    } catch {
      this.toast(this.t("failed"));
      return;
    }
    this.act("edit", { id });
  }

  screen(cfg, sel = -1, panelId = "", interactive = false) {
    const he = cfg.he;
    const light = cfg.theme === "light" || (cfg.theme === "auto" && this._hass.states["sun.sun"]?.state !== "below_horizon");
    const g = geo(cfg.grid, cfg.nav);
    const now = new Date();
    const left = (x, w) => (he ? 480 - x - w : x);
    const editingHome = Boolean(this.edit && sel > -2);
    const strip = editingHome ? null : this.stripInfo(cfg);
    const low = g.rows < 4 && !cfg.nav;
    const compact = !low || Boolean(strip);
    const wxEnt = this.stateOf(this.weatherEntity());
    const wxTemp = wxEnt?.attributes?.temperature;
    const wxLine =
      (low || !strip) && wxTemp != null
        ? `<div class="wxline" dir="auto">${Math.round(wxTemp)}° ${esc(wxEnt.state || "")}</div>`
        : "";
    let stripHtml = "";
    if (strip) {
      const sx = low ? 12 : 176;
      const sy = low ? 96 : 14;
      const sw = low ? 456 : 218;
      const sh = low ? 88 : 68;
      const liveAttr = strip.kind === "timer" && panelId ? ` data-timer-live="${panelId}" data-timer-fmt="strip"` : "";
      const sub = low ? `<span class="strip-sub">${esc(this.t("tapToOpen"))}${strip.more > 0 ? esc(this.t("stripMore")(strip.more)) : ""}</span>` : "";
      stripHtml =
        `<div class="strip${low ? "" : " compact"}" dir="${he ? "rtl" : "ltr"}" style="left:${left(sx, sw)}px;top:${sy}px;width:${sw}px;height:${sh}px;border-radius:${sh / 2}px;background:${strip.bg};color:${strip.ink}">` +
        svg(strip.iconPath, low ? 28 : 20) +
        `<div class="strip-body"><span class="strip-title"${liveAttr}>${esc(strip.title)}</span>${sub}</div></div>`;
    }
    const tiles = cfg.tiles
      .map((t, i) => {
        if (!t.at || t.app === 8) return "";
        const q = decode(t.at);
        const [big, small] = this.values(cfg, t);
        const hue = HUE[t.app] || HUE[0];
        const w = g.w(q.w);
        const h = g.h(q.h);
        const roomy = h >= 100;
        const inter = interactive && panelId ? ` data-act="walltile" data-panel="${panelId}"` : "";
        return (
          `<div class="tile${i === sel ? " sel" : ""}${editingHome ? " editable" : ""}${interactive && panelId ? " interactive" : ""}" data-tile="${i}"${inter} style="left:${left(g.x(q.c), w)}px;top:${g.y(q.r)}px;width:${w}px;height:${h}px;background:${hue[light ? 1 : 0]};color:${hue[2]}">` +
          (roomy || !big ? icon(t.app, 24) : "") +
          (big ? `<b dir="auto" class="${big.length > 6 ? "long" : ""}">${esc(big)}</b>` : "") +
          (small && (roomy || !big || w > 150) ? `<span dir="auto">${esc(small)}</span>` : "") +
          (i === sel ? `<i class="handle" data-handle="${i}"></i>` : "") +
          `</div>`
        );
      })
      .join("");
    let cells = "";
    if (editingHome) {
      for (let r = 0; r < g.rows; r++) {
        for (let c = 0; c < g.cols; c++) {
          if (fits(cfg, { c, r, w: 1, h: 1 }, [])) {
            cells += `<button class="cell" data-act="add" data-c="${c}" data-r="${r}" aria-label="+" style="left:${left(g.x(c), g.cw)}px;top:${g.y(r)}px;width:${g.cw}px;height:${g.ch}px">+</button>`;
          }
        }
      }
    }
    const navIcons = (he ? [...NAV_ICONS].reverse() : NAV_ICONS).map((p) => svg(p, 22)).join("");
    return (
      `<div class="screen${he ? " rtl" : ""} ${this.skyClass(cfg, light)}${compact ? " small" : ""}">` +
      `<div class="clock">${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}</div>` +
      wxLine +
      stripHtml +
      tiles +
      cells +
      (cfg.nav ? `<div class="navbar">${navIcons}</div>` : "") +
      `</div>`
    );
  }

  // ---- reusable controls
  choice(label, key, options, current, scope = "") {
    return (
      `<div class="field"><p class="low">${label}</p><div class="row">` +
      options
        .map(
          ([v, text]) =>
            `<button class="${current === v ? "solid" : ""}" aria-pressed="${current === v}" data-act="set" data-key="${key}" data-scope="${scope}" data-v='${JSON.stringify(v)}'>${text}</button>`
        )
        .join("") +
      `</div></div>`
    );
  }

  // Searchable entity/service picker (replaces huge native <select> menus)
  candidatesFor(domains) {
    if (domains.includes("__notify_phone__")) {
      return Object.keys(this._hass.services?.notify || {})
        .filter((s) => s.startsWith("mobile_app_"))
        .sort()
        .map((s) => ({ id: `notify.${s}`, label: s.replace(/^mobile_app_/, "").replace(/_/g, " ") }));
    }
    return Object.keys(this._hass.states || {})
      .filter((e) => domains.includes(e.split(".")[0]))
      .map((e) => ({ id: e, label: this.friendly(e) }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }

  entityPicker(label, pickerKey, domains, current, kind, extraKey = "") {
    const open = this.picker?.key === pickerKey;
    const q = open ? (this.picker.q || "").toLowerCase() : "";
    const curLabel = current
      ? domains.includes("__notify_phone__")
        ? current.replace(/^notify\.mobile_app_/, "").replace(/_/g, " ")
        : this.friendly(current)
      : this.t("notChosen");
    let pop = "";
    if (open) {
      const list = this.candidatesFor(domains);
      if (current && !list.some((x) => x.id === current)) list.unshift({ id: current, label: curLabel });
      const filtered = q
        ? list.filter((x) => x.label.toLowerCase().includes(q) || x.id.toLowerCase().includes(q))
        : list;
      const items = [
        `<button class="picker-item${!current ? " on" : ""}" data-act="pickval" data-kind="${kind}" data-key="${extraKey}" data-val=""><span>${this.t("notChosen")}</span></button>`,
        ...filtered
          .slice(0, 80)
          .map(
            (x) =>
              `<button class="picker-item${x.id === current ? " on" : ""}" data-act="pickval" data-kind="${kind}" data-key="${extraKey}" data-val="${esc(x.id)}"><span>${esc(x.label)}</span><small>${esc(x.id)}</small></button>`
          ),
      ];
      pop =
        `<div class="picker-pop">` +
        `<input type="text" placeholder="${this.t("search")}" value="${esc(this.picker.q || "")}" data-input="pickerq" autocomplete="off">` +
        `<div class="picker-list">${filtered.length || !q ? items.join("") : `<p class="low" style="padding:8px">${this.t("noMatch")}</p>`}</div>` +
        `</div>`;
    }
    const warn = current && current.length > 63 ? `<p class="warn">${this.t("tooLong")}</p>` : "";
    return (
      `<div class="field picker"><p class="low">${label}</p>` +
      `<button class="picker-btn" data-act="togglepicker" data-pkey="${esc(pickerKey)}"><span class="p-val">${esc(curLabel)}</span><span>${open ? "▴" : "▾"}</span></button>` +
      pop +
      warn +
      `</div>`
    );
  }

  displaySettings(values, isBulk) {
    const onoff = [[true, this.t("on")], [false, this.t("offw")]];
    const night = values.night || {};
    let out =
      this.choice(this.t("theme"), "theme", [["dark", this.t("dark")], ["light", this.t("light")], ["auto", this.t("auto")]], values.theme) +
      this.choice(this.t("lang"), "he", [[true, "עברית"], [false, "English"]], values.he) +
      `<label class="field"><p class="low">${this.t("brightness")} ${values.brightness != null ? values.brightness + "%" : ""}</p><input type="range" min="5" max="100" value="${values.brightness ?? 100}" data-change="brightness"></label>` +
      this.choice(this.t("sky"), "sky", onoff, values.sky) +
      this.choice(this.t("nav"), "nav", onoff, values.nav);

    out += `<div class="section"><h3>${this.t("nightSection")}</h3>` + this.choice(this.t("nightDim"), "on", onoff, night.on, "night");
    if (!isBulk || night.on !== false) {
      out +=
        `<label class="field"><p class="low">${this.t("nightLevel")} ${night.level != null ? night.level + "%" : ""}</p><input type="range" min="5" max="60" value="${night.level ?? 10}" data-change="night_level"></label>` +
        this.choice(this.t("nightFrom"), "from", NIGHT_FROM.map((h) => [h, `${h}:00`]), night.from, "night") +
        this.choice(this.t("morningFrom"), "morning", MORNING_FROM.map((h) => [h, `${h}:00`]), night.morning, "night") +
        `<p class="low">${this.t("nightNote")}</p>`;
    }
    out += `</div>`;

    if (!isBulk) {
      out +=
        `<div class="section">` +
        this.choice(this.t("boilerLook"), "boiler_ring", [[false, this.t("draining")], [true, this.t("ring")]], values.boiler_ring) +
        this.choice(this.t("lightMode"), "light_switch_mode", [[false, this.t("bulb")], [true, this.t("wallSwitch")]], values.light_switch_mode) +
        `</div>`;
    }
    return out;
  }

  sleepSettings(values, isBulk) {
    const d = (s) => (s === 0 ? this.t("never") : s < 60 ? `${s} ${this.t("sec")}` : `${s / 60} ${this.t("min")}`);
    let out =
      this.choice(this.t("saver"), "saver", [30, 60, 300, 0].map((s) => [s, d(s)]), values.saver) +
      this.choice(this.t("sleepMode"), "saver_dim", [[false, this.t("sleepOff")], [true, this.t("sleepDim")]], values.saver_dim) +
      this.choice(values.saver_dim ? this.t("dimAfter") : this.t("off"), "off", [60, 120, 600, 0].map((s) => [s, d(s)]), values.off);
    if (!isBulk) {
      out +=
        this.choice(this.t("underClock"), "saver_widget", [[1, this.t("music")], [0, this.t("weather")], [2, this.t("auto")]], values.saver_widget) +
        this.choice(this.t("redClock"), "night_clock", [[0, this.t("offw")], [1, this.t("afterSunset")], [2, this.t("h22to6")]], values.night_clock);
    }
    return out;
  }

  appHeader({ title = "ControlOS", back = false, actions = "", tabs = "" } = {}) {
    const version = WEB_VERSION === "local" ? this.t("localBuildName") : `v${WEB_VERSION}`;
    const lead = back
      ? `<button class="iconbtn" data-act="back" title="${esc(this.t("back"))}" aria-label="${esc(this.t("back"))}">${svg(this._hass.language === "he" ? '<path d="M5 12h14M13 6l6 6-6 6"/>' : '<path d="M19 12H5M11 6l-6 6 6 6"/>', 20)}</button>`
      : this.menu();
    return `<header class="app-header"><div class="bar">${lead}<span class="brand"><img src="${BRAND_ICON}" width="28" height="28" alt=""><bdi>${esc(title)}</bdi></span>` +
      actions + `<span class="web-version"><span>${this.t("webUI")}</span><bdi dir="ltr">${esc(version)}</bdi></span></div>` +
      (tabs ? `<nav class="tabs">${tabs}</nav>` : "") + `</header>`;
  }

  firmwareBadge(version, updateAvailable) {
    if (!version) return "";
    return `<span class="firmware">${this.t("firmware")} ` +
      `<bdi dir="ltr" class="badge${updateAvailable ? " upd" : ""}">${esc(version)}${updateAvailable ? " ↑" : ""}</bdi></span>`;
  }

  // The things changed every day, sent the moment they are picked
  quickTiles(id, cfg) {
    const tile = (path, label, control, wide = false) =>
      `<label class="hatile${wide ? " wide" : ""}"><i>${svg(path, 18)}</i><span><small>${esc(label)}</small>${control}</span></label>`;
    const select = (what, label, options, current) =>
      `<select data-change="${what}" data-id="${id}" aria-label="${esc(`${label} · ${this.nameOf(id)}`)}">` +
      options.map(([v, text, off]) => `<option value="${v}" ${String(current) === String(v) ? "selected" : ""} ${off ? "disabled" : ""}>${esc(text)}</option>`).join("") +
      `</select>`;
    const time = (n) => (n === 0 ? this.t("never") : n < 60 ? `${n} ${this.t("sec")}` : `${n / 60} ${this.t("min")}`);
    const canAct = this.hasAction(id);
    let out = "";
    if (cfg.brightness != null) {
      out += tile('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M19 5l-1.4 1.4M6.4 17.6L5 19"/>',
        `${this.t("brightness")} ${cfg.brightness}%`,
        `<input type="range" min="5" max="100" value="${cfg.brightness}" data-change="quick_brightness" data-id="${id}" aria-label="${esc(`${this.t("brightness")} · ${this.nameOf(id)}`)}">`, true);
    }
    out += tile('<path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z"/>', this.t("theme"),
      select("quick_theme", this.t("theme"), [["auto", this.t("auto")], ["light", this.t("light")], ["dark", this.t("dark")]], cfg.theme));
    const savers = [...new Set([30, 60, 300, 0, cfg.saver].filter((n) => n != null))];
    out += tile('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', this.t("saver"),
      select("quick_saver", this.t("saver"), savers.map((n) => [n, time(n)]), cfg.saver));
    if (canAct && cfg.v >= 3) {
      const screens = cfg.screen && !NAV_SCREENS.includes(cfg.screen) ? [cfg.screen, ...NAV_SCREENS] : NAV_SCREENS;
      out += tile('<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M11 18h2"/>', this.t("currentScreen"),
        select("quick_screen", this.t("currentScreen"),
          screens.map((scr) => [scr, this.screenName(scr), cfg.locked && scr !== "screensaver"]), cfg.screen));
    }
    if (canAct && cfg.lock_enabled) {
      out += `<button class="hatile" data-act="quicklock" data-id="${id}" ${cfg.locked ? "disabled" : ""}><i>${svg('<path d="M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3"/>', 18)}</i>` +
        `<span><b>${esc(this.t(cfg.locked ? "locked" : "lockNow"))}</b></span></button>`;
    }
    return `<div class="hatiles">${out}</div>`;
  }

  // ---- wall of screens
  wall() {
    const cards = [...this.panels]
      .map(([id, p]) => {
        const on = this.chosen.has(id);
        const name = esc(this.nameOf(id));
        const st = this.statusMeta(id, p);
        const ver = this.firmwareBadge(p.cfg?.version, p.cfg?.update?.available);
        const pills = [];
        if (p.cfg?.v >= 3) {
          if (p.cfg.locked) pills.push(`<span class="pill-tag lock">${esc(this.t("locked"))}</span>`);
          else if (p.cfg.screen) pills.push(`<span class="pill-tag">${esc(this.screenName(p.cfg.screen))}</span>`);
          if (p.cfg.timer?.running && this.timerLeft(p.cfg) > 0) {
            pills.push(`<span class="pill-tag timer" data-timer-live="${id}">${formatMmss(this.timerLeft(p.cfg))}</span>`);
          }
          if (p.cfg.sys?.rssi < 0) pills.push(`<span class="pill-tag">${this.signalBarsHtml(p.cfg.sys.rssi)}</span>`);
        }
        const cardHead =
          this.renamingId === id
            ? `<div class="rename-row">` +
              `<input type="text" maxlength="64" placeholder="${esc(this.t("renamePlaceholder"))}" value="${esc(this.renameVal || "")}" data-input="renameval" autocomplete="off">` +
              `<button class="solid" data-act="saverename">${this.t("save")}</button>` +
              `<button data-act="cancelrename">${this.t("cancel")}</button>` +
              `</div>`
            : `<div class="card-top"><label class="card-select"><input type="checkbox" data-change="choose" data-id="${id}" aria-label="${esc(this.t("selectPanel")(this.nameOf(id)))}" ${on ? "checked" : ""} ${p.cfg ? "" : "disabled"}></label>` +
              `<button class="card-name" data-act="edit" data-id="${id}" ${p.cfg ? "" : "disabled"}>${name}</button>` +
              `<button class="iconbtn" data-act="startrename" data-id="${id}" title="${esc(this.t("rename"))}" aria-label="${esc(this.t("rename"))}">${svg('<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>', 15)}</button>` +
              `</div>`;
        return (
          `<section class="column${p.state === "offline" ? " off" : ""}">` +
          cardHead +
          `<div class="card${on ? " on" : ""}">` +
          `<div class="fit">${p.cfg ? this.screen(p.cfg, -2, id, true) : ""}</div>` +
          `<p class="low status"><i class="dot ${st.cls}"></i>${esc(st.text)}</p>` +
          (ver || pills.length ? `<div class="meta-row">${ver}${pills.join("")}</div>` : "") +
          `<button class="ghostbtn" data-act="edit" data-id="${id}" ${p.cfg ? "" : "disabled"}>${this.t("edit")}</button>` +
          `</div>` +
          (p.cfg ? this.quickTiles(id, p.cfg) : "") +
          `</section>`
        );
      })
      .join("");

    const readyIds = [...this.panels].filter(([, p]) => p.cfg).map(([id]) => id);
    const count = this.selectedIds().length;

    const actions =
      (readyIds.length > 1 ? `<button data-act="selectall">${this.t("selectAll")}</button>` : "") +
      `<button data-act="refresh">${this.t("refresh")}</button>`;
    return (
      `<main>${this.appHeader({ actions })}` +
      (count ? `<div class="selection-bar"><span>${this.t("selected")(count)}</span>` +
        `<button class="ghostbtn" data-act="clearsel">${this.t("clearSel")}</button>` +
        (count >= 2 ? `<button class="accent" data-act="openbulk">${this.t("manageSelected")(count)}</button>` : "") + `</div>` : "") +
      (readyIds.length ? `<p class="low">${this.t("wallHint")}</p>` : "") +
      (this.panels.size ? `<div class="cards">${cards}</div>` : `<div class="empty"><p class="low">${this.t("none")}</p></div>`) +
      `</main>`
    );
  }

  selectedIds() {
    return [...this.chosen].filter((id) => this.panels.get(id)?.cfg);
  }

  bulkEditor(chosen) {
    const readyIds = [...this.panels].filter(([, p]) => p.cfg).map(([id]) => id);
    const agree = (getter) => {
      const vals = chosen.map((id) => getter(this.panels.get(id).cfg));
      return vals.every((v) => v === vals[0]) ? vals[0] : undefined;
    };
    const common = {
      theme: this.bulk.theme ?? agree((c) => c.theme),
      he: this.bulk.he ?? agree((c) => c.he),
      brightness: this.bulk.brightness ?? agree((c) => c.brightness),
      sky: this.bulk.sky ?? agree((c) => c.sky),
      nav: this.bulk.nav ?? agree((c) => c.nav),
      saver: this.bulk.saver ?? agree((c) => c.saver),
      off: this.bulk.off ?? agree((c) => c.off),
      saver_dim: this.bulk.saver_dim ?? agree((c) => c.saver_dim),
      night: {
        on: this.bulk.night?.on ?? agree((c) => c.night.on),
        level: this.bulk.night?.level ?? agree((c) => c.night.level),
        from: this.bulk.night?.from ?? agree((c) => c.night.from),
        morning: this.bulk.night?.morning ?? agree((c) => c.night.morning),
      },
      update: {
        channel: this.bulk.update?.channel ?? agree((c) => c.update.channel),
        auto: this.bulk.update?.auto ?? agree((c) => c.update.auto),
      },
    };
    const anyChannels = chosen.some((id) => this.panels.get(id).cfg.channels);
    const updatableCount = chosen.filter((id) => {
      const c = this.panels.get(id).cfg;
      return c.channels && c.update?.available && this.hasAction(id);
    }).length;
    const anyActions = chosen.some((id) => this.hasAction(id));
    const anyV3 = chosen.some((id) => this.panels.get(id).cfg.v >= 3 && this.hasAction(id));
    const anyNotify = chosen.some((id) => this.hasNotify(id));
    const bulkDirty = Object.keys(this.bulk).length > 0;
    const copySrc = this.bulkCopyFrom && this.panels.get(this.bulkCopyFrom)?.cfg ? this.bulkCopyFrom : chosen[0] || "";

    const copyBox =
      readyIds.length > 1
        ? `<div class="section"><label class="field"><p class="low">${this.t("copyFrom")}</p>` +
          `<select data-change="bulkcopyfrom">${readyIds.map((id) => `<option value="${id}" ${id === copySrc ? "selected" : ""}>${esc(this.nameOf(id))}</option>`).join("")}</select></label>` +
          `<button data-act="copyhome" data-id="${copySrc}">${this.t("copyBtn")}</button></div>`
        : "";
    const updBox = anyChannels
      ? `<div class="section"><h3>${this.t("updates")}</h3>` +
        this.choice(this.t("channel"), "channel", [[0, this.t("stable")], [1, this.t("devChan")]], common.update.channel, "update") +
        this.choice(this.t("autoUpdate"), "auto", [[true, this.t("on")], [false, this.t("offw")]], common.update.auto, "update") +
        (updatableCount > 0
          ? `<button class="${this.confirmKey === "bulk_install" ? "danger" : "accent"}" data-act="bulkaction" data-cmd="install_update">${esc(this.confirmKey === "bulk_install" ? this.t("confirmInstallAll")(updatableCount) : this.t("installAll")(updatableCount))}</button>`
          : "") +
        `</div>`
      : "";
    const actBox = anyActions
      ? `<div class="section"><h3>${this.t("bulkActions")}</h3><div class="actions-grid">` +
        `<button data-act="bulkaction" data-cmd="wake">${this.t("wake")}</button>` +
        `<button data-act="bulkaction" data-cmd="sleep">${this.t("sleepNow")}</button>` +
        `<button data-act="bulkaction" data-cmd="identify">${this.t("identify")}</button>` +
        (anyChannels ? `<button data-act="bulkaction" data-cmd="check_update">${this.t("checkNow")}</button>` : "") +
        `<button class="${this.confirmKey === "bulk_restart" ? "danger" : ""}" data-act="bulkaction" data-cmd="restart">${this.t(this.confirmKey === "bulk_restart" ? "confirmRestart" : "restart")}</button>` +
        `</div>` +
        (anyV3
          ? `<div class="field"><p class="low">${this.t("bulkOpenScreen")}</p><div class="row">` +
            BULK_SCREENS.map((scr) => `<button data-act="bulkaction" data-cmd="open:${scr}">${esc(this.screenName(scr))}</button>`).join("") +
            `</div></div>`
          : "") +
        `</div>`
      : "";
    const notifyBox = anyNotify
      ? `<div class="section"><h3>${this.t("notifyHead")}</h3>` +
        `<input type="text" placeholder="${this.t("notifyTitle")}" value="${esc(this.bulkNotify.title)}" data-input="bntitle">` +
        `<textarea placeholder="${this.t("notifyMsg")}" data-input="bnmsg">${esc(this.bulkNotify.message)}</textarea>` +
        `<label class="checkrow"><input type="checkbox" data-change="bnurgent" ${this.bulkNotify.urgent ? "checked" : ""}><span>${this.t("notifyUrgent")}</span></label>` +
        `<button data-act="bulknotify" ${this.bulkNotify.title || this.bulkNotify.message ? "" : "disabled"}>${this.t("notifySend")}</button></div>`
      : "";
    const sections = {
      display: () => this.displaySettings(common, true),
      sleep: () => this.sleepSettings(common, true),
      home: () => copyBox,
      updates: () => updBox,
      control: () => actBox + notifyBox,
    };
    const tabs = ["display", "sleep", "home"];
    if (anyChannels) tabs.push("updates");
    if (anyActions || anyNotify) tabs.push("control");
    const tab = tabs.includes(this.bulkTab) ? this.bulkTab : tabs[0];
    return (
      `<main>${this.appHeader({
        title: this.t("manageSelected")(chosen.length),
        back: true,
        tabs: tabs.map((key) => `<button aria-pressed="${key === tab}" data-act="bulktab" data-tab="${key}">${this.t(key)}</button>`).join(""),
      })}<p class="low">${chosen.map((id) => esc(this.nameOf(id))).join(", ")}</p>` +
      `<section class="settings-panel">${sections[tab]()}</section>` +
      `<div class="savebar"><button data-act="discardbulk" ${bulkDirty ? "" : "disabled"}>${this.t("discard")}</button>` +
      `<button class="solid" data-act="sendbulk" ${bulkDirty ? "" : "disabled"}>${this.t("send")(chosen.length)}</button></div></main>`
    );
  }

  menu() {
    return this._narrow ? `<button class="menu" data-act="menu" aria-label="${this.t("panelMenu")}">☰</button>` : "";
  }

  // ---- single-screen editor
  editor() {
    const { id, cfg, tab, sel, notify, timerMin } = this.edit;
    const p = this.panels.get(id);
    const tile = cfg.tiles[sel];
    const st = this.statusMeta(id, p);
    const tabs = ["home", "display", "sleep", "devices", "control", "system"]
      .map((k) => `<button aria-pressed="${tab === k}" data-act="tab" data-tab="${k}">${this.t(k)}</button>`)
      .join("");
    const others = [...this.panels].filter(([o, q]) => o !== id && q.cfg);
    let side = "";

    if (tab === "home") {
      side =
        `<div class="field"><p class="low">${this.t("grid")}</p><div class="row">` +
        GRIDS.map(([c, r], k) => `<button class="${cfg.grid === k ? "solid" : ""}" dir="ltr" data-act="grid" data-v="${k}">${c}×${r}</button>`).join("") +
        `</div></div>`;
      if (tile && tile.app !== 8 && tile.at) {
        side +=
          `<div class="section"><h2>${this.t("tile")}</h2><div class="chips">` +
          APPS.map(
            (a) =>
              `<button class="${tile.app === a ? "on" : ""}" data-act="app" data-v="${a}" style="background:${HUE[a][1]};color:${HUE[a][2]}">${icon(a, 20)}${this.t("apps")[a]}</button>`
          ).join("") +
          `</div>` +
          `<label class="field"><p class="low">${this.t("name")}</p><input type="text" maxlength="24" value="${esc(tile.name)}" data-input="tilename" data-change="redraw"></label>` +
          (tile.app === 7
            ? this.entityPicker(this.t("sensor"), `sensor:${sel}`, ["sensor", "binary_sensor"], tile.sensor, "sensor") + `<p class="low">${this.t("restartNote")}</p>`
            : "") +
          `<button data-act="remove">${this.t("remove")}</button></div>`;
      } else {
        side += `<p class="low">${this.t("nosel")}</p>`;
      }
      if (others.length) {
        side +=
          `<div class="section"><label class="field"><p class="low">${this.t("copyTo")}</p>` +
          `<select data-change="copyto"><option value="">—</option>${others.map(([o]) => `<option value="${o}">${esc(this.nameOf(o))}</option>`).join("")}</select></label></div>`;
      }
    } else if (tab === "display") {
      side = this.displaySettings(cfg, false);
    } else if (tab === "sleep") {
      side = this.sleepSettings(cfg, false);
    } else if (tab === "devices") {
      side =
        `<div class="section">` +
        Object.keys(PICK_DOMAINS)
          .map((k) => this.entityPicker(this.t("dev")[k], `dev:${k}`, PICK_DOMAINS[k], cfg.devices[k], "dev", k))
          .join("") +
        `<p class="low">${this.t("restartNote")}</p></div>` +
        `<div class="section"><h3>${this.t("scenes")}</h3>` +
        cfg.scenes
          .map(
            (sc, idx) =>
              `<div class="scene-box">` +
              this.entityPicker(this.t("sceneSlot")(idx + 1), `scene:${idx}`, ["scene"], sc.entity, "scene", String(idx)) +
              `<input type="text" maxlength="24" placeholder="${this.t("sceneName")}" value="${esc(sc.name)}" data-input="scenename" data-idx="${idx}">` +
              `</div>`
          )
          .join("") +
        `</div>` +
        `<div class="section"><h3>${this.t("wxAlerts")}</h3><div class="wx-grid">` +
        [
          ["rain", "wxRain"],
          ["heat", "wxHeat"],
          ["storm", "wxStorm"],
          ["frost", "wxFrost"],
        ]
          .map(
            ([k, lbl]) =>
              `<button class="${cfg.wx[k] ? "solid" : ""}" aria-pressed="${cfg.wx[k]}" data-act="togglewx" data-key="${k}">${this.t(lbl)}</button>`
          )
          .join("") +
        `</div></div>`;
    } else if (tab === "control") {
      const canAct = this.hasAction(id);
      const isV3 = cfg.v >= 3;
      const rk = `restart:${id}`;
      const ik = `install:${id}`;
      const he = this._hass.language === "he";
      const upd = cfg.update;
      const notes = parseNotes(upd.summary, he);
      const tLeft = this.timerLeft(cfg);
      const tActive = cfg.timer.running || (cfg.timer.total > 0 && tLeft > 0 && tLeft < cfg.timer.total);

      side = `<div class="section"><h3>${this.t("quickActions")}</h3>`;
      if (canAct) {
        side +=
          `<div class="actions-grid">` +
          `<button data-act="action" data-cmd="identify">${this.t("identify")}</button>` +
          `<button data-act="action" data-cmd="wake">${this.t("wake")}</button>` +
          `<button data-act="action" data-cmd="sleep">${this.t("sleepNow")}</button>` +
          (isV3 && cfg.lock_enabled ? `<button data-act="action" data-cmd="lock">${this.t("lockNow")}</button>` : "") +
          `<button class="${this.confirmKey === rk ? "danger" : ""}" data-act="action" data-cmd="restart">${this.t(this.confirmKey === rk ? "confirmRestart" : "restart")}</button>` +
          `</div>`;
      } else {
        side += `<p class="low">${this.t("updateOldPanel")}</p>`;
      }
      side += `</div>`;

      if (canAct && isV3) {
        side +=
          `<div class="section"><div class="foot"><h3>${this.t("openScreen")}</h3>` +
          (cfg.screen ? `<span class="badge">${esc(this.screenName(cfg.screen))}</span>` : "") +
          `</div>` +
          (cfg.locked ? `<p class="warn">${this.t("panelLocked")}</p>` : "") +
          `<div class="nav-grid">` +
          NAV_SCREENS.map((scr) => {
            const cur = cfg.screen === scr;
            const dis = cfg.locked && scr !== "screensaver";
            return `<button class="${cur ? "solid" : ""}" data-act="action" data-cmd="open:${scr}" ${dis ? "disabled" : ""}>${esc(this.screenName(scr))}</button>`;
          }).join("") +
          `</div></div>`;

        side +=
          `<div class="section"><div class="foot"><h3>${this.t("timerHead")}</h3>` +
          `<span class="badge">${esc(cfg.timer.running ? this.t("timerRunning") : tActive ? this.t("timerPaused") : this.t("timerIdle"))}</span></div>` +
          `<div class="upd-card">` +
          (tActive
            ? `<div class="timer-big" data-timer-live="${id}">${formatMmss(tLeft)}</div>` +
              `<div class="row">` +
              `<button class="accent" data-act="action" data-cmd="timer_toggle">${this.t(cfg.timer.running ? "timerPause" : "timerResume")}</button>` +
              `<button data-act="action" data-cmd="timer_reset">${this.t("timerReset")}</button>` +
              `</div>`
            : "") +
          `<div class="preset-row">` +
          TIMER_PRESETS.map((m) => `<button data-act="action" data-cmd="timer_start:${m * 60}">${m} ${this.t("min")}</button>`).join("") +
          `</div>` +
          `<div class="custom-timer">` +
          `<input type="number" min="1" max="1440" placeholder="${this.t("timerCustomMin")}" value="${esc(timerMin)}" data-input="timermin">` +
          `<button class="solid" data-act="starttimer">${this.t("timerStart")}</button>` +
          `</div></div></div>`;
      }

      if (this.hasNotify(id)) {
        side +=
          `<div class="section"><h3>${this.t("notifyHead")}</h3>` +
          `<input type="text" placeholder="${this.t("notifyTitle")}" value="${esc(notify.title)}" data-input="ntitle">` +
          `<textarea placeholder="${this.t("notifyMsg")}" data-input="nmsg">${esc(notify.message)}</textarea>` +
          `<label class="checkrow"><input type="checkbox" data-change="nurgent" ${notify.urgent ? "checked" : ""}><span>${this.t("notifyUrgent")}</span></label>` +
          `<button class="solid" data-act="sendnotify" ${notify.title || notify.message ? "" : "disabled"}>${this.t("notifySend")}</button></div>`;
      }

      const updStatus = upd.checking
        ? this.t("checking")
        : upd.available
          ? this.t("updateReady")(upd.version)
          : upd.failed
            ? this.t("checkFailed")
            : cfg.channels
              ? this.t("upToDate")
              : this.t("localBuild");

      side +=
        `<div class="section"><h3>${this.t("updates")}</h3><div class="upd-card">` +
        `<div class="foot"><span class="low">${this.t("installed")}</span><span class="badge">${esc(cfg.version || "dev")}</span></div>` +
        `<p style="margin:0;font-weight:600">${esc(updStatus)}</p>` +
        (upd.available && notes.length ? `<ul class="notes">${notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : "");

      if (cfg.channels) {
        side +=
          this.choice(this.t("channel"), "channel", [[0, this.t("stable")], [1, this.t("devChan")]], upd.channel, "update") +
          this.choice(this.t("autoUpdate"), "auto", [[true, this.t("on")], [false, this.t("offw")]], upd.auto, "update") +
          `<div class="row">` +
          `<button data-act="action" data-cmd="check_update" ${canAct && !upd.checking ? "" : "disabled"}>${this.t("checkNow")}</button>` +
          (upd.available
            ? `<button class="${this.confirmKey === ik ? "danger" : "accent"}" data-act="action" data-cmd="install_update" ${canAct ? "" : "disabled"}>${this.t(this.confirmKey === ik ? "confirmInstall" : "installNow")}</button>`
            : "") +
          `</div>`;
      }
      side += `</div></div>`;
    } else if (tab === "system") {
      const isV3 = cfg.v >= 3;
      const canAct = this.hasAction(id);
      const he = this._hass.language === "he";
      const sys = cfg.sys;
      const sd = cfg.sd;
      const onoff = [[true, this.t("on")], [false, this.t("offw")]];

      if (!isV3) {
        side = `<div class="section"><p class="low">${this.t("v3Needed")}</p></div>`;
      } else {
        const bars = signalBars(sys.rssi);
        const sigText = sys.rssi < 0 ? `${sys.rssi} dBm · ${this.t("sigWords")[bars]}` : "--";
        const heapText = sys.heap > 0 ? `${Math.round(sys.heap / 1024)} KB` : "--";
        const psramText =
          sys.psram_total > 0
            ? `${(sys.psram_free / 1048576).toFixed(1)} / ${Math.round(sys.psram_total / 1048576)} MB`
            : "--";
        const loopText = sys.loop_ms >= 0 ? `${sys.loop_ms} ms` : "--";
        const kv = (k, v) => `<div class="kv"><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`;

        side =
          `<div class="section"><div class="foot"><h3>${this.t("diagnostics")}</h3>` +
          `<button class="ghostbtn" data-act="refreshone">${this.t("refreshStatus")}</button></div>` +
          `<div class="upd-card">` +
          `<div class="kv"><span>${esc(this.t("wifi"))}</span><strong>${this.signalBarsHtml(sys.rssi)} ${esc(sys.ssid || "--")}</strong></div>` +
          kv(this.t("currentScreen"), cfg.locked ? this.t("locked") : this.screenName(cfg.screen) || "--") +
          kv("RSSI", sigText) +
          kv(this.t("ipAddr"), sys.ip || "--") +
          kv(this.t("uptime"), formatUptime(sys.uptime, he)) +
          kv(this.t("loopTime"), loopText) +
          kv(this.t("freeMem"), heapText) +
          kv(this.t("psram"), psramText) +
          kv(this.t("macAddr"), sys.mac || "--") +
          kv(this.t("esphomeVer"), sys.esphome || "--") +
          `</div></div>`;

        const sdStatus = sd.card === 2 ? this.t("sdReady") : sd.card === 1 ? this.t("sdUnreadable") : this.t("sdNone");
        const backupStr =
          sd.backup_at > 0
            ? new Date(sd.backup_at * 1000).toLocaleString(he ? "he-IL" : undefined, {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })
            : this.t("sdNoBackup");
        const uploadUrl = sys.ip ? `http://${sys.ip}/` : "";

        side +=
          `<div class="section"><div class="foot"><h3>${this.t("sdCard")}</h3>` +
          `<span class="badge${sd.card === 2 ? " upd" : ""}">${esc(sdStatus)}</span></div>` +
          `<div class="upd-card">` +
          (sd.card === 2
            ? kv(this.t("sdFree")((sd.free_mb / 1024).toFixed(1)), sd.locked ? this.t("sdEncrypted") : "") +
              kv(this.t("sdLastBackup"), backupStr)
            : `<p class="low">${this.t("sdNeedCard")}</p>`) +
          `<div class="row">` +
          `<button data-act="action" data-cmd="sd_check" ${canAct ? "" : "disabled"}>${this.t("sdCheck")}</button>` +
          (sd.card === 2 ? `<button data-act="action" data-cmd="sd_backup" ${canAct ? "" : "disabled"}>${this.t("sdBackupNow")}</button>` : "") +
          `</div>` +
          (sd.card === 2
            ? `<button class="accent" data-act="action" data-cmd="open:sd_send" ${canAct && !cfg.locked ? "" : "disabled"}>${this.t("sdOpenUpload")}</button>`
            : "") +
          (sd.upload_running
            ? `<div class="upload-box">` +
              `<div class="foot"><strong>${esc(this.t("sdUploadReady"))}</strong><span class="badge">${esc(this.t("sdUploadReceived")(sd.upload_received))}</span></div>` +
              `<p class="low">${this.t("sdUploadCode")}</p>` +
              `<div class="upload-code">${esc(sd.upload_code || "----")}</div>` +
              (uploadUrl
                ? `<a class="upload-link" href="${esc(uploadUrl)}" target="_blank" rel="noopener">${esc(this.t("sdUploadOpenLink"))} (${esc(sys.ip)})</a>`
                : "") +
              `<p class="low">${this.t("sdUploadNote")}</p></div>`
            : "") +
          this.choice(this.t("sdAuto"), "auto", onoff, sd.auto, "sd") +
          this.choice(this.t("sdPhotoFrame"), "photo_frame", onoff, sd.photo_frame, "sd") +
          this.choice(this.t("sdWallpaper"), "wallpaper", onoff, sd.wallpaper, "sd") +
          `</div></div>`;
      }
    }

    const dirty = Object.keys(this.diff()).length > 0;
    const titleHtml = this.renamingId === id
      ? `<div class="rename-row">` +
        `<input type="text" maxlength="64" placeholder="${esc(this.t("renamePlaceholder"))}" value="${esc(this.renameVal || "")}" data-input="renameval" autocomplete="off">` +
        `<button class="solid" data-act="saverename">${this.t("save")}</button>` +
        `<button data-act="cancelrename">${this.t("cancel")}</button>` +
        `</div>`
      : `<div class="title-wrap"><h1 data-act="startrename" data-id="${id}" title="${esc(this.t("rename"))}">${esc(this.nameOf(id))}</h1>` +
        `<button class="ghostbtn rename-btn" data-act="startrename" data-id="${id}" title="${esc(this.t("rename"))}">${svg('<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>', 14)}${esc(this.t("rename"))}</button>` +
        `</div>`;
    const preview = `<div class="preview-panel"><div class="stage"><div class="fit">${this.screen(cfg, sel, id, false)}</div></div>` +
      `<p class="low">${this.t("hint")}</p></div>`;
    const settings = `<section class="settings-panel">${side}</section>`;
    const workspace = `<div class="home-workspace">${settings}${preview}</div>`;
    const content = tab === "home"
      ? workspace
      : `<button class="ghostbtn preview-toggle" data-act="togglepreview" aria-expanded="${this.previewOpen}">${this.t("preview")}</button>` +
        (this.previewOpen ? workspace : settings);
    return (
      `<main>${this.appHeader({ title: `ControlOS · ${this.nameOf(id)}`, back: true, tabs })}<div class="head editor-head">${titleHtml}<div class="meta-row">` +
      this.firmwareBadge(cfg.version, cfg.update?.available) +
      (cfg.v >= 3 && cfg.screen ? `<span class="pill-tag">${esc(cfg.locked ? this.t("locked") : this.screenName(cfg.screen))}</span>` : "") +
      `<p class="low status"><i class="dot ${st.cls}"></i>${esc(st.text)}</p></div></div>` +
      content +
      `<div class="savebar"><button data-act="discard" ${dirty ? "" : "disabled"}>${this.t("discard")}</button>` +
      `<button class="solid" data-act="sendone" ${dirty ? "" : "disabled"}>${this.t("sendOne")}</button></div></main>`
    );
  }

  // What the draft changed relative to the panel's last confirmed config
  diff() {
    const { id, cfg } = this.edit;
    const old = this.panels.get(id).cfg;
    const patch = {};
    for (const key of ["grid", "theme", "he", "brightness", "sky", "nav", "saver", "off", "saver_dim", "saver_widget", "night_clock", "boiler_ring", "light_switch_mode"]) {
      if (cfg[key] !== old[key]) patch[key] = cfg[key];
    }
    const subDiff = (group, keys) => {
      const part = {};
      for (const k of keys) if (cfg[group][k] !== old[group][k]) part[k] = cfg[group][k];
      if (Object.keys(part).length) patch[group] = part;
    };
    subDiff("night", ["on", "level", "from", "morning"]);
    subDiff("wx", ["rain", "heat", "storm", "frost"]);
    subDiff("update", ["channel", "auto"]);
    subDiff("sd", ["auto", "photo_frame", "wallpaper"]);
    const homeSig = (c) => JSON.stringify(c.tiles.map((t) => [t.app, t.size, (t.name || "").trim(), t.sensor]));
    if (homeSig(cfg) !== homeSig(old)) patch.tiles = this.tilesOf(cfg);
    const normScenes = (c) => c.scenes.map(({ entity, name }) => ({ entity, name: (name || "").trim() }));
    if (JSON.stringify(normScenes(cfg)) !== JSON.stringify(normScenes(old))) patch.scenes = normScenes(cfg);
    const picks = Object.fromEntries(Object.entries(cfg.devices).filter(([k, v]) => v !== old.devices[k]));
    if (Object.keys(picks).length) patch.devices = picks;
    return patch;
  }

  tilesOf(cfg) {
    return cfg.tiles.map(({ app, size, name, sensor }) => ({ app, size, name: (name || "").trim(), sensor }));
  }

  toast(text) {
    this._toast = text;
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      this._toast = "";
      this.render();
    }, 2600);
    this.render();
  }

  render() {
    if (!this._hass || this._drag || !this._unsub) return;
    if (this.edit && !this.panels.get(this.edit.id)?.cfg) this.edit = null;
    const active = this.shadowRoot.activeElement;
    if (active && (active.tagName === "SELECT" || active.tagName === "TEXTAREA" || active.type === "text" || active.type === "number" || active.type === "range") && !this._force) return;
    const he = this._hass.language === "he";
    const dark = this.isDarkUi();
    const scroll = this.scrollTop;
    const selected = this.selectedIds();
    if (selected.length < 2) this.bulkTab = "";
    const content = this.edit ? this.editor() : this.bulkTab ? this.bulkEditor(selected) : this.wall();
    this.shadowRoot.innerHTML =
      `<style>${CSS}</style><div class="page${dark ? "" : " lightui"}" dir="${he ? "rtl" : "ltr"}">${content}</div>` +
      (this._toast ? `<div class="toast" role="status" dir="auto">${esc(this._toast)}</div>` : "");
    this.scrollTop = scroll;
    if (!this._bound) this.bind();
  }

  redraw() {
    this._force = true;
    this.render();
    this._force = false;
  }

  bind() {
    this._bound = true;
    const root = this.shadowRoot;
    root.addEventListener("click", (e) => {
      const b = e.target.closest("[data-act]");
      if (b) this.act(b.dataset.act, b.dataset);
    });
    root.addEventListener("change", (e) => {
      const el = e.target;
      if (el.dataset.change) this.changed(el.dataset.change, el);
    });
    root.addEventListener("input", (e) => {
      const el = e.target;
      if (el.dataset.input) this.typed(el.dataset.input, el);
    });
    root.addEventListener("keydown", (e) => {
      if (e.target.dataset?.input === "renameval") {
        if (e.key === "Enter") {
          e.preventDefault();
          this.saveRename();
        } else if (e.key === "Escape") {
          e.preventDefault();
          this.renamingId = "";
          this.redraw();
        }
      }
    });
    root.addEventListener("pointerdown", (e) => this.dragStart(e));
  }

  setScoped(target, scope, key, value) {
    if (scope) {
      target[scope] = { ...(target[scope] || {}), [key]: value };
    } else {
      target[key] = value;
    }
  }

  act(act, data) {
    const ed = this.edit;
    if (act !== "action" && act !== "bulkaction") this.confirmKey = "";
    if (act === "menu") return this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: true, composed: true }));
    if (act === "refresh") {
      for (const id of this.panels.keys()) this.ask(id);
      return this.redraw();
    }
    if (act === "refreshone" && ed) {
      this.ask(ed.id);
      return this.redraw();
    }
    if (act === "quicklock") {
      this.sendAction(data.id, "lock");
      return;
    }
    if (act === "walltile") {
      this.wallTileTap(data.panel, Number(data.tile));
      return;
    }
    if (act === "selectall") {
      for (const [id, p] of this.panels) {
        if (p.cfg && !this.chosen.has(id)) {
          this.chosen.add(id);
          this.bulk = {};
        }
      }
      return this.redraw();
    }
    if (act === "clearsel") {
      this.chosen.clear();
      this.bulk = {};
      return this.redraw();
    }
    if (act === "openbulk" && this.selectedIds().length >= 2) {
      this.bulkTab = "display";
      this.scrollTop = 0;
      return this.redraw();
    }
    if (act === "bulktab") {
      this.bulkTab = data.tab;
      this.scrollTop = 0;
      return this.redraw();
    }
    if (act === "discardbulk") {
      this.bulk = {};
      return this.redraw();
    }
    if (act === "togglepreview") {
      this.previewOpen = !this.previewOpen;
      return this.redraw();
    }
    if (act === "edit" && this.panels.get(data.id)?.cfg) {
      this.previewOpen = false;
      this.scrollTop = 0;
      this.picker = null;
      this.edit = {
        id: data.id,
        cfg: structuredClone(this.panels.get(data.id).cfg),
        tab: "home",
        sel: -1,
        notify: { title: "", message: "", urgent: false },
        timerMin: "5",
      };
      this.ask(data.id);
    }
    if (act === "back") {
      this.bulkTab = "";
      this.scrollTop = 0;
      this.picker = null;
      this.renamingId = "";
      this.edit = null;
    }
    if (act === "tab") {
      this.picker = null;
      ed.tab = data.tab;
      this.scrollTop = 0;
      if (data.tab === "system" || data.tab === "control") this.ask(ed.id);
    }
    if (act === "togglepicker") {
      this.picker = this.picker?.key === data.pkey ? null : { key: data.pkey, q: "" };
      this.redraw();
      if (this.picker) this.shadowRoot.querySelector('[data-input="pickerq"]')?.focus();
      return;
    }
    if (act === "pickval" && ed) {
      const val = data.val || "";
      if (data.kind === "sensor" && ed.cfg.tiles[ed.sel]) ed.cfg.tiles[ed.sel].sensor = val;
      if (data.kind === "dev") ed.cfg.devices[data.key] = val;
      if (data.kind === "scene") ed.cfg.scenes[Number(data.key)].entity = val;
      this.picker = null;
    }
    if (act === "togglewx" && ed) {
      ed.cfg.wx[data.key] = !ed.cfg.wx[data.key];
    }
    if (act === "set") {
      const value = JSON.parse(data.v);
      const scope = data.scope || "";
      if (ed) {
        this.setScoped(ed.cfg, scope, data.key, value);
        if (!scope && data.key === "nav") rearrange(ed.cfg);
      } else {
        this.setScoped(this.bulk, scope, data.key, value);
      }
    }
    if (act === "grid") {
      ed.cfg.grid = Number(data.v);
      rearrange(ed.cfg);
    }
    if (act === "app") {
      const tile = ed.cfg.tiles[ed.sel];
      tile.app = Number(data.v);
      if (tile.app !== 7) tile.sensor = "";
    }
    if (act === "startrename") {
      const targetId = data.id || ed?.id;
      if (!targetId) return;
      this.renamingId = targetId;
      this.renameVal = this.nameOf(targetId);
      this.redraw();
      const inp = this.shadowRoot.querySelector('[data-input="renameval"]');
      if (inp) {
        inp.focus();
        inp.select();
      }
      return;
    }
    if (act === "cancelrename") {
      this.renamingId = "";
      return this.redraw();
    }
    if (act === "saverename") {
      this.saveRename();
      return;
    }
    if (act === "add") {
      const i = ed.cfg.tiles.findIndex((t) => t.app === 8 || !t.at);
      if (i < 0) return;
      Object.assign(ed.cfg.tiles[i], { app: 0, name: "", sensor: "" });
      place(ed.cfg.tiles[i], { c: Number(data.c), r: Number(data.r), w: 1, h: 1 });
      ed.sel = i;
      ed.tab = "home";
    }
    if (act === "remove") {
      Object.assign(ed.cfg.tiles[ed.sel], { app: 8, size: 0, at: 0, name: "", sensor: "" });
      ed.sel = -1;
    }
    if (act === "discard") {
      this.picker = null;
      ed.cfg = structuredClone(this.panels.get(ed.id).cfg);
      ed.sel = -1;
    }
    if (act === "sendone") {
      const patch = this.diff();
      if (!Object.keys(patch).length) return;
      this.picker = null;
      this.send(ed.id, patch);
      return;
    }
    if (act === "sendbulk") {
      const patch = structuredClone(this.bulk);
      for (const id of this.chosen) if (this.panels.get(id)?.cfg) this.send(id, patch);
      this.bulk = {};
      return this.redraw();
    }
    if (act === "copyhome") {
      const from = this.panels.get(data.id)?.cfg;
      if (from) Object.assign(this.bulk, { grid: from.grid, nav: from.nav, tiles: this.tilesOf(from) });
    }
    if (act === "action" && ed) {
      const cmd = data.cmd;
      if (cmd === "restart" || cmd === "install_update") {
        const key = `${cmd === "restart" ? "restart" : "install"}:${ed.id}`;
        if (this.confirmKey !== key) {
          this.confirmKey = key;
          return this.redraw();
        }
        this.confirmKey = "";
      }
      this.sendAction(ed.id, cmd);
      return this.redraw();
    }
    if (act === "starttimer" && ed) {
      const mins = Math.max(1, Math.min(1440, Math.round(Number(ed.timerMin) || 0)));
      if (mins > 0) this.sendAction(ed.id, `timer_start:${mins * 60}`);
      return this.redraw();
    }
    if (act === "bulkaction") {
      const cmd = data.cmd;
      if (cmd === "restart") {
        if (this.confirmKey !== "bulk_restart") {
          this.confirmKey = "bulk_restart";
          return this.redraw();
        }
        this.confirmKey = "";
      }
      if (cmd === "install_update") {
        if (this.confirmKey !== "bulk_install") {
          this.confirmKey = "bulk_install";
          return this.redraw();
        }
        this.confirmKey = "";
        for (const id of this.chosen) {
          const c = this.panels.get(id)?.cfg;
          if (c?.channels && c.update?.available && this.hasAction(id)) this.sendAction(id, "install_update");
        }
        return this.redraw();
      }
      for (const id of this.chosen) {
        const c = this.panels.get(id)?.cfg;
        if (!c || !this.hasAction(id)) continue;
        if (cmd.startsWith("open:") && c.v < 3) continue;
        this.sendAction(id, cmd);
      }
      return this.redraw();
    }
    if (act === "sendnotify" && ed) {
      this.sendNotification([ed.id], ed.notify);
      ed.notify = { title: "", message: "", urgent: false };
      return this.redraw();
    }
    if (act === "bulknotify") {
      const ids = [...this.chosen].filter((id) => this.panels.get(id)?.cfg);
      this.sendNotification(ids, this.bulkNotify);
      this.bulkNotify = { title: "", message: "", urgent: false };
      return this.redraw();
    }
    this.redraw();
  }

  typed(what, el) {
    const ed = this.edit;
    if (what === "pickerq" && this.picker) {
      this.picker.q = el.value;
      const start = el.selectionStart;
      this.redraw();
      const inp = this.shadowRoot.querySelector('[data-input="pickerq"]');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(start, start);
      }
      return;
    }
    if (what === "tilename" && ed && ed.cfg.tiles[ed.sel]) {
      ed.cfg.tiles[ed.sel].name = el.value;
      // Update Send/Discard enabled state and preview without rebuilding active input
      const dirty = Object.keys(this.diff()).length > 0;
      this.shadowRoot.querySelectorAll('[data-act="sendone"],[data-act="discard"]').forEach((b) => (b.disabled = !dirty));
      return;
    }
    if (what === "scenename" && ed) {
      ed.cfg.scenes[Number(el.dataset.idx)].name = el.value;
      const dirty = Object.keys(this.diff()).length > 0;
      this.shadowRoot.querySelectorAll('[data-act="sendone"],[data-act="discard"]').forEach((b) => (b.disabled = !dirty));
      return;
    }
    if (what === "ntitle" && ed) {
      ed.notify.title = el.value;
      const b = this.shadowRoot.querySelector('[data-act="sendnotify"]');
      if (b) b.disabled = !(ed.notify.title || ed.notify.message);
      return;
    }
    if (what === "nmsg" && ed) {
      ed.notify.message = el.value;
      const b = this.shadowRoot.querySelector('[data-act="sendnotify"]');
      if (b) b.disabled = !(ed.notify.title || ed.notify.message);
      return;
    }
    if (what === "bntitle") {
      this.bulkNotify.title = el.value;
      const b = this.shadowRoot.querySelector('[data-act="bulknotify"]');
      if (b) b.disabled = !(this.bulkNotify.title || this.bulkNotify.message);
      return;
    }
    if (what === "renameval") {
      this.renameVal = el.value;
      return;
    }
    if (what === "timermin" && ed) {
      ed.timerMin = el.value;
      return;
    }
    if (what === "bnmsg") {
      this.bulkNotify.message = el.value;
      const b = this.shadowRoot.querySelector('[data-act="bulknotify"]');
      if (b) b.disabled = !(this.bulkNotify.title || this.bulkNotify.message);
      return;
    }
  }

  changed(what, el) {
    const ed = this.edit;
    if (what.startsWith("quick_")) {
      const id = el.dataset.id;
      const cfg = this.panels.get(id)?.cfg;
      el.blur();
      if (!cfg) return;
      if (what === "quick_screen") this.sendAction(id, `open:${el.value}`);
      else {
        const key = what.slice("quick_".length);
        const value = key === "theme" ? el.value : Number(el.value);
        cfg[key] = value; // shown at once; the panel's answer confirms it
        this.send(id, { [key]: value });
      }
      return setTimeout(() => this.redraw(), 0);
    }
    if (what === "choose") {
      if (el.checked) this.chosen.add(el.dataset.id);
      else this.chosen.delete(el.dataset.id);
      this.bulk = {};
    }
    if (what === "bulkcopyfrom") this.bulkCopyFrom = el.value;
    if (what === "brightness") (ed ? ed.cfg : this.bulk).brightness = Number(el.value);
    if (what === "night_level") {
      this.setScoped(ed ? ed.cfg : this.bulk, "night", "level", Number(el.value));
    }
    if (what === "nurgent" && ed) ed.notify.urgent = el.checked;
    if (what === "bnurgent") this.bulkNotify.urgent = el.checked;
    if (what === "copyto" && el.value && ed) {
      this.send(el.value, { grid: ed.cfg.grid, nav: ed.cfg.nav, tiles: this.tilesOf(ed.cfg) });
      el.blur();
      return;
    }
    setTimeout(() => this.redraw(), 0);
  }

  // Move a tile (pushing others aside, matching home.h), or resize it by its dot
  dragStart(e) {
    const ed = this.edit;
    const el = e.target.closest("[data-tile]");
    if (!ed || !el || e.button > 0) return;
    e.preventDefault();
    const i = Number(el.dataset.tile);
    const resize = Boolean(e.target.closest("[data-handle]"));
    const screen = el.closest(".screen");
    const box = screen.getBoundingClientRect();
    const k = box.width / 480;
    const cfg = ed.cfg;
    const g = geo(cfg.grid, cfg.nav);
    const from = decode(cfg.tiles[i].at);
    const ghost = document.createElement("div");
    let to = from;
    let movedGeo = null;
    let ok = true;
    let moved = false;

    const move = (ev) => {
      const dx = (ev.clientX - e.clientX) / k;
      const dy = (ev.clientY - e.clientY) / k;
      if (!moved && Math.hypot(dx, dy) < 8) return;
      if (!moved) {
        moved = true;
        this._drag = true;
        screen.appendChild(ghost);
      }
      const dc = Math.round((cfg.he ? -dx : dx) / (g.cw + 8));
      const dr = Math.round(dy / (g.ch + 8));
      to = resize
        ? { ...from, w: Math.min(Math.max(1, from.w + dc), g.cols - from.c), h: Math.min(Math.max(1, from.h + dr), g.rows - from.r) }
        : { ...from, c: Math.min(Math.max(0, from.c + dc), g.cols - from.w), r: Math.min(Math.max(0, from.r + dr), g.rows - from.h) };
      if (resize) {
        movedGeo = null;
        ok = fits(cfg, to, [i]);
      } else {
        movedGeo = tryMove(cfg, i, to);
        ok = movedGeo !== null;
      }
      const x = g.x(to.c);
      const w = g.w(to.w);
      ghost.className = ok ? "ghost" : "ghost bad";
      ghost.style.cssText = `left:${cfg.he ? 480 - x - w : x}px;top:${g.y(to.r)}px;width:${w}px;height:${g.h(to.h)}px`;
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      this._drag = false;
      if (moved && ok) {
        if (resize) {
          place(cfg.tiles[i], to);
        } else if (movedGeo) {
          movedGeo.forEach((v, idx) => {
            if (v && v !== cfg.tiles[idx].at) {
              cfg.tiles[idx].at = cfg.tiles[idx].size = v;
            }
          });
        }
      }
      ed.sel = i;
      if (!moved && ed.tab !== "home") ed.tab = "home";
      this.picker = null;
      this.redraw();
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  }
}
if (!customElements.get("controlos-panels")) customElements.define("controlos-panels", ControlOsPanels);
