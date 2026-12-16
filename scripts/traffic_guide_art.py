"""Draw road guide faces transcribed from the field survey."""
from math import sin, cos, pi
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

WHITE = "#f3f5ef"
BLUE = "#064798"
GREEN = "#176347"


def typeface(size, heavy=False):
    system = Path("/System/Library/Fonts/AppleSDGothicNeo.ttc")
    if system.is_file():
        return ImageFont.truetype(system, size, index=6 if heavy else 3)
    weight = "Bold" if heavy else "Medium"
    path = Path("/usr/share/fonts/opentype/noto") / f"NotoSansCJK-{weight}.ttc"
    return ImageFont.truetype(path, size, index=1)


def artwork(spec, width, height):
    # Large virtual panel for clean glyphs; the atlas handles downsampling.
    w = 840
    h = round(w * height / width)
    scale = min(w, h)
    kind = spec["type"]
    background = BLUE if kind in ("road", "diagram", "lanes") else GREEN
    image = Image.new("RGBA", (w, h))
    pen = ImageDraw.Draw(image)
    border = max(3, round(scale*.023))
    pen.rounded_rectangle((1,1,w-2,h-2),radius=scale*.078,fill=background,outline=WHITE,width=border)

    def text(value, x, y, size, maximum, heavy=False):
        f = typeface(max(8,round(size)),heavy)
        length = f.getlength(value)
        if length <= maximum:
            pen.text((x,y),value,fill=WHITE,font=f,anchor="mm")
            return
        # Keep the cap height when compact names occupy a narrow section.
        words = Image.new("RGBA",(round(length)+16,round(size*1.55)))
        draw = ImageDraw.Draw(words)
        draw.text((words.width/2,words.height/2),value,fill=WHITE,font=f,anchor="mm")
        words = words.resize((max(1,round(maximum)),words.height),Image.Resampling.LANCZOS)
        image.alpha_composite(words,(round(x-words.width*.5),round(y-words.height*.5)))

    def arrow(x, y, direction, size, stem=True):
        angle = {"left":pi,"up":-pi/2,"right":0,"down":pi/2}[direction]
        def v(a,b):
            return x+size*(a*cos(angle)-b*sin(angle)),y+size*(a*sin(angle)+b*cos(angle))
        if stem:
            ring = [(0.55,0),(.08,-.43),(.08,-.17),(-.59,-.17),(-.59,.17),(.08,.17),(.08,.43)]
        else:
            ring = [(-.38,-.43),(-.07,-.43),(.43,0),(-.07,.43),(-.38,.43),(.12,0)]
        pen.polygon([v(*point) for point in ring],fill=WHITE)

    def route(number, x, y, size):
        radius = size*.54
        if str(number) == "47":
            pen.ellipse((x-size*.71,y-radius,x+size*.71,y+radius),fill="#1655a4",outline=WHITE,width=max(2,round(size*.07)))
        else:
            ring=[(-.69,-.23),(-.46,-.51),(.46,-.51),(.69,-.23),(.59,.35),(.34,.56),(-.34,.56),(-.59,.35)]
            pen.polygon([(x+a*size,y+b*size) for a,b in ring],fill=WHITE)
        f = typeface(round(size*.72),True)
        pen.text((x,y-.5),str(number),font=f,anchor="mm",fill=WHITE if str(number)=="47" else "#074585")

    if kind == "plaque":
        text(spec["ko"],w*.5,h*.51,h*.68,w*.90,True)
    elif kind in ("road", "local-road"):
        text(spec["ko"],w*.5,h*.34,h*.44,w*.67,True)
        text(spec["en"],w*.5,h*.75,h*.285,w*.70)
        for direction in spec["arrows"]:
            arrow(w*(.085 if direction=="left" else .915),h*.51,direction,h*.47,False)
    elif kind == "strip":
        columns = spec["columns"]
        cell = w/len(columns)
        for i,(label,direction) in enumerate(columns):
            x = (i+.5)*cell
            if i: pen.line((i*cell,border,i*cell,h-border),fill=WHITE,width=border)
            if direction in ("up","left","right"):
                anchor = x+cell*(.405 if direction=="right" else -.405)
                arrow(anchor,h*.5,direction,h*.42)
                x += cell*(-.05 if direction=="right" else .05)
            elif direction == "no-left":
                anchor = x-cell*.405
                rr=h*.19
                pen.ellipse((anchor-rr,h*.5-rr,anchor+rr,h*.5+rr),fill=WHITE,outline="#c84250",width=round(rr*.22))
                center = h*.5
                ink = "#263c3e"
                pen.line(((anchor+rr*.18,center+rr*.54),(anchor+rr*.18,center-rr*.09),
                          (anchor+rr*.02,center-rr*.27),(anchor-rr*.36,center-rr*.27)),
                         fill=ink,width=max(1,round(rr*.24)))
                pen.polygon(((anchor-rr*.52,center-rr*.27),(anchor-rr*.15,center-rr*.54),
                             (anchor-rr*.15,center-rr*.01)),fill=ink)
                pen.line((anchor-rr*.55,center-rr*.55,anchor+rr*.55,center+rr*.55),
                         fill="#c84250",width=max(1,round(rr*.24)))
                x += cell*.055
            text(label,x,h*.50,h*.61,cell*(.77 if direction else .92),True)
    elif kind == "directions":
        columns=spec["columns"]; cell=w/len(columns)
        for i,col in enumerate(columns):
            x=(i+.5)*cell
            if i: pen.line((i*cell,border,i*cell,h-border),fill=WHITE,width=border)
            labels=col["labels"]; direction=col["arrow"]
            if len(labels)==1:
                slots=[.28]
            else:
                slots=[.20,.49] if len(labels)==2 else [.15,.37,.58]
            for y,(ko,en) in zip(slots,labels):
                text(ko,x,h*y,h*(.21 if len(labels)==1 else .158),cell*.87,True)
                if en: text(en,x,h*(y+.145 if len(labels)==1 else y+.11),h*.092,cell*.85)
            if direction == "up" and not col.get("routes"):
                arrow(x,h*.835,direction,h*.20)
            else:
                if direction:
                    arrow_x = x-cell*.28 if direction!="right" else x+cell*.30
                    if col.get("routeAfterArrow"):
                        arrow_x = x-cell*.12
                    arrow(arrow_x,h*.83,direction,h*.175)
                for j,r in enumerate(col.get("routes",[])):
                    route_x = x+cell*(j*.24-.025)
                    if col.get("routeAfterArrow"):
                        route_x = x+cell*.22
                    route(r,route_x,h*.833,h*.125)
    elif kind == "diagram":
        # Preview boards use a continuous white route line with a turn branch.
        turn = spec.get("turn","right")
        axis = .19 if turn=="right" else .86
        x=w*axis
        pen.line((x,h*.90,x,h*.25),fill=WHITE,width=round(h*.068))
        arrow(x,h*.24,"up",h*.19)
        if turn:
            end=w*(.58 if turn=="right" else .50)
            pen.line((x,h*.63,end,h*.63),fill=WHITE,width=round(h*.065))
            arrow(end,h*.63,turn,h*.18)
        for label,english,x,y in spec["labels"]:
            text(label,w*x,h*y,h*.12,w*.40,True)
            if english: text(english,w*x,h*(y+.095),h*.084,w*.42)
        for label,fraction,y in spec.get("boxes",[]):
            x=w*fraction
            size=h*.12
            label_width=typeface(round(size),True).getlength(label)+size*.52
            pen.rounded_rectangle((x-label_width*.5,h*y-size*.63,x+label_width*.5,h*y+size*.63),
                                  radius=border,fill=GREEN,outline=WHITE,width=max(2,border//2))
            text(label,x,h*y,size,label_width-size*.32,True)
        if spec.get("distance"): text(spec["distance"],w*.73,h*.91,h*.092,w*.27)
    elif kind == "lanes":
        lanes=spec["arrows"]
        cell=w/len(lanes)
        for i,lane in enumerate(lanes):
            pos=(i+.5)*cell
            if i:
                for y in (.075,.345,.615,.885):
                    pen.line((i*cell,h*y,i*cell,h*min(y+.17,.94)),fill=WHITE,width=max(2,round(h*.018)))
            width=round(min(cell*.19,h*.085))
            start=h*(.69 if i in spec.get("busLanes",[]) else .84)
            if lane == "up":
                pen.line((pos,start,pos,h*.24),fill=WHITE,width=width)
                arrow(pos,h*.23,"up",h*.18)
            else:
                side=-1 if lane=="left" else 1
                end=pos+side*cell*.24
                pen.line([(pos,start),(pos,h*.44),(pos+side*cell*.045,h*.33),
                          (pos+side*cell*.13,h*.28),(end,h*.28)],fill=WHITE,width=width,joint="curve")
                arrow(end,h*.28,lane,h*.16)
            if i in spec.get("busLanes",[]):
                pen.rounded_rectangle((pos-width*.58,h*.725,pos+width*.58,h*.89),
                                      radius=width*.23,outline=WHITE,width=max(2,round(h*.02)))
    else:
        raise ValueError("Unknown road artwork: "+kind)
    return image
