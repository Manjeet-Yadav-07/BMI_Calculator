const form = document.querySelector('form')

form.addEventListener('submit', function (e){
    e.preventDefault();

    const height = parseFloat(document.querySelector('#height').value);
    const weight = parseFloat(document.querySelector('#weight').value);

    const result = document.querySelector('#result');

    if(height <= 0 || isNaN(height)){
        result.innerHTML = `Please give a valid height:`;
    }else if(weight <= 0 || isNaN(weight)){
        result.innerHTML = `Please give a valid weight:`;
    } else{
        const bmi = (weight / ((height*height)/10000)).toFixed(2)
        let message = "";
        if (bmi <= 18.6) {
            message = "You are underweight";
        } else if (bmi > 18.6 && bmi <= 24.9) {
            message = "Your weight is normal";
        } else {
            message = "You are overweight";
        }

        result.innerHTML = `<span>${bmi} - ${message}</span>`
        
           
    }

})