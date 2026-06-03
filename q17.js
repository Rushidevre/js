function placeOrder(){
    throw new Error ("unavilability")
}

function orderFood(){
    placeOrder();
}

try {
    orderFood();
} catch (error) {
    console.log(error.message);
}