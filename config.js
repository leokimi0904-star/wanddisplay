// Hier stellst du dein Dashboard ein. Geheime Schlüssel gehören NICHT hierher,
// die werden später nur auf dem iPad gespeichert.
const CONFIG = {
  location: { lat: 52.4370, lon: 13.3860 },          // 12105 Berlin-Mariendorf
  night: { off: "22:30", on: "07:00" },

  // Aussehen: "hell", "abend" (helles Dunkelblau) oder "nacht" (ganz dunkel).
  look: "hell",
  // Lebkuchenmann neben dem Datum – nach den Feiertagen auf false setzen.
  christmas: true,
  // Voice Monkey v3: Adresse zum Auslösen eines "Routine Trigger".
  voiceMonkeyUrl: "https://api-v3.voicemonkey.io/trigger?token={token}&device={device}",

  // Szenen-Knöpfe: trigger = die ID, die Voice Monkey unter dem Namen anzeigt.
  // allOff / allOn: true setzt danach alle Kacheln auf "Aus" bzw. "An". icon: "moon", "sun", "bulb" oder "home".
  scenes: [
    { name: "Guten Morgen", icon: "sun",  trigger: "guten-morgen-zfthq", allOn: true },
    { name: "Gute Nacht",   icon: "moon", trigger: "guten-morgen-z2f7h", allOff: true },
  ],

  // true = die Geräte unten sind nur Platzhalter.
  exampleDevices: false,

  // Geräte ohne on/off werden nur über die Szenen geschaltet (Voice Monkey Gratis: 3 Auslöser).
  // Für Einzelschaltung zwei Auslöser-IDs eintragen, z. B.
  // { id: "stehlampe", name: "Stehlampe", type: "light", on: "stehlampe-an-x4n8e", off: "stehlampe-aus-7m3q9" }
  // type: "light" (Glühbirne) oder "plug" (Steckdose).
  rooms: [
    { name: "Wohnung", devices: [
      { id: "stehlampe", name: "Stehlampe", type: "light" },
      { id: "schrank",   name: "Schrank",   type: "plug" },
    ]},
  ],
};
