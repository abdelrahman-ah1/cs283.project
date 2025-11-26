$(document).ready(function() {
 const $signIn = $("#sign-in-btn");
 const $signUp = $("#sign-up-btn");
 const $container = $(".container");

  $signUp.on("click", function(){
    $container.addClass("sign-up-mode");
  });

 $signIn.on("click", function(){
    $container.removeClass("sign-up-mode");
  });
 
});


$(document).ready(function() {

  const $eye = $("#eye");
   const $pass = $("#Input_p");
   $eye.on("click", function(e){
     const type = $pass.attr('type');

     const newType = type  === 'password' ? 'text' :'password';

     $pass.attr('type', newType);

      $(this).toggleClass('fas fa-eye');
      $(this).toggleClass('fas fa-eye-slash');
  });

});

$(document).ready(function() {

  const $signUp = $("#sign_up")
  const $pass1 = $("#Input_p");
  const $pass2 = $("#Input_2");
  $signUp.on("click", function(){

  if($pass1.val()===$pass2.val()){
    alert("Password Match");
  } else {
    alert("Pasword is not Match");
  
  }
  });
  
});


$(document).ready(function() {
 const $signIn = $("#sign-in-btn");
 const $signUp = $("#sign-up-btn");
 const $container = $(".container");

  $signUp.on("click", function(){
    $container.addClass("sign-up-mode");
  });

 $signIn.on("click", function(){
    $container.removeClass("sign-up-mode");
  });
 
});


$(document).ready(function() {

   const $eye = $(".eye");
   const $pass = $("#Input_p");
   $eye.on("click", function(e){
     const type = $pass.attr('type');
     const newType = type  === 'password' ? 'text' :'password';

     $pass.attr('type', newType);

      $(this).toggleClass('fas fa-eye');
      $(this).toggleClass('fas fa-eye-slash');
  });

});

function redirectToFile() {
        window.location.href = 'index.html';
    }

    
