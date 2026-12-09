async function copyCode(){
    const code=document.getElementById("invite_code_copy").textContent;
    const btn=document.getElementById("copy_btn")
    try{
        await navigator.clipboard.writeText(code);
        btn.innerHTML='✓ コピー';
        setTimeout(()=>{
            btn.innerHTML='<i class="fa-solid fa-copy"></i> コピー';
        },2000);
    } catch(error){
        alert("コピーに失敗しました");
    }
}

function openDialog(){
    document.getElementById("leave_dialog").showModal();
}

function closeDialog(){
    document.getElementById("leave_dialog").close();
}