const timeElement = document.getElementById('time');
let is24h = false;

const imgElement = document.getElementById('chara');

const charas = [
    'charas/ambyulance.png',
    'charas/balthizard.png',
    'charas/berdly.png',
    'charas/berdlybook.png',
    'charas/bibliox.png',
    'charas/bloxer.png',
    'charas/blueears.png',
    'charas/capn.png',
    'charas/catmike.png',
    'charas/clover.png',
    'charas/copstablook.png',
    'charas/cowboymike.png',
    'charas/cround.png',
    'charas/cuptain.png',
    'charas/elnina.png',
    'charas/gerson2.png',
    'charas/greenmike.png',
    'charas/guei.png',
    'charas/hacker.png',
    'charas/hathy.png',
    'charas/headhathy.png',
    'charas/jackenstein.png',
    'charas/jevil.png',
    'charas/king.png',
    'charas/kingkneel.png',
    'charas/kk.png',
    'charas/knight.png',
    'charas/kris.png',
    'charas/krisblush.png',
    'charas/krisdog.png',
    'charas/krissit.png',
    'charas/lancer.png',
    'charas/lancerchillin.png',
    'charas/lancermustache.png',
    'charas/lanino.png',
    'charas/mantle.png',
    'charas/maus.png',
    'charas/mauswheel.png',
    'charas/missmizzle.png',
    'charas/mizzle.png',
    'charas/mysteryman.png',  //WING GASTER
    'charas/noelle.png',
    'charas/noelleblush.png',
    'charas/noellechurch.png',
    'charas/noellesit.png',
    'charas/nubert.png',
    'charas/organikk.png',
    'charas/originalstarwalker.png',
    'charas/pippins.png',
    'charas/plugboy.png',
    'charas/ponman.png',
    'charas/poppup.png',
    'charas/queenchillin.png',
    'charas/rabbick.png',
    'charas/ralsei.png',
    'charas/ralsei2.png',
    'charas/ralseiball.png',
    'charas/ralseiblush.png',
    'charas/ralseitea.png',
    'charas/ramb.png',
    'charas/realmike.png',
    'charas/ribbick.png',
    'charas/roaringknight.png',
    'charas/rouxlskaard.png',
    'charas/rudinn_ranger.png',
    'charas/rudinn.png',
    'charas/sans.png',
    'charas/shadowguy.png',
    'charas/shuttah.png',
    'charas/smallmike.png',
    'charas/sneo.png',
    'charas/spamton.png',
    'charas/susiedoctora.png',
    'charas/susiegaming.png',
    'charas/susiepancake.png',
    'charas/susiesorprendida2.png',
    'charas/susiewide.png',
    'charas/swatchling.png',
    'charas/sweet.png',
    'charas/tasque.png',
    'charas/tasquemanager.png',
    'charas/tenna.png',
    'charas/tiredrudinn.png',
    'charas/titanspawn.png',
    'charas/toriel.png',
    'charas/virovirokun.png',
    'charas/watercooler.png',
    'charas/werewerewire.png',
    'charas/werewire.png',
    'charas/wicabel.png',
    'charas/winglade.png'
]

//time and date related functions
function updateCalendar() {
    const now = new Date();
    const day = now.getDate();
    const monthNames = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"]
    const month = monthNames[now.getMonth()];
    let hour = now.getHours();
    let minute = now.getMinutes();
    let meridiem = '';

    hour = (hour < 10) ? "0" + hour : hour;
    minute = (minute < 10) ? "0" + minute : minute;

    if(!is24h) {
        meridiem = hour >= 12? 'PM, ': 'AM, ';
        hour = hour % 12 || 12;
    }

    document.getElementById('time').textContent = hour + ":" + minute;
    document.getElementById('date').textContent = meridiem + "" + month + " " + day;
}

function toggleFormat() {
    is24h = !is24h;
    updateCalendar();
}

//random image functions
function changeRandomImage() {
    
    let randomIndex = Math.floor(Math.random() * charas.length);
    imgElement.src = charas[randomIndex];
    console.log(randomIndex);
}

timeElement.addEventListener('click', toggleFormat);
setInterval(updateCalendar, 1000);
updateCalendar();

imgElement.addEventListener('click', changeRandomImage)
changeRandomImage();
setInterval(changeRandomImage, 3600000);