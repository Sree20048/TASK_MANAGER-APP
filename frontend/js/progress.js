function updateProgress(list){
    let total = list.length;
    let done = list.filter(t=>t.completed).length;

    let percent = total ? (done/total)*100 : 0;

    document.getElementById("bar").style.width = percent+"%";
}