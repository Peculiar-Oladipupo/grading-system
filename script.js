function checksec(){
    let userInput = document.getElementById('inputsec').value
    let displayArea = document.getElementById('display')
    
    if (userInput == ''){
        alert('Input is Empty')
        return 
    }
    
    userInput = Number(userInput)

    if(userInput <0 || userInput >100){
        displayArea.innerHTML = `<p>Invalid Score</p>` 
        return
    }

    if(userInput >= 70){
        displayArea.innerHTML = `<p>Grade A</p>`
    }else if(userInput>=60 && userInput<=69){
        displayArea.innerHTML = `<p>Grade B</p>`  
    }else if(userInput>=50 && userInput<=59){
        displayArea.innerHTML = `<p>Grade C</p>` 
    }else if(userInput>=45 && userInput<=49){
        displayArea.innerHTML = `<p>Grade D</p>` 
    }else if (userInput>=40 && userInput<=44){
        displayArea.innerHTML = `<p>Grade E</p>` 
    }else if(userInput>=0 && userInput<=39){
        displayArea.innerHTML = `<p>Grade F</p>` 
    }
}


function checkpoly(){
    let userInput = document.getElementById('inputpoly').value
    let displayArea = document.getElementById('displaypoly')

        if (userInput == ''){
        alert('Input is Empty')
        return
    }
    
    userInput = Number(userInput)

    if(userInput <0.00 || userInput >4.00){
        displayArea.innerHTML = `<p>Invalid Score</p>` 
        return
    }

    if(userInput>=3.50){
        displayArea.innerHTML = `<p>Grade: Distinction</p>` 
    }else if (userInput>=3.00 && userInput<=3.49){
        displayArea.innerHTML = `<p>Grade: Upper Credit</p>`
    }else if (userInput>=2.50 && userInput<=2.99){
        displayArea.innerHTML = `<p>Grade: Lower Credit</p>`
    }else if (userInput>=2.00 && userInput<=2.49){
        displayArea.innerHTML = `<p>Grade: Pass</p>`
    }else if (userInput>=0.00 && userInput<=1.99){
        displayArea.innerHTML = `<p>Grade: Fail</p>`
    }
}


function checkuni(){
    let userInput = document.getElementById('inputuni').value
    let displayArea = document.getElementById('displayuni')

        if (userInput == ''){
        alert('Input is Empty')
        return
    }
    
    userInput = Number(userInput)

    if(userInput <0.00 || userInput >5.00){
        displayArea.innerHTML = `<p>Invalid Score</p>` 
        return
    }

    if(userInput>=4.50){
        displayArea.innerHTML = `<p>Grade: First Class</p>` 
    }else if (userInput>=3.50 && userInput<=4.49){
        displayArea.innerHTML = `<p>Grade: Second Class Upper</p>`
    }else if (userInput>=2.40 && userInput<=3.49){
        displayArea.innerHTML = `<p>Grade: Second Class Lower</p>`
    }else if (userInput>=1.50 && userInput<=2.39){
        displayArea.innerHTML = `<p>Grade: Third Class</p>`
    }else if (userInput>=1.00 && userInput<=1.49){
        displayArea.innerHTML = `<p>Grade: Pass</p>`
    }else{
        displayArea.innerHTML = `<p>Fail</p>` 
    }
}