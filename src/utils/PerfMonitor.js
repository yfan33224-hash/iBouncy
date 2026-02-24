class PerfMonitor {
    constructor() {
        this.frames = [];
        this.lastTime = 0;
        this.smoothingFactor = 0.9;
    }

    addFrame(time) {
        if (this.frames.length > 100) this.frames.shift(); // Keep the last 100 frames
        this.frames.push(time);
    }

    getSmoothedFPS() {
        const fpsSum = this.frames.reduce((a, b) => a + b, 0);
        return this.frames.length ? this.frames.length / (fpsSum / 1000) : 0;
    }

    static getVisibility() {
        return document.hidden;
    }
}

export default PerfMonitor;