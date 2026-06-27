function toResult() 
{
    let mass = document.getElementById("size").value;
    let mils = document.getElementById("Mils").value;

    if(mass === "" || mils === ""){

        return document.getElementById("reSult").innerHTML = "<ins>กรุณากรอกข้อความให้ครบด้วยไอ้หำน้อย</ins>"
    }

    allsum = mass * 1000 / mils
    return document.getElementById("reSult").innerHTML = allsum.toFixed(2) + "" + " เมตร"


    
    

}




