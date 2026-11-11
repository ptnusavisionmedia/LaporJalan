import subprocess, os, shutil

ffmpeg = r"C:\Users\User\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.0.2-full_build\bin\ffmpeg.exe"
audio_dir = r"C:\MAGANG SMKN 10\Sirajibril Syah\LaporJalan\video-iklan\assets\audio"
public_audio_dir = r"C:\MAGANG SMKN 10\Sirajibril Syah\LaporJalan\video-iklan\public\assets\audio"

filter_complex = (
    # Music processing: fade-in 1s, fade-out 1.5s (28.5s to 30.0s), base volume 0.65
    "[0:a]afade=t=in:ss=0:d=1,afade=t=out:st=28.5:d=1.5,volume=0.65[music_faded];"
    # Voiceover: ensure 30s pad, gain 1.25, split into sidechain trigger and mix track
    "[1:a]apad=whole_dur=30,volume=1.25,asplit=2[vo_sc][vo_mix];"
    # Sidechain ducking of music: ducks ~5dB when voiceover speaks
    "[music_faded][vo_sc]sidechaincompress=threshold=0.08:ratio=3.5:attack=50:release=350[music_ducked];"
    # SFX processing with exact delays
    "[2:a]adelay=200|200,volume=0.6[sfx_tire];"
    "[3:a]adelay=8800|8800,volume=0.8[sfx_cam];"
    "[4:a]adelay=13500|13500,volume=0.7[sfx_p1];"
    "[5:a]adelay=14500|14500,volume=0.7[sfx_p2];"
    "[6:a]adelay=15500|15500,volume=0.7[sfx_p3];"
    "[7:a]adelay=16500|16500,volume=0.7[sfx_p4];"
    "[8:a]adelay=19500|19500,volume=0.85[sfx_notif];"
    "[9:a]adelay=25000|25000,volume=0.7[sfx_whoosh];"
    # Mix SFX
    "[sfx_tire][sfx_cam][sfx_p1][sfx_p2][sfx_p3][sfx_p4][sfx_notif][sfx_whoosh]amix=inputs=8:normalize=0[sfx_all];"
    # Mix Music + Voice + SFX
    "[music_ducked][vo_mix][sfx_all]amix=inputs=3:normalize=0[mix_raw];"
    # EBU R128 broadcast loudness normalization
    "[mix_raw]loudnorm=I=-14:TP=-1.0:LRA=7[out_norm]"
)

out_wav = os.path.join(audio_dir, "master_audio.wav")
out_mp3 = os.path.join(audio_dir, "master_audio.mp3")

cmd = [
    ffmpeg, "-y",
    "-i", os.path.join(audio_dir, "music_track.wav"),
    "-i", os.path.join(audio_dir, "voiceover.mp3"),
    "-i", os.path.join(audio_dir, "tire_screech.wav"),
    "-i", os.path.join(audio_dir, "camera_click.wav"),
    "-i", os.path.join(audio_dir, "pop_1.wav"),
    "-i", os.path.join(audio_dir, "pop_2.wav"),
    "-i", os.path.join(audio_dir, "pop_3.wav"),
    "-i", os.path.join(audio_dir, "pop_4.wav"),
    "-i", os.path.join(audio_dir, "notification.wav"),
    "-i", os.path.join(audio_dir, "whoosh.wav"),
    "-filter_complex", filter_complex,
    "-map", "[out_norm]",
    "-t", "30.0",
    out_wav
]

print("Mixing master audio...")
subprocess.run(cmd, check=True)
print("Encoding master audio to MP3 192k...")
subprocess.run([ffmpeg, "-y", "-i", out_wav, "-b:a", "192k", out_mp3], check=True)

# Copy to public folder for Remotion
os.makedirs(public_audio_dir, exist_ok=True)
shutil.copy2(out_wav, os.path.join(public_audio_dir, "master_audio.wav"))
shutil.copy2(out_mp3, os.path.join(public_audio_dir, "master_audio.mp3"))
shutil.copy2(os.path.join(audio_dir, "voiceover.mp3"), os.path.join(public_audio_dir, "voiceover.mp3"))

print("Master audio updated in both assets/audio and public/assets/audio!")
