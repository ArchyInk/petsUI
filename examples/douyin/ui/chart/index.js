Component({
    properties: {
        theme: String,
        reduced: Boolean,
        values: Array,
        labels: Array,
        label: String,
    },
    data: { columns: [], active: -1 },
    methods: {
        select(e) {
            const index = Number(e.currentTarget.dataset.index);
            if (!this.data.columns[index])
                return;
            const active = this.data.active === index ? -1 : index;
            this.setData({ active });
            this.triggerEvent('select', {
                index: active,
                item: this.data.columns[active] || null,
            });
        },
    },
    observers: {
        'values,labels'(values, labels) {
            const nums = (values || []).map((x) => Number.isFinite(+x) ? Math.max(0, +x) : 0);
            const max = nums.reduce((a, b) => Math.max(a, b), 1);
            this.setData({
                active: -1,
                columns: nums.map((value, i) => {
                    var _a;
                    return ({
                        id: i + '-' + value,
                        value,
                        height: Math.round((value / max) * 152),
                        label: (_a = (labels || [])[i]) !== null && _a !== void 0 ? _a : i + 1,
                    });
                }),
            });
        },
    },
});
