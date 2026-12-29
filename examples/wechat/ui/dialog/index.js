Component({
  properties: {
    theme: String,
    reduced: Boolean,
    open: Boolean,
    title: String,
    confirmText: { type: String, value: '确定' },
    cancelText: { type: String, value: '取消' },
  },
  ...require('../overlay'),
})
