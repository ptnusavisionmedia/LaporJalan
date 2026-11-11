import asyncio, edge_tts, json, os

scenes_script = [
    {
        "id": "s1",
        "start": 0.3,
        "text": "Jalan berlubang di sekitarmu... sudah berapa lama dibiarkan?",
        "rate": "+6%"
    },
    {
        "id": "s2",
        "start": 4.2,
        "text": "Saatnya bertindak bersama LaporJalan!",
        "rate": "+5%"
    },
    {
        "id": "s3",
        "start": 7.3,
        "text": "Tinggal foto kerusakannya, lokasi otomatis terisi akurat, lalu kirim laporannya.",
        "rate": "+8%"
    },
    {
        "id": "s4",
        "start": 13.2,
        "text": "Pantau langsung di peta, dan kawal proses perbaikannya sampai tuntas.",
        "rate": "+8%"
    },
    {
        "id": "s5",
        "start": 19.2,
        "text": "Mendekati area berbahaya? Kamu langsung dapat peringatan dini.",
        "rate": "+8%"
    },
    {
        "id": "s6",
        "start": 25.0,
        "text": "Jalan aman, lingkungan nyaman. Unduh LaporJalan sekarang!",
        "rate": "+6%"
    }
]

async def generate():
    audio_dir = r"C:\MAGANG SMKN 10\Sirajibril Syah\LaporJalan\video-iklan\assets\audio"
    results = []
    for s in scenes_script:
        c = edge_tts.Communicate(s["text"], "id-ID-GadisNeural", rate=s["rate"])
        out_f = os.path.join(audio_dir, f"{s['id']}_new.mp3")
        await c.save(out_f)
        results.append(s)
        print(f"Generated {s['id']}_new.mp3")

asyncio.run(generate())
