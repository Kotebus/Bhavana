import {Platform} from "react-native";
import {setAudioModeAsync, setIsAudioActiveAsync} from "expo-audio";
import {AudioPlayer} from "expo-audio/src/AudioModule.types";

//Incremented on every stop, so that a sound which is still being prepared doesn't start after the user left the screen
let playGeneration = 0;

export const cancelPendingSounds = () => {
    playGeneration++;
}

const prepareAudioSession = async () => {
    try {
        //The default iOS audio session is muted by silent mode, so we need to ask for the playback one explicitly
        if (Platform.OS === 'ios') {
            await setAudioModeAsync({playsInSilentMode: true, interruptionMode: 'doNotMix'});
        }
        //expo-audio 58 starts the player before it activates the iOS audio session, and that may leave the player
        //silently paused (https://github.com/expo/expo/issues/53110). So we activate the session ourselves first.
        await setIsAudioActiveAsync(true);
    } catch (e) {
        console.warn('Failed to prepare the audio session', e);
    }
}

export const playSound = async (player: AudioPlayer) => {
    const generation = playGeneration;

    await prepareAudioSession();
    if (generation !== playGeneration) return;

    await player.seekTo(0);
    if (generation !== playGeneration) return;

    player.play();
}
