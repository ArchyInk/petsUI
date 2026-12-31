Component({
  properties: { theme: String, reduced: Boolean, open: Boolean, title: String },
  data: { mounted: false, height: '0px', animate: false },
  observers: {
    'open,reduced'(open, reduced) {
      const id = (this.generation = (this.generation || 0) + 1)
      clearTimeout(this.finish)
      if (reduced) {
        this.setData({
          mounted: open,
          height: open ? 'auto' : '0px',
          animate: false,
        })
        return
      }
      if (!open && !this.data.mounted) return
      // Measure slotted content only during the transition. Leave open panels on
      // auto height so asynchronous changes inside the slot do not get clipped.
      this.setData({ mounted: true }, () => {
        if (this.generation !== id) return
        this.createSelectorQuery()
          .select('.content')
          .boundingClientRect((rect) => {
            if (this.generation !== id) return
            if (!rect || !rect.height) {
              this.setData({
                mounted: open,
                height: open ? 'auto' : '0px',
                animate: false,
              })
              return
            }
            const full = rect.height + 'px'
            const run = () => {
              if (id !== this.generation) return
              this.setData({ height: open ? full : '0px', animate: true })
              this.finish = setTimeout(() => {
                if (id === this.generation)
                  this.setData({
                    mounted: open,
                    height: open ? 'auto' : '0px',
                    animate: false,
                  })
              }, 310)
            }
            if (this.data.height === 'auto')
              this.setData({ height: full, animate: false }, run)
            else run()
          })
          .exec()
      })
    },
  },
  lifetimes: {
    detached() {
      this.generation = -1
      clearTimeout(this.finish)
    },
  },
  methods: {
    flip() {
      this.triggerEvent('change', { value: !this.data.open })
    },
  },
})
