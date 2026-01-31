import { useRef } from "react";

export function useSound(src, volume = 0.15) {
    const audioRef = useRef(null);
    const lastPlayedRef = useRef(0);

    if (!audioRef.current) {
        audioRef.current = new Audio(src);
        audioRef.current.volume = volume;
    }

    const play = () => {
        const now = Date.now();

        // throttle so fast typing doesn't sound awful
        if (now - lastPlayedRef.current < 30) return;

        lastPlayedRef.current = now;
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => {});
    };

    return play;
}
export default { useSound };