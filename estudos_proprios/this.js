const x = {
    prop: 100,
    f: function () {
        return this.prop;
    }
};


console.log(x.f());