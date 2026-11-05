import numpy as np
import wave
import struct

SAMPLE_RATE = 44100
DURATION = 58.0  # seconds
TOTAL_SAMPLES = int(SAMPLE_RATE * DURATION)

# Output buffer
audio_left = np.zeros(TOTAL_SAMPLES, dtype=np.float32)
audio_right = np.zeros(TOTAL_SAMPLES, dtype=np.float32)

def add_tone(start_t, dur, freq, amp=0.2, fade_in=0.01, fade_out=0.05, pan=0.0):
    start_idx = int(start_t * SAMPLE_RATE)
    n_samples = int(dur * SAMPLE_RATE)
    if start_idx >= TOTAL_SAMPLES:
        return
    end_idx = min(start_idx + n_samples, TOTAL_SAMPLES)
    actual_len = end_idx - start_idx
    if actual_len <= 0:
        return
    
    t = np.linspace(0, actual_len / SAMPLE_RATE, actual_len, endpoint=False)
    # Fundamental + warm harmonics
    sig = (
        np.sin(2 * np.pi * freq * t) * 0.7 +
        np.sin(2 * np.pi * (freq * 2) * t) * 0.2 +
        np.sin(2 * np.pi * (freq * 3) * t) * 0.1
    )
    
    # Envelope
    env = np.ones(actual_len, dtype=np.float32)
    fin_len = int(fade_in * SAMPLE_RATE)
    if fin_len > 0:
        env[:min(fin_len, actual_len)] = np.linspace(0, 1, min(fin_len, actual_len))
    fout_len = int(fade_out * SAMPLE_RATE)
    if fout_len > 0:
        env[max(0, actual_len - fout_len):] = np.linspace(1, 0, min(fout_len, actual_len))
    
    sig = sig * env * amp
    l_amp = 1.0 - max(0.0, pan)
    r_amp = 1.0 + min(0.0, pan)
    
    audio_left[start_idx:end_idx] += sig * l_amp
    audio_right[start_idx:end_idx] += sig * r_amp

def add_chord(start_t, dur, freqs, amp=0.15):
    for f in freqs:
        add_tone(start_t, dur, f, amp=amp / len(freqs), fade_in=0.3, fade_out=0.6)

def add_marimba(start_t, freq, amp=0.12, pan=0.0):
    # Quick percussive wooden pluck
    dur = 0.4
    start_idx = int(start_t * SAMPLE_RATE)
    n_samples = int(dur * SAMPLE_RATE)
    if start_idx >= TOTAL_SAMPLES:
        return
    end_idx = min(start_idx + n_samples, TOTAL_SAMPLES)
    actual_len = end_idx - start_idx
    t = np.linspace(0, actual_len / SAMPLE_RATE, actual_len, endpoint=False)
    decay = np.exp(-t * 12.0)
    sig = (np.sin(2 * np.pi * freq * t) + 0.3 * np.sin(2 * np.pi * freq * 2.76 * t)) * decay * amp
    l_amp = 1.0 - max(0.0, pan)
    r_amp = 1.0 + min(0.0, pan)
    audio_left[start_idx:end_idx] += sig * l_amp
    audio_right[start_idx:end_idx] += sig * r_amp

def add_chime(start_t, base_freq=1200, amp=0.25):
    # Two-tone notification chime
    add_tone(start_t, 0.25, base_freq, amp=amp, fade_in=0.01, fade_out=0.2)
    add_tone(start_t + 0.12, 0.4, base_freq * 1.5, amp=amp * 1.1, fade_in=0.01, fade_out=0.3)

# 1. Warm Ambient Chord Progression (Am9 -> Fmaj7 -> Cmaj9 -> Gsus4)
# Scale frequencies (Hz):
# A2: 110, C3: 130.81, E3: 164.81, G3: 196.0, B3: 246.94
# F2: 87.31, A2: 110, C3: 130.81, E3: 164.81
# C3: 130.81, E3: 164.81, G3: 196.0, B3: 246.94, D4: 293.66
# G2: 98.0, C3: 130.81, D3: 146.83, G3: 196.0

chords = [
    [110.0, 164.81, 196.0, 246.94, 329.63], # Am9
    [87.31, 130.81, 164.81, 220.0, 329.63], # Fmaj7
    [130.81, 164.81, 196.0, 246.94, 293.66], # Cmaj9
    [98.0, 146.83, 196.0, 261.63, 392.0],   # Gsus4
]

chord_dur = 4.0
t = 0.0
while t < DURATION - 4.0:
    idx = int((t / chord_dur) % len(chords))
    add_chord(t, chord_dur + 0.5, chords[idx], amp=0.18)
    t += chord_dur

# Final chord hold
add_chord(DURATION - 4.5, 4.2, [130.81, 196.0, 261.63, 329.63, 392.0], amp=0.25)

# 2. Tech / SaaS Marimba Rhythm (Gentle syncopated pulses starting in Scene 2 at t=6.5s)
marimba_notes = [523.25, 659.25, 783.99, 987.77, 880.0, 659.25, 587.33, 523.25]
cur_t = 6.5
note_idx = 0
while cur_t < DURATION - 5.0:
    pan = ((note_idx % 4) - 1.5) * 0.3
    add_marimba(cur_t, marimba_notes[note_idx % len(marimba_notes)], amp=0.09, pan=pan)
    if (note_idx % 2 == 0):
        cur_t += 0.375
    else:
        cur_t += 0.25
    note_idx += 1

# 3. Sound Effects at Key Narrative Moments:
# 0.0s: Cinematic deep swell
add_tone(0.2, 4.0, 65.4, amp=0.15, fade_in=1.0, fade_out=2.0)

# 6.5s: Scene 2 Transition - Phone unlock / app open chime
add_chime(6.6, base_freq=880, amp=0.18)

# 13.0s: Scene 3 - QR Scanner Beep / Success Haptic Tone
add_tone(13.8, 0.08, 1480, amp=0.15, fade_in=0.01, fade_out=0.02)
add_tone(13.9, 0.25, 1760, amp=0.22, fade_in=0.01, fade_out=0.2)

# 19.5s, 21.0s, 22.5s: Scene 4 - Add to Cart Clicks
add_tone(19.8, 0.06, 920, amp=0.15, fade_in=0.005, fade_out=0.03)
add_tone(21.2, 0.06, 1040, amp=0.15, fade_in=0.005, fade_out=0.03)
add_tone(22.6, 0.08, 1180, amp=0.18, fade_in=0.005, fade_out=0.04)

# 28.5s: Scene 5 - Place Order Swoop / Success
add_chime(28.8, base_freq=987.77, amp=0.22)

# 34.0s: Scene 6 - Merchant POS Alert (Double Chime)
add_chime(34.2, base_freq=659.25, amp=0.25)

# 42.0s: Scene 7 - Realtime Sync Harmonic Pulse
add_tone(42.0, 0.6, 880, amp=0.15, fade_in=0.05, fade_out=0.4)
add_tone(42.15, 0.6, 1318.5, amp=0.18, fade_in=0.05, fade_out=0.4)

# 48.5s: Scene 8 - Customer Pickup Confirmed Chime
add_chime(48.8, base_freq=1046.5, amp=0.28)

# 53.0s: Scene 9 - Outro Brand Chord Strike
add_chord(53.0, 4.5, [130.81, 196.0, 261.63, 392.0, 523.25], amp=0.28)

# Master Limiter & Normalize
peak = max(np.max(np.abs(audio_left)), np.max(np.abs(audio_right)))
if peak > 0.95:
    scale = 0.92 / peak
    audio_left *= scale
    audio_right *= scale

# Write WAV file
with wave.open('scripts/demo_audio.wav', 'w') as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(SAMPLE_RATE)
    
    # Interleave left and right
    interleaved = np.empty(TOTAL_SAMPLES * 2, dtype=np.int16)
    interleaved[0::2] = (audio_left * 32767).clip(-32768, 32767).astype(np.int16)
    interleaved[1::2] = (audio_right * 32767).clip(-32768, 32767).astype(np.int16)
    wf.writeframes(interleaved.tobytes())

print(f"Generated scripts/demo_audio.wav: {DURATION}s, {SAMPLE_RATE}Hz stereo.")
