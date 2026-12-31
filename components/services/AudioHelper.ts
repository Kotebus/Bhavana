import {setIsAudioActiveAsync} from "expo-audio";
import {AudioPlayer} from "expo-audio/src/AudioModule.types";

//Incremented on every stop, so that a sound which is still being prepared doesn't start after the user left the screen
let playGeneration = 0;

export const cancelPendingSounds = () => {
    playGeneration++;
}

export const playSound = async (player: AudioPlayer) => {
    const generation = playGeneration;

    //expo-audio 58 starts the player before it activates the iOS audio session, and iOS 27 may silently pause
    //such a player (https://github.com/expo/expo/issues/53110). So we activate the session ourselves first.
    try {
        await setIsAudioActiveAsync(true);
    } catch (e) {
        console.warn('Failed to activate the audio session', e);
    }
    if (generation !== playGeneration) return;

    await player.seekTo(0);
    if (generation !== playGeneration) return;

    player.play();
}
