let username = "Admin"
let password = "1241"


let result = username =="Admin" && password == "1241" ? "login succesfully" : "invalid data"

document.write(result);

document.write("<br>")

document.write("<h1>loop Table</h1>")

let ali_Table = parseInt(prompt("Enter The Number"));

for(let i = 1 ;  i<=10 ; i++){
document.write("<br>");
document.write("<br>")

 document.write("<tr><td>"+ali_Table+"</td><td>*</td><td>"+i+"</td><td>=</td><td>"+i*ali_Table+"</td></tr>")
}
document.write("</table>")