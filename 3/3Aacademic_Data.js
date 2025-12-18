function Student(usn, subCode, subName){
    let cieMarks = 0;
    let seeMarks = 0;

    return {
        setMarks : function (cie, see){
            cieMarks = cie;
            seeMarks = see;
        },
        getTotal : function(){
            return cieMarks + seeMarks;
        },
        display : function(){
            console.log("USN:", usn);
            console.log("subject:", subCode,subName);
            console.log("total Marks: ", this.getTotal());
        }
    };
}
const s1 = Student("sdfsdf","sfs","js");
s1.setMarks(40,55);
s1.display();