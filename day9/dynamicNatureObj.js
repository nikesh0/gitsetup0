let obj={
    name:"student",
    course:"FSD",
    accountBalance:10000,
    get balance(){
        console.log(this.accountBalance);

    },
    set  updateBalance(value){
        this.accountBalance=value;

    }


}
obj.updateBalance=50000
obj.balance


console.log(obj.name)
obj.name="new student";
console.log(obj.name)