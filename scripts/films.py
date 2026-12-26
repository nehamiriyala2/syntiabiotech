"""Builds the scroll films from content/films.json (needs ffmpeg).
   python scripts/films.py CACHE_DIR [slug ...]
Output: public/video/<slug>.mp4 (1280x720), <slug>-m.mp4 (640x360), <slug>-<stage>.webp posters.
Sources are free-licence clips from Pexels and Mixkit; see CREDITS.md."""
import concurrent.futures as cf, json, os, subprocess, sys, urllib.request

FPS, STAGE, FADE = 24, 60, 6          # frames: each stage lasts STAGE, joins overlap by FADE
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
cache = sys.argv[1]
os.makedirs(cache, exist_ok=True)
os.makedirs('public/video', exist_ok=True)
films = json.load(open('content/films.json'))
slugs = sys.argv[2:] or list(films)

def url(clip):
    i = clip[2:]
    if clip.startswith('mx'):
        for q in (1080, 720, 360):
            u = f'https://assets.mixkit.co/videos/{i}/{i}-{q}.mp4'
            try:
                urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': UA}, method='HEAD'), timeout=30)
                return u
            except Exception:
                pass
        raise RuntimeError('no file for ' + clip)
    req = urllib.request.Request(f'https://www.pexels.com/download/video/{i}/', headers={'User-Agent': UA}, method='HEAD')
    return urllib.request.urlopen(req, timeout=30).geturl()

def ff(*a):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *a], check=True, timeout=600)

def segment(st):
    out = os.path.join(cache, f"{st['clip']}_{st['ss']}_{st['y']}.mp4")
    if not os.path.exists(out):
        n = STAGE + FADE
        vf = (f"fps={FPS},scale=1280:720:force_original_aspect_ratio=increase:flags=lanczos,"
              f"crop=1280:720:(iw-1280)/2:(ih-720)*{st['y']},setsar=1,format=yuv420p,"
              f"tpad=stop_mode=clone:stop_duration=4")
        ff('-user_agent', UA, '-ss', str(st['ss']), '-i', url(st['clip']), '-an', '-vf', vf,
           '-frames:v', str(n), '-c:v', 'libx264', '-crf', '16', '-preset', 'veryfast', out + '.part.mp4')
        os.replace(out + '.part.mp4', out)
    return out

def build(slug):
    stages = films[slug]
    segs = [segment(st) for st in stages]
    chain, last = [], '0:v'
    for k in range(1, len(segs)):
        chain.append(f"[{last}][{k}:v]xfade=transition=fade:duration={FADE / FPS}:offset={k * STAGE / FPS}[x{k}]")
        last = f'x{k}'
    total = len(segs) * STAGE
    inputs = [a for s in segs for a in ('-i', s)]
    for suffix, size, crf in (('', '1280:720', '30'), ('-m', '640:360', '30')):
        g = ';'.join(chain + [f'[{last}]scale={size}[v]'])
        # a short group of pictures and no B-frames keep seeking quick in both directions
        ff(*inputs, '-filter_complex', g, '-map', '[v]', '-frames:v', str(total), '-c:v', 'libx264',
           '-preset', 'slow', '-crf', crf, '-g', '8', '-keyint_min', '8', '-sc_threshold', '0', '-bf', '0',
           '-pix_fmt', 'yuv420p', '-movflags', '+faststart', f'public/video/{slug}{suffix}.mp4')
    for k in range(len(segs)):
        ff('-ss', str((k * STAGE + STAGE // 2) / FPS), '-i', f'public/video/{slug}.mp4', '-frames:v', '1',
           '-vf', 'scale=960:540', '-quality', '74', f'public/video/{slug}-{k + 1}.webp')
    return slug, os.path.getsize(f'public/video/{slug}.mp4') // 1024, os.path.getsize(f'public/video/{slug}-m.mp4') // 1024

failed = []
with cf.ThreadPoolExecutor(3) as ex:
    jobs = {ex.submit(build, s): s for s in slugs}
    for j in cf.as_completed(jobs):
        try:
            print('%s %d KB, mobile %d KB' % j.result(), flush=True)
        except Exception as e:
            failed.append(jobs[j]); print('FAILED', jobs[j], str(e)[:200], flush=True)
sys.exit(1 if failed else 0)
