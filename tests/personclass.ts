class Person1 {  // class

    name : String
    contactNumber :String

constructor(name:String,contactNumber:String){ // parameterized constructor
    this.name =name;
    this.contactNumber = contactNumber;
}

printDetail(){
    console.log('name',this.name);
     console.log('contactNumber',this.contactNumber);
}
}

const p1 = new Person1('Athira','374567883');
console.log(p1)
p1.printDetail();

