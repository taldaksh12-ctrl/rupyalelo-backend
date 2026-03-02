import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

function lerp(a, b, n) {
  return (1 - n) * a + n * b;
}

function getLocalPointerPos(e, rect) {
  let clientX = 0, clientY = 0;
  if (e.touches && e.touches.length > 0) {
    clientX = e.touches[0].clientX;
    clientY = e.touches[0].clientY;
  } else {
    clientX = e.clientX;
    clientY = e.clientY;
  }
  return { x: clientX - rect.left, y: clientY - rect.top };
}

function getMouseDistance(p1, p2) {
  return Math.hypot(p1.x - p2.x, p1.y - p2.y);
}

// Safari fix: force GPU compositing by initialising with a
// tiny non-zero transform instead of bare opacity:0.
// Without this Safari never promotes the element to its own
// compositing layer and GSAP x/y transforms are ignored.
function safariGpuInit(el) {
  gsap.set(el, {
    opacity: 0,
    x: 0,
    y: 0,
    scale: 1,
    // translateZ(0) forces layer promotion on Safari
    force3D: true,
  });
}

class ImageItem {
  DOM = { el: null, inner: null };
  rect = null;

  constructor(DOM_el) {
    this.DOM.el = DOM_el;
    this.DOM.inner = DOM_el.querySelector('.content__img-inner');
    this.getRect();
    safariGpuInit(this.DOM.el);
    window.addEventListener('resize', () => {
      safariGpuInit(this.DOM.el);
      this.getRect();
    });
  }

  getRect() {
    this.rect = this.DOM.el.getBoundingClientRect();
  }
}

// Shared base class — handles event wiring and the render loop
class ImageTrailBase {
  constructor(container) {
    this.container = container;
    this.DOM = { el: container };
    this.images = [...container.querySelectorAll('.content__img')].map(
      el => new ImageItem(el)
    );
    this.imagesTotal = this.images.length;
    this.imgPosition = 0;
    this.zIndexVal = 1;
    this.activeImagesCount = 0;
    this.isIdle = true;
    this.threshold = 80;
    this.mousePos = { x: 0, y: 0 };
    this.lastMousePos = { x: 0, y: 0 };
    this.cacheMousePos = { x: 0, y: 0 };

    const move = ev => {
      const rect = container.getBoundingClientRect();
      this.mousePos = getLocalPointerPos(ev, rect);
    };

    container.addEventListener('mousemove', move);
    // passive:false lets us call preventDefault on touchmove if needed
    container.addEventListener('touchmove', move, { passive: false });

    const initRender = ev => {
      const rect = container.getBoundingClientRect();
      this.mousePos = getLocalPointerPos(ev, rect);
      this.cacheMousePos = { ...this.mousePos };
      requestAnimationFrame(() => this.render());
      container.removeEventListener('mousemove', initRender);
      container.removeEventListener('touchmove', initRender);
    };
    container.addEventListener('mousemove', initRender);
    container.addEventListener('touchmove', initRender, { passive: false });
  }

  render() {
    const distance = getMouseDistance(this.mousePos, this.lastMousePos);
    this.cacheMousePos.x = lerp(this.cacheMousePos.x, this.mousePos.x, 0.1);
    this.cacheMousePos.y = lerp(this.cacheMousePos.y, this.mousePos.y, 0.1);
    if (distance > this.threshold) {
      this.showNextImage();
      this.lastMousePos = { ...this.mousePos };
    }
    if (this.isIdle && this.zIndexVal !== 1) this.zIndexVal = 1;
    requestAnimationFrame(() => this.render());
  }

  nextImage() {
    ++this.zIndexVal;
    this.imgPosition =
      this.imgPosition < this.imagesTotal - 1 ? this.imgPosition + 1 : 0;
    return this.images[this.imgPosition];
  }

  onImageActivated()   { this.activeImagesCount++; this.isIdle = false; }
  onImageDeactivated() {
    this.activeImagesCount--;
    if (this.activeImagesCount === 0) this.isIdle = true;
  }

  // Safari fix: apply both filter and -webkit-filter
  setFilter(target, filterStr) {
    gsap.set(target, {
      filter: filterStr,
      webkitFilter: filterStr,   // <-- Safari prefix required
    });
  }

  tl(img) {
    return gsap.timeline({
      onStart:    () => this.onImageActivated(),
      onComplete: () => this.onImageDeactivated(),
    });
  }
}

class ImageTrailVariant1 extends ImageTrailBase {
  showNextImage() {
    const img = this.nextImage();
    gsap.killTweensOf(img.DOM.el);
    this.tl(img)
      .fromTo(img.DOM.el,
        { opacity: 1, scale: 1, zIndex: this.zIndexVal,
          x: this.cacheMousePos.x - img.rect.width / 2,
          y: this.cacheMousePos.y - img.rect.height / 2 },
        { duration: 0.4, ease: 'power1',
          x: this.mousePos.x - img.rect.width / 2,
          y: this.mousePos.y - img.rect.height / 2 }, 0)
      .to(img.DOM.el,
        { duration: 0.4, ease: 'power3', opacity: 0, scale: 0.2 }, 0.4);
  }
}

class ImageTrailVariant2 extends ImageTrailBase {
  showNextImage() {
    const img = this.nextImage();
    gsap.killTweensOf(img.DOM.el);
    this.tl(img)
      .fromTo(img.DOM.el,
        { opacity: 1, scale: 0, zIndex: this.zIndexVal,
          x: this.cacheMousePos.x - img.rect.width / 2,
          y: this.cacheMousePos.y - img.rect.height / 2 },
        { duration: 0.4, ease: 'power1', scale: 1,
          x: this.mousePos.x - img.rect.width / 2,
          y: this.mousePos.y - img.rect.height / 2 }, 0)
      .fromTo(img.DOM.inner,
        { scale: 2.8, filter: 'brightness(250%)', webkitFilter: 'brightness(250%)' },
        { duration: 0.4, ease: 'power1', scale: 1,
          filter: 'brightness(100%)', webkitFilter: 'brightness(100%)' }, 0)
      .to(img.DOM.el,
        { duration: 0.4, ease: 'power2', opacity: 0, scale: 0.2 }, 0.45);
  }
}

class ImageTrailVariant3 extends ImageTrailBase {
  showNextImage() {
    const img = this.nextImage();
    gsap.killTweensOf(img.DOM.el);
    this.tl(img)
      .fromTo(img.DOM.el,
        { opacity: 1, scale: 0, zIndex: this.zIndexVal, xPercent: 0, yPercent: 0,
          x: this.cacheMousePos.x - img.rect.width / 2,
          y: this.cacheMousePos.y - img.rect.height / 2 },
        { duration: 0.4, ease: 'power1', scale: 1,
          x: this.mousePos.x - img.rect.width / 2,
          y: this.mousePos.y - img.rect.height / 2 }, 0)
      .fromTo(img.DOM.inner,
        { scale: 1.2 }, { duration: 0.4, ease: 'power1', scale: 1 }, 0)
      .to(img.DOM.el,
        { duration: 0.6, ease: 'power2', opacity: 0, scale: 0.2,
          xPercent: () => gsap.utils.random(-30, 30), yPercent: -200 }, 0.6);
  }
}

class ImageTrailVariant4 extends ImageTrailBase {
  render() {
    const distance = getMouseDistance(this.mousePos, this.lastMousePos);
    if (distance > this.threshold) {
      this.showNextImage();
      this.lastMousePos = { ...this.mousePos };
    }
    this.cacheMousePos.x = lerp(this.cacheMousePos.x, this.mousePos.x, 0.1);
    this.cacheMousePos.y = lerp(this.cacheMousePos.y, this.mousePos.y, 0.1);
    if (this.isIdle && this.zIndexVal !== 1) this.zIndexVal = 1;
    requestAnimationFrame(() => this.render());
  }

  showNextImage() {
    const img = this.nextImage();
    gsap.killTweensOf(img.DOM.el);
    let dx = this.mousePos.x - this.cacheMousePos.x;
    let dy = this.mousePos.y - this.cacheMousePos.y;
    let dist = Math.sqrt(dx * dx + dy * dy);
    if (dist !== 0) { dx /= dist; dy /= dist; }
    dx *= dist / 100; dy *= dist / 100;

    const brightness = `brightness(${Math.max((400 * dist) / 100, 100)}%) contrast(${Math.max((400 * dist) / 100, 100)}%)`;
    this.tl(img)
      .fromTo(img.DOM.el,
        { opacity: 1, scale: 0, zIndex: this.zIndexVal,
          x: this.cacheMousePos.x - img.rect.width / 2,
          y: this.cacheMousePos.y - img.rect.height / 2 },
        { duration: 0.4, ease: 'power1', scale: 1,
          x: this.mousePos.x - img.rect.width / 2,
          y: this.mousePos.y - img.rect.height / 2 }, 0)
      .fromTo(img.DOM.inner,
        { scale: 2, filter: brightness, webkitFilter: brightness },
        { duration: 0.4, ease: 'power1', scale: 1,
          filter: 'brightness(100%) contrast(100%)',
          webkitFilter: 'brightness(100%) contrast(100%)' }, 0)
      .to(img.DOM.el, { duration: 0.4, ease: 'power3', opacity: 0 }, 0.4)
      .to(img.DOM.el, { duration: 1.5, ease: 'power4',
          x: `+=${dx * 110}`, y: `+=${dy * 110}` }, 0.05);
  }
}

class ImageTrailVariant5 extends ImageTrailBase {
  constructor(container) {
    super(container);
    this.lastAngle = 0;
  }

  render() {
    const distance = getMouseDistance(this.mousePos, this.lastMousePos);
    if (distance > this.threshold) {
      this.showNextImage();
      this.lastMousePos = { ...this.mousePos };
    }
    this.cacheMousePos.x = lerp(this.cacheMousePos.x, this.mousePos.x, 0.1);
    this.cacheMousePos.y = lerp(this.cacheMousePos.y, this.mousePos.y, 0.1);
    if (this.isIdle && this.zIndexVal !== 1) this.zIndexVal = 1;
    requestAnimationFrame(() => this.render());
  }

  showNextImage() {
    let dx = this.mousePos.x - this.cacheMousePos.x;
    let dy = this.mousePos.y - this.cacheMousePos.y;
    let angle = Math.atan2(dy, dx) * (180 / Math.PI);
    if (angle < 0) angle += 360;
    if (angle > 90 && angle <= 270) angle += 180;
    const startAngle = angle >= this.lastAngle ? angle - 10 : angle + 10;
    this.lastAngle = angle;
    let dist = Math.sqrt(dx * dx + dy * dy);
    if (dist !== 0) { dx /= dist; dy /= dist; }
    dx *= dist / 150; dy *= dist / 150;

    const img = this.nextImage();
    gsap.killTweensOf(img.DOM.el);
    this.tl(img)
      .fromTo(img.DOM.el,
        { opacity: 1, filter: 'brightness(80%)', webkitFilter: 'brightness(80%)',
          scale: 0.1, zIndex: this.zIndexVal, rotation: startAngle,
          x: this.cacheMousePos.x - img.rect.width / 2,
          y: this.cacheMousePos.y - img.rect.height / 2 },
        { duration: 1, ease: 'power2', scale: 1,
          filter: 'brightness(100%)', webkitFilter: 'brightness(100%)',
          x: this.mousePos.x - img.rect.width / 2 + dx * 70,
          y: this.mousePos.y - img.rect.height / 2 + dy * 70,
          rotation: this.lastAngle }, 0)
      .to(img.DOM.el, { duration: 0.4, ease: 'expo', opacity: 0 }, 0.5)
      .to(img.DOM.el, { duration: 1.5, ease: 'power4',
          x: `+=${dx * 120}`, y: `+=${dy * 120}` }, 0.05);
  }
}

class ImageTrailVariant6 extends ImageTrailBase {
  constructor(container) {
    super(container);
    // Override lerp factor
    this._lerpFactor = 0.3;
  }

  render() {
    const distance = getMouseDistance(this.mousePos, this.lastMousePos);
    this.cacheMousePos.x = lerp(this.cacheMousePos.x, this.mousePos.x, 0.3);
    this.cacheMousePos.y = lerp(this.cacheMousePos.y, this.mousePos.y, 0.3);
    if (distance > this.threshold) {
      this.showNextImage();
      this.lastMousePos = { ...this.mousePos };
    }
    if (this.isIdle && this.zIndexVal !== 1) this.zIndexVal = 1;
    requestAnimationFrame(() => this.render());
  }

  mapSpeed(speed, min, max, maxSpeed) {
    return min + (max - min) * Math.min(speed / maxSpeed, 1);
  }

  showNextImage() {
    let dx = this.mousePos.x - this.cacheMousePos.x;
    let dy = this.mousePos.y - this.cacheMousePos.y;
    const speed = Math.sqrt(dx * dx + dy * dy);

    const scaleFactor    = this.mapSpeed(speed, 0.3, 2, 200);
    const brightnessVal  = this.mapSpeed(speed, 0, 1.3, 70);
    const blurVal        = this.mapSpeed(speed, 20, 0, 90);
    const grayscaleVal   = this.mapSpeed(speed, 600, 0, 90);
    const filterStr      = `grayscale(${grayscaleVal * 100}%) brightness(${brightnessVal * 100}%) blur(${blurVal}px)`;

    const img = this.nextImage();
    gsap.killTweensOf(img.DOM.el);
    this.tl(img)
      .fromTo(img.DOM.el,
        { opacity: 1, scale: 0, zIndex: this.zIndexVal,
          x: this.cacheMousePos.x - img.rect.width / 2,
          y: this.cacheMousePos.y - img.rect.height / 2 },
        { duration: 0.8, ease: 'power3', scale: scaleFactor,
          filter: filterStr, webkitFilter: filterStr,
          x: this.mousePos.x - img.rect.width / 2,
          y: this.mousePos.y - img.rect.height / 2 }, 0)
      .fromTo(img.DOM.inner,
        { scale: 2 }, { duration: 0.8, ease: 'power3', scale: 1 }, 0)
      .to(img.DOM.el,
        { duration: 0.4, ease: 'power3.in', opacity: 0, scale: 0.2 }, 0.45);
  }
}

const variantMap = {
  1: ImageTrailVariant1,
  2: ImageTrailVariant2,
  3: ImageTrailVariant3,
  4: ImageTrailVariant4,
  5: ImageTrailVariant5,
  6: ImageTrailVariant6,
};

export default function ImageTrail({ items = [], variant = 1, children, className }) {
  const containerRef = useRef(null);

  // Detect touch/mobile — disable trail entirely on touch devices
  const isTouchDevice =
    typeof window !== 'undefined' &&
    ('ontouchstart' in window || navigator.maxTouchPoints > 0);

  useEffect(() => {
    // Don't initialise on mobile — trail is cursor-based only
    if (isTouchDevice) return;
    if (!containerRef.current) return;

    const Cls = variantMap[variant] || variantMap[1];
    new Cls(containerRef.current);
  }, [variant, items, isTouchDevice]);

  return (
    <div
      ref={containerRef}
      className={`w-full h-fit relative z-[100] rounded-lg bg-transparent overflow-visible ${className ?? ''}`}
    >
      {children}

      {/* Hide image trail nodes entirely on mobile — saves DOM + avoids ghost images */}
      {!isTouchDevice && items.map((url, i) => (
        <div
          key={i}
          className="content__img w-[190px] aspect-[1.1] rounded-[15px] absolute top-0 left-0 overflow-hidden"
          // Safari fix: translate3d(0,0,0) on the wrapper forces GPU layer
          // promotion so GSAP opacity/transform changes are actually painted
          style={{ transform: 'translate3d(0,0,0)', opacity: 0 }}
        >
          <div
            className="content__img-inner bg-center bg-cover w-[calc(100%+20px)] h-[calc(100%+20px)] absolute top-[-10px] left-[-10px]"
            // Safari fix: translate3d on the inner too — prevents sub-pixel
            // rendering artefacts on backgroundImage compositing
            style={{
              backgroundImage: `url(${url})`,
              transform: 'translate3d(0,0,0)',
              WebkitTransform: 'translate3d(0,0,0)',  // Safari prefix
            }}
          />
        </div>
      ))}
    </div>
  );
}