import asyncio, os, subprocess, aiohttp
import edge_tts.communicate

# Allow inner SSML tags to pass to Microsoft Azure Speech
edge_tts.communicate.escape = lambda x: x

ffmpeg = r"C:\Users\User\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.0.2-full_build\bin\ffmpeg.exe"
ffprobe = r"C:\Users\User\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.0.2-full_build\bin\ffprobe.exe"
audio_dir = r"C:\MAGANG SMKN 10\Sirajibril Syah\LaporJalan\video-iklan\assets\audio"

# Original exact script with expressive human prosody and micro-inflections:
# We preserve every single word exactly:
# 1. "Jalan rusak di depan rumahmu... sudah berapa lama dibiarkan?"
# 2. "Kini ada LaporJalan!"
# 3. "Cukup foto kerusakannya, lokasi otomatis terdeteksi, langsung kirim."
# 4. "Pantau statusnya di peta, dari verifikasi sampai selesai diperbaiki."
# 5. "Lewat dekat area berbahaya? Kamu langsung diberi tahu."
# 6. "LaporJalan! Laporkan, pantau, sampai diperbaiki."

scenes = [
    (
        "s1_human.mp3",
        "Jalan rusak di depan rumahmu... <break time='280ms'/> sudah berapa lama dibiarkan?",
        "+6%", "+0Hz"
    ),
    (
        "s2_human.mp3",
        "Kini ada LaporJalan!",
        "+8%", "+1Hz"
    ),
    (
        "s3_human.mp3",
        "Cukup foto kerusakannya, <break time='180ms'/> lokasi otomatis terdeteksi, <break time='150ms'/> langsung kirim.",
        "+10%", "+0Hz"
    ),
    (
        "s4_human.mp3",
        "Pantau statusnya di peta, <break time='180ms'/> dari verifikasi sampai selesai diperbaiki.",
        "+10%", "+0Hz"
    ),
    (
        "s5_human.mp3",
        "Lewat dekat area berbahaya? <break time='220ms'/> Kamu langsung diberi tahu.",
        "+8%", "+0Hz"
    ),
    (
        "s6_human.mp3",
        "LaporJalan! <break time='200ms'/> Laporkan, <break time='150ms'/> pantau, <break time='150ms'/> sampai diperbaiki.",
        "+10%", "+1Hz"
    )
]

async def generate():
    for fn, text, rate, pitch in scenes:
        p = os.path.join(audio_dir, fn)
        c = edge_tts.Communicate(text, "id-ID-ArdiNeural", rate=rate, pitch=pitch)
        await c.save(p)
        dur = float(subprocess.check_output([ffprobe, "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", p]).decode().strip())
        print(f"{fn}: {dur:.3f}s")

asyncio.run(generate())
