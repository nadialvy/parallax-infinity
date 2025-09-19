import { useEffect, useRef, useCallback, useMemo } from "react";
import gsap from "gsap";
// Note: SplitText requires GSAP membership. For now using a fallback
// import { SplitText } from "gsap/SplitText";

interface GridItem {
  el: HTMLDivElement;
  container: HTMLDivElement;
  wrapper: HTMLDivElement;
  img: HTMLImageElement;
  x: number;
  y: number;
  w: number;
  h: number;
  extraX: number;
  extraY: number;
  rect: DOMRect;
  ease: number;
}

export default function ParallaxGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef({
    ease: 0.06,
    current: { x: 0, y: 0 },
    target: { x: 0, y: 0 },
    last: { x: 0, y: 0 },
    delta: { x: { c: 0, t: 0 }, y: { c: 0, t: 0 } },
  });
  const mouseRef = useRef({
    x: { t: 0.5, c: 0.5 },
    y: { t: 0.5, c: 0.5 },
    press: { t: 0, c: 0 },
  });
  const itemsRef = useRef<GridItem[]>([]);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const animationRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);
  const dragRef = useRef({ startX: 0, startY: 0, scrollX: 0, scrollY: 0 });
  const tileSizeRef = useRef({ w: 0, h: 0 });
  const winSizeRef = useRef({ w: 0, h: 0 });

  // Grid data and sources from the original implementation
  const sources = useMemo(
    () => [
      {
        src: "/work/desktop/aurora-desktop.webp",
        caption:
          "Aurora <br>Creative Design Project <br>Modern Interface Design <br>2024",
      },
      {
        src: "work/desktop/elysian-desktop.webp",
        caption:
          "Elysian <br>Brand Experience <br>Visual Identity System <br>2024",
      },
      {
        src: "work/desktop/lume-desktop.webp",
        caption:
          "Lume <br>Digital Experience <br>User Interface Design <br>2024",
      },
      {
        src: "work/desktop/noir-desktop.webp",
        caption: "Noir <br>Creative Process <br>Dark Theme Interface <br>2024",
      },
      {
        src: "work/desktop/serenity-desktop.webp",
        caption:
          "Serenity <br>Minimal Design <br>Clean User Experience <br>2024",
      },
      {
        src: "work/desktop/aurora-desktop.webp",
        caption: "Hero Image <br>Main Visual <br>Creative Direction <br>2024",
      },
      {
        src: "work/desktop/elysian-desktop.webp",
        caption:
          "Introduction <br>About Our Studio <br>Creative Vision <br>2024",
      },
      {
        src: "work/desktop/lume-desktop.webp",
        caption:
          "Studio Space <br>Creative Environment <br>Workspace Design <br>2024",
      },
      {
        src: "work/desktop/serenity-desktop.webp",
        caption:
          "Studio View <br>Team Collaboration <br>Creative Process <br>2024",
      },
    ],
    []
  );

  const data = useMemo(
    () => [
      { x: 71, y: 58, w: 400, h: 270 },
      { x: 211, y: 255, w: 540, h: 360 },
      { x: 631, y: 158, w: 400, h: 270 },
      { x: 1191, y: 245, w: 260, h: 195 },
      { x: 351, y: 687, w: 260, h: 290 },
      { x: 751, y: 824, w: 205, h: 154 },
      { x: 911, y: 540, w: 260, h: 350 },
      { x: 1051, y: 803, w: 400, h: 300 },
      { x: 71, y: 922, w: 350, h: 260 },
    ],
    []
  );

  const originalSize = useMemo(() => ({ w: 1522, h: 1238 }), []);

  const initIntro = useCallback(() => {
    if (!containerRef.current) return;

    const introItems = Array.from(
      containerRef.current.querySelectorAll(".item-wrapper")
    ).filter((item) => {
      const rect = item.getBoundingClientRect();
      return (
        rect.x > -rect.width &&
        rect.x < window.innerWidth + rect.width &&
        rect.y > -rect.height &&
        rect.y < window.innerHeight + rect.height
      );
    });

    introItems.forEach((item) => {
      const rect = item.getBoundingClientRect();
      const x = -rect.x + window.innerWidth * 0.5 - rect.width * 0.5;
      const y = -rect.y + window.innerHeight * 0.5 - rect.height * 0.5;
      gsap.set(item, { x, y });
    });

    gsap.to(introItems.reverse(), {
      duration: 2,
      ease: "expo.inOut",
      x: 0,
      y: 0,
      stagger: 0.05,
    });
  }, []);

  const onResize = useCallback(() => {
    winSizeRef.current.w = window.innerWidth;
    winSizeRef.current.h = window.innerHeight;

    tileSizeRef.current = {
      w: winSizeRef.current.w,
      h: winSizeRef.current.w * (originalSize.h / originalSize.w),
    };

    scrollRef.current.current = { x: 0, y: 0 };
    scrollRef.current.target = { x: 0, y: 0 };
    scrollRef.current.last = { x: 0, y: 0 };

    if (containerRef.current) {
      containerRef.current.innerHTML = "";
    }

    const baseItems = data.map((d, i) => {
      const scaleX = tileSizeRef.current.w / originalSize.w;
      const scaleY = tileSizeRef.current.h / originalSize.h;
      const source = sources[i % sources.length];
      return {
        src: source.src,
        caption: source.caption,
        x: d.x * scaleX,
        y: d.y * scaleY,
        w: d.w * scaleX,
        h: d.h * scaleY,
      };
    });

    itemsRef.current = [];
    const repsX = [0, tileSizeRef.current.w];
    const repsY = [0, tileSizeRef.current.h];

    baseItems.forEach((base) => {
      repsX.forEach((offsetX) => {
        repsY.forEach((offsetY) => {
          const el = document.createElement("div");
          el.classList.add("item");
          el.style.width = `${base.w}px`;

          const wrapper = document.createElement("div");
          wrapper.classList.add("item-wrapper");
          el.appendChild(wrapper);

          const itemImage = document.createElement("div");
          itemImage.classList.add("item-image");
          itemImage.style.width = `${base.w}px`;
          itemImage.style.height = `${base.h}px`;
          wrapper.appendChild(itemImage);

          const img = new Image();
          img.src = `./images/${base.src}`;
          itemImage.appendChild(img);

          const caption = document.createElement("small");
          caption.innerHTML = base.caption;

          // Simple fallback for SplitText (you can implement SplitText if you have access)
          wrapper.appendChild(caption);

          if (containerRef.current) {
            containerRef.current.appendChild(el);
          }

          if (observerRef.current) {
            observerRef.current.observe(caption);
          }

          itemsRef.current.push({
            el,
            container: itemImage,
            wrapper,
            img,
            x: base.x + offsetX,
            y: base.y + offsetY,
            w: base.w,
            h: base.h,
            extraX: 0,
            extraY: 0,
            rect: el.getBoundingClientRect(),
            ease: Math.random() * 0.5 + 0.5,
          });
        });
      });
    });

    tileSizeRef.current.w *= 2;
    tileSizeRef.current.h *= 2;

    scrollRef.current.current.x =
      scrollRef.current.target.x =
      scrollRef.current.last.x =
        -winSizeRef.current.w * 0.1;
    scrollRef.current.current.y =
      scrollRef.current.target.y =
      scrollRef.current.last.y =
        -winSizeRef.current.h * 0.1;
  }, [data, sources, originalSize]);

  const onWheel = useCallback((e: WheelEvent) => {
    e.preventDefault();
    const factor = 0.4;
    scrollRef.current.target.x -= e.deltaX * factor;
    scrollRef.current.target.y -= e.deltaY * factor;
  }, []);

  const onMouseDown = useCallback((e: MouseEvent) => {
    e.preventDefault();
    isDraggingRef.current = true;
    document.documentElement.classList.add("dragging");
    mouseRef.current.press.t = 1;
    dragRef.current.startX = e.clientX;
    dragRef.current.startY = e.clientY;
    dragRef.current.scrollX = scrollRef.current.target.x;
    dragRef.current.scrollY = scrollRef.current.target.y;
  }, []);

  const onMouseUp = useCallback(() => {
    isDraggingRef.current = false;
    document.documentElement.classList.remove("dragging");
    mouseRef.current.press.t = 0;
  }, []);

  const onMouseMove = useCallback((e: MouseEvent) => {
    mouseRef.current.x.t = e.clientX / winSizeRef.current.w;
    mouseRef.current.y.t = e.clientY / winSizeRef.current.h;

    if (isDraggingRef.current) {
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      scrollRef.current.target.x = dragRef.current.scrollX + dx;
      scrollRef.current.target.y = dragRef.current.scrollY + dy;
    }
  }, []);

  const render = useCallback(() => {
    scrollRef.current.current.x +=
      (scrollRef.current.target.x - scrollRef.current.current.x) *
      scrollRef.current.ease;
    scrollRef.current.current.y +=
      (scrollRef.current.target.y - scrollRef.current.current.y) *
      scrollRef.current.ease;

    scrollRef.current.delta.x.t =
      scrollRef.current.current.x - scrollRef.current.last.x;
    scrollRef.current.delta.y.t =
      scrollRef.current.current.y - scrollRef.current.last.y;
    scrollRef.current.delta.x.c +=
      (scrollRef.current.delta.x.t - scrollRef.current.delta.x.c) * 0.04;
    scrollRef.current.delta.y.c +=
      (scrollRef.current.delta.y.t - scrollRef.current.delta.y.c) * 0.04;
    mouseRef.current.x.c +=
      (mouseRef.current.x.t - mouseRef.current.x.c) * 0.04;
    mouseRef.current.y.c +=
      (mouseRef.current.y.t - mouseRef.current.y.c) * 0.04;
    mouseRef.current.press.c +=
      (mouseRef.current.press.t - mouseRef.current.press.c) * 0.04;

    const dirX =
      scrollRef.current.current.x > scrollRef.current.last.x ? "right" : "left";
    const dirY =
      scrollRef.current.current.y > scrollRef.current.last.y ? "down" : "up";

    itemsRef.current.forEach((item) => {
      const newX =
        5 * scrollRef.current.delta.x.c * item.ease +
        (mouseRef.current.x.c - 0.5) * item.rect.width * 0.6;
      const newY =
        5 * scrollRef.current.delta.y.c * item.ease +
        (mouseRef.current.y.c - 0.5) * item.rect.height * 0.6;
      const scrollX = scrollRef.current.current.x;
      const scrollY = scrollRef.current.current.y;
      const posX = item.x + scrollX + item.extraX + newX;
      const posY = item.y + scrollY + item.extraY + newY;

      const beforeX = posX > winSizeRef.current.w;
      const afterX = posX + item.rect.width < 0;
      if (dirX === "right" && beforeX) item.extraX -= tileSizeRef.current.w;
      if (dirX === "left" && afterX) item.extraX += tileSizeRef.current.w;

      const beforeY = posY > winSizeRef.current.h;
      const afterY = posY + item.rect.height < 0;
      if (dirY === "down" && beforeY) item.extraY -= tileSizeRef.current.h;
      if (dirY === "up" && afterY) item.extraY += tileSizeRef.current.h;

      const fx = item.x + scrollX + item.extraX + newX;
      const fy = item.y + scrollY + item.extraY + newY;
      item.el.style.transform = `translate(${fx}px, ${fy}px)`;
      item.img.style.transform = `scale(${
        1.2 + 0.2 * mouseRef.current.press.c * item.ease
      }) translate(${-mouseRef.current.x.c * item.ease * 10}%, ${
        -mouseRef.current.y.c * item.ease * 10
      }%)`;
    });

    scrollRef.current.last.x = scrollRef.current.current.x;
    scrollRef.current.last.y = scrollRef.current.current.y;

    animationRef.current = requestAnimationFrame(render);
  }, []);

  useEffect(() => {
    const container = containerRef.current;

    // Initialize intersection observer
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("visible", entry.isIntersecting);
      });
    });

    // Add event listeners
    window.addEventListener("resize", onResize);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    if (container) {
      container.addEventListener("mousedown", onMouseDown);
    }

    // Initialize
    onResize();
    render();
    initIntro();

    // Cleanup
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);

      if (container) {
        container.removeEventListener("mousedown", onMouseDown);
      }

      if (observerRef.current) {
        observerRef.current.disconnect();
      }

      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [
    onResize,
    onWheel,
    onMouseMove,
    onMouseDown,
    onMouseUp,
    render,
    initIntro,
  ]);

  return (
    <section className="relative w-full h-screen bg-primary-beige overflow-hidden">
      <div
        id="images"
        ref={containerRef}
        className="relative w-full h-full overflow-hidden"
      />
    </section>
  );
}
