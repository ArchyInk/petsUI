// Keep the mask mounted through exit. A fast reopen cancels the old dismissal.
module.exports = {
  data: { mounted: false },
  observers: {
    'open,reduced'(open, reduced) {
      clearTimeout(this.leave)
      if (open || reduced) {
        this.setData({ mounted: open })
        return
      }
      if (this.data.mounted)
        this.leave = setTimeout(() => this.setData({ mounted: false }), 200)
    },
  },
  lifetimes: {
    detached() {
      clearTimeout(this.leave)
    },
  },
  methods: {
    swallow() {},
    dismiss() {
      if (this.data.open) this.triggerEvent('close')
    },
    accept() {
      if (this.data.open) this.triggerEvent('confirm')
    },
  },
}
