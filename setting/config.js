// C.X VAIYAA MD — setting/config.js
// Ye file tumhari apni hai — naam, number, channel yahan se badlo.
// Database band hai: bot local files se chalta hai, koi MongoDB nahi chahiye.
const fs = require('fs')

global.owner = "8801638363855" // owner ka number, country code ke saath
global.OWNER_NAME = "C.X VAIYAA"
global.BOT_NAME = "C.X VAIYAA MD"
global.botName = "C.X VAIYAA MD"
global.botname = "C.X VAIYAA MD"
global.creatorName = "C.X VAIYAA"
global.author = "C.X VAIYAA"
global.footer = "C.X VAIYAA MD"
global.version = "V1"
global.location = "Bangladesh"

global.logo = "https://i.postimg.cc/GhwCdQp5/0D1DB4A4-5724-4F8C-A76D-22344C2E13CB.jpg"
global.banner = "https://i.postimg.cc/GhwCdQp5/0D1DB4A4-5724-4F8C-A76D-22344C2E13CB.jpg"
global.menuImages = ["https://i.postimg.cc/GhwCdQp5/0D1DB4A4-5724-4F8C-A76D-22344C2E13CB.jpg"]
global.channelJid = "120363422420471325@newsletter"
global.channelName = "C.X VAIYAA MD"

// Database OFF — bina database ke chalega, sessions/settings local disk par.
global.database = false
global.mongoUri = ""

global.prefa = ['.', '!', '#', '/', '@']
global.xprefix = '.'
global.status = false // false = self mode, true = public mode

global.link = "https://whatsapp.com/channel/0029VbC0cUX2phHNm35Mlq0v"
global.wagc = "https://whatsapp.com/channel/0029VbC0cUX2phHNm35Mlq0v"
global.thumbnail = "https://i.postimg.cc/GhwCdQp5/0D1DB4A4-5724-4F8C-A76D-22344C2E13CB.jpg"
global.packname = "C.X VAIYAA MD sticker"
global.themeemoji = "💋"

global.autoRecording = false
global.autoTyping = false
global.autorecordtype = false
global.autoread = false
global.autobio = true
global.autoswview = false

global.mess = {
  wait: "⏳ C.X VAIYAA MD soch raha hai...",
  success: "✔️ Done — C.X VAIYAA MD",
  on: "✔️ C.X VAIYAA MD ACTIVE",
  off: "❌ OFF",
  query: { text: "Text kahan hai?", link: "Link kahan hai?" },
  error: { fitur: "Sorry, is feature me error aaya. Dobara try karo ya owner se rabta karo." },
  only: {
    group: "Sorry, ye feature sirf group me chalti hai.",
    private: "Sorry, ye feature sirf private chat me chalti hai.",
    owner: "Aap owner nahi hain, is liye ye command use nahi kar sakte. Ye command sirf C.X VAIYAA MD ke owner ke liye hai.",
    premium: "👑 Ye premium command hai — premium lene ke liye owner se rabta karein.",
    admin: "Sorry, ye feature sirf group admins ke liye hai.",
    badmin: "Pehle bot ko group admin banao.",
  }
}

let file = require.resolve(__filename)
fs.watchFile(file, () => {
  fs.unwatchFile(file)
  console.log('\x1b[0;32m' + __filename + ' \x1b[1;32mupdated!\x1b[0m')
  delete require.cache[file]
  require(file)
})
