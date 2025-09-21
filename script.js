let now_playing = document.querySelector('.now-playing');
let track_art = document.querySelector('.track-art');
let track_name = document.querySelector('.track-name');
let track_artist = document.querySelector('.track-artist');

let playpause_btn = document.querySelector('.playpause-track');
let next_btn = document.querySelector('.next-track');
let prev_btn = document.querySelector('.prev-track');

let seek_slider = document.querySelector('.seek_slider');
let volume_slider = document.querySelector('.volume_slider');
let curr_time = document.querySelector('.current-time');
let total_duration = document.querySelector('.total-duration');
let wave = document.getElementById('wave');
let randomIcon = document.querySelector('.fa-random');
let curr_track = document.createElement('audio');
let lyrics_display = document.getElementById('lyrics-display'); // Tambahkan baris ini

let track_index = 0;
let isPlaying = false;
let isRandom = false;
let updateTimer;

const music_list = [
    {
        img : 'images/ngapainrepot.jpg',
        name : 'Ngapain Repot',
        artist : 'Toton Caribo',
        music : 'music/Ngapain Repot - Toton Caribo (Lyrics).mp3',
        lyrics: `Ko tolong bilang, cinta ka tidak?
Ko cinta ka tidak? Jang sampe dukun bertindak
Ko tinggal jawab, mau ka tidak?
Oh, mau ka tidak? Jang sampe setan berpihak
Oh, jang lanjut chat (lanjut chat) nanti laba (nanti laba)
♪
Shareloc saja ko di mana, bakudapa (bakudapa)
Ade ko bagus ini ka, sumpah sa mau nikah
Jang biking pusing, sa pusing karna umur su tua
Aman saja, mo ngapain mo repot?
Tunjangan sampe tua turun dari Freeport
Honeymoon di Inggris, di Paris, di Jerman
Su pasti ko deng sa barang jalan aman
Ko tolong bilang, cinta ka tidak?
Ko cinta ka tidak? Jang sampe dukun bertindak
Ko tinggal jawab, mau ka tidak?
Oh, mau ka tidak? Jang sampe setan berpihak
Eh, ayo, Beb, jawab sa, jang ko gantung
Sa pu rap tabrak beat, jang ko patung
Untung, ko ladies paling beruntung
Kalo ko terima status sah istri kandung
Sio paling manis saat pake gaun
Kaka seng mau sombong, tong kawin, ko naik daun
Tinggal pilih tampa tong hooneymoon
Di Paris, di Inggris, atau tong di UN
Lemon nipis taguling-guling
Ade, ko cantik, pipi congka, itang manis
Kaka su lapis cinta di belis
Ko tau aman saja, Kaka yang tangkis
Aman saja, mo ngapain mo repot?
Tunjangan sampe tua turun dari Freeport
Honeymoon di Inggris, di Paris, di Jerman
Su pasti ko deng sa barang jalan aman
Ko tolong bilang, cinta ka tidak?
Ko cinta ka tidak? Jang sampe dukun bertindak
Ko tinggal jawab, mau ka tidak?
Oh, mau ka tidak? Jang sampe setan berpihak
Betadine deng varban
Beta nikah Dinda bulan depan
Masalah budget, itu gampang
Lagu babunyi, tong badendang, enak
Play song lagu disko, dong
Mo pesta di kota atau di kampong tong
Yakin, Ade jadi takdir
Amin, Ade yang terakhir
Bilang dong, please
Tong nikah hari Kamis
Kan Minggu tong pi Inggris
Selasa lanjut Paris, manis
Lemon nipis taguling-guling
Ade, ko cantik, pipi congka, itang manis
Kaka su lapis cinta di belis
Ko tau aman saja, Kaka yang tangkis
Aman saja, mo ngapain mo repot?
Tunjangan sampe tua turun dari Freeport
Honeymoon di Inggris, di Paris, di Jerman
Su pasti ko deng sa barang jalan aman
Ko tolong bilang, cinta ka tidak?
Ko cinta ka tidak? Jang sampe dukun bertindak
Ko tinggal jawab, mau ka tidak?
Oh, mau ka tidak? Jang sampe setan berpihak
Bilang, cinta ka tidak
Bilang, cinta ka tidak
Pu sadap, pake pesta pu sadap
Pu sadap, pake joget pu sadap
Pu sadap
Pu sadap, pake joget pu sadap
Pu sadap, pake pesta pu sadap
Pu sadap, pake joget pu sadap
Pu sadap
Pu sadap, pake joget pu sadap
Pu sadap, pake pesta pu sadap`
    },
    {
        img : 'images/picapica.jpg',
        name : 'Pica Pica',
        artist : 'Juan Reza',
        music : 'music/Pica Pica - Juan Reza (lyrics).mp3',
        lyrics: `Nona pu goyang pica-pica
Ikuti dengan irama
Nona pu goyang pica-pica
Nona pu goyang lincah-lincah
Goyangkan pinggang pata-pata
Putar ke kiri dan ke kanan
Nona pu goyang pica-pica
Nona pu goyang lincah-lincah
Goyangkan pinggang pata-pata
Ikuti dengan irama
♪
Yeah, kalau soal badansa
Nona-Nona Manis, ini paling asyik, ya
Apalagi dorang pata pinggang Mama, yay
Jang ko pele, sampai pagi, lupa pulang rumah
Oke, ope kasih tambah naik
Lagu pata-pata bikin kasih naik
Ke kiri, ke kiri, ke kiri, manis e
Ke kanan, ke kanan, ke kanan, Sayang, hei, hei, hei
Nona pu goyang pica-pica
Nona pu goyang lincah-lincah
Goyangkan pinggang pata-pata
Putar ke kiri dan ke kanan
Nona pu goyang pica-pica
Nona pu goyang lincah-lincah
Goyangkan pinggang pata-pata
Ikuti dengan irama
♪
Nona Ambon pica-pica, Nona NTT lincah-lincah
Mace Papua garis tanah, ini rakat pu acara
Eh, eh, Nona, eh, putar lagu "Jamila", aduh e
Dobel dengan "Sonia", tambah deng
Nona Melanesia, uh-ho
Nona pu goyang pica-pica
Nona pu goyang lincah-lincah
Goyangkan pinggang pata-pata
Putar ke kiri dan ke kanan
Nona pu goyang pica-pica
Nona pu goyang lincah-lincah
Goyangkan pinggang pata-pata
Ikuti dengan irama
Nona pu goyang pica-pica
Nona pu goyang lincah-lincah
Goyangkan pinggang pata-pata
Putar ke kiri dan ke kanan
Nona pu goyang pica-pica
Nona pu goyang lincah-lincah
Goyangkan pinggang pata-pata
Ikuti dengan irama`
    },
    {
        img : 'images/stecu.jpg',
        name : 'Stecu',
        artist : 'Faris Adam',
        music : 'music/Stecu - Faris Adam (Lyrics).mp3',
        lyrics: `Pandang pertama lia Nona langsung suka
Nona salting, stecu abis, buang muka
Sa mabuk, ko pu senyum tiap hari sampe fly
Datang dalam mimpi, inga Nona manis lai
Nona stecu, stelan cuek, aduhai
Kalo Nona suka, jang buang muka
Jang stelan cuek, nanti malu di Nona
Kan bilang saja, jang pura-pura
Abang su tarima asal Ade Nona bicara
Stecu, stecu, stelan cuek baru malu
Aduh, Ade ini mau juga Abang yang rayu
♪
Kalo Nona suka, jang buang muka
Jang stelan cuek, nanti malu di Nona
Kan bilang saja, jang pura-pura
Abang su tarima asal Ade Nona bicara
Stecu, stecu, stelan cuek baru malu
Aduh, Ade ini mau juga Abang yang rayu
Stecu, stecu, stelan cuek baru malu
Aduh, Ade ini mau juga Abang yang maju
Pandang pertama lia Nona langsung suka
Nona salting, stecu abis, buang muka
Sa mabuk, ko pu senyum tiap hari sampe fly
Datang dalam mimpi, inga Nona manis lai
Nona stecu, stelan cuek, aduhai
Aduh, Abang, bukan maksudku begitu
Masalah stecu bukan brarti tak mau
Jual mahal dikit kan bisa
Coba kase effort-nya saja
Kalo memang cocok bisa datang ke rumah (sikat!)
Stecu, stecu, stelan cuek baru malu
Aduh, Ade ini mau juga Abang yang rayu
Stecu, stecu, stelan cuek baru malu
Aduh, Ade ini mau juga Abang yang maju`
    },
    {
        img : 'images/tabolabale.jpg',
        name : 'Tabola Bale',
        artist : 'Silet Open Up',
        music : 'music/Tabola Bale - Silet Open Up (Lyrics).mp3',
        lyrics: `Kaka tabola-bale lia Ade Nona e
Su makin manyala e, kaka hati susah e
Dulu denai lah suko mancaliak Uda bakawan
Raso-raso ko ado, tapi denai diamkan (hei!)
Lia Ade Nona makin gaga, bikin kaka jadi suka
Dulu Ade rambu kepang dua, sekarang rambu merah-merah
Kaka lia Ade tambah manis, pulang rantau dari mana?
Aduh, Ade Nona, jang talalu pasang gaya depan kaka
Kaka jadi jatoh e
Kaka tabola-bale lia Ade Nona e
Su makin manyala e, kaka hati susah e
Ade bikin kaka mete, tidur malam bola-bale
Sejak kaka lia Ade, aduh, Tuhan, ampun e
♪
Ade lewat lorong depan rumah
Kaka jadi salting sampe mood berubah
Semangat tiba-tiba gara-gara Ade Nona
Ini bidadari Timur siapa yang punya?
Kaka lacak ko pu nama
Barang itu tra pake lama
Langsung tanya di ko pu Mama
Ternyata Ade Nona, ko pu nama Maimuna
Eh, Maimuna, eh, lucunya
Kaka harap bisa satu rumah
Kalau terima sa pu cinta
Kaka janji kita langsung nikah
♪
Ondeh, Uda, janlah baitu bana
Denai ko indaklah nan sarupo itu
Dek hanyo takuik mancaliak Uda
Acok mabuak-mabuakan
Dulu denai lah suko mancaliak Uda bakawan
Raso-raso ko ado, tapi denai diamkan
Ah, wadaw-wadaw, ini anak gaga lai
Su bale Jawa, tambah bening aja lai
Gaya semakin beda, bibir merah-merah
Aduh, Mama, Mama, ini siapa punya anak?
Dulu masih kici, kici, kici (Nona)
Sekarang bale Jawa makin cantik (Nona)
Ko perfect sekali, asli bidadari jatuh dari langit
Kalau jadi deng Ade, kaka stop bamabo to
Su pasti kaka ni Ade pu jodoh
Sumpah ni ja'o sodho, iwa mbodho
Lia Ade Nona makin gaga, bikin kaka jadi suka
Dulu Ade rambu kepang dua, sekarang rambu merah-merah
Kaka lia Ade tambah manis, pulang rantau dari mana?
Aduh, Ade Nona, jang talalu pasang gaya depan kaka
Kaka jadi jatoh e
Kaka tabola-bale lia Ade Nona e
Su makin manyala e, kaka hati susah e
Ade bikin kaka mete, tidur malam bola-bale
Sejak kaka lia Ade, aduh, Tuhan, ampun e
Ade bikin kaka mete, tidur malam bola-bale
Sejak kaka lia Ade, aduh, Tuhan, ampun e`
    }
];

loadTrack(track_index);

function loadTrack(track_index){
    clearInterval(updateTimer);
    reset();

    curr_track.src = music_list[track_index].music;
    curr_track.load();

    track_art.style.backgroundImage = "url(" + music_list[track_index].img + ")";
    track_name.textContent = music_list[track_index].name;
    track_artist.textContent = music_list[track_index].artist;
    now_playing.textContent = "Playing music " + (track_index + 1) + " of " + music_list.length;
    lyrics_display.textContent = music_list[track_index].lyrics || '';
    updateTimer = setInterval(setUpdate, 1000);

    curr_track.addEventListener('ended', nextTrack);
    random_bg_color();
}

function random_bg_color(){
    let hex = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e'];
    let a;

    function populate(a){
        for(let i=0; i<6; i++){
            let x = Math.round(Math.random() * 14);
            let y = hex[x];
            a += y;
        }
        return a;
    }
    let Color1 = populate('#');
    let Color2 = populate('#');
    var angle = 'to right';

    let gradient = 'linear-gradient(' + angle + ',' + Color1 + ', ' + Color2 + ")";
    document.body.style.background = gradient;
}
function reset(){
    curr_time.textContent = "00:00";
    total_duration.textContent = "00:00";
    seek_slider.value = 0;
}
function randomTrack(){
    isRandom ? pauseRandom() : playRandom();
}
function playRandom(){
    isRandom = true;
    randomIcon.classList.add('randomActive');
}
function pauseRandom(){
    isRandom = false;
    randomIcon.classList.remove('randomActive');
}
function repeatTrack(){
    let current_index = track_index;
    loadTrack(current_index);
    playTrack();
}
function playpauseTrack(){
    isPlaying ? pauseTrack() : playTrack();
}
function playTrack(){
    curr_track.play();
    isPlaying = true;
    track_art.classList.add('rotate');
    wave.classList.add('loader');
    playpause_btn.innerHTML = '<i class="fa fa-pause-circle fa-5x"></i>';
}
function pauseTrack(){
    curr_track.pause();
    isPlaying = false;
    track_art.classList.remove('rotate');
    wave.classList.remove('loader');
    playpause_btn.innerHTML = '<i class="fa fa-play-circle fa-5x"></i>';
}
function nextTrack(){
    if(track_index < music_list.length - 1 && isRandom === false){
        track_index += 1;
    }else if(track_index < music_list.length - 1 && isRandom === true){
        let random_index = Number.parseInt(Math.random() * music_list.length);
        track_index = random_index;
    }else{
        track_index = 0;
    }
    loadTrack(track_index);
    playTrack();
}
function prevTrack(){
    if(track_index > 0){
        track_index -= 1;
    }else{
        track_index = music_list.length -1;
    }
    loadTrack(track_index);
    playTrack();
}
function seekTo(){
    let seekto = curr_track.duration * (seek_slider.value / 100);
    curr_track.currentTime = seekto;
}
function setVolume(){
    curr_track.volume = volume_slider.value / 100;
}
function setUpdate(){
    let seekPosition = 0;
    if(!isNaN(curr_track.duration)){
        seekPosition = curr_track.currentTime * (100 / curr_track.duration);
        seek_slider.value = seekPosition;

        let currentMinutes = Math.floor(curr_track.currentTime / 60);
        let currentSeconds = Math.floor(curr_track.currentTime - currentMinutes * 60);
        let durationMinutes = Math.floor(curr_track.duration / 60);
        let durationSeconds = Math.floor(curr_track.duration - durationMinutes * 60);

        if(currentSeconds < 10) {currentSeconds = "0" + currentSeconds; }
        if(durationSeconds < 10) { durationSeconds = "0" + durationSeconds; }
        if(currentMinutes < 10) {currentMinutes = "0" + currentMinutes; }
        if(durationMinutes < 10) { durationMinutes = "0" + durationMinutes; }

        curr_time.textContent = currentMinutes + ":" + currentSeconds;
        total_duration.textContent = durationMinutes + ":" + durationMinutes;
    }
}