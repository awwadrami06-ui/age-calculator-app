
// قراءة بيانات الشخص الأول
const personOneName = document.getElementById("personOneName");
const personOneDate = document.getElementById("personOneDate");

// قراءة بيانات الشخص الثاني
const personTwoName = document.getElementById("personTwoName");
const personTwoDate = document.getElementById("personTwoDate");

// زر المقارنة
const compareButton = document.getElementById("compareButton");

// مكان عرض النتيجة
const compareResult = document.getElementById("compareResult");

compareButton.addEventListener("click", function() {

    const nameOne = personOneName.value.trim();
    const nameTwo = personTwoName.value.trim();

    const dateOne = personOneDate.value;
    const dateTwo = personTwoDate.value;

    // التحقق من الأسماء
    if (nameOne === "" || nameTwo === "") {
        compareResult.textContent =
            "يرجى إدخال اسم الشخصين";
        return;
    }

    // التحقق من تواريخ الميلاد
    if (dateOne === "" || dateTwo === "") {
        compareResult.textContent =
            "يرجى إدخال تاريخ ميلاد الشخصين";
        return;
    }


    // تحويل تاريخ الميلاد إلى أجزاء
    const partsOne = dateOne.split("-");
    const partsTwo = dateTwo.split("-");

    const birthOne = new Date(
        Number(partsOne[0]),
        Number(partsOne[1]) - 1,
        Number(partsOne[2])
    );

    const birthTwo = new Date(
        Number(partsTwo[0]),
        Number(partsTwo[1]) - 1,
        Number(partsTwo[2])
    );

    // التحقق من صحة التاريخ الأول
    if (
        birthOne.getFullYear() !== Number(partsOne[0]) ||
        birthOne.getMonth() !== Number(partsOne[1]) - 1 ||
        birthOne.getDate() !== Number(partsOne[2])
    ) {
        compareResult.textContent =
            "تاريخ ميلاد الشخص الأول غير صحيح";
        return;
    }

    // التحقق من صحة التاريخ الثاني
    if (
        birthTwo.getFullYear() !== Number(partsTwo[0]) ||
        birthTwo.getMonth() !== Number(partsTwo[1]) - 1 ||
        birthTwo.getDate() !== Number(partsTwo[2])
    ) {
        compareResult.textContent =
            "تاريخ ميلاد الشخص الثاني غير صحيح";
        return;
    }

    // الحصول على تاريخ اليوم
    const now = new Date();

    const today = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
    );

    // منع التاريخ المستقبلي
    if (birthOne > today) {
        compareResult.textContent =
            "تاريخ ميلاد الشخص الأول لا يمكن أن يكون في المستقبل";
        return;
    }

    if (birthTwo > today) {
        compareResult.textContent =
            "تاريخ ميلاد الشخص الثاني لا يمكن أن يكون في المستقبل";
        return;
    }


// تحديد الأكبر والأصغر سناً

let olderDate;
let youngerDate;
let olderName;
let youngerName;

if (birthOne < birthTwo) {
    olderDate = birthOne;
    youngerDate = birthTwo;
    olderName = nameOne;
    youngerName = nameTwo;

} else if (birthTwo < birthOne) {
    olderDate = birthTwo;
    youngerDate = birthOne;
    olderName = nameTwo;
    youngerName = nameOne;

} else {
    compareResult.textContent =
        "الشخصان متساويان في العمر 🎉";
    return;
}

// حساب الفرق بين التاريخين

let years = youngerDate.getFullYear() -
            olderDate.getFullYear();

let months = youngerDate.getMonth() -
             olderDate.getMonth();

let days = youngerDate.getDate() -
           olderDate.getDate();

// معالجة الأيام السالبة

if (days < 0) {
    months--;

    const previousMonthDays = new Date(
        youngerDate.getFullYear(),
        youngerDate.getMonth(),
        0
    ).getDate();

    days += previousMonthDays;
}

// معالجة الأشهر السالبة

if (months < 0) {
    years--;
    months += 12;
}

// عرض النتيجة

compareResult.textContent =
    "الأكبر سناً: " + olderName +
    "، الأصغر سناً: " + youngerName +
    "، فرق العمر: " +
    years + " سنة، " +
    months + " شهر، " +
    days + " يوم";
});