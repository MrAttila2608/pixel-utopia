function copyIP(){const ip=document.getElementById("serverIp").innerText;navigator.clipboard.writeText(ip).then(()=>{document.getElementById("copyHint").innerText="Server-IP wurde kopiert!";});}
