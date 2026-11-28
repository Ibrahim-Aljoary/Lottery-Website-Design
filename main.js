

function coco (){
var data=[
    document.getElementById("FirstName").value,
    document.getElementById("MiddleName").value,
    document.getElementById("LastName").value,
    document.getElementById("Gender").value,
    document.getElementById("Date").value,
    document.getElementById("City").value,
    document.getElementById("Country").value,
    document.getElementById("Countryeli2").value,
    document.getElementById("Address").value,
    document.getElementById("live").value,
    document.getElementById("Phone").value,
    document.getElementById("Email").value,
    document.getElementById("study").value,
    document.getElementById("State").value,
    document.getElementById("firstwife").value,
    document.getElementById("lastwife").value,
    document.getElementById("age").value,
    document.getElementById("Child1").value,
    document.getElementById("Child2").value,
    document.getElementById("Child3").value,
    
    ];
    var m= document.getElementById("email1").value;
    for(let h in data)
    {

        if(data[h]==""){
            if(data[0]==""||data[1]==""||data[6]==""||data[5]==""||data[19]==""||data[18]=="")
            continue;
            var kk =true;
            window.alert("Inter All Data");
            break;
        }
        else
        {
            if(h==13)
            if(data[13]=="Single"){kk=false; break;}
                kk=false;
        }
    }


    if(String(data[11])!=String(m)){
        window.alert("The Email Is Wrong!!");
    }
    else if(kk!=true){
    localStorage.setItem("data",JSON.stringify(data))
    window.location.href="index2.html";
    }
    kk=true;
}


function checkFirstName(){
    var CheckedBox = document.getElementById("checkFirstName");
    var TextBox = document.getElementById("FirstName");
    if(CheckedBox.checked){
        TextBox.disabled=true;
    }
    else{
        TextBox.disabled=false;
    }
}
function checkMiddleName(){
    var CheckedBox = document.getElementById("checkMiddleName");
    var TextBox = document.getElementById("MiddleName");
    if(CheckedBox.checked){
        TextBox.disabled=true;
    }
    else{
        TextBox.disabled=false;
    }
}
function checkCity(){
    var CheckedBox = document.getElementById("checkCity");
    var TextBox = document.getElementById("City");
    if(CheckedBox.checked){
        TextBox.disabled=true;
    }
    else{
        TextBox.disabled=false;
    }
}
function checkCountry(){
    var CheckedBox = document.getElementById("checkCountry");
    var TextBox = document.getElementById("Country");
    if(CheckedBox.checked){
        TextBox.disabled=true;
    }
    else{
        TextBox.disabled=false;
    }
}
function checkZip(){
    var CheckedBox = document.getElementById("checkZip");
    var TextBox = document.getElementById("txtZip");
    if(CheckedBox.checked){
        TextBox.disabled=true;
    }
    else{
        TextBox.disabled=false;
    }
    
}
function selectState(){
    let State = document.getElementById("State").value;
    
    switch (String(State)) {
        case "Married":
            document.getElementById("Wife").style.display="block";
            break;
        case "Single":
            document.getElementById("Wife").style.display="none";
            break;
        default:
            break;
    }
}

function showChildern(){
    var radioCheck =document.getElementById("yes");
    var childDiv = document.getElementById("child");
    if(radioCheck.checked)
    {
        childDiv.style.display="block";
    }
   
}
function hideChildern(){
    var radioCheck =document.getElementById("no");
    var childDiv = document.getElementById("child");
    if(radioCheck.checked)
    {
        childDiv.style.display="none";
    }
   
}
function selectChildern(){
    var selectChildern =document.getElementById("selectChildern").value;
    
        switch (Number(selectChildern)) {
            case 1:
                document.getElementById("Child1").style.display="block";
                document.getElementById("Child2").style.display="none";
                document.getElementById("Child3").style.display="none";
                break;
            case 2:
                document.getElementById("Child1").style.display="block";
                document.getElementById("Child2").style.display="block";
                document.getElementById("Child3").style.display="none";
                break;
            case 3:
                document.getElementById("Child3").style.display="block";
                document.getElementById("Child1").style.display="block";
                document.getElementById("Child2").style.display="block";
                break;
            default:
                break;
        }
    }

