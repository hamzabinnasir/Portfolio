import React, { useEffect, useState, useRef } from "react";
import Hls from "hls.js";

const HLSVideo = ({ src, poster, className, playing, ...props }) => {
    const videoRef = useRef(null);
    const hlsRef = useRef(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        // If playing is true and we haven't loaded yet, load the source
        if (playing && !isLoaded) {
            const isHLS = src?.endsWith(".m3u8");

            if (isHLS && Hls.isSupported()) {
                const hls = new Hls();
                hls.loadSource(src);
                hls.attachMedia(video);
                hlsRef.current = hls;

                hls.on(Hls.Events.MANIFEST_PARSED, () => {
                    if (playing) video.play().catch(e => console.log("Autoplay prevented:", e));
                });
            } else if (video.canPlayType("application/vnd.apple.mpegurl") && isHLS) {
                // Native HLS support (Safari)
                video.src = src;
            } else {
                // Fallback
                video.src = src;
            }
            setIsLoaded(true);
        }

        // Handle Play/Pause
        if (isLoaded) {
            if (playing) {
                video.play().catch(e => console.log("Play prevented:", e));
            } else {
                video.pause();
                video.currentTime = 0; // Optional: Reset to start
            }
        }

        return () => {
            // Cleanup only on unmount
            if (hlsRef.current) {
                // We don't destroy here to allow pausing/resuming without reloading
                // But if the component unmounts, we should destroy
            }
        };
    }, [src, playing, isLoaded]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (hlsRef.current) {
                hlsRef.current.destroy();
            }
        };
    }, []);

    return (
        <video
            ref={videoRef}
            poster={poster}
            className={className}
            muted
            playsInline
            loop
            {...props}
        />
    );
};

export default HLSVideo;
