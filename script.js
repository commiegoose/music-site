// Basic JavaScript functionality for a music player

class MusicPlayer {
    constructor() {
        this.playlist = [];
        this.currentTrackIndex = 0;
    }

    addTrack(track) {
        this.playlist.push(track);
    }

    play() {
        if (this.playlist.length > 0) {
            console.log(`Now playing: ${this.playlist[this.currentTrackIndex]}...`);
        } else {
            console.log('No tracks available to play.');
        }
    }

    pause() {
        console.log('Music paused.');
    }

    skip() {
        this.currentTrackIndex = (this.currentTrackIndex + 1) % this.playlist.length;
        this.play();
    }

    previous() {
        this.currentTrackIndex = (this.currentTrackIndex - 1 + this.playlist.length) % this.playlist.length;
        this.play();
    }
}

// Example usage
const player = new MusicPlayer();
player.addTrack('Song 1');
player.addTrack('Song 2');
player.play();

// To test skipping tracks and pausing
// player.skip();
// player.pause();