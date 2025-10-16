let userForm = document.querySelector('.form');

let inputUserName = document.querySelector('.firstnameinput');

let inputUserLastName = document.querySelector('.lastnameinput');

let inputUserAge = document.querySelector('.inputuserage');

let inputUserJob = document.querySelector('.userjobinput');

let inputUserSport = document.querySelector('.usersportinput');

userForm.addEventListener("submit" , (e) => {
    e.preventDefault();
    let user = {
        firstName : e.target.firstName.value,
        lastName : e.target.lastName.value,
        userAge : e.target.userAge.value,
        userJob : e.target.userJob.value,
        userSport : e.target.userSport.value
    }

    if (inputUserName.value.length <= 2 && inputUserName.value.length == ' ') {
        console.log('اسمی که وارد کردید 2 حرف یا کمتر از 2 حرف دارد ، لطفا اسمی وارد کنید که 3 حرف یا بیشتر داشته باشد');
        return
    }

    else if (inputUserLastName.value.length < 5 && inputUserLastName.value.length == ' ') {
        console.log('فامیلی ای که وارد کردید کمتر از 5 حرف دارد ، لطفا فامیلی ای وارد کنید که 5 حرف یا بیشتر داشته باشد');
        return
    }

    else if (inputUserAge.value < 10) {
        console.log('متاسفانه سن شما برای ثبت اطلاعات کم است');
        return
    }

    else if (inputUserJob.value.length < 4 && inputUserJob.value.length == ' ') {
        console.log('متاسفانه شغلی که وارد کردید کمتر از 4 حرف دارد ، لطفا شغلی را وارد کنید که 4 حرف یا بیشتر داشته باشد');
        return
    }

    else if (inputUserSport.value.length < 4 && inputUserSport.value.length == ' ') {
        console.log('متاسفانه ورزشی که وارد کردید کمتر از 4 حرف دارد ، لطفا ورزشی وارد کنید که 4 حرف یا بیشتر داشته باشد');
        return
    }

    console.log("your name is : " + user.firstName);

    console.log("your lastname is : " + user.lastName);

    console.log("your age is : " + user.userAge);

    console.log("your job is : " + user.userJob);

    console.log("your faiverit sport is : " + user.userSport);
});