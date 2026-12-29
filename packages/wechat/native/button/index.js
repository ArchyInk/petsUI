Component({
  properties: {
    theme: String,
    reduced: Boolean,
    variant: { type: String, value: 'default' },
    loading: Boolean,
    success: Boolean,
    disabled: Boolean,
    paw: Boolean,
  },
  data: { waves: [] },
  lifetimes: {
    detached() {
      this.waveId = -1
    },
  },
  methods: {
    press(e) {
      if (this.data.disabled || this.data.loading) return
      // The event must not wait for the asynchronous selector query.
      if (!this.data.reduced && this.createSelectorQuery) {
        const touch = e?.changedTouches?.[0]
        const id = (this.waveId = (this.waveId || 0) + 1)
        this.createSelectorQuery()
          .select('.btn')
          .boundingClientRect((rect) => {
            if (
              !rect ||
              id !== this.waveId ||
              this.data.reduced ||
              this.data.disabled
            )
              return
            const { width: w, height: h } = rect
            const x = Number.isFinite(touch?.clientX)
              ? Math.max(0, Math.min(w, touch.clientX - rect.left))
              : w / 2
            const y = Number.isFinite(touch?.clientY)
              ? Math.max(0, Math.min(h, touch.clientY - rect.top))
              : h / 2
            const radius = Math.ceil(
              Math.hypot(Math.max(x, w - x), Math.max(y, h - y)),
            )
            this.setData({
              waves: [{ id, x: x - radius, y: y - radius, size: radius * 2 }],
            })
          })
          .exec()
      }
      this.triggerEvent('press')
    },
  },
})
