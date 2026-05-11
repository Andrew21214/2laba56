const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");

burger.addEventListener("click", () => {
  nav.classList.toggle("active");
});

document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("subscribeForm");

  form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = form.name;
    const email = form.email;

    let isValid = true;

    [name, email].forEach(field => {
      field.classList.remove("error");
    });

    if(name.value.trim() === ""){

      name.classList.add("error");
      isValid = false;

    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!email.value.match(emailPattern)){

      email.classList.add("error");
      isValid = false;

    }

    if(!isValid){

      alert("Заповніть обов'язкові поля!");
      return;

    }

    const formData = {

      name: name.value,
      email: email.value,
      message: form.message.value

    };

    try{

      const response = await fetch("subscriptions.php", {

        method:"POST",

        headers:{
          "Content-Type":"application/json"
        },

        body:JSON.stringify(formData)

      });

      const result = await response.json();

      alert(result.message);

      form.reset();

    }catch(error){

      alert("Помилка сервера");

    }

  });

});