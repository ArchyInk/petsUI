Component({
  properties: {
    theme: String,
    reduced: Boolean,
    name: { type: String, value: 'paw' },
    size: { type: Number, value: 24 },
    variant: { type: String, value: 'standard' },
    mono: Boolean,
    animated: Boolean,
    label: String,
  },
  data: { src: 'data:image/svg+xml;base64,' + require('./drawings').paw[0] },
  observers: {
    'name,variant,mono'(name, variant, mono) {
      const drawings = require('./drawings')
      const icons = Object.prototype.hasOwnProperty.call(drawings, name)
        ? drawings[name]
        : drawings.paw
      const offset = variant === 'solid' ? 4 : variant === 'thin' ? 2 : 0
      this.setData({
        src: 'data:image/svg+xml;base64,' + icons[offset + Number(!!mono)],
      })
    },
  },
})
