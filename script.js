
// Create beautiful little stars in the background

const stars = document.getElementById("stars");

for (let i = 0; i < 100; i++) {
    const star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    const size = Math.random() * 3 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.animationDelay = Math.random() * 3 + "s";

    stars.appendChild(star);
}


// Your personal letter

const letter = `He patra khaas mazya weirdooo sathi! Khr tr mla mahit nvht aaj national letter writing day ahe tya sathi mana pasun sorryy!
Jas tu mhanalas ki aaplya aayushyatil khaas vyakti sathi like partner kinwa javalchya vyakti sathi lihito 
tr Mazya sathi tu vyakti tuzya shivay dusr koni kas asel hehe🤌🏻
Tr sglyat adhi mhnje tuzya sathi jitka lihava titka kami ahee fr like baryach vela mla tuzya sathi khup ky lihaych asta pn shabd apure padtat😩 
Tuzi Mazya aayushyatil jaga anmol ahe ji kdhi kuni gheu shkt nhi ani me kunala denar hi nhi! 
Tula me bolli suddha ahe ki tu mla pappansarkha jiv lavtoss tyamule me tuzya samor nehmi lahan muli sarkhi vagte. 
Khr tr tu mla admire krtoss te faar aavdta mla, te sodun mla tuzya pratyek chotya chotya goshti aavdtat....
tuz kalji ghena, ordna, hakk dakhvna, laad krna sgl khi faar goad ahee ani 
tuz te nikhal hasu je pahila ki me virghalun jate tr te hasu kayam cheharya vr asude🥹 
Aaplya future ch mhanaych zal tr me shevt prynt tuzi saath dein ani ho he workout honar ch ahee fs 
aapn sarv sobt kruu tr dw kahihi houde konti hi situation asude me nehmi tuzi saath dein 
ani tula samjun, sambhalun ghein hehe tu suddha ekta nhiyes he lakshat thev. 
Baki asach aanandi rahaaa, swatachi kalji ghee ani sarv khi hoil aapli sgli swapn aapn sobt milun purn kruya 
ani ho kahihi zal tari mla tuza nehmi abhiman vatat rahnarr! 
I love youhhh sm Mazya guni baalaaa🤍 `;


// Open the envelope and display the letter

function openLetter() {

    document.getElementById("welcome").classList.add("hidden");

    const section = document.getElementById("letterSection");

    section.classList.remove("hidden");

    window.scrollTo(0, 0);

    typeLetter();
}


// Typewriter effect

function typeLetter() {

    const display = document.getElementById("letterText");

    let i = 0;

    display.textContent = "";

    function write() {

        if (i < letter.length) {

            display.textContent += letter.charAt(i);

            i++;

            setTimeout(write, 28);
        }
    }

    write();
}


// Move to the memories section

function showMemories() {

    document.getElementById("letterSection").classList.add("hidden");

    document.getElementById("memories").classList.remove("hidden");

    window.scrollTo(0, 0);
}


// Reveal individual memory cards

function reveal(card) {

    card.classList.toggle("active");
}


// Move to Open When section

function showOpenWhen() {

    document.getElementById("memories").classList.add("hidden");

    document.getElementById("openWhen").classList.remove("hidden");

    window.scrollTo(0, 0);
}


// Different hidden notes

const notes = {

    miss: `Kahi vyakti ghara sarkh janvtat bcz of 
pure connection🥹 
Ghara pasun lamb aslas tari kalji ghee
Bcz tuzi kalji krnare tuzi mansa Ikde aahet ♡`,

    low: `Ik kdhi kdhi ekhada divas kharab asto pn 
tyamule khachun jaych nahi!
Tyatun shikun pudhe ja ani swata vr vishwas thev😚`,

    happy: `Tu ya sathi khup mehnat ghetli ahes 
ani yash milvat rahaa hehe
bcz aanandi rahna tuhi deserve krtoss🩵`,

    dream: `Tu he sgl ka suru kelay lakshat thev 
ani sgl ekach veli figure out hoil as nhi tr halu halu shik 
ani tuzya swapna vr, swata vr vishwas thev🥹 
Me nehmi cheerup karayla ahee🫂`
};


// Show a selected note

function showNote(type) {

    const display = document.getElementById("noteDisplay");

    document.getElementById("noteText").textContent = notes[type];

    display.classList.remove("hidden");
}


// Show the final surprise

function showSurprise() {

    document.getElementById("openWhen").classList.add("hidden");

    document.getElementById("surprise").classList.remove("hidden");

    window.scrollTo(0, 0);
}
