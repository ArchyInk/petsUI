Component({
  properties: {
    theme: String,
    reduced: Boolean,
    items: Array,
    value: Number,
    disabled: Boolean,
  },
  methods: {
    select(e) {
      const value = Number(e.currentTarget.dataset.index)
      if (
        !this.data.disabled &&
        value !== this.data.value &&
        Number.isInteger(value) &&
        value >= 0 &&
        value < this.data.items.length
      )
        this.triggerEvent('change', { value, item: this.data.items[value] })
    },
  },
})
