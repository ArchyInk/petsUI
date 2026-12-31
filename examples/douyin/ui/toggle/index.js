Component({
  properties: {
    theme: String,
    reduced: Boolean,
    checked: Boolean,
    disabled: Boolean,
    label: String,
  },
  methods: {
    flip() {
      if (!this.data.disabled)
        this.triggerEvent('change', { value: !this.data.checked })
    },
  },
})
