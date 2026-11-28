var data =localStorage.getItem("data");
data= JSON.parse(data);

document.getElementById("PFullName").innerHTML='Name: '+`${data[0]} ${data[1]} ${data[2]}`;
document.getElementById("Gender").innerHTML=data[3];
document.getElementById("Date").innerHTML=data[4];
document.getElementById("Born").innerHTML=data[5];
document.getElementById("Country").innerHTML=data[6];
document.getElementById("Countryeli").innerHTML=data[7];
document.getElementById("Address").innerHTML=data[8];
document.getElementById("live").innerHTML=data[9];
document.getElementById("Phone").innerHTML=data[10];
document.getElementById("Email").innerHTML=data[11];
document.getElementById("study").innerHTML=data[12];
document.getElementById("State").innerHTML=`${data[13]} ${data[14]} ${data[15]} ${data[16]} ${data[17]} ${data[18]} ${data[19]}`;
