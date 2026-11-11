import asyncio, edge_tts

text = '''Jalan berlubang di depan rumahmu... sudah berapa lama dibiarkan? Sekarang ada LaporJalan. Foto kerusakannya, lokasi terisi otomatis, kirim. Lihat semua laporan di peta, dan pantau sampai petugas memperbaikinya. Lewat dekat area berbahaya? Kamu langsung diberi tahu. LaporJalan! Laporkan, pantau, sampai diperbaiki.'''

async def t():
    c = edge_tts.Communicate(text, "id-ID-GadisNeural", rate="+22%")
    await c.save(r"C:\MAGANG SMKN 10\Sirajibril Syah\LaporJalan\video-iklan\assets\audio\full_test.mp3")

asyncio.run(t())
