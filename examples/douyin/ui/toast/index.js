Component({
  properties: {
    theme: String,
    reduced: Boolean,
    message: String,
    duration: { type: Number, value: 1800 },
  },
  data: { visible: false, leaving: false, serial: 0 },
  lifetimes: {
    detached() {
      clearTimeout(this.exit)
      clearTimeout(this.timer)
    },
  },
  methods: {
    show() {
      clearTimeout(this.exit)
      clearTimeout(this.timer)
      const duration = Math.max(0, this.data.duration)
      this.setData({
        visible: true,
        leaving: false,
        serial: this.data.serial + 1,
      })
      if (!this.data.reduced && duration > 360) {
        this.exit = setTimeout(
          () => this.setData({ leaving: true }),
          duration - 190,
        )
      }
      this.timer = setTimeout(
        () => this.setData({ visible: false, leaving: false }),
        duration,
      )
    },
  },
})
