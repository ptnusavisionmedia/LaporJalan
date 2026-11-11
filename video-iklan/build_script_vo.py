import asyncio, edge_tts, json

full_text = '''Jalan rusak di depan rumahmu... sudah berapa lama dibiarkan?
Kini ada LaporJalan!
Cukup foto kerusakannya, lokasi otomatis terdeteksi, langsung kirim.
Pantau statusnya di peta, dari verifikasi sampai selesai diperbaiki.
Lewat dekat area berbahaya? Kamu langsung diberi tahu.
LaporJalan! Laporkan, pantau, sampai diperbaiki.'''

async def run():
    c = edge_tts.Communicate(full_text, "id-ID-GadisNeural", rate="+20%")
    sub = edge_tts.SubMaker()
    sentences = []
    
    with open(r"C:\MAGANG SMKN 10\Sirajibril Syah\LaporJalan\video-iklan\assets\audio\voiceover.mp3", "wb") as f:
        async for chunk in c.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "SentenceBoundary":
                sub.feed(chunk)
                start = chunk["offset"] / 10000000
                dur = chunk["duration"] / 10000000
                sentences.append({
                    "text": chunk["text"].strip(),
                    "start": round(start, 2),
                    "end": round(start + dur, 2),
                    "duration": round(dur, 2)
                })
                
    with open(r"C:\MAGANG SMKN 10\Sirajibril Syah\LaporJalan\video-iklan\out\subtitle.srt", "w", encoding="utf-8") as f:
        f.write(sub.get_srt())
        
    with open(r"C:\MAGANG SMKN 10\Sirajibril Syah\LaporJalan\video-iklan\assets\audio\voiceover_sentences.json", "w", encoding="utf-8") as f:
        json.dump(sentences, f, indent=2)
        
    print(json.dumps(sentences, indent=2))

asyncio.run(run())
