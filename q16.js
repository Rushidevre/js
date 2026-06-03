try {
    let address = " ";

    if (address === " "){
        throw new Error ("delivery address missing");

    }
} catch (err) {
    console.log(err.message);
    
}