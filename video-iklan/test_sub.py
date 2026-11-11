import asyncio, edge_tts

text = '''Jalan berlubang di depan rumahmu... sudah berapa lama dibiarkan? Sekarang ada LaporJalan. Foto kerusakannya, lokasi terisi otomatis, kirim. Lihat semua laporan di peta, dan pantau sampai petugas memperbaikinya. Lewat dekat area berbahaya? Kamu langsung diberi tahu. LaporJalan! Laporkan, pantau, sampai diperbaiki.'''

async def t():
    c = edge_tts.Communicate(text, "id-ID-GadisNeural", rate="+18%")
    await c.save(r"C:\MAGANG SMKN 10\Sirajibril Syah\LaporJalan\video-iklan\assets\audio\voiceover.mp3")
    sub = edge_tts.SubMaker()
    async for chunk in c.stream():
        if chunk["type"] == "WordBoundary":
            sub.create_sub((chunk["offset"], chunk["duration"]), chunk["text"])
    with open(r"C:\MAGANG SMKN 10\Sirajibril Syah\LaporJalan\video-iklan\assets\audio\voiceover_words.vtt", "w", encoding="utf-8") as f:
        f.write(sub.generate_subs())

asyncio.run(t())
