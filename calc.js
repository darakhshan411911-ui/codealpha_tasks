console.log("hello");
let expression="";
const buttons=document.querySelectorAll("button");
const displayExpression=document.getElementById("expressions");
const displayResult=document.getElementById("result");

buttons.forEach(button =>{
    button.addEventListener("click",()=>{
        
        const value=button.innerText;
        // ac
        if(value==="AC"){
            expression="";
            displayExpression.innerText="";
            displayResult.innerText="0";
            return;
        }

        //DEL
        if(value==="DEL"){
           expression=expression.slice(0,-1); 
           displayExpression.innerText=expression || "0";
           try{
            let exp=expression.replaceAll("^","**");
            displayResult.innerText=expression?eval(exp) :"";
           }
           catch{
            displayResult.innerText="";
           }

           return;
        }

        // =
        if(value==="="){
            if(expression==="") return;
            try{
                let exp=expression.replaceAll("^","**");
                let result=eval(exp);
                if(!isFinite(result)){
                    displayExpression.innerText="Cannot divide by 0";
                    expression="";
                    return;
                }
                displayExpression.innerText=result;
                displayResult.innerText="";
                expression="";
                
            }
            catch{
                displayExpression.innerText="Error";
                expression="";
            }
            return;
        }
        
        expression+=button.innerText;
        displayExpression.innerText=expression;

        try{
            let exp=expression.replaceAll("^","**");
            displayResult.innerText=eval(exp);
        }
        catch{
            displayResult.innerText="";
        }
        
    });

   
});

// keyboard support
document.addEventListener("keydown",(event)=>{
    const key=event.key;
    if("0123456789+-*/%^.".includes(key)){
        expression+=key;
        displayExpression.innerText=expression;
        try{
            let exp=expression.replaceAll("^","**");
            displayResult.innerText=eval(exp);
        }
        catch{
            displayResult.innerText="";
        }
    }

    // backspace support
    if(key==="Backspace"){
        expression=expression.slice(0,-1);
        displayExpression.innerText=expression ||"0";
        try{
            let exp=expression.replaceAll("^","**");
            displayResult.innerText=expression?eval(exp):"";
        }
        catch{
            displayResult.innerText="";
        }

        return;
    }

    // enter support 

      if(key==="Enter"){
            if(expression==="") return;
            try{
                let exp=expression.replaceAll("^","**");
                let result=eval(exp);
                if(!isFinite(result)){
                    displayExpression.innerText="Cannot divide by 0";
                    expression="";
                    return;
                }
                displayExpression.innerText=result;
                displayResult.innerText="";
                expression="";
                
            }
            catch{
                displayExpression.innerText="Error";
                expression="";
            }
            return;
        }

    // delete key support
      if(key==="Delete"){
            expression="";
            displayExpression.innerText="";
            displayResult.innerText="0";
            return;
        }  

      
})



