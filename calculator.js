const btns=document.querySelectorAll(".bns");
const result=document.querySelector('#display');

btns.forEach((ele)=>{
        ele.addEventListener("click",(event)=>{
            console.log(event.target.textContent);
            
             
           
            if(event.target.textContent=='='){
                result.value=eval(result.value)
            }else  if(event.target.textContent=='AC'){
                result.value = ''
            }
            else{
                result.value+=ele.innerText;

            }
});
});



