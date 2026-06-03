const SupportExecutive = {
    constructor(
        public name : String,
        public department : String,
        public empid : Number,
        public experience : String,
    ){}

 displayInfo() {
    console.log(this.name , this.department , this.empid , this.experience)
 }

}