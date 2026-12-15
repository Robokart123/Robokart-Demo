import sys, subprocess, numpy as np
src, out, T, lighten = sys.argv[1], sys.argv[2], np.array(eval(sys.argv[3]),np.float32), sys.argv[4]=='1'
W,H=540,720
rd=subprocess.Popen(['ffmpeg','-v','error','-i',src,'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
wr=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','28','-pix_fmt','yuv420p','-movflags','+faststart',out],stdin=subprocess.PIPE)
n=0
while True:
    buf=rd.stdout.read(W*H*3)
    if len(buf)<W*H*3: break
    f=np.frombuffer(buf,np.uint8).reshape(H,W,3).astype(np.float32)
    c=np.concatenate([f[:40,:40].reshape(-1,3),f[:40,-40:].reshape(-1,3),f[-40:,:40].reshape(-1,3),f[-40:,-40:].reshape(-1,3)])
    B=np.median(c,0)
    white=B.mean()>128
    d=np.sqrt(((f-B)**2).sum(2))
    d0,k=(18,60) if white else (22,70)
    a=np.clip((d-d0)/k,0,1)[...,None]
    o=f+(1-a)*(T-B)
    if T.mean()>128 and not white:
        p=np.maximum(f-B,0); m=p.max(2,keepdims=True)
        a2=np.clip(m/190,0,1); fg=p/np.maximum(a2,1e-3)
        o=T-a2*(T-np.clip(fg,0,255))
    if lighten and white:
        fg=np.clip((f-(1-a)*B)/np.maximum(a,1e-3),0,255)
        neutral=((fg.max(2)-fg.min(2))<28)[...,None]
        fg2=np.where(neutral,235-fg*0.12,fg)
        o=a*fg2+(1-a)*T
    wr.stdin.write(np.clip(o,0,255).astype(np.uint8).tobytes()); n+=1
wr.stdin.close(); wr.wait(); print(n,'frames')
