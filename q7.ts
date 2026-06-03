const Restaurant = {
    constructor(
        public restrauntName : String,
        public location : String,
        public ratings : Number,
    ){}
}
let r1 =new Restaurant("BIBS" , "BOR" , 5);
console.log(r1)
