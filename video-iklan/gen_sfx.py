import wave, struct, math, random

sample_rate = 44100

def generate_sfx():
    # 1. Tire screech (0-1s)
    n_samples = int(sample_rate * 1.2)
    with wave.open(r'C:\MAGANG SMKN 10\Sirajibril Syah\LaporJalan\video-iklan\assets\audio\tire_screech.wav', 'w') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sample_rate)
        frames = bytearray()
        for i in range(n_samples):
            t = i / sample_rate
            env = math.exp(-2.5 * (t - 0.2)**2) if t > 0.1 else t / 0.1
            f1 = 800 + 400 * math.sin(2 * math.pi * 35 * t)
            f2 = 1800 + 300 * math.cos(2 * math.pi * 50 * t)
            noise = (random.random() * 2 - 1) * 0.4
            sig = (math.sin(2 * math.pi * f1 * t) * 0.4 + math.sin(2 * math.pi * f2 * t) * 0.3 + noise) * env * 0.4
            val = int(max(-32767, min(32767, sig * 32767)))
            frames.extend(struct.pack('<h', val))
        w.writeframes(frames)
    print("Created tire_screech.wav")

    # 2. Camera shutter click (0.3s)
    n_samples = int(sample_rate * 0.35)
    with wave.open(r'C:\MAGANG SMKN 10\Sirajibril Syah\LaporJalan\video-iklan\assets\audio\camera_click.wav', 'w') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sample_rate)
        frames = bytearray()
        for i in range(n_samples):
            t = i / sample_rate
            # first click at 0.05, second click at 0.18
            env1 = math.exp(-60 * abs(t - 0.04))
            env2 = math.exp(-50 * abs(t - 0.16))
            noise = (random.random() * 2 - 1)
            sig = (noise * 0.7 + math.sin(2 * math.pi * 2400 * t) * 0.3) * (env1 * 0.8 + env2 * 0.6)
            val = int(max(-32767, min(32767, sig * 32767)))
            frames.extend(struct.pack('<h', val))
        w.writeframes(frames)
    print("Created camera_click.wav")

    # 3. Status pop chimes (4 pops)
    frequencies = [523.25, 659.25, 783.99, 1046.50] # C5, E5, G5, C6
    for idx, freq in enumerate(frequencies):
        n_samples = int(sample_rate * 0.25)
        with wave.open(rf'C:\MAGANG SMKN 10\Sirajibril Syah\LaporJalan\video-iklan\assets\audio\pop_{idx+1}.wav', 'w') as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(sample_rate)
            frames = bytearray()
            for i in range(n_samples):
                t = i / sample_rate
                env = math.exp(-18 * t)
                sig = (math.sin(2 * math.pi * freq * t) + 0.3 * math.sin(4 * math.pi * freq * t)) * env * 0.6
                val = int(max(-32767, min(32767, sig * 32767)))
                frames.extend(struct.pack('<h', val))
            w.writeframes(frames)
    print("Created pop chimes")

    # 4. Notification ping (0.5s)
    n_samples = int(sample_rate * 0.6)
    with wave.open(r'C:\MAGANG SMKN 10\Sirajibril Syah\LaporJalan\video-iklan\assets\audio\notification.wav', 'w') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sample_rate)
        frames = bytearray()
        for i in range(n_samples):
            t = i / sample_rate
            # 2 tones: 880Hz then 1320Hz
            if t < 0.12:
                sig = math.sin(2 * math.pi * 880 * t) * math.exp(-10 * t)
            else:
                sig = math.sin(2 * math.pi * 1320 * (t - 0.12)) * math.exp(-8 * (t - 0.12))
            val = int(max(-32767, min(32767, sig * 0.6 * 32767)))
            frames.extend(struct.pack('<h', val))
        w.writeframes(frames)
    print("Created notification.wav")

    # 5. Whoosh swipe (0.6s)
    n_samples = int(sample_rate * 0.6)
    with wave.open(r'C:\MAGANG SMKN 10\Sirajibril Syah\LaporJalan\video-iklan\assets\audio\whoosh.wav', 'w') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sample_rate)
        frames = bytearray()
        for i in range(n_samples):
            t = i / sample_rate
            env = math.sin(math.pi * (t / 0.6))
            noise = (random.random() * 2 - 1)
            sig = noise * env * 0.4
            val = int(max(-32767, min(32767, sig * 32767)))
            frames.extend(struct.pack('<h', val))
        w.writeframes(frames)
    print("Created whoosh.wav")

generate_sfx()
