function convert(){

    let temp = document.getElementById("temp").value;
    let type = document.getElementById("type").value;
    let answer;

    if(temp==""){
        document.getElementById("result").innerHTML="Enter Temperature";
        return;
    }

    if(type=="c"){
        answer = (temp * 9/5) + 32;
        document.getElementById("result").innerHTML =
        answer.toFixed(2) + " °F";
    }

    else{
        answer = (temp - 32) * 5/9;
        document.getElementById("result").innerHTML =
        answer.toFixed(2) + " °C";
    }

} 