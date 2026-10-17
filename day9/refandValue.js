let fridge={
    coldDrink:"1L",
    snacks:"chips"
}
// refrence type : obj , arrays
// shallow copy
let refrigerator=fridge;
refrigerator.coldDrink="0.5L"
console.log(fridge)

// value type : primitive
let money=1000;
let copyMoney = money;
copyMoney=500
console.log(money)

