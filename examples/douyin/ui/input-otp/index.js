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
    disabled(off) {
      if (off && this.data.focused) this.setData({ focused: false })
    },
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
      if (this.data.disabled) return
      this.setData({ focused: true })
    },
    blur() {
      this.setData({ focused: false })
    },
    input(e) {
      if (this.data.disabled) return this.data.value
      const value = e.detail.value.replace(/[^0-9]/g, '').slice(0, 6)
      this.triggerEvent('change', { value })
      return value
    },
  },
})
