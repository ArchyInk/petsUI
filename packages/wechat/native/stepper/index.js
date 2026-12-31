Component({
  properties: {
    theme: String,
    value: {
      type: Number,
      value: 1,
      observer(value, previous) {
        this.setData({ direction: value > previous ? 'up' : 'downward' })
      },
    },
    min: { type: Number, value: 1 },
    max: { type: Number, value: 99 },
    disabled: Boolean,
    reduced: Boolean,
  },
  methods: {
    step(e) {
      const { value, min, max, disabled } = this.data
      const delta = Number(e.currentTarget.dataset.delta)
      if (disabled || (delta !== 1 && delta !== -1)) return
      if (delta === 1 ? value >= max : value <= min) return
      this.triggerEvent('change', { value: value + delta, delta })
    },
  },
})
