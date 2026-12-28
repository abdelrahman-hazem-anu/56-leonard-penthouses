// Keeps the picture fluid. It watches how long the graphics chip works on a frame, and has the frames drawn smaller or larger, so that at least 60 of them fit into every second.
// What a smaller frame lacks, the memory of the picture makes up for (post.js).
const SIZES = [1, 0.92, 0.84, 0.77, 0.7, 0.64, 0.58, 0.53, 0.48, 0.44, 0.4], FAST = 8 // FAST: the frames are not drawn smaller than this just to have more than 60
const FULL = 0.86, ROOM = 0.68 // how much of the time between two pictures the chip may be at work. The rest is for the browser and for surprises. Below ROOM the frames may grow. (With little to do a chip slows down to save power, so it never looks idle)
const at = (list, k) => [...list].sort((a, b) => a - b)[Math.min(list.length - 1, Math.floor(list.length * k))]
const cost = (from, to) => 0.3 + 0.7 * (SIZES[to] / SIZES[from]) ** 2 // about a third of the work does not depend on the size

export class Pace {
  constructor(gl) { this.gl = gl; this.size = 5; this.easy = false; this.screen = this.beat = 16.7; this.beats = []; this.count = 0; this.top = 0; this.slow = 0; this.rest = 0; this.again = 0; this.wait = 30000; this.reset() }
  // the graphics chip was reset, or this is the beginning
  reset() { this.clock = this.gl?.getExtension('EXT_disjoint_timer_query_webgl2'); this.asked = []; this.open = null; this.forget(30) }
  forget(frames) { this.quiet = frames; this.work = []; this.gaps = [] }
  get scale() { return this.fix ?? SIZES[this.size] }

  // Fast screens may ask for more pictures than the chip can draw. Then 60 are enough (easy), and of the beats of the screen only every second is used, or every fourth: an even 60 looks better than an uneven 80
  get every() { return this.easy ? Math.max(1, Math.floor(17 / this.screen)) : 1 }
  span(easy = this.easy) { return !easy ? this.screen : this.screen < 8.6 ? this.screen * Math.floor(17 / this.screen) : Math.max(this.screen, 16.7) } // the time one picture may take
  // every beat of the screen. True: this one is left out. touched: somebody has just put a hand on the picture
  skip(now, touched) {
    const gap = now - this.then; this.then = now; if (gap > 2 && gap < 45) { this.beats.push(gap); if (this.beats.length > 60) this.beats.shift(); if (this.beats.length > 20 && this.beats.length % 10 === 0) this.screen = Math.max(4, Math.min(21, at(this.beats, 0.25))) }
    if (touched && this.rest) { this.rest = 0; this.wait /= 2; this.again = now + 3000 } if (this.rest) { this.idle.push(gap); if (--this.rest) return true; this.know(this.idle, 0.5) }
    return this.every > 1 && this.count++ % this.every > 0
  }
  // gaps: the beats of the screen while nothing is drawn, at first while the page is loading. So this is how fast it is, whatever the chip manages
  know(gaps, k = 0.3) { const g = gaps.filter((x) => x > 2 && x < 45); if (g.length > 9) this.beat = at(g, k) }
  // around the drawing of a frame
  start() { if (!this.clock || this.fix || this.open || this.asked.length > 5) return; this.open = this.gl.createQuery(); this.gl.beginQuery(this.clock.TIME_ELAPSED_EXT, this.open) }
  stop() { if (!this.open) return; this.gl.endQuery(this.clock.TIME_ELAPSED_EXT); this.asked.push([this.open, this.size]); this.open = null }
  answers() {
    const { gl } = this; while (this.asked.length && gl.getQueryParameter(this.asked[0][0], gl.QUERY_RESULT_AVAILABLE)) { const [q, size] = this.asked.shift(), ms = gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6; gl.deleteQuery(q); if (ms > 0.2 && size === this.size) this.work.push(ms) /* 0: the chip changed its speed meanwhile and cannot tell */ }
    if (this.work.length > 60) this.work.splice(0, this.work.length - 60)
  }
  // gap: milliseconds since the last frame, busy: something else is going on that says nothing about the frames, calm: nobody is moving. True: the frames change their size
  step(gap, busy, calm) {
    if (this.fix) return false; if (this.clock) this.answers()
    if (gap > 200 && !busy && ++this.slow > 4 && this.size < SIZES.length - 1) { this.slow = 0; this.forget(12); this.size = SIZES.length - 1; return true } // one long frame is a hiccup. Five of them in a row: this is far too much for the chip
    if (gap <= 200) this.slow = 0; if (busy || gap > 200) { this.forget(12); return false } if (this.quiet > 0) { this.quiet--; this.work = []; return false }
    this.gaps.push(gap); if (this.gaps.length > 150) this.gaps.shift(); const { size, easy } = this; if (this.work.length ? this.work.length > 9 : this.gaps.length > 29) this.work.length ? this.byWork() : this.byRhythm(calm)
    if (size === this.size && easy === this.easy) return false; this.forget(8); return size !== this.size
  }
  byWork() {
    const ms = at(this.work, 0.5), { size } = this, load = (to, easy = this.easy) => (ms * cost(size, to)) / this.span(easy)
    if (load(size) > FULL) {
      const slow = !this.easy && this.screen < 16 && load(FAST) > FULL; if (slow) this.easy = true; const last = !this.easy && this.screen < 16 ? FAST : SIZES.length - 1; let to = slow ? 0 : size + 1; while (to < last && load(to) > 0.78) to++; this.size = Math.min(to, last)
    } else if (this.work.length > 44) {
      if (this.easy && load(FAST, false) < ROOM * 0.9) { this.easy = false; this.size = Math.max(size, FAST) } else if (size > 0 && load(size) < ROOM && load(size - 1) < 0.8 && at(this.work, 0.9) / this.span() < FULL) this.size--
    }
  }
  // for browsers that do not tell how long the chip works: too small a frame shows in nothing, too large a one in pictures that come late
  byRhythm(calm) {
    const { gaps, size } = this, beat = this.screen < 20 ? Math.min(this.beat, this.screen) : this.beat, most = Math.max(17.6, (Math.max(1, Math.floor(17 / beat)) + 0.4) * beat) /* 60 in a second, or as many as the screen shows */, late = gaps.slice(-30).filter((g) => g > most).length, now = performance.now()
    if (late > 3) { // this size is too much: it is not tried again for a while
      if (size === this.top && now < this.wary) this.wary = now + 60000; if (size < SIZES.length - 1) { this.size++; this.top = this.size; this.wary = now + 20000 }
      else if (calm && now > this.again) { this.again = now + (this.wait *= 2); this.idle = []; this.rest = 14; this.wary = 0 } // Smaller is not possible. Is it the screen that shows no more, for example a phone that saves its battery? A quarter of a second without drawing tells
    }
    else if (gaps.length > 140 && !late && size > 0 && (size > this.top || now > this.wary)) this.size--
  }
}
