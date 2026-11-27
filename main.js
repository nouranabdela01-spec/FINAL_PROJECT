const pass_mark=50;
const min_attendance=75;
class Student {
    #grades;
    #attendance;
    constructor( name, grades, attendance) {
        this.name = name;
        this.grades = grades;
        this.attendance = attendance;
    }
    set grades(value) {
        if (!value || value.length !== 3) {
            throw new Error("يجب إدخال درجات المواد الثلاث");
        }
        for (let i = 0; i < value.length; i++) {
            if (value[i] === "" || value[i] < 0 || value[i] > 100) {
                throw new Error("خطا يجب ادخال درجه صحيحه تتراوح مابين 0 الى 100");
            }
        }
        this.#grades = value;
    }
    get grades() {
        return this.#grades;
    }
    set attendance(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("نسبة الحضور يجب أن تكون بين 0 و 100");
        }
        this.#attendance = value;
    }
    get attendance() {
        return this.#attendance;
    }
    get_avg() {
        const totalgrades = this.#grades.reduce((sum, s) => sum + s, 0);
        let average = 0;
        if (this.#grades.length > 0) {
            average = totalgrades / this.#grades.length;
        }
        return average;
    }
    getgrade(average) {
        if (average >= 90)
            return "A";
        else if (average >= 85)
            return "B";
        else if (average >= 75)
            return "C";
        else if (average >= 60)
            return "D";
        else if (average >= 50)
            return "E";
        else
            return "F";
    }
    getResult() {
        if (this.get_avg() >= pass_mark && this.#attendance >= min_attendance) {
            return "PASS(ناجح)";
        }else {
            return "NEED REVIEW (يحتاج مراجعه)";
        }
    }
}
const studentsList=[]; 
const name=document.getElementById("studentname");
const rawg1=document.getElementById("grade1");
const rawg2=document.getElementById("grade2");
const rawg3=document.getElementById("grade3");
const rawatt=document.getElementById("attendance");
const addbtn=document.getElementById("add_student");
const gracebtn=document.getElementById("grace_button");
const errorbox=document.getElementById("error_box");
const list_stud=document.getElementById("list_student_box");
const result=document.getElementById("result_box");
addbtn.onclick=function () {
    try{
        if (rawg1.value === "" || rawg2.value === "" || rawg3.value === "" || rawatt.value === "" || name.value === "") {
            throw new Error("من فضلك املأ جميع الحقول");
        }
        const inputname=name.value;
        const G1=Number(rawg1.value);
        const G2=Number(rawg2.value);
        const G3=Number(rawg3.value);
        const ATT=Number(rawatt.value);
        const s=new Student(inputname,[G1,G2,G3],ATT);
        studentsList.push(s);
        list_stud.innerHTML += `
    <hr>
    اسم الطالب: ${s.name}<br>
    الدرجات: ${s.grades.join(" - ")}<br>
    نسبة الحضور: ${s.attendance}%<br>
    المتوسط: ${s.get_avg()}<br>
    التقدير: ${s.getgrade(s.get_avg())}<br>
    الحالة: ${s.getResult()}<br>
`;
        list_stud.style.display="block";
        errorbox.innerHTML = "";
        errorbox.style.display = "none";
        name.value="";
        rawg1.value="";
        rawg2.value="";
        rawg3.value="";
        rawatt.value="";
    }catch(error){
        errorbox.innerHTML=`${error.message}`;
        errorbox.style.display="block"; 
        
    }
};

gracebtn.onclick = function () {
    // 1- تحديد الطلاب الذين متوسطهم من 40 إلى 49
    const Struggling_student = studentsList.filter(function(student) {
        return student.get_avg() >= 40 && student.get_avg() <= 49;
    });
    // 2- إضافة 5 درجات إلى متوسط كل طالب مستحق للرأفة
    const mercyStudents = Struggling_student.map(function(student) {
        return {
            name: student.name,
            oldAvg: student.get_avg(),
            newAvg: student.get_avg() + 5
        };
    });
    // 3- حساب مجموع المتوسطات بعد إضافة درجات الرأفة
    const total = mercyStudents.reduce(function(sum, student) {
        return sum + student.newAvg;
    }, 0);
    // 4- حساب المتوسط العام
    let finalAvg = 0;
    if (mercyStudents.length > 0) {
        finalAvg = total / mercyStudents.length;
    }
    // 5- عرض التقرير النهائي
    if (mercyStudents.length === 0) {
        result.innerHTML = `
            <h3>تقرير لجنة الرأفة</h3>
            <p>لا يوجد طلاب مستحقون للرأفة.</p>
        `;
    } else {
        result.innerHTML = `
            <h3>تقرير لجنة الرأفة</h3>
            <p>عدد الطلاب المستحقين للرأفة: ${mercyStudents.length}</p>
            <h4>أسماء الطلاب:</h4>
            ${mercyStudents.map(function(student) {
                return `
                    <p>
                        اسم الطالب: ${student.name}<br>
                        المتوسط قبل الرأفة: ${student.oldAvg.toFixed(2)}<br>
                        المتوسط بعد الرأفة: ${student.newAvg.toFixed(2)}
                    </p>
                `;
            }).join("")}
            <h4>المتوسط العام بعد الرأفة: ${finalAvg.toFixed(2)}</h4>
        `;
    }
    result.style.display = "block";
};
