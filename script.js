for (let contador = 1; contador <= 30; contador++) {

    if (contador % 3 === 0 && contador % 5 === 0) {
        console.log("FizzBuzz");
    } else if (contador % 3 === 0) {
        console.log("Fizz");
    }
    else if (contador % 5 === 0) {
        console.log("Buzz");
    }
    else {
        console.log(contador);
    }
}
