Component({
  properties: {
    theme: String,
    reduced: Boolean,
    value: String,
    disabled: Boolean,
  },
  data: {
    cells: Array.from({ length: 6 }, (_, i) => ({ id: i + '-', digit: '' })),
    focused: false,
  },
  observers: {
    value(s) {
      this.setData({
        cells: Array.from({ length: 6 }, (_, i) => ({
          id: i + '-' + (s[i] || ''),
          digit: s[i] || '',
        })),
      })
    },
  },
  methods: {
    focus() {
      this.setData({ focused: true })
    },
    blur() {
      this.setData({ focused: false })
    },
    input(e) {
      const value = e.detail.value.replace(/[^0-9]/g, '').slice(0, 6)
      this.triggerEvent('change', { value })
      return value
    },
  },
})
