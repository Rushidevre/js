function getOrderInfo<T>(info:T):T{
    return info;
}

console.log(getOrderInfo<number>(500));
console.log(getOrderInfo<String>("Laptop"));