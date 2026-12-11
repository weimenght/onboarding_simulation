"""Build the high-detail map masters on the interactive atlas's architectural geometry."""
from copy import deepcopy
from pathlib import Path
import math
import random
import subprocess
import xml.etree.ElementTree as ET

SHARED = Path(__file__).resolve().parents[1] / "demo" / "shared"
BUILDER = Path(__file__).with_name("build-deloitte-land.cjs")
NS = "http://www.w3.org/2000/svg"
ET.register_namespace("", NS)


def element(tag, parent, **attrs):
    return ET.SubElement(parent, f"{{{NS}}}{tag}", {
        key.replace("_", "-"): (f"{value:.3f}" if isinstance(value, float) else str(value))
        for key, value in attrs.items()
    })


def stroke(parent, d, color, width, **attrs):
    return element("path", parent, d=d, fill="none", stroke=color,
                   stroke_width=width, stroke_linecap="round", **attrs)


def gradient(defs, name, colors, radial=False, **direction):
    g = element("radialGradient" if radial else "linearGradient", defs, id=name, **direction)
    for pos, color in colors:
        element("stop", g, offset=pos, stop_color=color)


def materials(defs):
    # A grazing stripe of skylight separates each metal edge from the deep glazing.
    recipes = {
        "pearl": [("0%","#ffffff"),("19%","#f8faf1"),("42%","#edece3"),("58%","#fffef6"),("80%","#cbd0c7"),("100%","#8c9e95")],
        "metal": [("0%","#788780"),("15%","#b9bfad"),("27%","#f9f7de"),("38%","#bbc1ae"),("60%","#829086"),("81%","#e6e8d8"),("100%","#a5af9e")],
        "glass": [("0%","#a1d5cb"),("10%","#d6ece4"),("27%","#638f8a"),("46%","#254c4a"),("64%","#153d3d"),("74%","#538783"),("88%","#a2c8bb"),("100%","#37675f")],
        "water": [("0%","#77c7bf"),("28%","#439e9d"),("53%","#1f8188"),("76%","#227f82"),("100%","#89cdc0")],
        "floor": [("0%","#e9e8e1"),("44%","#f2f0e7"),("75%","#d6dad1"),("100%","#bdc9be")],
        "backdrop": [("0%","#d7e8de"),("56%","#c4dacf"),("100%","#9cb8aa")],
        "trees": [("0%","#d7e28b"),("20%","#b9d278"),("51%","#82a45c"),("78%","#54784d"),("100%","#335a45")],
        "petal": [("0%","#fff3e9"),("37%","#ebccd3"),("76%","#c996a8"),("100%","#876c81")]
    }
    for node in list(defs):
        if node.get("id") in recipes:
            defs.remove(node)
    for name, stops in recipes.items():
        radial = name in ("trees","petal")
        gradient(defs,name,stops,radial,**({"cx":"32%","cy":"19%","r":"82%"} if radial
                       else {"x1":"0%","y1":"0%","x2":"100%","y2":"75%" if name!="metal" else "14%"}))
    def pattern(name,w,h,transform=None):
        return element("pattern",defs,id=name,width=w,height=h,patternUnits="userSpaceOnUse",
                       **({"patternTransform":transform} if transform else {}))
    p=pattern("glazing",6.8,7.4)
    element("rect",p,x=0,y=0,width=.34,height=7.4,fill="#122e30",opacity=.76)
    element("rect",p,x=.34,y=0,width=.2,height=7.4,fill="#eef4e3",opacity=.8)
    element("rect",p,x=1.2,y=0,width=.25,height=7.4,fill="#cce4cf",opacity=.27)
    stroke(p,"M0 6.2H6.8","#234a46",.33)
    stroke(p,"M0 6.5H6.8","#e4eddb",.16)
    element("path",p,d="M.7 5.8 3.4 3.1 5.2 3.1 2.5 5.8Z",fill="#d9eee2",opacity=.18)
    p=pattern("terraceStone",8,5,"matrix(1 .23 -.86 .47 0 0)")
    stroke(p,"M0 0H8M0 2.5H8M1 0V2.5M5 2.5V5","#7e9286",.21,opacity=.49)
    stroke(p,"M0 .25H8M0 2.75H8","#ffffff",.23,opacity=.65)
    p=pattern("roofSeams",7,7,"rotate(-22)")
    stroke(p,"M.2 0V7","#89968e",.18,opacity=.64)
    stroke(p,"M.52 0V7","#fff",.25,opacity=.78)
    p=pattern("waterCaustics",14,7)
    for i in range(6):
        x=(i*4.7)%14;y=(i*2.9)%7
        stroke(p,f"M{x:.2f} {y:.2f}q1.1 -.55 2.15 -.25t1.5 -.16","#d9f6e7",.23,opacity=.48)
    p=pattern("grass",13,12)
    r=random.Random(478)
    for i in range(29):
        x=r.random()*13;y=r.random()*12
        stroke(p,f"M{x:.2f} {y:.2f}l.3 -.4",("#699568","#dce6af","#4f845e")[i%3],.28,opacity=.56)
    p=pattern("leafDetail",4.2,3.4)
    for i in range(13):
        x=r.random()*4.2;y=r.random()*3.4
        element("ellipse",p,cx=x,cy=y,rx=.27,ry=.13,fill=("#ffffcc","#304e3a","#e5ecae")[i%3],opacity=.52)


def decorate(parent, landmark=False):
    mapping={"url(#glass)":"glazing","url(#pearl)":"roofSeams","url(#floor)":"terraceStone",
             "url(#water)":"waterCaustics","#b5c993":"grass","url(#trees)":"leafDetail",
             "url(#petal)":"leafDetail"}
    for idx,child in reversed(list(enumerate(list(parent)))):
        if child.tag.endswith("defs"): continue
        decorate(child,landmark or "data-landmark" in child.attrib)
        fill=child.get("fill")
        material=mapping.get(fill)
        tag=child.tag.split("}")[-1]
        if material and tag in ("ellipse","path","rect","polygon"):
            if material=="leafDetail" and tag=="ellipse": continue
            if material=="roofSeams" and not landmark: continue
            overlay=deepcopy(child); overlay.set("fill",f"url(#{material})")
            overlay.set("stroke","none");overlay.attrib.pop("id",None)
            if material=="roofSeams" and tag=="ellipse": overlay.set("opacity",".44")
            parent.insert(idx+1,overlay)
        elif child.get("stroke")=="url(#water)":
            overlay=deepcopy(child);overlay.set("stroke","url(#waterCaustics)");parent.insert(idx+1,overlay)
        # More neutral light concrete lets the architecture carry the brand colour.
        for key in ("stroke","fill"):
            colors={"#fffae9":"#fafbf1","#b5c993":"#a3be8e","#c2c8a1":"#879b82",
                "#ccaa76":"#b5aa8f","#c1dc36":"#a1ce37","#b49e80":"#87968a",
                "#c1af8d":"#96a69b","#ded4b7":"#bfc5b8","#c5ba9e":"#a7b3a9"}
            if child.get(key) in colors: child.set(key,colors[child.get(key)])


def fitout(model, name):
    # Grounded engineering details use the same local oblique projection as each pavilion.
    if name=="time":
        for i in range(12):
            a=i*math.pi/6
            x=-1+6.7*math.sin(a);y=-25+7.3*math.cos(a)
            stroke(model,f"M{x:.2f} {y:.2f}l{-math.sin(a):.2f} {-math.cos(a):.2f}","#3c5d51",.46 if i%3 else .72)
    if name=="eq":
        for i in range(32):
            a=i*math.pi/16;b=a+math.pi/32
            stroke(model,f"M{18.4*math.sin(a):.2f} {-17+18.4*math.cos(a):.2f}L{20.8*math.sin(b):.2f} {-17+20.8*math.cos(b):.2f}","#70867c",.28)
    if name=="signal":
        for i in range(-3,4):
            y=i*3.4;half=math.sqrt(16**2-y*y)
            stroke(model,f"M{-half:.2f} {-18+y:.2f}q{half:.2f} {2.6*(1-abs(i)/4):.2f} {2*half:.2f} 0","#b6d6c7",.25)
    if name in ("entry","street","evp","lunch","sunrise","dinner","gameTime"):
        # Broad landing with fine step nosings and strip lights.
        width={"entry":28,"street":17,"sunrise":18}.get(name,13)
        for i in range(4):
            w=width+i*.8;y=17+i*.85
            stroke(model,f"M{-w:.1f} {y:.2f}Q0 {y+4:.2f} {w:.1f} {y:.2f}","#9eab9e",.55)
            stroke(model,f"M{-w:.1f} {y+.34:.2f}Q0 {y+4.34:.2f} {w:.1f} {y+.34:.2f}","#f8f9ed",.31)
    if name=="ai":
        for i in range(4):
            x=-10+i*2.35;y=-21.7-i*.1
            stroke(model,f"M{x} {y}l2.6 -1.6 2.8 .8","#dbecbf",.3)
    if name=="knowledge":
        for i in range(5):
            stroke(model,f"M-29 {-11+i*.65}q13 -1 27 4m5 -.5q13 -7 27 -9","#afae98",.25)
    if name=="piece":
        for i in range(7):
            x=-37+i*4.8;y=-7-(x+37)*.23
            stroke(model,f"M{x:.2f} {y:.2f}v6.8","#e6e9d8",.43)
    if name=="entry":
        # Radial plaza setts follow the ellipse around the gateway.
        for i in range(33):
            a=i*math.pi/32
            stroke(model,f"M{32*math.cos(a):.2f} {10+9*math.sin(a):.2f}L{39*math.cos(a):.2f} {10+11*math.sin(a):.2f}","#9ba89a",.28)


def build(kind):
    source=subprocess.check_output(["node","-e","process.stdout.write(require(process.argv[1]).generate(process.argv[2]))",str(BUILDER),kind])
    root=ET.fromstring(source);defs=root.find(f"{{{NS}}}defs");materials(defs)
    root.set("width","3840" if kind=="wall" else "2560")
    root.set("height","2160" if kind=="wall" else "3840")
    root.set("aria-label","DeloitteLand Future Expo architectural park")
    decorate(root)
    for i,model in reversed(list(enumerate(list(root)))):
        name=model.get("data-landmark")
        if not name:continue
        # Soft contact occlusion and a longer directional shadow use solid paths
        # at their final render scale and remain sharp at projection distance.
        shadow=ET.Element(f"{{{NS}}}g",{"transform":model.get("transform")})
        for j in range(8):
            element("ellipse",shadow,cx=6+j*.5,cy=13+j*.35,rx=44-j*2.1,ry=11-j*.68,fill="#294e41",opacity=.036+j*.005)
        root.insert(i,shadow);fitout(model,name)
    (SHARED/f"future-expo-4k-{kind}.svg").write_bytes(ET.tostring(root,encoding="utf-8"))


if __name__=="__main__":
    for layout in ("wall","phone"):build(layout)
