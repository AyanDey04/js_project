const form = document.querySelector("form")
form.addEventListener('submit',(e)=>{
   e.preventDefault();
   const height = parseInt(document.querySelector('#height').value)
   const weight = parseInt(document.querySelector('#weight').value)
   const result = document.querySelector('#results')
   if(height === "" || height < 0 ||isNaN(height)){
     result.innerHTML = `please enter valid height ${height}`
   }
   else if(weight === "" || weight < 0 ||isNaN(weight)){
    result.innerHTML = `please enter valid weight ${weigth}`
   }
//    else if(height === "" || height < 0 ||isNaN(height) && weight === "" || weight < 0 ||isNaN(weight)){
//     result.innerHTML = 'please enter valid height and weight'
//    }
   else{
       const bmi =(weight/((height * height)/10000)).toFixed(2);
       if(bmi < 18.6){
           result.innerHTML=`<span>${bmi} You are under weight</span>`;
       }else if(bmi > 18.6 && bmi < 24.9){
           result.innerHTML=`<span>${bmi} Super your weight is ok</span>`;
       }else{
         result.innerHTML=`<span>${bmi} You are over weight</span>`; 
       }
   }
   


});