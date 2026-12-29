"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const shared_1 = require("./shared");
const palettes = Object.entries(shared_1.themes).map(([key, t]) => ({
    key,
    name: t.name,
    color: t.primary,
}));
const { initial, sequence, tabs, options, days, series } = shared_1.demo;
// Isolate the demo timeline when two instances of this page are on the navigation stack.
const playback = new WeakMap();
function clear(page) {
    var _a;
    (_a = playback.get(page)) === null || _a === void 0 ? void 0 : _a.forEach((id) => clearTimeout(id));
    playback.delete(page);
}
Page({
    data: {
        ...initial,
        toastDuration: shared_1.timing.toast,
        palettes,
        palette: palettes[0],
        reduced: false,
        playing: false,
        tabs,
        options,
        days,
        series,
    },
    choose(e) {
        const palette = palettes[e.currentTarget.dataset.index];
        if (palette)
            this.setData({ palette });
    },
    enable(e) {
        this.stop();
        this.setData({ reduced: !e.detail.value });
    },
    stop() {
        clear(this);
        if (this.data.playing || this.data.status !== 'idle')
            this.setData({ playing: false, status: 'idle' });
    },
    onHide() {
        this.stop();
    },
    onUnload() {
        clear(this);
    },
    reset() {
        this.stop();
        this.setData(initial);
    },
    play() {
        if (this.data.playing) {
            this.stop();
            return;
        }
        if (this.data.reduced)
            return;
        this.stop();
        this.setData({ ...initial, playing: true });
        playback.set(this, sequence.map((state, i) => setTimeout(() => {
            this.setData(state);
            if (i === sequence.length - 1)
                this.stop();
        }, shared_1.demo.start + i * shared_1.demo.interval)));
    },
    save() {
        this.stop();
        this.setData({ status: 'loading' });
        playback.set(this, [
            setTimeout(() => this.setData({ status: 'success' }), shared_1.demo.save),
            setTimeout(() => this.setData({ status: 'idle' }), shared_1.demo.reset),
        ]);
    },
    like(e) {
        this.stop();
        this.setData({ liked: e.detail.value });
    },
    check(e) {
        this.stop();
        this.setData({ done: e.detail.value });
    },
    remind(e) {
        this.stop();
        this.setData({ remind: e.detail.value });
    },
    period(e) {
        this.stop();
        this.setData({ tab: e.detail.value });
    },
    count(e) {
        this.stop();
        this.setData({ quantity: e.detail.value });
    },
    slide(e) {
        this.stop();
        this.setData({ grams: e.detail.value });
    },
    collect() {
        this.stop();
        this.setData({ score: this.data.score === 100 ? 0 : this.data.score + 25 });
    },
    expand(e) {
        this.stop();
        this.setData({ expanded: e.detail.value });
    },
    code(e) {
        this.stop();
        this.setData({ code: e.detail.value });
    },
    name(e) {
        this.stop();
        this.setData({ nickname: e.detail.value, error: '' });
    },
    validate() {
        this.stop();
        this.setData({
            error: this.data.nickname.trim().length < 2 ? '昵称至少需要两个字' : '',
        });
    },
    dialog() {
        this.stop();
        this.setData({ panel: 'dialog' });
    },
    drawer() {
        this.stop();
        this.setData({ panel: 'drawer' });
    },
    select(e) {
        this.stop();
        this.setData({ choice: e.detail.value });
    },
    close() {
        this.setData({ panel: '' });
    },
    confirm() {
        var _a;
        this.close();
        (_a = this.selectComponent('#feedback')) === null || _a === void 0 ? void 0 : _a.show();
    },
});
