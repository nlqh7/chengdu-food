$(document).ready(function() {
    let transfer = document.getElementById('transfetBtn');
    transfer.addEventListener('click', function() {
        let login = document.querySelector('.login-box');
        let reg = document.querySelector('.reg-box');
        let total = document.querySelector('.transtion-box');
        let target = document.querySelector('.transferToReg');
        let title = document.querySelector('.title');
        
        if (transfer.innerText === 'Register') {
            target.style.left = 0;
            total.style.left = 260 + 'px';
            transfer.innerText = 'Login';
            title.innerText = 'Have account？';
            setTimeout(() => {
                login.style.display = 'none';
                reg.style.display = 'flex';
            }, 300);
        } else {
            target.style.left = 640 + 'px';
            total.style.left = 0;
            transfer.innerText = 'Register';
            title.innerText = 'Not register？';
            setTimeout(() => {
                login.style.display = 'flex';
                reg.style.display = 'none';
            }, 300);
        }
    });

    //Reg
    document.getElementById("registerBtn").addEventListener("click", function() {
        var username = document.getElementById("username").value;
        var email = document.getElementById("emailr").value;
        var password = document.getElementById("passwordr").value;
        var re = /^[a-zA-Z0-9.!#$%&'*+/=?^`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
        var is_email = re.test(email);

        if (username.trim() === "") {
            alert("Username can't be empty");
            return;
        }
        if (password.trim() === "") {
            alert("Password can't be empty");
            return;
        }
        if (email.trim() === "") {
            alert("Email can't be empty");
            return;
        }
        if (password.length < 6) {
            alert("Password length at least 6");
            return;
        }
        if (!is_email) {
            alert("Email is invalid!");
            return;
        }

        const users = JSON.parse(localStorage.getItem('users')) || [];
        users.push({ username, email, password });
        localStorage.setItem('users', JSON.stringify(users));
        alert("Register successful");
    });

    //Login
    document.getElementById("loginBtn").addEventListener("click", function() {
        var email = document.getElementById("emaill").value;
        var password = document.getElementById("passwordl").value;

        if (email.trim() === "") {
            alert("Email can't be empty");
            return;
        }
        if (password.trim() === "") {
            alert("Password can't be empty");
            return;
        }
        if (password.length < 6) {
            alert("Password length at least 6");
            return;
        }

        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            localStorage.setItem('username', user.username);
            alert("Login successful");
        } else {
            alert("Email or password is incorrect");
        }
    });
});
	  $(document).ready(function() {
		$('.login-box #emaill').on('input', function() {
			var input = $(this);
			var re = /^[a-zA-Z0-9.!#$%&'*+/=?^`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
			var is_email = re.test(input.val());
			if (is_email) {
				input.removeClass("invalid").addClass("valid");
			} else {
				input.removeClass("valid").addClass("invalid");
			}
		});

		$('.login-box #passwordl').on('input', function() {
			var input = $(this);
			var len = input.val().length; 
			if (len>=6) {
				input.removeClass("invalid").addClass("valid");
			} else {
				input.removeClass("valid").addClass("invalid");
			}
		});

		// $(".login-box #loginBtn").click(function(event) {
		// 	var email = $('.login-box #emaill').val();
		// 	var re = /^[a-zA-Z0-9.!#$%&'*+/=?^`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
		// 	if (email === '') {
		// 		alert('Please enter your email address.');
		// 		return;
		// 	}else if(!re.test(email)){
		// 		alert('Please enter valid email.');
		// 		return;
		// 	}
			
		// });
	});

	$(document).ready(function() {
		$('.reg-box #emailr').on('input', function() {
			var input = $(this);
			var re = /^[a-zA-Z0-9.!#$%&'*+/=?^`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
			var is_email = re.test(input.val());
			if (is_email) {
				input.removeClass("invalid").addClass("valid");
			} else {
				input.removeClass("valid").addClass("invalid");
			}
		});

		$('.reg-box #passwordr').on('input', function() {
			var input = $(this);
			var len = input.val().length; 
			if (len>=6) {
				input.removeClass("invalid").addClass("valid");
			} else {
				input.removeClass("valid").addClass("invalid");
			}
		});

		// $(".reg-box #registerBtn").click(function(event) {
		// 	var email = $('.reg-box #email').val();
		// 	var re = /^[a-zA-Z0-9.!#$%&'*+/=?^`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
		// 	if (email === '') {
		// 		alert('Please enter your email address.');
		// 		return;
		// 	}else if(!re.test(email)){
		// 		alert('Please enter valid email.');
		// 		return;
		// 	}

		// });
	});

	$(document).ready(function() {
		function loadMessages() {
			const messages = JSON.parse(localStorage.getItem('messages')) || [];
			const messagesList = $('#messages');
			messagesList.empty();
			messages.forEach(messageObj => {
				const messageItem = $('<li>').append(
					$('<strong>').text(messageObj.username), 
					$('<span>').text(`: ${messageObj.message}`)
				);
				messagesList.append(messageItem);
			});
		}
	
		$('#postMessage').click(function() {
			const newMessage = $('#message').val();
			if (newMessage.trim() === '') {
				alert('Message cannot be empty');
				return;
			}
	
			const username = localStorage.getItem('username');
			if (username) {
				let messages = JSON.parse(localStorage.getItem('messages')) || [];
				messages.push({ username: username, message: newMessage });
	
				localStorage.setItem('messages', JSON.stringify(messages));
	
				$('#message').val('');
				loadMessages();
			} else {
				alert('Please login first');
			}
		});
	
		loadMessages();
	});


	