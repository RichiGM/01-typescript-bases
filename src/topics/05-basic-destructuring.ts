interface AudioPlayer {
    audioVolume: number;
    songDuration: number;
    song: string;
    details: Details;
}

interface Details {
    author: string;
    year: number;
}

const audioPlayer: AudioPlayer = {
    audioVolume: 90,
    songDuration: 36,
    song: "Arrancarmelo",
    details: {
        author: "Wos",
        year: 2018
    }
}

const song = 'New song';
const { song: anotherSong } = audioPlayer;
const { songDuration: duration } = audioPlayer;
const { details } = audioPlayer;
const { author } = details;

//console.log('Song: ', anotherSong);
//console.log('Duration: ', duration);
//console.log('Author: ', author);


const [, , trunks = 'Not found']: string[] = ['Goku', 'Vegeta', 'Trunks'];

console.log('Personaje 3: ', trunks);

export { };