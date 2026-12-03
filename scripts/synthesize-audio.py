"""Render Bulgarian clips with a single local Piper inference session."""

import io
import json
import subprocess
import sys
import wave
from pathlib import Path

from piper import PiperVoice, SynthesisConfig


def main():
    model, directory = sys.argv[1:]
    clips = json.load(sys.stdin)
    voice = PiperVoice.load(model)
    settings = SynthesisConfig(length_scale=1.12, noise_scale=0.5,
                               noise_w_scale=0.333, volume=0.9)
    for clip in clips:
        recording = io.BytesIO()
        with wave.open(recording, "wb") as wav:
            voice.synthesize_wav(clip["text"], wav, settings)
        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-i", "pipe:0",
             "-ac", "1", "-b:a", "56k", str(Path(directory) / (clip["id"] + ".mp3"))],
            input=recording.getvalue(), check=True,
        )


if __name__ == "__main__":
    main()
