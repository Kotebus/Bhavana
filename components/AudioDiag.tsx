// TEMPORARY CI diagnostics, never merge.
import {useEffect} from 'react';
import {router} from 'expo-router';
import {File, Paths} from 'expo-file-system';
import {setAudioModeAsync} from 'expo-audio';
import {useAudio} from '@/components/contexts/AudioContext';
import {useSettings} from '@/components/contexts/SettingsContext';
import {playSound} from '@/components/services/AudioHelper';

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));
// One variant per cold launch
const VARIANTS = ['plain', 'fix', 'playback', 'app-gong', 'app-recitation'];

export const AudioDiag = () => {
    const audio = useAudio();
    const {inited} = useSettings();
    useEffect(() => {
        if (!inited) return;
        void (async () => {
            const counter = new File(Paths.document, 'diag-counter.txt');
            const n = counter.exists ? Number(counter.textSync()) : 0;
            if (!counter.exists) counter.create();
            counter.write(String(n + 1));
            const variant = VARIANTS[n % VARIANTS.length];
            const player = variant === 'app-recitation'
                ? audio.recitationsByBhatneGnanaseeha.recitationsBeforeSession : audio.playerGong;
            const out: any = {variant, samples: []};
            let peak = 0, buffers = 0;
            const save = () => {
                const f = new File(Paths.document, `diag-${n}.json`);
                if (!f.exists) f.create();
                f.write(JSON.stringify(out));
            };
            try {
                await sleep(3000);
                out.before = player.currentStatus;
                // The tap shows whether real (non-zero) audio is rendered
                player.addListener('audioSampleUpdate', (s: any) => {
                    buffers++;
                    for (const v of s.channels?.[0]?.frames ?? []) peak = Math.max(peak, Math.abs(v));
                });
                if (!variant.startsWith('app')) player.setAudioSamplingEnabled(true);
                if (variant === 'plain') { await player.seekTo(0); player.play(); }
                else if (variant === 'fix') await playSound(player);
                else if (variant === 'playback') {
                    await setAudioModeAsync({playsInSilentMode: true, interruptionMode: 'doNotMix'});
                    await playSound(player);
                }
                else router.navigate({pathname: '/meditation', params: {h: 0, m: variant === 'app-gong' ? 1 : 30}});
                const t0 = Date.now();
                for (let i = 0; i < 16; i++) {
                    await sleep(500);
                    const s: any = player.currentStatus;
                    out.samples.push([Date.now() - t0, s.timeControlStatus, s.reasonForWaitingToPlay, s.currentTime, s.isLoaded, s.mute, player.volume, buffers, peak]);
                }
            } catch (e) { out.error = String(e); }
            save();
        })();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [inited]);
    return null;
};
