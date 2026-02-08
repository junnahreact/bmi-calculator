let height = document.querySelector(".height")
let weight = document.querySelector(".weight")
let button = document.querySelector(".bmi button")
let result = document.querySelector(".bmi .result")
let underweight = document.querySelector(".bmi .underweight")
let healthy = document.querySelector(".bmi .healthy")
let overweight = document.querySelector(".bmi .overweight")
let obese = document.querySelector(".bmi .obese")
let mage = document.querySelector(".bmi .mage")
let error = document.querySelector(".bmi .error")


button.addEventListener("click", function(){
    if(height.value == "" && weight.value == ""){
        error.innerHTML = "Enter your height & weight"
  }else{
      //weight (lb) ÷ height2 (inches) * 703
      let bmi = (weight.value * 2.205) / (height.value * height.value) * 703

      //result.innerHTML = `Result: ${bmi.toFixed(2)}`
      
      if (bmi<18.5) {
        underweight.innerHTML = `Result: ${bmi.toFixed(2)}`
        mage.innerHTML = `Message: Underweight`
        healthy.innerHTML = ""
        overweight.innerHTML = ""
        obese.innerHTML =""
      } else{
        if (18.5 <= bmi && bmi <= 24.9) {
            underweight.innerHTML = ""
            healthy.innerHTML = `Result: ${bmi.toFixed(2)}`
            overweight.innerHTML = ""
            obese.innerHTML =""
            mage.innerHTML = `Message: Healthy weight`
          } else{
            if (25 <= bmi && bmi <= 29.9) {
                underweight.innerHTML = ""
                healthy.innerHTML =""
                overweight.innerHTML = `Result: ${bmi.toFixed(2)}`
                obese.innerHTML =""
                mage.innerHTML = `Message: Overweight`
              } else{
                underweight.innerHTML = ""
                healthy.innerHTML =""
                overweight.innerHTML = ""
                obese.innerHTML = `Result: ${bmi.toFixed(2)}`
                mage.innerHTML = `Message: Obese`
              }
          }
      }        
      }  
});