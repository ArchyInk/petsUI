Component({
  properties: {
    theme: String,
    reduced: Boolean,
    value: Number,
    max: { type: Number, value: 100 },
    label: String,
  },
  data: { percent: 0 },
  observers: {
    'value,max'(value, max) {
      this.setData({
        percent:
          max > 0
            ? Math.min(100, Math.max(0, Math.round((value / max) * 100)))
            : 0,
      })
    },
  },
})
