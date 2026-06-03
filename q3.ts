const Order = {
    constructor (
    public orderId:Number,
    public customerName:String,
    public orderAmount:Number,
    ) {}
}

let o1 = new Order(1,"rushi", 100)
console.log(o1);