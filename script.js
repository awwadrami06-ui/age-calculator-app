
const button = document.getElementById("calculateButton");
const birthInput = document.getElementById("birthDate");
const result = document.getElementById("result");

const nextBirthday = document.getElementById("nextBirthday");
const countdown = document.getElementById("countdown");

let countdownTimer = null;

// التأكد من وجود زر الحساب في الصفحة
if (button && birthInput && result) {

    button.addEventListener("click", function() {

        const birthValue = birthInput.value;

        if (birthValue === "") {
            result.textContent = "يرجى إدخال تاريخ ميلادك";
            return;
        }

        const parts = birthValue.split("-");

        const year = Number(parts[0]);
        const month = Number(parts[1]);
        const day = Number(parts[2]);

        const birthDate = new Date(year, month - 1, day);

        if (
            birthDate.getFullYear() !== year ||
            birthDate.getMonth() !== month - 1 ||
            birthDate.getDate() !== day
        ) {
            result.textContent = "تاريخ الميلاد غير صحيح";
            return;
        }

        const now = new Date();

        const today = new Date(
            now.getFullYear(),
            now.getMonth(),
            now.getDate()
        );

        if (birthDate > today) {
            result.textContent =
                "تاريخ الميلاد يجب ألا يكون في المستقبل";
            return;
        }

        // حساب العمر

        let years = today.getFullYear() - year;
        let months = today.getMonth() - (month - 1);
        let days = today.getDate() - day;

        if (days < 0) {
            months--;

            const daysInPreviousMonth = new Date(
                today.getFullYear(),
                today.getMonth(),
                0
            ).getDate();

            days += daysInPreviousMonth;
        }

        if (months < 0) {
            years--;
            months += 12;
        }

        result.textContent =
            "عمرك هو: " +
            years + " سنة، " +
            months + " شهر، " +
            days + " يوم";

        // حساب عيد الميلاد القادم

        function getNextBirthday() {

            const currentDate = new Date();

            let targetYear = currentDate.getFullYear();

            let birthday = new Date(
                targetYear,
                month - 1,
                day,
                0, 0, 0
            );

            // معالجة المولود في 29 فبراير
            // يكون موعد الاحتفال 28 فبراير في السنوات غير الكبيسة

            if (
                month === 2 &&
                day === 29 &&
                birthday.getMonth() !== 1
            ) {
                birthday = new Date(
                    targetYear,
                    1,
                    28,
                    0, 0, 0
                );
            }

            // إذا مر عيد الميلاد، ننتقل إلى السنة التالية

            if (birthday <= currentDate) {

                targetYear++;

                birthday = new Date(
                    targetYear,
                    month - 1,
                    day,
                    0, 0, 0
                );

                if (
                    month === 2 &&
                    day === 29 &&
                    birthday.getMonth() !== 1
                ) {
                    birthday = new Date(
                        targetYear,
                        1,
                        28,
                        0, 0, 0
                    );
                }
            }

            return birthday;
        }

        const birthdayDate = getNextBirthday();

        nextBirthday.textContent =
            birthdayDate.toLocaleDateString("ar", {
                year: "numeric",
                month: "long",
                day: "numeric"
            });

        // إيقاف العداد السابق إن وجد

        if (countdownTimer !== null) {
            clearInterval(countdownTimer);
        }

        // تشغيل العد التنازلي

        function updateCountdown() {

            const currentTime = new Date();

            let difference = birthdayDate - currentTime;

            if (difference <= 0) {
                clearInterval(countdownTimer);
                countdown.textContent = "كل عام وأنت بخير! 🎂";
                return;
            }

            const daysLeft = Math.floor(
                difference / (1000 * 60 * 60 * 24)
            );

            const hoursLeft = Math.floor(
                (difference / (1000 * 60 * 60)) % 24
            );

            const minutesLeft = Math.floor(
                (difference / (1000 * 60)) % 60
            );

            const secondsLeft = Math.floor(
                (difference / 1000) % 60
            );

            countdown.textContent =
                daysLeft + " يوم، " +
                hoursLeft + " ساعة، " +
                minutesLeft + " دقيقة، " +
                secondsLeft + " ثانية";
        }

        updateCountdown();

        countdownTimer = setInterval(
            updateCountdown,
            1000
        );

    });

}

