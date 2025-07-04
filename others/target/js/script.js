function showMsg(name, status, callback){
    if(callback && typeof callback === 'function'){
        callback();
    } else {
        console.log(`Hello ${name}, you status is ${status}`);
    }
}

showMsg("John", "Admin", () => {
    console.log(`Hello message not supported.`);
})