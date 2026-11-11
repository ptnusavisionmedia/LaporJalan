import wave, struct, math, random

sample_rate = 44100
bpm = 110.0
beat_dur = 60.0 / bpm
total_dur = 30.5
total_samples = int(sample_rate * total_dur)

# Chord definitions (frequencies in Hz)
# F: F3(174.6), A3(220), C4(261.6), E4(329.6)
# G: G3(196), B3(246.9), D4(293.7), G4(392)
# Em: E3(164.8), G3(196), B3(246.9), E4(329.6)
# Am: A3(220), C4(261.6), E4(329.6), A4(440)
chords = [
    {"bass": 87.31, "notes": [174.61, 220.00, 261.63, 329.63, 440.00]}, # F
    {"bass": 98.00, "notes": [196.00, 246.94, 293.66, 392.00, 493.88]}, # G
    {"bass": 82.41, "notes": [164.81, 196.00, 246.94, 329.63, 392.00]}, # Em
    {"bass": 110.00, "notes": [220.00, 261.63, 329.63, 440.00, 523.25]} # Am
]

melody_notes = [
    [261.63, 329.63, 440.00, 392.00],
    [293.66, 392.00, 493.88, 440.00],
    [329.63, 392.00, 440.00, 329.63],
    [440.00, 523.25, 440.00, 329.63]
]

# Stereo buffers
left_ch = [0.0] * total_samples
right_ch = [0.0] * total_samples

# Render measures
measure_dur = beat_dur * 4
measure_idx = 0
cur_time = 0.0

while cur_time < total_dur:
    chord_idx = measure_idx % len(chords)
    ch = chords[chord_idx]
    mel = melody_notes[chord_idx]
    
    # 4 beats in this measure
    for b in range(4):
        beat_time = cur_time + b * beat_dur
        if beat_time >= total_dur:
            break
            
        # Bass note on beat 0 and beat 2
        if b in [0, 2]:
            b_sample = int(beat_time * sample_rate)
            bass_dur = beat_dur * 1.8
            n_b = min(int(bass_dur * sample_rate), total_samples - b_sample)
            freq = ch["bass"]
            for i in range(n_b):
                t = i / sample_rate
                env = math.exp(-3.5 * t)
                # warm triangle/sine blend
                val = (math.sin(2 * math.pi * freq * t) * 0.7 + math.sin(4 * math.pi * freq * t) * 0.2) * env * 0.35
                left_ch[b_sample + i] += val
                right_ch[b_sample + i] += val
                
        # Acoustic pluck pattern (16th notes: 4 per beat)
        for s in range(4):
            sub_time = beat_time + s * (beat_dur / 4.0)
            if sub_time >= total_dur:
                break
            sub_sample = int(sub_time * sample_rate)
            note_idx = (b * 4 + s) % len(ch["notes"])
            freq = ch["notes"][note_idx]
            pluck_dur = 0.4
            n_p = min(int(pluck_dur * sample_rate), total_samples - sub_sample)
            pan = 0.3 + 0.4 * (note_idx / len(ch["notes"]))
            for i in range(n_p):
                t = i / sample_rate
                env = math.exp(-14.0 * t)
                # marimba/pluck overtone
                val = (math.sin(2 * math.pi * freq * t) + 0.3 * math.sin(6 * math.pi * freq * t) * math.exp(-25.0 * t)) * env * 0.18
                left_ch[sub_sample + i] += val * (1.0 - pan)
                right_ch[sub_sample + i] += val * pan
                
            # Light hihat / shaker on 16th notes
            if b > 0 or measure_idx > 0:
                n_sh = min(int(0.06 * sample_rate), total_samples - sub_sample)
                sh_amp = 0.04 if (s % 2 == 1) else 0.02
                for i in range(n_sh):
                    t = i / sample_rate
                    noise = (random.random() * 2 - 1) * math.exp(-60.0 * t) * sh_amp
                    left_ch[sub_sample + i] += noise * 0.6
                    right_ch[sub_sample + i] += noise * 0.4
                    
        # Melody note on each beat
        m_sample = int(beat_time * sample_rate)
        m_freq = mel[b]
        m_dur = beat_dur * 1.2
        n_m = min(int(m_dur * sample_rate), total_samples - m_sample)
        for i in range(n_m):
            t = i / sample_rate
            env = math.sin(math.pi * min(1.0, t / 0.04)) * math.exp(-4.0 * t)
            val = (math.sin(2 * math.pi * m_freq * t) + 0.15 * math.sin(4 * math.pi * m_freq * t)) * env * 0.20
            left_ch[m_sample + i] += val * 0.5
            right_ch[m_sample + i] += val * 0.5
            
    cur_time += measure_dur
    measure_idx += 1

# Write WAV file
with wave.open(r'C:\MAGANG SMKN 10\Sirajibril Syah\LaporJalan\video-iklan\assets\audio\music_track.wav', 'w') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(sample_rate)
    frames = bytearray()
    for i in range(total_samples):
        # Master volume clamp
        l = max(-32767, min(32767, int(left_ch[i] * 32767)))
        r = max(-32767, min(32767, int(right_ch[i] * 32767)))
        frames.extend(struct.pack('<hh', l, r))
    w.writeframes(frames)

print("Created music_track.wav successfully!")
