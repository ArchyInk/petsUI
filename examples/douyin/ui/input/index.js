Component({
  properties: {
    theme: String,
    reduced: Boolean,
    label: String,
    value: String,
    error: String,
    disabled: Boolean,
    maxlength: { type: Number, value: 40 },
  },
  data: { focused: false },
  observers: {
    disabled(off) {
      if (off && this.data.focused) this.setData({ focused: false })
    },
  },
  methods: {
    focus() {
      if (!this.data.disabled) {
        this.setData({ focused: true })
        this.triggerEvent('focus')
      }
    },
    blur(e) {
      this.setData({ focused: false })
      this.triggerEvent('blur', { value: e.detail.value })
    },
    edit(e) {
      if (!this.data.disabled)
        this.triggerEvent('change', { value: e.detail.value })
    },
    clear() {
      if (!this.data.disabled) this.triggerEvent('change', { value: '' })
    },
    confirm(e) {
      if (!this.data.disabled)
        this.triggerEvent('confirm', { value: e.detail.value })
    },
  },
})
