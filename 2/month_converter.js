function monthConverter(){
    const months = [
        'January','February','March','April','May','June','Jully','August','September','October','November','December'
    ];

    return function(num) {
        if(isNaN(num) || num < 1 || num > 12 ){
            return 'Bad Number';
        }
        num = Math.floor(num);
        return months[num -1];
    };
}

const GetMonth = monthConverter();
console.log(GetMonth(5));
