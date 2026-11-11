import asyncio, edge_tts

async def t():
    c = edge_tts.Communicate("LaporJalan. Laporkan, pantau, sampai diperbaiki.", "id-ID-GadisNeural", rate="+15%")
    await c.save(r"C:\MAGANG SMKN 10\Sirajibril Syah\LaporJalan\video-iklan\assets\audio\test_s6.mp3")

asyncio.run(t())
