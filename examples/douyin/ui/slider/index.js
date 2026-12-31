const colors = {
  "honey": "#ffbd55",
  "mint": "#78d7ae",
  "peach": "#ff9c92",
  "sea": "#89cbf6",
  "berry": "#d2adff"
}
function position(value, min, max) {
  return max > min
    ? Math.max(0, Math.min(100, (100 * (value - min)) / (max - min)))
    : 0
}
Component({
  properties: {
    theme: String,
    reduced: Boolean,
    value: Number,
    min: Number,
    max: { type: Number, value: 100 },
    step: { type: Number, value: 1 },
    disabled: Boolean,
    color: String,
    label: String,
  },
  data: { activeColor: colors.honey, moving: false, shown: 0, percent: 0 },
  observers: {
    'theme,color'(theme, color) {
      this.setData({ activeColor: color || colors[theme] || colors.honey })
    },
    'value,min,max,disabled'(value, min, max, disabled) {
      this.setData({
        shown: value,
        percent: position(value, min, max),
        moving: this.data.moving && !disabled,
      })
    },
  },
  methods: {
    drag(e) {
      const { disabled, min, max, shown, moving } = this.data
      const value = e.detail.value
      if (disabled || (moving && shown === value)) return
      if (!moving) this.triggerEvent('start')
      this.setData({
        moving: true,
        shown: value,
        percent: position(value, min, max),
      })
    },
    cancel() {
      this.setData({
        moving: false,
        shown: this.data.value,
        percent: position(this.data.value, this.data.min, this.data.max),
      })
    },
    commit(e) {
      if (this.data.disabled) return
      this.setData({
        moving: false,
        shown: e.detail.value,
        percent: position(e.detail.value, this.data.min, this.data.max),
      })
      this.triggerEvent('change', { value: e.detail.value })
    },
  },
})
