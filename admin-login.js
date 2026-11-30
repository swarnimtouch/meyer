$(document).ready(function () {
  // Show / Hide Password Toggle
  $("#togglePassword").on("click", function () {
    const $pwdInput =$("#admin_password");
    const $icon =$(this).find("i");

    if ($pwdInput.attr("type") === "password") {
      $pwdInput.attr("type", "text");
      $icon.removeClass("fa-eye").addClass("fa-eye-slash");
    } else {
      $pwdInput.attr("type", "password");
      $icon.removeClass("fa-eye-slash").addClass("fa-eye");
    }
  });

  // jQuery Validation for Admin Login (accepts any valid email & password)
  $("#adminLoginForm").validate({
    rules: {
      admin_email: {
        required: true,
        email: true
      },
      admin_password: {
        required: true,
        minlength: 4
      }
    },
    messages: {
      admin_email: {
        required: "Admin email ID is required",
        email: "Enter a valid email address"
      },
      admin_password: {
        required: "Password is required",
        minlength: "Minimum 4 characters required"
      }
    },
    errorPlacement: function (error, element) {
      element.closest(".form-group").find(".error-slot").html(error);
    },
    highlight: function (element) {
      $(element).addClass("error").removeClass("valid");
    },
    unhighlight: function (element) {
      $(element).removeClass("error").addClass("valid");
    },
    submitHandler: function () {
      const enteredEmail = $("#admin_email").val().trim();

      // Store login session and redirect to admin.html
      sessionStorage.setItem("adminLoggedIn", "true");
      sessionStorage.setItem("adminEmail", enteredEmail);

      window.location.href = "admin.html";
      return false;
    }
  });
});